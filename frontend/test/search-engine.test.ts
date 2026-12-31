import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { mock, test } from "node:test";

import { decodeHTML } from "entities";

import { LANGUAGES } from "../src/lib/language.ts";
import { SEARCH_ALIASES } from "../src/lib/search-aliases.ts";

import { applyKey, rankedPeriods } from "../public/apply.js";
import { effectiveFilters, scopeFromPath, stateFromQuery } from "../public/search-scope.js";

const dist = new URL("../dist/", import.meta.url);
const fetchNetwork = globalThis.fetch;
mock.method(globalThis, "fetch", async (input: URL | Request | string, init?: RequestInit) => {
  const url = new URL(input instanceof Request ? input.url : input);
  if (url.protocol !== "file:") return fetchNetwork(input, init);
  const type = url.pathname.endsWith(".wasm") ? "application/wasm" : "application/octet-stream";
  return new Response(await readFile(url), { headers: { "Content-Type": type } });
});

const moduleUrl = new URL("search-engine.js", dist);
const { createEngine } = await import(moduleUrl.href);
const engine = await createEngine({ bundles: new URL("pagefind/", dist).href, languages: LANGUAGES });

type Fragment = { raw_url: string; meta: Record<string, string>; filters: { documentaryLayer: string[] } };
type Hit = { data(): Promise<Fragment> };

test("an English Malta licence query finds the documented family-transfer rule", async () => {
  const result = await engine.query("transfer fishing licence malta", {}, []);
  const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(top.some((item: Fragment) => item.raw_url.endsWith("/mt-licenzja-sajd-trasferiment-familja/")));
  const french = await engine.query("permis de pêche professionnel france", {}, []);
  const frenchTop = await Promise.all(french.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(frenchTop.every((item: Fragment) => !item.raw_url.endsWith("/mt-licenzja-sajd-trasferiment-familja/")));
});

test("a no-text territory selection puts native and inherited scopes in order of proximity", async () => {
  const { results } = await engine.query("", { territory: ["ES/galicia"] }, ["territory"]);
  const fragments = (await Promise.all(results.map((hit: Hit) => hit.data()))) as Fragment[];
  const layers = [...new Set(fragments.flatMap(({ filters }) => filters.documentaryLayer))];
  assert.deepEqual(
    layers,
    ["REGION", "COUNTRY", "EU"],
    "a reader who chose an island needs island and grouping records before wider records",
  );
  const unscoped = await engine.query("", {}, []);
  assert.match((await unscoped.results[0].data()).raw_url, /^\/resources\//u, "the European default must still open with the EU layer");
});

test("an unknown word with matches only on untyped initials has no results or facet counts", async () => {
  const unknown = await engine.query("zzfarmnoresultzz", {}, []);
  assert.deepEqual(
    unknown,
    { results: [], counts: {} },
    "an initial that the reader did not type must not create results or invite filtering",
  );
  const valid = await engine.query("marinero pescador", { territory: ["ES/galicia"] }, []);
  const leading = await Promise.all(valid.results.slice(0, 2).map((hit: Hit) => hit.data()));
  for (const record of ["/galicia-formacion-nautico-pesquera/", "/es-formacion-maritima-ism/"]) {
    assert.ok(
      leading.some((item: Fragment) => item.raw_url.endsWith(record)),
      `valid queries must keep Pagefind's matching and ranking: ${record} stays in the first two results`,
    );
  }
});

test("recreational-only fishing searches do not present professional licences as answers", async () => {
  for (const term of [
    "licencia pesca recreativa",
    "pesca recreativa galicia",
    "permis pêche récréative",
    "recreational fishing licence",
    "freizeitfischerei",
  ]) {
    assert.deepEqual(await engine.query(term, {}, []), { results: [], counts: {} });
  }
  const professional = await engine.query("licencia de pesca profesional", {}, []);
  const top = await Promise.all(professional.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(top.some((item: Fragment) => item.raw_url.endsWith("/es-licencia-comunitaria-pesca/")));
  assert.ok((await engine.query("licencia pesca profesional y recreativa", {}, [])).results.length > 0);
});

test("ordinary terms find documented quota transfers and vessel withdrawal", async () => {
  for (const [term, record] of [
    ["transferencia temporal derechos pesca", "es-transmision-temporal-posibilidades"],
    ["cese definitivo actividad pesca", "es-paralizacion-definitiva-ayuda"],
  ]) {
    const result = await engine.query(term, {}, []);
    const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
    assert.ok(
      top.some((item: Fragment) => item.raw_url.endsWith(`/${record}/`)),
      term,
    );
  }
});

test("French vessel searches find relevant aid and the vessel operation permit", async () => {
  for (const [query, expected] of [
    ["reprendre un navire", ["bretagne-installation-jeunes-pecheurs", "corse-feampa-installation-pecheurs"]],
    ["permis de pêche professionnel", ["fr-demande-permis-mise-en-exploitation"]],
  ] as const) {
    const result = await engine.query(query, {}, []);
    const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
    assert.ok(
      top.some((item: Fragment) => expected.some((id) => item.raw_url.endsWith(`/${id}/`))),
      query,
    );
  }
  const scoped = await engine.query("reprendre un navire", { territory: ["FR/corse"] }, []);
  const urls = await Promise.all(scoped.results.map((hit: Hit) => hit.data()));
  assert.ok(urls.every((item: Fragment) => !item.raw_url.includes("bretagne-installation-jeunes-pecheurs")));
});

test("Portuguese fish farming searches can find the inland aquaculture title", async () => {
  const result = await engine.query("piscicultura Portugal", {}, []);
  const top = await Promise.all(result.results.slice(0, 3).map((hit: Hit) => hit.data()));
  assert.ok(top.some((item: Fragment) => item.raw_url.endsWith("/pt-transmissao-taa-aguas-interiores/")));
});

test("an unknown word that only shares its first letters with real ones has no results", async () => {
  for (const term of ["Denqqq", "Gerxyzq"]) {
    const { results } = await engine.query(term, {}, []);
    assert.equal(results.length, 0, `"${term}" is not a word, so showing records for it would pass guesses off as matches`);
  }
});

test("filtered results keep the engine's scores and order and count only the remaining matches", async () => {
  const hit = (id: string, score: number, raw_content: string, country: string) => ({
    id,
    score,
    words: [0],
    data: async () => ({ raw_content, filters: { country: [country, country] } }),
  });
  const initial = hit("untyped", 10, "N.", "IT");
  const ordinary = hit("word", 5, "Niederlassungsprämie.", "AT");
  const stem = hit("stem", 5, "Niederlassung", "DE");
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["de"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: () => ({ results: [initial, ordinary, stem], filters: { country: { IT: 1, AT: 1, DE: 1 } } }),
    }),
  });
  assert.deepEqual(
    await mockEngine.query("Niederlassungsprämie", {}, []),
    { results: [ordinary, stem], counts: { country: { AT: 1, DE: 1 } } },
    "rejecting an incidental initial must preserve tied scores and omit that hit from the facet totals",
  );
  assert.deepEqual(
    (await mockEngine.query("N. Niederlassungsprämie", {}, [])).results,
    [initial, ordinary, stem],
    "an initial explicitly typed as a word must remain eligible",
  );
});

test("complete written matches precede partial hits without changing scores or dropping results", async () => {
  const hit = (id: string, score: number, raw_content: string) => ({
    id,
    score,
    words: [0],
    data: async () => ({ raw_content, filters: {} }),
  });
  const partial = hit("partial", 10, "Bretagne");
  const complete = hit("complete", 5, "SAFER, Brétagne");
  const another = hit("another", 5, "Bretagne SAFER");
  const prefix = hit("prefix", 4, "Bretagne SAFERs");
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["fr"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: () => ({ results: [partial, complete, another, prefix], filters: {} }),
    }),
  });
  assert.deepEqual(
    (await mockEngine.query("safer bretagne", {}, [])).results,
    [complete, another, partial, prefix],
    "all written words must come first; keep Pagefind's order, scores and partial hits within their groups",
  );
  assert.deepEqual(
    (await mockEngine.query("bretagne", {}, [])).results,
    [partial, complete, another, prefix],
    "a single written word must keep the existing Pagefind order",
  );
});

test("the dated open filter uses the record answer and drops an elapsed window without rebuilding the index", async () => {
  const candidates = [
    { id: "dated", state: "OPEN", closes: "2026-11-27", country: "ES" },
    { id: "opening", state: "UPCOMING", opens: "2026-11-27", closes: "2026-11-27", country: "FR" },
    { id: "withdrawn", state: "CLOSED", closes: "2026-11-27", country: "ES" },
    { id: "undated", state: "OPEN", country: "ES" },
    { id: "missing", country: "ES" },
  ];
  const calls = new Map(
    candidates.map(({ id, country, ...call }) => [id, call.state ? [{ call: { name: id, ...call }, checked: "2026-11-26" }] : []]),
  );
  const hits = candidates.map(({ id, country }) => ({
    id,
    score: 1,
    words: [0],
    data: async () => ({
      raw_content: "grant",
      meta: { periods: JSON.stringify(calls.get(id)) },
      filters: { country: [country] },
    }),
  }));
  const mockEngine = await createEngine({
    bundles: "/pagefind/",
    languages: ["es"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: (_term: string | null, options: { filters: Record<string, { any: string[] }> }) => {
        assert.deepEqual(options.filters.datedCall?.any, ["YES"]);
        assert.equal(options.filters.openCalls, undefined);
        return { results: hits, filters: { country: { ES: 4, FR: 1 } } };
      },
    }),
  });
  for (const [day, ids, counts] of [
    ["2026-11-26", ["dated"], { country: { ES: 1 } }],
    ["2026-11-27", ["dated", "opening"], { country: { ES: 1, FR: 1 } }],
    ["2026-11-28", [], {}],
  ] as const) {
    const found = await mockEngine.query("", { openCalls: ["OPEN"] }, ["openCalls"], day);
    assert.deepEqual(
      found.results.map((hit: { id: string }) => hit.id),
      ids,
      day,
    );
    assert.deepEqual(found.counts, counts);
  }
  const text = await mockEngine.query("grant", { openCalls: ["OPEN"] }, ["openCalls"], "2026-11-27");
  assert.equal(text.results.length, 2, "the date filter composes with the text query");
});

test("every everyday word given to a record finds that record", async () => {
  for (const [id, terms] of Object.entries(SEARCH_ALIASES)) {
    for (const term of terms) {
      const { results } = await engine.query(term, {}, []);
      const urls = (await Promise.all(results.map((hit: Hit) => hit.data()))) as Fragment[];
      assert.ok(
        urls.some(({ raw_url }) => raw_url.endsWith(`/${id}/`)),
        `"${term}" must find ${id}: the record was renamed or withdrawn, or the index no longer carries its aliases`,
      );
    }
  }
});

test("a national search drops the European rule whose source leaves that country out", async () => {
  const addresses = async (country: string) => {
    const { results } = await engine.query("", { country: [country, "EU"], except: [country] }, []);
    return Promise.all(results.map(async (hit: { data: () => Promise<{ url: string }> }) => (await hit.data()).url));
  };
  assert.ok(!(await addresses("LU")).some((url) => url.includes("eu-emfaf-first-vessel-acquisition")));
  assert.ok((await addresses("LV")).some((url) => url.includes("eu-emfaf-first-vessel-acquisition")));
});

test("a fish-farm purchase surfaces documented farm procedures before unrelated vessel matches", async () => {
  const hit = (id: string, raw_content: string) => ({
    id,
    score: 1,
    words: [0],
    data: async () => ({ raw_url: `/${id}/`, raw_content, filters: { kind: ["POLICY"] } }),
  });
  const farm = hit("farm", "piscifactoría");
  const transfer = hit("transfer", "piscifactoría autorización");
  const boat = hit("boat", "comprar barco");
  const engine = await createEngine({
    bundles: "/pagefind/",
    languages: ["es"],
    importModule: async () => ({
      options() {},
      init() {},
      filters() {},
      search: (term: string) => ({ results: term === "piscifactoría" ? [farm, transfer] : [farm, boat], filters: {} }),
    }),
  });
  const query = await engine.query("comprar piscifactoría", {}, []);
  assert.deepEqual(query.results, [farm, transfer, boat]);
  assert.equal(query.counts.kind.POLICY, 3, "facets count the deduplicated union");
  const specific = await engine.query("comprar piscifactoría madrid", {}, []);
  assert.deepEqual(specific.results, [farm, boat], "a geographic qualifier must not be discarded");
});

/**
 * Whether the link shows and what its search finds are worked out apart: one from the dates on the page,
 * the other by the index. They are compared on every day either of them can change, not only today.
 */
test("the link to open calls shows exactly on the days its search has a result", async () => {
  const pages = (await readdir(dist, { recursive: true })).filter((file) => file.endsWith("index.html"));
  const links = new Map<string, { page: string; calls: { state: string; opens?: string; closes?: string }[] }>();
  for (const page of pages) {
    const html = await readFile(new URL(page.replaceAll("\\", "/"), dist), "utf8");
    const [tag] = /<a\b[^>]*\sdata-open-calls=[^>]*>/u.exec(html) ?? [];
    if (!tag) continue;
    const href = decodeHTML(/\shref="([^"]+)"/u.exec(tag)?.[1] ?? "");
    links.set(href, { page, calls: JSON.parse(decodeHTML(/\sdata-open-calls="([^"]+)"/u.exec(tag)?.[1] ?? "[]")) });
  }
  assert.ok(links.size > 0, "no page offers its open calls");

  const shifted = (day: string, by: number): string => new Date(Date.parse(day) + by * 86_400_000).toISOString().slice(0, 10);
  const wrong: string[] = [];
  for (const [href, { page, calls }] of links) {
    const { pathname, search } = new URL(href, "https://example.org");
    const country = scopeFromPath("/", pathname)?.country ?? null;
    const { selected } = stateFromQuery(search, country);
    const filters = effectiveFilters(selected, country, ["EU"]);
    const days = new Set(
      calls.flatMap(({ opens, closes }) => [
        ...(opens ? [shifted(opens, -1), opens] : []),
        ...(closes ? [closes, shifted(closes, 1)] : []),
      ]),
    );
    for (const day of days) {
      const shown = calls.some((call) => applyKey(call, "", day) === "openByDates");
      const { results } = await engine.query("", filters, [], day);
      if (shown !== results.length > 0) wrong.push(`${page} on ${day}: link ${shown ? "shown" : "hidden"}, ${results.length} results`);
    }
  }
  assert.deepEqual(wrong, []);
});
