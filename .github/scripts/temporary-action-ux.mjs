import { chromium } from "playwright";
import assert from "node:assert/strict";
const cases = [["/fr/ressources/fr-reservation-capacite-permis-exploitation/","https://www.formulaires.service-public.gouv.fr/gf/cerfa_15730.do"],["/fr/ressources/fr-demande-transfert-eligibilite-aep/","https://www.formulaires.service-public.gouv.fr/gf/cerfa_14853.do"],["/fr/ressources/fr-demande-permis-mise-en-exploitation/","https://www.formulaires.service-public.gouv.fr/gf/cerfa_15595.do"],["/es/recursos/es-cambio-armador-buque/","https://sede.mapa.gob.es/portal/site/seMAPA/portlet_bus?id_procedimiento=873&identificador_paso=PREINICIO&sub_organo=28"]];
const browser = await chromium.launch();
try {
  for (const viewport of [{ width: 360, height: 740 }, { width: 1280, height: 900 }]) {
    for (const javaScriptEnabled of [false, true]) {
      const context = await browser.newContext({ viewport, javaScriptEnabled });
      const page = await context.newPage();
      for (const [path, destination] of cases) {
        const response = await page.goto("http://127.0.0.1:4173" + path);
        assert.equal(response.status(), 200, path);
        const link = page.locator("a").filter({ hasText: /.+/ }).locator("visible=true");
        const action = page.locator("a[href]").filter({ hasText: /.+/ });
        const target = action.filter({ has: page.locator(":scope") });
        const direct = page.locator("a[href=" + JSON.stringify(destination) + "]");
        assert.ok(await direct.isVisible(), destination);
        const group = direct.locator("..");
        assert.ok(await group.locator('a[href^="#"]').count(), "source reference next to action");
        assert.ok((await group.locator(".meta").innerText()).trim(), "source reading date next to action");
        await page.keyboard.press("Tab");
        assert.ok(await page.evaluate(() => document.activeElement !== document.body), "keyboard navigation");
      }
      await context.close();
    }
  }
} finally { await browser.close(); }
