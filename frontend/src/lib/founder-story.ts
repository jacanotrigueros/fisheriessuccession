/**
 * Who keeps FisheriesSuccession, why succession matters, where the project comes from, what keeping it
 * costs and why reading it is free, in the founder's own words.
 */
import type { Language } from "./language.ts";

type FounderStory = {
  personalTitle: string;
  freeTitle: string;
  whyTitle: string;
  originTitle: string;
  costsTitle: string;
  personal: readonly string[];
  free: readonly string[];
  why: readonly string[];
  origin: readonly string[];
  costs: readonly string[];
};

export const founderStory = {
  en: {
    personalTitle: "The person behind the project",
    freeTitle: "Why access is free",
    personal: [
      "I am José Antonio Cano Trigueros, a software developer. My professional work is in technology, including an environment that connects farmers’ products with consumers. FisheriesSuccession is a personal project.",
      "I have no connection with fishing.",
    ],
    whyTitle: "Why succession in fishing matters",
    why: [
      "Generational renewal is not only a farming problem but one for the whole primary sector. When nobody carries on an activity, what its practitioners know can be lost too. In fishing and aquaculture, taking over may also involve vessels, licences, fishing rights or concessions, each with its own procedures.",
    ],
    originTitle: "How it started",
    origin: [
      "FisheriesSuccession is the natural continuation of FarmSuccession. In its first weeks, FarmSuccession received visits, appeared in search engines and came to be cited as a source in artificial intelligence answers. That encouraged me to apply the same method to professional fishing and aquaculture. It does not broker or process anything; it helps you find whom to turn to.",
    ],
    costsTitle: "What it costs to maintain",
    costs: [
      "The expensive part of this directory is not the website but the data: discovering each resource, checking it against its source and, where its terms require it, obtaining permission before publishing it. Without that permission, it is not published.",
      "The directory has more than 60 records, with resources from 12 countries and the European framework, and hundreds of verbatim quotes.",
      "Once that work is done, the infrastructure is simple: a static website generated from the data and hosted on GitHub Pages, at no cost while the repository is public. The fisheriessuccession.eu domain and its DNS are with OVH, and renewing the domain is a recurring expense.",
    ],
    free: [
      "Building and maintaining the directory also has professional value for me. It is a real public portfolio where I can apply and demonstrate software skills, experiment, learn and show initiative. In my own career, I have found that a willingness to learn and take initiative is valued. This project gives that effort a practical purpose.",
      "Free access does not mean there are no costs. I put in unpaid personal time. I use some paid tools, including AI, to make better use of my spare time. Some subscriptions are optional or shared with other projects; I do not intend to keep all of them indefinitely. The published static site can keep working without those development subscriptions. I use software and AI tools to assist research and maintenance. Their output is not evidence by itself and does not replace original sources, human review or specialist judgement.",
      "For now, the personal and professional value I get from the project allows me to offer the directory free of charge. That explains the present choice; it is not a promise of free access forever or a guarantee of future maintenance.",
    ],
  },
  es: {
    personalTitle: "Quién está detrás",
    freeTitle: "Por qué el acceso es gratuito",
    personal: [
      "Soy José Antonio Cano Trigueros, informático y desarrollador de software. Trabajo profesionalmente en tecnología, también en un entorno que conecta los productos de los agricultores con los consumidores. FisheriesSuccession es un proyecto personal.",
      "No tengo ningún vínculo con la pesca.",
    ],
    whyTitle: "Por qué importa el relevo en la pesca",
    why: [
      "El relevo generacional no es solo un problema del campo, sino de todo el sector primario. Cuando nadie continúa una actividad, también puede perderse lo que sabe quien la ejerce. En la pesca y la acuicultura, además, tomar el relevo puede implicar barcos, licencias, derechos de pesca o concesiones, cada uno con sus trámites.",
    ],
    originTitle: "Cómo nació",
    origin: [
      "FisheriesSuccession es la continuación natural de FarmSuccession. En sus primeras semanas, FarmSuccession recibió visitas, apareció en buscadores y llegó a citarse como fuente en respuestas de inteligencia artificial. Eso me animó a aplicar el mismo método a la pesca y la acuicultura profesionales. No intermedia ni tramita nada; ayuda a encontrar a quién acudir.",
    ],
    costsTitle: "Qué cuesta mantenerlo",
    costs: [
      "Lo caro de este directorio no es la web, sino el dato: descubrir cada recurso, comprobarlo en su fuente y, cuando sus condiciones lo exigen, obtener autorización antes de publicarlo. Si no la tengo, no se publica.",
      "El directorio supera las 60 fichas, con recursos de 12 países y del marco europeo, y cientos de citas textuales.",
      "Hecho ese trabajo, la infraestructura es sencilla: una web estática generada a partir de los datos y alojada en GitHub Pages, sin coste mientras el repositorio sea público. El dominio fisheriessuccession.eu y su DNS están en OVH, y la renovación del dominio es un gasto recurrente.",
    ],
    free: [
      "Crear y mantener el directorio también tiene valor profesional para mí. Es un portfolio público y real donde puedo aplicar y demostrar conocimientos de software, experimentar, aprender y mostrar iniciativa. A lo largo de mi carrera he comprobado personalmente que las ganas de aprender y la iniciativa se valoran. Este proyecto da una utilidad concreta a ese esfuerzo.",
      "La gratuidad no significa ausencia de costes: dedico horas de trabajo personal no remunerado. Utilizo algunas herramientas de pago, incluida inteligencia artificial, para aprovechar mejor mi tiempo libre. Algunas suscripciones son opcionales o compartidas con otros proyectos; no pretendo mantenerlas todas indefinidamente. La web estática publicada puede seguir funcionando sin esas suscripciones de desarrollo. Utilizo software e inteligencia artificial para apoyar la investigación y el mantenimiento. Sus resultados no son evidencia por sí solos ni sustituyen a las fuentes originales, la revisión humana o el criterio especializado.",
      "Por ahora, el valor personal y profesional que obtengo del proyecto me permite ofrecer gratuitamente el directorio. Es la explicación de una decisión actual, no una promesa de gratuidad perpetua ni una garantía de mantenimiento futuro.",
    ],
  },
  pt: {
    personalTitle: "Quem está por detrás do projeto",
    freeTitle: "Porque o acesso é gratuito",
    personal: [
      "Sou José Antonio Cano Trigueros, programador de software. Trabalho profissionalmente em tecnologia, também num contexto que aproxima os produtos dos agricultores dos consumidores. O FisheriesSuccession é um projeto pessoal.",
      "Não tenho qualquer ligação à pesca.",
    ],
    whyTitle: "Porque importa a renovação na pesca",
    why: [
      "A renovação geracional não é apenas um problema da agricultura, mas de todo o setor primário. Quando ninguém continua uma atividade, também se pode perder o saber de quem a exerce. Na pesca e na aquicultura, assumir a atividade pode ainda implicar embarcações, licenças, direitos de pesca ou concessões, cada um com os seus trâmites.",
    ],
    originTitle: "Como nasceu",
    origin: [
      "O FisheriesSuccession é a continuação natural do FarmSuccession. Nas primeiras semanas, o FarmSuccession recebeu visitas, apareceu nos motores de busca e chegou a ser citado como fonte em respostas de inteligência artificial. Isso animou-me a aplicar o mesmo método à pesca e à aquicultura profissionais. Não intermedeia nem trata processos; ajuda a encontrar a quem recorrer.",
    ],
    costsTitle: "Quanto custa mantê-lo",
    costs: [
      "A parte cara deste diretório não é o site, mas os dados: descobrir cada recurso, verificá-lo na fonte e, quando as suas condições o exigem, obter autorização antes de o publicar. Sem essa autorização, não é publicado.",
      "O diretório ultrapassa as 60 fichas, com recursos de 12 países e do quadro europeu, e centenas de citações textuais.",
      "Feito esse trabalho, a infraestrutura é simples: um site estático gerado a partir dos dados e alojado no GitHub Pages, sem custos enquanto o repositório for público. O domínio fisheriessuccession.eu e o respetivo DNS estão na OVH, e a renovação do domínio é uma despesa recorrente.",
    ],
    free: [
      "Criar e manter o diretório também tem valor profissional para mim. É um portefólio público e real onde posso aplicar e demonstrar conhecimentos de software, experimentar, aprender e mostrar iniciativa. Ao longo da minha carreira constatei pessoalmente que a vontade de aprender e a iniciativa são valorizadas. Este projeto dá uma utilidade concreta a esse esforço.",
      "A gratuitidade não significa ausência de custos. Dedico-lhe horas de trabalho pessoal não remunerado. Utilizo algumas ferramentas pagas, incluindo IA, para aproveitar melhor o tempo livre. Algumas subscrições são opcionais ou partilhadas com outros projetos; não pretendo mantê-las todas indefinidamente. O site estático publicado pode continuar a funcionar sem essas subscrições de desenvolvimento. Utilizo software e IA para apoiar a pesquisa e a manutenção. Os seus resultados não são provas por si só e não substituem fontes originais, revisão humana ou avaliação especializada.",
      "Por agora, o valor pessoal e profissional que retiro do projeto permite-me oferecer gratuitamente o diretório. É a explicação de uma escolha atual, não uma promessa de gratuitidade perpétua nem uma garantia de manutenção futura.",
    ],
  },
  it: {
    personalTitle: "Chi c’è dietro al progetto",
    freeTitle: "Perché l’accesso è gratuito",
    personal: [
      "Sono José Antonio Cano Trigueros, sviluppatore software. Lavoro professionalmente nella tecnologia, anche in un contesto che avvicina i prodotti degli agricoltori ai consumatori. FisheriesSuccession è un progetto personale.",
      "Non ho alcun legame con la pesca.",
    ],
    whyTitle: "Perché conta il ricambio nella pesca",
    why: [
      "Il ricambio generazionale non è solo un problema dell’agricoltura, ma di tutto il settore primario. Quando nessuno continua un’attività, può andare perso anche il sapere di chi la svolge. Nella pesca e nell’acquacoltura, inoltre, subentrare può riguardare imbarcazioni, licenze, diritti di pesca o concessioni, ognuno con le sue procedure.",
    ],
    originTitle: "Come è nato",
    origin: [
      "FisheriesSuccession è la continuazione naturale di FarmSuccession. Nelle prime settimane, FarmSuccession ha ricevuto visite, è comparso nei motori di ricerca ed è arrivato a essere citato come fonte nelle risposte dell’intelligenza artificiale. Questo mi ha spinto ad applicare lo stesso metodo alla pesca e all’acquacoltura professionali. Non fa da intermediario né gestisce pratiche; aiuta a trovare a chi rivolgersi.",
    ],
    costsTitle: "Quanto costa mantenerlo",
    costs: [
      "La parte costosa di questo repertorio non è il sito, ma il dato: scoprire ogni risorsa, verificarla alla fonte e, quando le sue condizioni lo richiedono, ottenere un’autorizzazione prima di pubblicarla. Senza autorizzazione, non viene pubblicata.",
      "Il repertorio supera le 60 schede, con risorse di 12 paesi e del quadro europeo, e centinaia di citazioni testuali.",
      "Fatto questo lavoro, l’infrastruttura è semplice: un sito statico generato dai dati e ospitato su GitHub Pages, senza costi finché il repository è pubblico. Il dominio fisheriessuccession.eu e il suo DNS sono presso OVH, e il rinnovo del dominio è una spesa ricorrente.",
    ],
    free: [
      "Creare e mantenere il repertorio ha anche un valore professionale per me. È un portfolio pubblico e concreto in cui posso applicare e dimostrare competenze software, sperimentare, imparare e mostrare iniziativa. Nella mia carriera ho constatato personalmente che la voglia di imparare e l’iniziativa sono apprezzate. Questo progetto dà uno scopo pratico a quell’impegno.",
      "La gratuità non significa assenza di costi. Vi dedico ore di lavoro personale non retribuito. Uso anche strumenti a pagamento, compresa l’IA, per impiegare meglio il tempo libero. Alcuni abbonamenti sono facoltativi o condivisi con altri progetti; non intendo mantenerli tutti indefinitamente. Il sito statico pubblicato può continuare a funzionare senza quegli abbonamenti di sviluppo. Uso software e IA per supportare la ricerca e la manutenzione. I loro risultati non costituiscono prove da soli e non sostituiscono fonti originali, revisione umana o giudizio specialistico.",
      "Per ora, il valore personale e professionale che ricavo dal progetto mi permette di offrire gratuitamente il repertorio. È la spiegazione di una scelta attuale, non una promessa di gratuità perpetua o una garanzia di manutenzione futura.",
    ],
  },
  nl: {
    personalTitle: "Wie achter het project staat",
    freeTitle: "Waarom de toegang gratis is",
    personal: [
      "Ik ben José Antonio Cano Trigueros, softwareontwikkelaar. Ik werk beroepsmatig in de technologie, ook in een omgeving die landbouwproducten dichter bij consumenten brengt. FisheriesSuccession is een persoonlijk project.",
      "Ik heb geen enkele band met de visserij.",
    ],
    whyTitle: "Waarom opvolging in de visserij telt",
    why: [
      "Generatievernieuwing is niet alleen een probleem van de landbouw, maar van de hele primaire sector. Als niemand een activiteit voortzet, kan ook de kennis verloren gaan van wie haar uitoefent. In visserij en aquacultuur kan overnemen bovendien gaan om vaartuigen, vergunningen, visrechten of concessies, elk met eigen procedures.",
    ],
    originTitle: "Hoe het begon",
    origin: [
      "FisheriesSuccession is het natuurlijke vervolg op FarmSuccession. In de eerste weken kreeg FarmSuccession bezoekers, verscheen het in zoekmachines en werd het zelfs als bron genoemd in antwoorden van kunstmatige intelligentie. Dat moedigde mij aan dezelfde methode toe te passen op de beroepsvisserij en aquacultuur. Het bemiddelt niet en behandelt niets; het helpt u te vinden bij wie u terechtkunt.",
    ],
    costsTitle: "Wat het onderhoud kost",
    costs: [
      "Het dure deel van deze gids is niet de website maar de data: elke bron vinden, controleren bij de oorsprong en, wanneer de voorwaarden dat vereisen, toestemming krijgen vóór publicatie. Zonder die toestemming wordt er niet gepubliceerd.",
      "De gids telt meer dan 60 vermeldingen, met bronnen uit 12 landen en het Europese kader, en honderden letterlijke citaten.",
      "Als dat werk gedaan is, is de infrastructuur eenvoudig: een statische website die uit de data wordt opgebouwd en op GitHub Pages staat, zonder kosten zolang de repository openbaar is. Het domein fisheriessuccession.eu en de DNS ervan staan bij OVH, en de verlenging van het domein is een terugkerende uitgave.",
    ],
    free: [
      "De gids bouwen en onderhouden heeft voor mij ook professionele waarde. Het is een echt, openbaar portfolio waarin ik softwarekennis kan toepassen en laten zien, kan experimenteren, leren en initiatief tonen. In mijn loopbaan heb ik zelf ervaren dat leergierigheid en initiatief worden gewaardeerd. Dit project geeft die inspanning een praktisch doel.",
      "Gratis toegang betekent niet dat er geen kosten zijn. Ik steek er onbetaalde eigen tijd in. Ik gebruik ook betaalde hulpmiddelen, waaronder AI, om mijn vrije tijd beter te benutten. Sommige abonnementen zijn optioneel of worden voor meerdere projecten gebruikt; ik wil ze niet allemaal onbeperkt aanhouden. De gepubliceerde statische website kan zonder die ontwikkelabonnementen blijven werken. Ik gebruik software en AI om onderzoek en onderhoud te ondersteunen. De resultaten zijn op zichzelf geen bewijs en vervangen geen oorspronkelijke bronnen, menselijke beoordeling of deskundig oordeel.",
      "Voorlopig stelt de persoonlijke en professionele waarde van het project mij in staat de gids gratis aan te bieden. Dat verklaart de huidige keuze; het is geen belofte van eeuwig gratis toegang of een garantie voor toekomstig onderhoud.",
    ],
  },
  de: {
    personalTitle: "Wer hinter dem Projekt steht",
    freeTitle: "Warum der Zugang kostenlos ist",
    personal: [
      "Ich bin José Antonio Cano Trigueros und arbeite als Softwareentwickler. Beruflich bin ich in der Technologie tätig, auch in einem Umfeld, das landwirtschaftliche Erzeugnisse mit Verbrauchern zusammenbringt. FisheriesSuccession ist mein persönliches Projekt.",
      "Ich habe keinerlei Verbindung zur Fischerei.",
    ],
    whyTitle: "Warum die Nachfolge in der Fischerei zählt",
    why: [
      "Der Generationswechsel ist nicht nur ein Problem der Landwirtschaft, sondern des gesamten Primärsektors. Führt niemand eine Tätigkeit fort, kann auch das Wissen der Menschen verloren gehen, die sie ausüben. In Fischerei und Aquakultur kann eine Übernahme zudem Schiffe, Lizenzen, Fischereirechte oder Konzessionen betreffen, jeweils mit eigenen Verfahren.",
    ],
    originTitle: "Wie es entstand",
    origin: [
      "FisheriesSuccession ist die natürliche Fortsetzung von FarmSuccession. In den ersten Wochen erhielt FarmSuccession Besuche, erschien in Suchmaschinen und wurde sogar in Antworten künstlicher Intelligenz als Quelle genannt. Das hat mich ermutigt, dieselbe Methode auf die Berufsfischerei und die Aquakultur anzuwenden. Es vermittelt nicht und bearbeitet keine Anträge; es hilft, die richtige Stelle zu finden.",
    ],
    costsTitle: "Was die Pflege kostet",
    costs: [
      "Teuer an diesem Verzeichnis ist nicht die Website, sondern die Daten: jedes Angebot finden, an der Quelle prüfen und, wo deren Bedingungen es verlangen, vor der Veröffentlichung eine Genehmigung einholen. Ohne diese Genehmigung wird nichts veröffentlicht.",
      "Das Verzeichnis umfasst mehr als 60 Einträge mit Angeboten aus 12 Ländern und dem europäischen Rahmen sowie Hunderte wörtliche Zitate.",
      "Ist diese Arbeit getan, ist die Infrastruktur einfach: eine aus den Daten erzeugte statische Website auf GitHub Pages, kostenlos, solange das Repository öffentlich ist. Die Domain fisheriessuccession.eu und ihr DNS liegen bei OVH; die Verlängerung der Domain ist eine wiederkehrende Ausgabe.",
    ],
    free: [
      "Das Verzeichnis aufzubauen und zu pflegen hat für mich auch beruflichen Wert. Es ist ein reales, öffentliches Portfolio, an dem ich Softwarekenntnisse anwenden und zeigen, Neues ausprobieren, lernen und Eigeninitiative beweisen kann. In meinem Berufsleben habe ich persönlich erlebt, dass Lernbereitschaft und Initiative geschätzt werden. Dieses Projekt gibt dem Aufwand einen praktischen Nutzen.",
      "Kostenloser Zugang bedeutet nicht, dass keine Kosten entstehen. Ich investiere unbezahlte persönliche Arbeitszeit. Ich nutze auch kostenpflichtige Werkzeuge, darunter KI, um meine Freizeit besser einzusetzen. Manche Abonnements sind optional oder werden für mehrere Projekte genutzt; ich möchte sie nicht alle dauerhaft behalten. Die veröffentlichte statische Website kann ohne diese Entwicklungsabonnements weiterlaufen. Ich nutze Software und KI zur Unterstützung von Recherche und Pflege. Ihre Ergebnisse sind für sich genommen keine Belege und ersetzen weder Originalquellen noch menschliche Durchsicht oder fachliches Urteil.",
      "Der persönliche und berufliche Wert erlaubt es mir derzeit, das Verzeichnis kostenlos anzubieten. Das erklärt die heutige Entscheidung, ist aber weder ein Versprechen dauerhaft kostenlosen Zugangs noch eine Garantie künftiger Pflege.",
    ],
  },
  fr: {
    personalTitle: "Qui porte ce projet",
    freeTitle: "Pourquoi l’accès est gratuit",
    personal: [
      "Je m’appelle José Antonio Cano Trigueros et je suis développeur logiciel. Je travaille dans la technologie, notamment dans un environnement qui rapproche les produits des agriculteurs des consommateurs. FisheriesSuccession est un projet personnel.",
      "Je n’ai aucun lien avec la pêche.",
    ],
    whyTitle: "Pourquoi la relève compte dans la pêche",
    why: [
      "Le renouvellement des générations n’est pas seulement un problème agricole, mais celui de tout le secteur primaire. Quand personne ne poursuit une activité, le savoir de ceux qui l’exercent peut aussi se perdre. Dans la pêche et l’aquaculture, reprendre peut en outre concerner des navires, des licences, des droits de pêche ou des concessions, chacun avec ses démarches.",
    ],
    originTitle: "Comment il est né",
    origin: [
      "FisheriesSuccession est la suite naturelle de FarmSuccession. Dans ses premières semaines, FarmSuccession a reçu des visites, est apparu dans les moteurs de recherche et a même été cité comme source dans des réponses d’intelligence artificielle. Cela m’a encouragé à appliquer la même méthode à la pêche et à l’aquaculture professionnelles. Il ne joue pas les intermédiaires et ne traite aucun dossier ; il aide à trouver à qui s’adresser.",
    ],
    costsTitle: "Ce que coûte sa maintenance",
    costs: [
      "La partie coûteuse de cet annuaire n’est pas le site, mais la donnée : découvrir chaque ressource, la vérifier à la source et, lorsque ses conditions l’exigent, obtenir une autorisation avant de la publier. Sans cette autorisation, elle n’est pas publiée.",
      "L’annuaire compte plus de 60 fiches, avec des ressources de 12 pays et du cadre européen, et des centaines de citations textuelles.",
      "Une fois ce travail fait, l’infrastructure est simple : un site statique généré à partir des données et hébergé sur GitHub Pages, sans frais tant que le dépôt est public. Le domaine fisheriessuccession.eu et son DNS sont chez OVH, et le renouvellement du domaine est une dépense récurrente.",
    ],
    free: [
      "Créer et maintenir cet annuaire a aussi une valeur professionnelle pour moi. C’est un portfolio public et concret où je peux appliquer et montrer mes compétences en développement, expérimenter, apprendre et faire preuve d’initiative. Dans mon parcours, j’ai personnellement constaté que l’envie d’apprendre et l’initiative étaient appréciées. Ce projet donne une utilité concrète à cet effort.",
      "La gratuité ne signifie pas l’absence de coûts. J’y consacre du temps personnel non rémunéré. J’utilise certains outils payants, dont l’IA, pour mieux employer mon temps libre. Certains abonnements sont facultatifs ou partagés avec d’autres projets et je ne compte pas tous les conserver indéfiniment. Le site statique publié peut continuer à fonctionner sans ces abonnements de développement. J’utilise des logiciels et l’IA pour soutenir la recherche et la maintenance. Leurs résultats ne constituent pas des preuves à eux seuls et ne remplacent ni les sources originales, ni la relecture humaine, ni le jugement spécialisé.",
      "Pour le moment, la valeur personnelle et professionnelle que j’en retire me permet de proposer l’annuaire gratuitement. Cela explique un choix actuel, sans promettre une gratuité perpétuelle ni garantir une maintenance future.",
    ],
  },
  pl: {
    personalTitle: "Kto stoi za projektem",
    freeTitle: "Dlaczego dostęp jest bezpłatny",
    personal: [
      "Nazywam się José Antonio Cano Trigueros i pracuję jako programista. W ramach pracy w branży technologicznej mam do czynienia z rozwiązaniami, dzięki którym produkty rolników trafiają do konsumentów. FisheriesSuccession to mój osobisty projekt.",
      "Nie mam żadnych związków z rybołówstwem.",
    ],
    whyTitle: "Dlaczego następstwo w rybołówstwie ma znaczenie",
    why: [
      "Zmiana pokoleniowa to problem nie tylko rolnictwa, lecz całego sektora pierwotnego. Gdy nikt nie kontynuuje działalności, może przepaść także wiedza osób, które ją prowadzą. W rybołówstwie i akwakulturze przejęcie może ponadto dotyczyć statków, licencji, praw połowowych lub koncesji, a każda z tych rzeczy ma własne procedury.",
    ],
    originTitle: "Jak powstał",
    origin: [
      "FisheriesSuccession to naturalna kontynuacja FarmSuccession. W pierwszych tygodniach FarmSuccession miał odwiedzających, pojawiał się w wyszukiwarkach, a nawet był cytowany jako źródło w odpowiedziach sztucznej inteligencji. To zachęciło mnie do zastosowania tej samej metody w zawodowym rybołówstwie i akwakulturze. Katalog nie pośredniczy i nie prowadzi spraw; pomaga znaleźć właściwe miejsce, do którego się zwrócić.",
    ],
    costsTitle: "Ile kosztuje utrzymanie",
    costs: [
      "Kosztowną częścią tego katalogu nie jest strona, lecz dane: odnalezienie każdego zasobu, sprawdzenie go u źródła i, gdy wymagają tego jego warunki, uzyskanie zgody przed publikacją. Bez tej zgody zasób nie jest publikowany.",
      "Katalog liczy ponad 60 wpisów, z zasobami z 12 krajów i ram europejskich, oraz setki dosłownych cytatów.",
      "Po wykonaniu tej pracy infrastruktura jest prosta: statyczna strona generowana z danych i utrzymywana na GitHub Pages, bez opłat, dopóki repozytorium jest publiczne. Domena fisheriessuccession.eu i jej DNS są w OVH, a odnowienie domeny to powtarzający się wydatek.",
    ],
    free: [
      "Tworzenie i prowadzenie katalogu ma dla mnie również wartość zawodową. To publiczne portfolio, w którym mogę wykorzystywać i pokazywać swoje umiejętności programistyczne, eksperymentować, uczyć się i wychodzić z inicjatywą. Doświadczenie zawodowe pokazało mi, że chęć do nauki i inicjatywa są cenione.",
      "Dostęp jest bezpłatny, ale projekt wymaga mojego własnego, nieopłaconego czasu. Korzystam również z płatnych narzędzi, w tym ze sztucznej inteligencji. Część abonamentów jest opcjonalna lub służy kilku projektom. Opublikowana statyczna strona może działać bez nich. Wyniki narzędzi same w sobie nie stanowią dowodów i nie zastępują źródeł, sprawdzenia przez człowieka ani opinii specjalisty.",
      "Osobista i zawodowa wartość projektu pozwala mi udostępniać katalog bezpłatnie. Jego dalsze utrzymanie zależy od dostępnych środków.",
    ],
  },
  fi: {
    personalTitle: "Hankkeen takana oleva ihminen",
    freeTitle: "Miksi käyttö on maksutonta",
    personal: [
      "Olen José Antonio Cano Trigueros, ohjelmistokehittäjä. Työskentelen teknologian parissa, muun muassa ympäristössä, joka yhdistää viljelijöiden tuotteet kuluttajiin. FisheriesSuccession on henkilökohtainen hankkeeni.",
      "Minulla ei ole mitään sidettä kalastukseen.",
    ],
    whyTitle: "Miksi jatkajuus kalastuksessa on tärkeää",
    why: [
      "Sukupolvenvaihdos ei ole vain maatalouden vaan koko alkutuotannon ongelma. Kun kukaan ei jatka toimintaa, myös sitä harjoittavien osaaminen voi kadota. Kalastuksessa ja vesiviljelyssä toiminnan jatkaminen voi lisäksi koskea aluksia, lupia, kalastusoikeuksia tai toimilupia, joilla kullakin on omat menettelynsä.",
    ],
    originTitle: "Miten se syntyi",
    origin: [
      "FisheriesSuccession on FarmSuccessionin luonteva jatko. Ensimmäisinä viikkoinaan FarmSuccession sai kävijöitä, näkyi hakukoneissa ja mainittiin jopa lähteenä tekoälyn vastauksissa. Se kannusti minua soveltamaan samaa menetelmää ammattikalastukseen ja vesiviljelyyn. Hakemisto ei välitä eikä käsittele mitään; se auttaa löytämään, kenen puoleen kääntyä.",
    ],
    costsTitle: "Mitä ylläpito maksaa",
    costs: [
      "Tässä hakemistossa kallista ei ole sivusto vaan tieto: jokaisen resurssin löytäminen, tarkistaminen lähteestä ja, kun lähteen ehdot sitä edellyttävät, luvan hankkiminen ennen julkaisemista. Ilman lupaa sitä ei julkaista.",
      "Hakemistossa on yli 60 tietuetta, resursseja 12 maasta ja Euroopan tasolta sekä satoja sanatarkkoja lainauksia.",
      "Kun tämä työ on tehty, infrastruktuuri on yksinkertainen: tiedoista tuotettu staattinen sivusto GitHub Pages -palvelussa, maksutta niin kauan kuin tietovarasto on julkinen. Verkkotunnus fisheriessuccession.eu ja sen DNS ovat OVH:lla, ja verkkotunnuksen uusiminen on toistuva kulu.",
    ],
    free: [
      "Hakemiston rakentamisella ja ylläpidolla on minulle myös ammatillista arvoa. Se on todellinen julkinen portfolio, jossa voin soveltaa ja osoittaa ohjelmistotaitojani, kokeilla, oppia ja näyttää aloitteellisuutta. Omalla urallani olen huomannut, että halua oppia ja tarttua toimeen arvostetaan. Tämä hanke antaa tälle työlle käytännön tarkoituksen.",
      "Maksuton käyttö ei tarkoita, ettei kustannuksia olisi. Käytän hankkeeseen palkatonta vapaa-aikaani. Käytän joitakin maksullisia työkaluja, myös tekoälyä, hyödyntääkseni vapaa-aikani paremmin. Osa tilauksista on valinnaisia tai jaettuja muiden hankkeiden kanssa; en aio pitää niitä kaikkia loputtomiin. Julkaistu staattinen sivusto voi toimia ilman näitä kehitystilauksia. Käytän ohjelmistoja ja tekoälytyökaluja tutkimuksen ja ylläpidon apuna. Niiden tuotos ei itsessään ole näyttöä eikä korvaa alkuperäisiä lähteitä, ihmisen tekemää tarkistusta tai asiantuntijan arviota.",
      "Toistaiseksi hankkeesta saamani henkilökohtainen ja ammatillinen arvo antaa minun tarjota hakemiston maksutta. Se selittää nykyisen valinnan; se ei ole lupaus ikuisesta maksuttomuudesta eikä takuu tulevasta ylläpidosta.",
    ],
  },
  el: {
    personalTitle: "Ποιος είναι πίσω από το έργο",
    freeTitle: "Γιατί η πρόσβαση είναι δωρεάν",
    personal: [
      "Είμαι ο José Antonio Cano Trigueros και εργάζομαι ως προγραμματιστής λογισμικού. Στο πλαίσιο της δουλειάς μου στην τεχνολογία, εργάζομαι και σε ένα περιβάλλον που συνδέει τα προϊόντα των αγροτών με τους καταναλωτές. Το FisheriesSuccession είναι προσωπικό μου έργο.",
      "Δεν έχω καμία σχέση με την αλιεία.",
    ],
    whyTitle: "Γιατί έχει σημασία η διαδοχή στην αλιεία",
    why: [
      "Η ανανέωση των γενεών δεν είναι πρόβλημα μόνο της γεωργίας, αλλά όλου του πρωτογενούς τομέα. Όταν κανείς δεν συνεχίζει μια δραστηριότητα, μπορεί να χαθεί και η γνώση όσων την ασκούν. Στην αλιεία και την υδατοκαλλιέργεια, η διαδοχή μπορεί επιπλέον να αφορά σκάφη, άδειες, αλιευτικά δικαιώματα ή παραχωρήσεις, με δικές τους διαδικασίες.",
    ],
    originTitle: "Πώς ξεκίνησε",
    origin: [
      "Το FisheriesSuccession είναι η φυσική συνέχεια του FarmSuccession. Τις πρώτες εβδομάδες το FarmSuccession δέχτηκε επισκέψεις, εμφανίστηκε σε μηχανές αναζήτησης και έφτασε να αναφέρεται ως πηγή σε απαντήσεις τεχνητής νοημοσύνης. Αυτό με ενθάρρυνε να εφαρμόσω την ίδια μέθοδο στην επαγγελματική αλιεία και την υδατοκαλλιέργεια. Δεν μεσολαβεί ούτε διεκπεραιώνει υποθέσεις· βοηθά να βρείτε πού να απευθυνθείτε.",
    ],
    costsTitle: "Τι κοστίζει η συντήρησή του",
    costs: [
      "Το ακριβό μέρος αυτού του καταλόγου δεν είναι ο ιστότοπος, αλλά τα δεδομένα: να εντοπιστεί κάθε πόρος, να ελεγχθεί στην πηγή του και, όταν το απαιτούν οι όροι της, να ληφθεί άδεια πριν από τη δημοσίευση. Χωρίς την άδεια, δεν δημοσιεύεται.",
      "Ο κατάλογος έχει περισσότερες από 60 καταχωρίσεις, με πόρους από 12 χώρες και το ευρωπαϊκό πλαίσιο, και εκατοντάδες αυτολεξεί αποσπάσματα.",
      "Αφού γίνει αυτή η δουλειά, η υποδομή είναι απλή: ένας στατικός ιστότοπος που παράγεται από τα δεδομένα και φιλοξενείται στο GitHub Pages, χωρίς κόστος όσο το αποθετήριο είναι δημόσιο. Το όνομα χώρου fisheriessuccession.eu και το DNS του βρίσκονται στην OVH, και η ανανέωσή του είναι επαναλαμβανόμενη δαπάνη.",
    ],
    free: [
      "Η δημιουργία και η συντήρηση του καταλόγου έχουν και επαγγελματική αξία για μένα. Είναι ένα δημόσιο δείγμα της δουλειάς μου, όπου μπορώ να εφαρμόζω και να δείχνω τις δεξιότητές μου στην ανάπτυξη λογισμικού, να πειραματίζομαι, να μαθαίνω και να παίρνω πρωτοβουλίες. Η επαγγελματική μου εμπειρία μού έχει δείξει ότι η διάθεση για μάθηση και η πρωτοβουλία εκτιμώνται.",
      "Η πρόσβαση είναι δωρεάν, αλλά το έργο απαιτεί προσωπικό χρόνο για τον οποίο δεν αμείβομαι. Χρησιμοποιώ και εργαλεία επί πληρωμή, ανάμεσά τους εργαλεία τεχνητής νοημοσύνης. Κάποιες συνδρομές είναι προαιρετικές ή χρησιμοποιούνται σε περισσότερα έργα. Ο στατικός ιστότοπος, όπως έχει δημοσιευτεί, μπορεί να λειτουργεί χωρίς αυτές. Τα αποτελέσματα των εργαλείων δεν αποτελούν από μόνα τους τεκμήρια και δεν υποκαθιστούν τις πηγές, τον έλεγχο από άνθρωπο ή τη γνώμη ενός ειδικού.",
      "Η προσωπική και επαγγελματική αξία που έχει για μένα το έργο μού επιτρέπει να προσφέρω δωρεάν πρόσβαση στον κατάλογο. Η συντήρησή του εξαρτάται από τους διαθέσιμους πόρους.",
    ],
  },
  hr: {
    personalTitle: "Tko stoji iza projekta",
    freeTitle: "Zašto je pristup besplatan",
    personal: [
      "Zovem se José Antonio Cano Trigueros i radim kao programer. Dio mojeg rada u tehnologiji odvija se u okruženju koje povezuje poljoprivrednike i njihove proizvode s potrošačima. FisheriesSuccession je moj osobni projekt.",
      "Nemam nikakve veze s ribarstvom.",
    ],
    whyTitle: "Zašto je važno nasljeđivanje u ribarstvu",
    why: [
      "Generacijska obnova nije problem samo poljoprivrede, nego cijelog primarnog sektora. Kad nitko ne nastavi djelatnost, može se izgubiti i znanje onih koji se njome bave. U ribarstvu i akvakulturi preuzimanje može uključivati i plovila, povlastice, ribolovna prava ili koncesije, svako sa svojim postupcima.",
    ],
    originTitle: "Kako je nastao",
    origin: [
      "FisheriesSuccession prirodni je nastavak projekta FarmSuccession. U prvim tjednima FarmSuccession imao je posjete, pojavljivao se u tražilicama i počeo se navoditi kao izvor u odgovorima umjetne inteligencije. To me potaknulo da istu metodu primijenim na gospodarski ribolov i akvakulturu. Imenik ne posreduje i ne obrađuje zahtjeve; pomaže pronaći kome se obratiti.",
    ],
    costsTitle: "Koliko košta održavanje",
    costs: [
      "Skupi dio ovog imenika nije web-mjesto, nego podaci: pronaći svaki resurs, provjeriti ga na izvoru i, kad to uvjeti izvora zahtijevaju, dobiti dopuštenje prije objave. Bez dopuštenja se ne objavljuje.",
      "Imenik ima više od 60 zapisa, s resursima iz 12 zemalja i europskog okvira, te stotine doslovnih navoda.",
      "Kad je taj posao obavljen, infrastruktura je jednostavna: statičko web-mjesto izrađeno iz podataka i smješteno na GitHub Pages, bez troška dok je repozitorij javan. Domena fisheriessuccession.eu i njezin DNS su kod OVH-a, a obnova domene ponavljajući je trošak.",
    ],
    free: [
      "Izrada i održavanje imenika imaju i profesionalnu vrijednost za mene. To je javni portfelj u kojem mogu primijeniti i pokazati svoje programerske vještine, isprobavati ideje, učiti i preuzimati inicijativu. Radno iskustvo pokazalo mi je da se spremnost na učenje i inicijativa cijene.",
      "Pristup je besplatan, ali projekt zahtijeva neplaćeni rad u slobodno vrijeme. Koristim i alate koji se plaćaju, uključujući umjetnu inteligenciju. Neke pretplate nisu nužne ili ih koristim za više projekata. Objavljeno statičko web-mjesto može raditi i bez njih. Rezultati koje daju alati sami po sebi nisu dokaz i ne zamjenjuju izvore, ljudsku provjeru ni mišljenje stručnjaka.",
      "Osobna i profesionalna vrijednost projekta omogućuje mi da ponudim besplatan pristup imeniku. Održavanje ovisi o raspoloživim resursima.",
    ],
  },
} as const satisfies Record<Language, FounderStory>;
