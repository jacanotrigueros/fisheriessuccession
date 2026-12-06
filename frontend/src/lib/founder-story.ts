/**
 * Who keeps FisheriesSuccession and why reading it costs nothing, in the founder's own words.
 *
 * The same founder-approved facts FarmSuccession publishes, renamed: the paragraphs about his relationship
 * to the sector, why succession matters and how the idea changed are farming-specific there, so they wait
 * for the founder's own fisheries text rather than being adapted here.
 */
import type { Language } from "./language.ts";

type FounderStory = {
  personalTitle: string;
  freeTitle: string;
  personal: readonly string[];
  free: readonly string[];
};

export const founderStory = {
  en: {
    personalTitle: "The person behind the project",
    freeTitle: "Why access is free",
    personal: [
      "I am José Antonio Cano Trigueros, a software developer. My professional work is in technology, including an environment that connects farmers’ products with consumers. FisheriesSuccession is a personal project.",
    ],
    free: [
      "Building and maintaining the directory also has professional value for me. It is a real public portfolio where I can apply and demonstrate software skills, experiment, learn and show initiative. In my own career, I have found that a willingness to learn and take initiative is valued. This project gives that effort a practical purpose.",
      "Free access does not mean there are no costs. Keeping the site published requires infrastructure, distinct from the tools used to develop it and research its sources, and from my unpaid personal time. I use some paid tools, including AI, to make better use of my spare time. Some subscriptions are optional or shared with other projects; I do not intend to keep all of them indefinitely. The published static site can keep working without those development subscriptions. I use software and AI tools to assist research and maintenance. Their output is not evidence by itself and does not replace original sources, human review or specialist judgement.",
      "For now, the personal and professional value I get from the project allows me to offer the directory free of charge. That explains the present choice; it is not a promise of free access forever or a guarantee of future maintenance.",
    ],
  },
  es: {
    personalTitle: "Quién está detrás",
    freeTitle: "Por qué el acceso es gratuito",
    personal: [
      "Soy José Antonio Cano Trigueros, informático y desarrollador de software. Trabajo profesionalmente en tecnología, también en un entorno que conecta los productos de los agricultores con los consumidores. FisheriesSuccession es un proyecto personal.",
    ],
    free: [
      "Crear y mantener el directorio también tiene valor profesional para mí. Es un portfolio público y real donde puedo aplicar y demostrar conocimientos de software, experimentar, aprender y mostrar iniciativa. A lo largo de mi carrera he comprobado personalmente que las ganas de aprender y la iniciativa se valoran. Este proyecto da una utilidad concreta a ese esfuerzo.",
      "La gratuidad no significa ausencia de costes. Mantener la web publicada requiere infraestructura, distinta de las herramientas de desarrollo e investigación y de las horas de trabajo personal no remunerado. Utilizo algunas herramientas de pago, incluida inteligencia artificial, para aprovechar mejor mi tiempo libre. Algunas suscripciones son opcionales o compartidas con otros proyectos; no pretendo mantenerlas todas indefinidamente. La web estática publicada puede seguir funcionando sin esas suscripciones de desarrollo. Utilizo software e inteligencia artificial para apoyar la investigación y el mantenimiento. Sus resultados no son evidencia por sí solos ni sustituyen a las fuentes originales, la revisión humana o el criterio especializado.",
      "Por ahora, el valor personal y profesional que obtengo del proyecto me permite ofrecer gratuitamente el directorio. Es la explicación de una decisión actual, no una promesa de gratuidad perpetua ni una garantía de mantenimiento futuro.",
    ],
  },
  pt: {
    personalTitle: "Quem está por detrás do projeto",
    freeTitle: "Porque o acesso é gratuito",
    personal: [
      "Sou José Antonio Cano Trigueros, programador de software. Trabalho profissionalmente em tecnologia, também num contexto que aproxima os produtos dos agricultores dos consumidores. O FisheriesSuccession é um projeto pessoal.",
    ],
    free: [
      "Criar e manter o diretório também tem valor profissional para mim. É um portefólio público e real onde posso aplicar e demonstrar conhecimentos de software, experimentar, aprender e mostrar iniciativa. Ao longo da minha carreira constatei pessoalmente que a vontade de aprender e a iniciativa são valorizadas. Este projeto dá uma utilidade concreta a esse esforço.",
      "A gratuitidade não significa ausência de custos. Manter o site publicado exige infraestrutura, distinta das ferramentas de desenvolvimento e pesquisa e das horas de trabalho pessoal não remunerado. Utilizo algumas ferramentas pagas, incluindo IA, para aproveitar melhor o tempo livre. Algumas subscrições são opcionais ou partilhadas com outros projetos; não pretendo mantê-las todas indefinidamente. O site estático publicado pode continuar a funcionar sem essas subscrições de desenvolvimento. Utilizo software e IA para apoiar a pesquisa e a manutenção. Os seus resultados não são provas por si só e não substituem fontes originais, revisão humana ou avaliação especializada.",
      "Por agora, o valor pessoal e profissional que retiro do projeto permite-me oferecer gratuitamente o diretório. É a explicação de uma escolha atual, não uma promessa de gratuitidade perpétua nem uma garantia de manutenção futura.",
    ],
  },
  it: {
    personalTitle: "Chi c’è dietro al progetto",
    freeTitle: "Perché l’accesso è gratuito",
    personal: [
      "Sono José Antonio Cano Trigueros, sviluppatore software. Lavoro professionalmente nella tecnologia, anche in un contesto che avvicina i prodotti degli agricoltori ai consumatori. FisheriesSuccession è un progetto personale.",
    ],
    free: [
      "Creare e mantenere il repertorio ha anche un valore professionale per me. È un portfolio pubblico e concreto in cui posso applicare e dimostrare competenze software, sperimentare, imparare e mostrare iniziativa. Nella mia carriera ho constatato personalmente che la voglia di imparare e l’iniziativa sono apprezzate. Questo progetto dà uno scopo pratico a quell’impegno.",
      "La gratuità non significa assenza di costi. Mantenere il sito pubblicato richiede un’infrastruttura, distinta dagli strumenti di sviluppo e ricerca e dalle ore di lavoro personale non retribuito. Uso anche strumenti a pagamento, compresa l’IA, per impiegare meglio il tempo libero. Alcuni abbonamenti sono facoltativi o condivisi con altri progetti; non intendo mantenerli tutti indefinitamente. Il sito statico pubblicato può continuare a funzionare senza quegli abbonamenti di sviluppo. Uso software e IA per supportare la ricerca e la manutenzione. I loro risultati non costituiscono prove da soli e non sostituiscono fonti originali, revisione umana o giudizio specialistico.",
      "Per ora, il valore personale e professionale che ricavo dal progetto mi permette di offrire gratuitamente il repertorio. È la spiegazione di una scelta attuale, non una promessa di gratuità perpetua o una garanzia di manutenzione futura.",
    ],
  },
  nl: {
    personalTitle: "Wie achter het project staat",
    freeTitle: "Waarom de toegang gratis is",
    personal: [
      "Ik ben José Antonio Cano Trigueros, softwareontwikkelaar. Ik werk beroepsmatig in de technologie, ook in een omgeving die landbouwproducten dichter bij consumenten brengt. FisheriesSuccession is een persoonlijk project.",
    ],
    free: [
      "De gids bouwen en onderhouden heeft voor mij ook professionele waarde. Het is een echt, openbaar portfolio waarin ik softwarekennis kan toepassen en laten zien, kan experimenteren, leren en initiatief tonen. In mijn loopbaan heb ik zelf ervaren dat leergierigheid en initiatief worden gewaardeerd. Dit project geeft die inspanning een praktisch doel.",
      "Gratis toegang betekent niet dat er geen kosten zijn. Om de website online te houden is infrastructuur nodig, naast hulpmiddelen voor ontwikkeling en onderzoek en mijn onbetaalde eigen tijd. Ik gebruik ook betaalde hulpmiddelen, waaronder AI, om mijn vrije tijd beter te benutten. Sommige abonnementen zijn optioneel of worden voor meerdere projecten gebruikt; ik wil ze niet allemaal onbeperkt aanhouden. De gepubliceerde statische website kan zonder die ontwikkelabonnementen blijven werken. Ik gebruik software en AI om onderzoek en onderhoud te ondersteunen. De resultaten zijn op zichzelf geen bewijs en vervangen geen oorspronkelijke bronnen, menselijke beoordeling of deskundig oordeel.",
      "Voorlopig stelt de persoonlijke en professionele waarde van het project mij in staat de gids gratis aan te bieden. Dat verklaart de huidige keuze; het is geen belofte van eeuwig gratis toegang of een garantie voor toekomstig onderhoud.",
    ],
  },
  de: {
    personalTitle: "Wer hinter dem Projekt steht",
    freeTitle: "Warum der Zugang kostenlos ist",
    personal: [
      "Ich bin José Antonio Cano Trigueros und arbeite als Softwareentwickler. Beruflich bin ich in der Technologie tätig, auch in einem Umfeld, das landwirtschaftliche Erzeugnisse mit Verbrauchern zusammenbringt. FisheriesSuccession ist mein persönliches Projekt.",
    ],
    free: [
      "Das Verzeichnis aufzubauen und zu pflegen hat für mich auch beruflichen Wert. Es ist ein reales, öffentliches Portfolio, an dem ich Softwarekenntnisse anwenden und zeigen, Neues ausprobieren, lernen und Eigeninitiative beweisen kann. In meinem Berufsleben habe ich persönlich erlebt, dass Lernbereitschaft und Initiative geschätzt werden. Dieses Projekt gibt dem Aufwand einen praktischen Nutzen.",
      "Kostenloser Zugang bedeutet nicht, dass keine Kosten entstehen. Für die veröffentlichte Website ist Infrastruktur nötig. Davon zu unterscheiden sind Entwicklungs- und Recherchewerkzeuge sowie meine unbezahlte persönliche Arbeitszeit. Ich nutze auch kostenpflichtige Werkzeuge, darunter KI, um meine Freizeit besser einzusetzen. Manche Abonnements sind optional oder werden für mehrere Projekte genutzt; ich möchte sie nicht alle dauerhaft behalten. Die veröffentlichte statische Website kann ohne diese Entwicklungsabonnements weiterlaufen. Ich nutze Software und KI zur Unterstützung von Recherche und Pflege. Ihre Ergebnisse sind für sich genommen keine Belege und ersetzen weder Originalquellen noch menschliche Durchsicht oder fachliches Urteil.",
      "Der persönliche und berufliche Wert erlaubt es mir derzeit, das Verzeichnis kostenlos anzubieten. Das erklärt die heutige Entscheidung, ist aber weder ein Versprechen dauerhaft kostenlosen Zugangs noch eine Garantie künftiger Pflege.",
    ],
  },
  fr: {
    personalTitle: "Qui porte ce projet",
    freeTitle: "Pourquoi l’accès est gratuit",
    personal: [
      "Je m’appelle José Antonio Cano Trigueros et je suis développeur logiciel. Je travaille dans la technologie, notamment dans un environnement qui rapproche les produits des agriculteurs des consommateurs. FisheriesSuccession est un projet personnel.",
    ],
    free: [
      "Créer et maintenir cet annuaire a aussi une valeur professionnelle pour moi. C’est un portfolio public et concret où je peux appliquer et montrer mes compétences en développement, expérimenter, apprendre et faire preuve d’initiative. Dans mon parcours, j’ai personnellement constaté que l’envie d’apprendre et l’initiative étaient appréciées. Ce projet donne une utilité concrète à cet effort.",
      "La gratuité ne signifie pas l’absence de coûts. Publier le site nécessite une infrastructure, distincte des outils de développement et de recherche et du temps personnel non rémunéré que j’y consacre. J’utilise certains outils payants, dont l’IA, pour mieux employer mon temps libre. Certains abonnements sont facultatifs ou partagés avec d’autres projets et je ne compte pas tous les conserver indéfiniment. Le site statique publié peut continuer à fonctionner sans ces abonnements de développement. J’utilise des logiciels et l’IA pour soutenir la recherche et la maintenance. Leurs résultats ne constituent pas des preuves à eux seuls et ne remplacent ni les sources originales, ni la relecture humaine, ni le jugement spécialisé.",
      "Pour le moment, la valeur personnelle et professionnelle que j’en retire me permet de proposer l’annuaire gratuitement. Cela explique un choix actuel, sans promettre une gratuité perpétuelle ni garantir une maintenance future.",
    ],
  },
  pl: {
    personalTitle: "Kto stoi za projektem",
    freeTitle: "Dlaczego dostęp jest bezpłatny",
    personal: [
      "Nazywam się José Antonio Cano Trigueros i pracuję jako programista. W ramach pracy w branży technologicznej mam do czynienia z rozwiązaniami, dzięki którym produkty rolników trafiają do konsumentów. FisheriesSuccession to mój osobisty projekt.",
    ],
    free: [
      "Tworzenie i prowadzenie katalogu ma dla mnie również wartość zawodową. To publiczne portfolio, w którym mogę wykorzystywać i pokazywać swoje umiejętności programistyczne, eksperymentować, uczyć się i wychodzić z inicjatywą. Doświadczenie zawodowe pokazało mi, że chęć do nauki i inicjatywa są cenione.",
      "Dostęp jest bezpłatny, a publikacja wiąże się z kosztami infrastruktury oraz narzędzi do tworzenia serwisu i wyszukiwania informacji. Poświęcam też na nią własny, nieopłacony czas. Korzystam również z płatnych narzędzi, w tym ze sztucznej inteligencji. Część abonamentów jest opcjonalna lub służy kilku projektom. Opublikowana statyczna strona może działać bez nich. Wyniki narzędzi same w sobie nie stanowią dowodów i nie zastępują źródeł, sprawdzenia przez człowieka ani opinii specjalisty.",
      "Osobista i zawodowa wartość projektu pozwala mi udostępniać katalog bezpłatnie. Jego dalsze utrzymanie zależy od dostępnych środków.",
    ],
  },
  fi: {
    personalTitle: "Hankkeen takana oleva ihminen",
    freeTitle: "Miksi käyttö on maksutonta",
    personal: [
      "Olen José Antonio Cano Trigueros, ohjelmistokehittäjä. Työskentelen teknologian parissa, muun muassa ympäristössä, joka yhdistää viljelijöiden tuotteet kuluttajiin. FisheriesSuccession on henkilökohtainen hankkeeni.",
    ],
    free: [
      "Hakemiston rakentamisella ja ylläpidolla on minulle myös ammatillista arvoa. Se on todellinen julkinen portfolio, jossa voin soveltaa ja osoittaa ohjelmistotaitojani, kokeilla, oppia ja näyttää aloitteellisuutta. Omalla urallani olen huomannut, että halua oppia ja tarttua toimeen arvostetaan. Tämä hanke antaa tälle työlle käytännön tarkoituksen.",
      "Maksuton käyttö ei tarkoita, ettei kustannuksia olisi. Sivuston julkaiseminen vaatii infrastruktuuria, joka on eri asia kuin sen kehittämiseen ja lähteiden tutkimiseen käytetyt työkalut ja palkaton vapaa-aikani. Käytän joitakin maksullisia työkaluja, myös tekoälyä, hyödyntääkseni vapaa-aikani paremmin. Osa tilauksista on valinnaisia tai jaettuja muiden hankkeiden kanssa; en aio pitää niitä kaikkia loputtomiin. Julkaistu staattinen sivusto voi toimia ilman näitä kehitystilauksia. Käytän ohjelmistoja ja tekoälytyökaluja tutkimuksen ja ylläpidon apuna. Niiden tuotos ei itsessään ole näyttöä eikä korvaa alkuperäisiä lähteitä, ihmisen tekemää tarkistusta tai asiantuntijan arviota.",
      "Toistaiseksi hankkeesta saamani henkilökohtainen ja ammatillinen arvo antaa minun tarjota hakemiston maksutta. Se selittää nykyisen valinnan; se ei ole lupaus ikuisesta maksuttomuudesta eikä takuu tulevasta ylläpidosta.",
    ],
  },
  el: {
    personalTitle: "Ποιος είναι πίσω από το έργο",
    freeTitle: "Γιατί η πρόσβαση είναι δωρεάν",
    personal: [
      "Είμαι ο José Antonio Cano Trigueros και εργάζομαι ως προγραμματιστής λογισμικού. Στο πλαίσιο της δουλειάς μου στην τεχνολογία, εργάζομαι και σε ένα περιβάλλον που συνδέει τα προϊόντα των αγροτών με τους καταναλωτές. Το FisheriesSuccession είναι προσωπικό μου έργο.",
    ],
    free: [
      "Η δημιουργία και η συντήρηση του καταλόγου έχουν και επαγγελματική αξία για μένα. Είναι ένα δημόσιο δείγμα της δουλειάς μου, όπου μπορώ να εφαρμόζω και να δείχνω τις δεξιότητές μου στην ανάπτυξη λογισμικού, να πειραματίζομαι, να μαθαίνω και να παίρνω πρωτοβουλίες. Η επαγγελματική μου εμπειρία μού έχει δείξει ότι η διάθεση για μάθηση και η πρωτοβουλία εκτιμώνται.",
      "Η πρόσβαση είναι δωρεάν. Η δημοσίευση έχει έξοδα υποδομής και εργαλείων ανάπτυξης και έρευνας και απαιτεί προσωπικό χρόνο για τον οποίο δεν αμείβομαι. Χρησιμοποιώ και εργαλεία επί πληρωμή, ανάμεσά τους εργαλεία τεχνητής νοημοσύνης. Κάποιες συνδρομές είναι προαιρετικές ή χρησιμοποιούνται σε περισσότερα έργα. Ο στατικός ιστότοπος, όπως έχει δημοσιευτεί, μπορεί να λειτουργεί χωρίς αυτές. Τα αποτελέσματα των εργαλείων δεν αποτελούν από μόνα τους τεκμήρια και δεν υποκαθιστούν τις πηγές, τον έλεγχο από άνθρωπο ή τη γνώμη ενός ειδικού.",
      "Η προσωπική και επαγγελματική αξία που έχει για μένα το έργο μού επιτρέπει να προσφέρω δωρεάν πρόσβαση στον κατάλογο. Η συντήρησή του εξαρτάται από τους διαθέσιμους πόρους.",
    ],
  },
  hr: {
    personalTitle: "Tko stoji iza projekta",
    freeTitle: "Zašto je pristup besplatan",
    personal: [
      "Zovem se José Antonio Cano Trigueros i radim kao programer. Dio mojeg rada u tehnologiji odvija se u okruženju koje povezuje poljoprivrednike i njihove proizvode s potrošačima. FisheriesSuccession je moj osobni projekt.",
    ],
    free: [
      "Izrada i održavanje imenika imaju i profesionalnu vrijednost za mene. To je javni portfelj u kojem mogu primijeniti i pokazati svoje programerske vještine, isprobavati ideje, učiti i preuzimati inicijativu. Radno iskustvo pokazalo mi je da se spremnost na učenje i inicijativa cijene.",
      "Pristup je besplatan, a objava podrazumijeva troškove infrastrukture i alata za razvoj i istraživanje te neplaćeni rad u slobodno vrijeme. Koristim i alate koji se plaćaju, uključujući umjetnu inteligenciju. Neke pretplate nisu nužne ili ih koristim za više projekata. Objavljeno statičko web-mjesto može raditi i bez njih. Rezultati koje daju alati sami po sebi nisu dokaz i ne zamjenjuju izvore, ljudsku provjeru ni mišljenje stručnjaka.",
      "Osobna i profesionalna vrijednost projekta omogućuje mi da ponudim besplatan pristup imeniku. Održavanje ovisi o raspoloživim resursima.",
    ],
  },
} as const satisfies Record<Language, FounderStory>;
