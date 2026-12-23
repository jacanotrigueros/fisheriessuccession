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
      "The directory has more than 160 records, with resources from {countries} countries and the European framework, and hundreds of verbatim quotes.",
      "Once that work is done, the infrastructure is simple: a static website generated from the data and hosted on GitHub Pages, at no cost while the repository is public. The fisheriessuccession.eu domain and its DNS are with OVH, and renewing the domain is a recurring expense. I paid for the OVH contact mailbox once. There’s no further charge for it as long as I keep the domain. I use Formspree’s free tier for the report form and GoatCounter’s free tier to count pageviews.",
    ],
    free: [
      "Building and maintaining the directory also has professional value for me. It is a real public portfolio where I can apply and demonstrate software skills, experiment, learn and show initiative. In my own career, I have found that a willingness to learn and take initiative is valued. This project gives that effort a practical purpose.",
      "Free access does not mean there are no costs. I put in unpaid personal time. I use some paid tools, including AI, to make better use of my spare time. Some subscriptions are optional or shared with other projects; I do not intend to keep all of them indefinitely. The published static site can keep working without those development subscriptions. I use software and AI tools to assist research and maintenance. Their output is not evidence by itself and does not replace original sources, human review or specialist judgement.",
      "The personal and professional value I get from the project allows me to offer the directory free of charge, and it will stay free. Giving permission to publish never costs an organisation anything. Future maintenance is not guaranteed.",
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
      "El directorio supera las 160 fichas, con recursos de {countries} países y del marco europeo, y cientos de citas textuales.",
      "Hecho ese trabajo, la infraestructura es sencilla: una web estática generada a partir de los datos y alojada en GitHub Pages, sin coste mientras el repositorio sea público. El dominio fisheriessuccession.eu y su DNS están en OVH, y la renovación del dominio es un gasto recurrente. Pagué una sola vez por el buzón de contacto en OVH. No hay más cargos por el buzón mientras mantenga el dominio. Uso el plan gratuito de Formspree para el formulario de avisos y el de GoatCounter para contar las páginas vistas.",
    ],
    free: [
      "Crear y mantener el directorio también tiene valor profesional para mí. Es un portfolio público y real donde puedo aplicar y demostrar conocimientos de software, experimentar, aprender y mostrar iniciativa. A lo largo de mi carrera he comprobado personalmente que las ganas de aprender y la iniciativa se valoran. Este proyecto da una utilidad concreta a ese esfuerzo.",
      "La gratuidad no significa ausencia de costes: dedico horas de trabajo personal no remunerado. Utilizo algunas herramientas de pago, incluida inteligencia artificial, para aprovechar mejor mi tiempo libre. Algunas suscripciones son opcionales o compartidas con otros proyectos; no pretendo mantenerlas todas indefinidamente. La web estática publicada puede seguir funcionando sin esas suscripciones de desarrollo. Utilizo software e inteligencia artificial para apoyar la investigación y el mantenimiento. Sus resultados no son evidencia por sí solos ni sustituyen a las fuentes originales, la revisión humana o el criterio especializado.",
      "El valor personal y profesional que obtengo del proyecto me permite ofrecer gratuitamente el directorio, y seguirá siendo gratuito. Dar permiso para publicar nunca cuesta nada a una organización. El mantenimiento futuro no está garantizado.",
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
      "O diretório ultrapassa as 160 fichas, com recursos de {countries} países e do quadro europeu, e centenas de citações textuais.",
      "Feito esse trabalho, a infraestrutura é simples: um site estático gerado a partir dos dados e alojado no GitHub Pages, sem custos enquanto o repositório for público. O domínio fisheriessuccession.eu e o respetivo DNS estão na OVH, e a renovação do domínio é uma despesa recorrente. Paguei uma única vez pela caixa de correio de contacto na OVH. Não haverá mais encargos pela caixa de correio enquanto eu mantiver o domínio. Uso o plano gratuito da Formspree para o formulário de comunicação de problemas e o da GoatCounter para contar as visualizações de páginas.",
    ],
    free: [
      "Criar e manter o diretório também tem valor profissional para mim. É um portefólio público e real onde posso aplicar e demonstrar conhecimentos de software, experimentar, aprender e mostrar iniciativa. Ao longo da minha carreira constatei pessoalmente que a vontade de aprender e a iniciativa são valorizadas. Este projeto dá uma utilidade concreta a esse esforço.",
      "A gratuitidade não significa ausência de custos. Dedico-lhe horas de trabalho pessoal não remunerado. Utilizo algumas ferramentas pagas, incluindo IA, para aproveitar melhor o tempo livre. Algumas subscrições são opcionais ou partilhadas com outros projetos; não pretendo mantê-las todas indefinidamente. O site estático publicado pode continuar a funcionar sem essas subscrições de desenvolvimento. Utilizo software e IA para apoiar a pesquisa e a manutenção. Os seus resultados não são provas por si só e não substituem fontes originais, revisão humana ou avaliação especializada.",
      "O valor pessoal e profissional que retiro do projeto permite-me disponibilizar o diretório gratuitamente. O diretório continuará a ser gratuito. Dar autorização para publicar nunca custa nada a uma organização. A manutenção futura não está garantida.",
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
      "Il repertorio supera le 160 schede, con risorse di {countries} paesi e del quadro europeo, e centinaia di citazioni testuali.",
      "Fatto questo lavoro, l’infrastruttura è semplice: un sito statico generato dai dati e ospitato su GitHub Pages, senza costi finché il repository è pubblico. Il dominio fisheriessuccession.eu e il suo DNS sono presso OVH, e il rinnovo del dominio è una spesa ricorrente. Ho pagato una sola volta la casella di posta di contatto presso OVH. Non ci sono altri costi per la casella finché mantengo il dominio. Uso il piano gratuito di Formspree per il modulo di segnalazione e quello di GoatCounter per contare le visualizzazioni delle pagine.",
    ],
    free: [
      "Creare e mantenere il repertorio ha anche un valore professionale per me. È un portfolio pubblico e concreto in cui posso applicare e dimostrare competenze software, sperimentare, imparare e mostrare iniziativa. Nella mia carriera ho constatato personalmente che la voglia di imparare e l’iniziativa sono apprezzate. Questo progetto dà uno scopo pratico a quell’impegno.",
      "La gratuità non significa assenza di costi. Vi dedico ore di lavoro personale non retribuito. Uso anche strumenti a pagamento, compresa l’IA, per impiegare meglio il tempo libero. Alcuni abbonamenti sono facoltativi o condivisi con altri progetti; non intendo mantenerli tutti indefinitamente. Il sito statico pubblicato può continuare a funzionare senza quegli abbonamenti di sviluppo. Uso software e IA per supportare la ricerca e la manutenzione. I loro risultati non costituiscono prove da soli e non sostituiscono fonti originali, revisione umana o giudizio specialistico.",
      "Il valore personale e professionale che ricavo dal progetto mi permette di offrire il repertorio gratuitamente. Il repertorio resterà gratuito. Autorizzare la pubblicazione non costa mai nulla a un’organizzazione. La manutenzione futura non è garantita.",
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
      "De gids telt meer dan 160 vermeldingen, met bronnen uit {countries} landen en het Europese kader, en honderden letterlijke citaten.",
      "Als dat werk gedaan is, is de infrastructuur eenvoudig: een statische website die uit de data wordt opgebouwd en op GitHub Pages staat, zonder kosten zolang de repository openbaar is. Het domein fisheriessuccession.eu en de DNS ervan staan bij OVH, en de verlenging van het domein is een terugkerende uitgave. Ik heb de contactmailbox bij OVH eenmalig betaald. Zolang ik het domein aanhoud, komen er voor de mailbox geen kosten bij. Ik gebruik het gratis abonnement van Formspree voor het meldformulier en dat van GoatCounter om paginaweergaven te tellen.",
    ],
    free: [
      "De gids bouwen en onderhouden heeft voor mij ook professionele waarde. Het is een echt, openbaar portfolio waarin ik softwarekennis kan toepassen en laten zien, kan experimenteren, leren en initiatief tonen. In mijn loopbaan heb ik zelf ervaren dat leergierigheid en initiatief worden gewaardeerd. Dit project geeft die inspanning een praktisch doel.",
      "Gratis toegang betekent niet dat er geen kosten zijn. Ik steek er onbetaalde eigen tijd in. Ik gebruik ook betaalde hulpmiddelen, waaronder AI, om mijn vrije tijd beter te benutten. Sommige abonnementen zijn optioneel of worden voor meerdere projecten gebruikt; ik wil ze niet allemaal onbeperkt aanhouden. De gepubliceerde statische website kan zonder die ontwikkelabonnementen blijven werken. Ik gebruik software en AI om onderzoek en onderhoud te ondersteunen. De resultaten zijn op zichzelf geen bewijs en vervangen geen oorspronkelijke bronnen, menselijke beoordeling of deskundig oordeel.",
      "De persoonlijke en professionele waarde die het project voor mij heeft, stelt me in staat de gids gratis aan te bieden. De gids blijft gratis. Toestemming geven voor publicatie kost een organisatie nooit iets. Toekomstig onderhoud is niet gegarandeerd.",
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
      "Das Verzeichnis umfasst mehr als 160 Einträge mit Angeboten aus {countries} Ländern und dem europäischen Rahmen sowie Hunderte wörtliche Zitate.",
      "Ist diese Arbeit getan, ist die Infrastruktur einfach: eine aus den Daten erzeugte statische Website auf GitHub Pages, kostenlos, solange das Repository öffentlich ist. Die Domain fisheriessuccession.eu und ihr DNS liegen bei OVH; die Verlängerung der Domain ist eine wiederkehrende Ausgabe. Das Kontaktpostfach bei OVH habe ich einmalig bezahlt. Solange ich die Domain behalte, fallen für das Postfach keine weiteren Gebühren an. Für das Meldeformular nutze ich den kostenlosen Tarif von Formspree und für die Zählung der Seitenaufrufe den von GoatCounter.",
    ],
    free: [
      "Das Verzeichnis aufzubauen und zu pflegen hat für mich auch beruflichen Wert. Es ist ein reales, öffentliches Portfolio, an dem ich Softwarekenntnisse anwenden und zeigen, Neues ausprobieren, lernen und Eigeninitiative beweisen kann. In meinem Berufsleben habe ich persönlich erlebt, dass Lernbereitschaft und Initiative geschätzt werden. Dieses Projekt gibt dem Aufwand einen praktischen Nutzen.",
      "Kostenloser Zugang bedeutet nicht, dass keine Kosten entstehen. Ich investiere unbezahlte persönliche Arbeitszeit. Ich nutze auch kostenpflichtige Werkzeuge, darunter KI, um meine Freizeit besser einzusetzen. Manche Abonnements sind optional oder werden für mehrere Projekte genutzt; ich möchte sie nicht alle dauerhaft behalten. Die veröffentlichte statische Website kann ohne diese Entwicklungsabonnements weiterlaufen. Ich nutze Software und KI zur Unterstützung von Recherche und Pflege. Ihre Ergebnisse sind für sich genommen keine Belege und ersetzen weder Originalquellen noch menschliche Durchsicht oder fachliches Urteil.",
      "Der persönliche und berufliche Nutzen, den ich aus dem Projekt ziehe, ermöglicht es mir, das Verzeichnis kostenlos anzubieten. Es bleibt kostenlos. Wenn eine Organisation die Veröffentlichung erlaubt, entstehen ihr dadurch keine Kosten. Die künftige Pflege ist nicht garantiert.",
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
      "L’annuaire compte plus de 160 fiches, avec des ressources de {countries} pays et du cadre européen, et des centaines de citations textuelles.",
      "Une fois ce travail fait, l’infrastructure est simple : un site statique généré à partir des données et hébergé sur GitHub Pages, sans frais tant que le dépôt est public. Le domaine fisheriessuccession.eu et son DNS sont chez OVH, et le renouvellement du domaine est une dépense récurrente. J’ai payé une seule fois la boîte mail de contact chez OVH. Il n’y a pas de frais supplémentaires pour cette boîte tant que je conserve le nom de domaine. J’utilise l’offre gratuite de Formspree pour le formulaire de signalement et celle de GoatCounter pour compter les pages vues.",
    ],
    free: [
      "Créer et maintenir cet annuaire a aussi une valeur professionnelle pour moi. C’est un portfolio public et concret où je peux appliquer et montrer mes compétences en développement, expérimenter, apprendre et faire preuve d’initiative. Dans mon parcours, j’ai personnellement constaté que l’envie d’apprendre et l’initiative étaient appréciées. Ce projet donne une utilité concrète à cet effort.",
      "La gratuité ne signifie pas l’absence de coûts. J’y consacre du temps personnel non rémunéré. J’utilise certains outils payants, dont l’IA, pour mieux employer mon temps libre. Certains abonnements sont facultatifs ou partagés avec d’autres projets et je ne compte pas tous les conserver indéfiniment. Le site statique publié peut continuer à fonctionner sans ces abonnements de développement. J’utilise des logiciels et l’IA pour soutenir la recherche et la maintenance. Leurs résultats ne constituent pas des preuves à eux seuls et ne remplacent ni les sources originales, ni la relecture humaine, ni le jugement spécialisé.",
      "Ce que le projet m’apporte sur les plans personnel et professionnel me permet de proposer l’annuaire gratuitement. Il restera gratuit. Autoriser la publication ne coûte jamais rien à un organisme. La maintenance future n’est pas garantie.",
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
      "Katalog liczy ponad 160 wpisów, z zasobami z {countries} krajów i ram europejskich, oraz setki dosłownych cytatów.",
      "Po wykonaniu tej pracy infrastruktura jest prosta: statyczna strona generowana z danych i utrzymywana na GitHub Pages, bez opłat, dopóki repozytorium jest publiczne. Domena fisheriessuccession.eu i jej DNS są w OVH, a odnowienie domeny to powtarzający się wydatek. Za skrzynkę kontaktową w OVH zapłaciłem raz. Dopóki utrzymuję domenę, nie ponoszę dodatkowych opłat za skrzynkę. Korzystam z bezpłatnego planu Formspree do obsługi formularza zgłoszeń i z bezpłatnego planu GoatCounter do zliczania odsłon.",
    ],
    free: [
      "Tworzenie i prowadzenie katalogu ma dla mnie również wartość zawodową. To publiczne portfolio, w którym mogę wykorzystywać i pokazywać swoje umiejętności programistyczne, eksperymentować, uczyć się i wychodzić z inicjatywą. Doświadczenie zawodowe pokazało mi, że chęć do nauki i inicjatywa są cenione.",
      "Dostęp jest bezpłatny, ale projekt wymaga mojego własnego, nieopłaconego czasu. Korzystam również z płatnych narzędzi, w tym ze sztucznej inteligencji. Część abonamentów jest opcjonalna lub służy kilku projektom. Opublikowana statyczna strona może działać bez nich. Wyniki narzędzi same w sobie nie stanowią dowodów i nie zastępują źródeł, sprawdzenia przez człowieka ani opinii specjalisty.",
      "Projekt daje mi korzyści osobiste i zawodowe, dzięki czemu mogę udostępniać katalog bezpłatnie. Katalog pozostanie bezpłatny. Zgoda na publikację nigdy nic nie kosztuje organizacji. Nie gwarantuję dalszego utrzymania katalogu.",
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
      "Hakemistossa on yli 160 tietuetta, resursseja {countries} maasta ja Euroopan tasolta sekä satoja sanatarkkoja lainauksia.",
      "Kun tämä työ on tehty, infrastruktuuri on yksinkertainen: tiedoista tuotettu staattinen sivusto GitHub Pages -palvelussa, maksutta niin kauan kuin tietovarasto on julkinen. Verkkotunnus fisheriessuccession.eu ja sen DNS ovat OVH:lla, ja verkkotunnuksen uusiminen on toistuva kulu. Maksoin OVH:n yhteyssähköpostista kertamaksun. Siitä ei tule lisäkuluja niin kauan kuin pidän verkkotunnuksen. Käytän ilmoituslomakkeeseen Formspreen maksutonta versiota ja sivunäyttöjen laskemiseen GoatCounterin maksutonta versiota.",
    ],
    free: [
      "Hakemiston rakentamisella ja ylläpidolla on minulle myös ammatillista arvoa. Se on todellinen julkinen portfolio, jossa voin soveltaa ja osoittaa ohjelmistotaitojani, kokeilla, oppia ja näyttää aloitteellisuutta. Omalla urallani olen huomannut, että halua oppia ja tarttua toimeen arvostetaan. Tämä hanke antaa tälle työlle käytännön tarkoituksen.",
      "Maksuton käyttö ei tarkoita, ettei kustannuksia olisi. Käytän hankkeeseen palkatonta vapaa-aikaani. Käytän joitakin maksullisia työkaluja, myös tekoälyä, hyödyntääkseni vapaa-aikani paremmin. Osa tilauksista on valinnaisia tai jaettuja muiden hankkeiden kanssa; en aio pitää niitä kaikkia loputtomiin. Julkaistu staattinen sivusto voi toimia ilman näitä kehitystilauksia. Käytän ohjelmistoja ja tekoälytyökaluja tutkimuksen ja ylläpidon apuna. Niiden tuotos ei itsessään ole näyttöä eikä korvaa alkuperäisiä lähteitä, ihmisen tekemää tarkistusta tai asiantuntijan arviota.",
      "Hanke hyödyttää minua sekä henkilökohtaisesti että ammatillisesti, joten voin tarjota hakemiston maksutta. Hakemisto pysyy maksuttomana. Julkaisuluvan antaminen ei koskaan maksa organisaatiolle mitään. Tulevaa ylläpitoa ei taata.",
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
      "Ο κατάλογος έχει περισσότερες από 160 καταχωρίσεις, με πόρους από {countries} χώρες και το ευρωπαϊκό πλαίσιο, και εκατοντάδες αυτολεξεί αποσπάσματα.",
      "Αφού γίνει αυτή η δουλειά, η υποδομή είναι απλή: ένας στατικός ιστότοπος που παράγεται από τα δεδομένα και φιλοξενείται στο GitHub Pages, χωρίς κόστος όσο το αποθετήριο είναι δημόσιο. Το όνομα χώρου fisheriessuccession.eu και το DNS του βρίσκονται στην OVH, και η ανανέωσή του είναι επαναλαμβανόμενη δαπάνη. Πλήρωσα μία φορά για το γραμματοκιβώτιο επικοινωνίας στην OVH. Δεν υπάρχει άλλη χρέωση για το γραμματοκιβώτιο όσο διατηρώ το όνομα χώρου. Χρησιμοποιώ το δωρεάν πακέτο της Formspree για τη φόρμα αναφοράς προβλημάτων και το αντίστοιχο πακέτο του GoatCounter για την καταμέτρηση των προβολών σελίδων.",
    ],
    free: [
      "Η δημιουργία και η συντήρηση του καταλόγου έχουν και επαγγελματική αξία για μένα. Είναι ένα δημόσιο δείγμα της δουλειάς μου, όπου μπορώ να εφαρμόζω και να δείχνω τις δεξιότητές μου στην ανάπτυξη λογισμικού, να πειραματίζομαι, να μαθαίνω και να παίρνω πρωτοβουλίες. Η επαγγελματική μου εμπειρία μού έχει δείξει ότι η διάθεση για μάθηση και η πρωτοβουλία εκτιμώνται.",
      "Η πρόσβαση είναι δωρεάν, αλλά το έργο απαιτεί προσωπικό χρόνο για τον οποίο δεν αμείβομαι. Χρησιμοποιώ και εργαλεία επί πληρωμή, ανάμεσά τους εργαλεία τεχνητής νοημοσύνης. Κάποιες συνδρομές είναι προαιρετικές ή χρησιμοποιούνται σε περισσότερα έργα. Ο στατικός ιστότοπος, όπως έχει δημοσιευτεί, μπορεί να λειτουργεί χωρίς αυτές. Τα αποτελέσματα των εργαλείων δεν αποτελούν από μόνα τους τεκμήρια και δεν υποκαθιστούν τις πηγές, τον έλεγχο από άνθρωπο ή τη γνώμη ενός ειδικού.",
      "Τα προσωπικά και επαγγελματικά οφέλη που μου προσφέρει το εγχείρημα μού επιτρέπουν να διαθέτω τον κατάλογο δωρεάν. Ο κατάλογος θα παραμείνει δωρεάν. Η άδεια δημοσίευσης δεν κοστίζει ποτέ τίποτα σε έναν φορέα. Η μελλοντική συντήρηση δεν είναι εγγυημένη.",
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
      "Imenik ima više od 160 zapisa, s resursima iz {countries} zemalja i europskog okvira, te stotine doslovnih navoda.",
      "Kad je taj posao obavljen, infrastruktura je jednostavna: statičko web-mjesto izrađeno iz podataka i smješteno na GitHub Pages, bez troška dok je repozitorij javan. Domena fisheriessuccession.eu i njezin DNS su kod OVH-a, a obnova domene ponavljajući je trošak. Pretinac e-pošte za kontakt kod OVH-a platio sam jednokratno. Za njega nema dodatnih troškova dok zadržavam domenu. Za obrazac za prijavu problema koristim besplatni paket Formspreeja, a za brojanje pregleda stranica besplatni paket GoatCountera.",
    ],
    free: [
      "Izrada i održavanje imenika imaju i profesionalnu vrijednost za mene. To je javni portfelj u kojem mogu primijeniti i pokazati svoje programerske vještine, isprobavati ideje, učiti i preuzimati inicijativu. Radno iskustvo pokazalo mi je da se spremnost na učenje i inicijativa cijene.",
      "Pristup je besplatan, ali projekt zahtijeva neplaćeni rad u slobodno vrijeme. Koristim i alate koji se plaćaju, uključujući umjetnu inteligenciju. Neke pretplate nisu nužne ili ih koristim za više projekata. Objavljeno statičko web-mjesto može raditi i bez njih. Rezultati koje daju alati sami po sebi nisu dokaz i ne zamjenjuju izvore, ljudsku provjeru ni mišljenje stručnjaka.",
      "Osobna i profesionalna korist koju imam od projekta omogućuje mi da imenik nudim besplatno. Imenik će ostati besplatan. Davanje dopuštenja za objavu organizaciju nikad ništa ne košta. Buduće održavanje nije zajamčeno.",
    ],
  },
  da: {
    personalTitle: "Personen bag projektet",
    freeTitle: "Hvorfor det er gratis",
    personal: [
      "Jeg hedder José Antonio Cano Trigueros og er softwareudvikler. Jeg arbejder professionelt med teknologi, blandt andet i et miljø, der forbinder landmænds produkter med forbrugerne. FisheriesSuccession er et personligt projekt.",
      "Jeg har ingen tilknytning til fiskeriet.",
    ],
    whyTitle: "Hvorfor generationsskiftet i fiskeriet er vigtigt",
    why: [
      "Udfordringen med generationsskifte gælder ikke kun landbruget, men hele den primære sektor. Når ingen fører en virksomhed videre, kan udøvernes viden også gå tabt. I erhvervsfiskeri og akvakultur kan en overtagelse desuden omfatte fartøjer, licenser, fiskerirettigheder eller koncessioner, hver med sine egne procedurer.",
    ],
    originTitle: "Hvordan det begyndte",
    origin: [
      "FisheriesSuccession er den naturlige fortsættelse af FarmSuccession. I de første uger fik FarmSuccession besøg, kunne findes i søgemaskiner og begyndte at blive nævnt som kilde i svar fra kunstig intelligens. Det opmuntrede mig til at bruge samme metode på erhvervsfiskeriet og akvakulturen. Kataloget formidler ikke handler og behandler ikke sager; det hjælper dig med at finde ud af, hvem du skal henvende dig til.",
    ],
    costsTitle: "Hvad det koster at holde det i gang",
    costs: [
      "Det dyre ved kataloget er ikke webstedet, men oplysningerne: at finde hver ressource, kontrollere den mod kilden og, når kildens vilkår kræver det, få tilladelse, før den offentliggøres. Uden tilladelsen offentliggøres den ikke.",
      "Kataloget har mere end 160 poster med ressourcer fra {countries} lande og oplysninger om EU's ramme samt hundredvis af ordrette citater.",
      "Når det arbejde er gjort, er infrastrukturen enkel: et statisk websted, der genereres ud fra oplysningerne og ligger på GitHub Pages uden omkostninger, så længe arkivet er offentligt. Domænet fisheriessuccession.eu og dets DNS ligger hos OVH, og fornyelsen af domænet er en tilbagevendende udgift. Jeg betalte et engangsbeløb for OVH's postkasse til kontakt. Den koster ikke mere, så længe jeg beholder domænet. Jeg bruger Formsprees gratisniveau til indberetningsformularen og GoatCounters gratisniveau til at tælle sidevisninger.",
    ],
    free: [
      "At bygge og vedligeholde kataloget har også en faglig værdi for mig. Det er en offentlig portfolio med konkrete projekter, hvor jeg kan anvende og vise min evne til at udvikle software, eksperimentere, lære og tage initiativ. I mit arbejdsliv har jeg oplevet, at viljen til at lære og tage initiativ bliver værdsat. Projektet giver den indsats et praktisk formål.",
      "At kataloget er gratis at bruge, betyder ikke, at det er omkostningsfrit at drive. Jeg bruger ubetalt fritid på det. Jeg bruger visse betalte værktøjer, blandt andet AI, for at udnytte fritiden bedre. Nogle abonnementer er valgfri eller deles med andre projekter; jeg har ikke tænkt mig at beholde dem alle på ubestemt tid. Det offentliggjorte statiske websted kan fortsætte med at fungere uden disse udviklingsabonnementer. Jeg bruger software og AI-værktøjer som hjælp til research og vedligeholdelse. Det, de frembringer, er ikke i sig selv dokumentation og erstatter hverken originalkilder, menneskelig gennemgang eller faglig vurdering.",
      "Den personlige og faglige værdi, jeg får ud af projektet, gør, at jeg kan tilbyde kataloget gratis, og det vil forblive gratis. At give tilladelse til offentliggørelse koster aldrig en organisation noget. Fremtidig vedligeholdelse kan ikke garanteres.",
    ],
  },
  et: {
    personalTitle: "Inimene projekti taga",
    freeTitle: "Miks see on tasuta",
    personal: [
      "Minu nimi on José Antonio Cano Trigueros ja olen tarkvaraarendaja. Töötan tehnoloogia alal, muu hulgas keskkonnas, mis ühendab põllumeeste tooted tarbijatega. FisheriesSuccession on isiklik projekt.",
      "Mul puudub seos kalandusega.",
    ],
    whyTitle: "Miks on põlvkondade vahetus kalanduses oluline",
    why: [
      "Põlvkondade vahetus ei ole ainult põllumajanduse, vaid kogu esmatootmise küsimus. Kui keegi tegevust edasi ei vii, võivad kaduda ka tegijate teadmised. Kutselises kalapüügis ja vesiviljeluses võib ülevõtmine hõlmata ka laevu, lube, püügiõigusi või kontsessioone, millest igaühel on oma kord.",
    ],
    originTitle: "Kuidas see algas",
    origin: [
      "FisheriesSuccession on FarmSuccessioni loomulik jätk. Esimestel nädalatel külastati FarmSuccessioni veebilehte, see oli otsingumootorites leitav ja sellele hakati viitama kui allikale tehisaru vastustes. See julgustas mind kasutama sama meetodit kutselise kalapüügi ja vesiviljeluse jaoks. Kataloog ei vahenda ega menetle midagi; see aitab leida, kelle poole pöörduda.",
    ],
    costsTitle: "Mida ülalpidamine maksab",
    costs: [
      "Kataloogi juures ei ole kallis veebileht, vaid töö andmetega: iga allika leidmine, andmete kontrollimine allika põhjal ja, kui allika tingimused seda nõuavad, loa saamine enne avaldamist. Ilma loata seda ei avaldata.",
      "Kataloogis on üle 160 kirje {countries} riigi allikatega, teave ELi raamistiku kohta ja sadu sõnasõnalisi tsitaate.",
      "Kui see töö on tehtud, on taristu lihtne: andmetest loodud staatiline veebileht GitHub Pagesis, mis on tasuta, kuni hoidla on avalik. Domeen fisheriessuccession.eu ja selle DNS asuvad OVHs ning domeeni pikendamine on korduv kulu. Kontaktiks mõeldud OVH postkasti eest maksin ühekordse tasu. See ei maksa rohkem, kuni domeen on minu oma. Kasutan teatamisvormiks Formspree tasuta paketti ja lehevaatamiste loendamiseks GoatCounteri tasuta paketti.",
    ],
    free: [
      "Kataloogi loomisel ja hooldamisel on minu jaoks ka ametialane väärtus. See on avalik portfoolio konkreetsete projektidega, kus saan rakendada ja näidata oskust tarkvara arendada, katsetada, õppida ja initsiatiivi üles näidata. Oma tööelus olen kogenud, et õppimistahet ja algatusvõimet hinnatakse. Projekt annab sellele pingutusele praktilise eesmärgi.",
      "See, et kataloogi kasutamine on tasuta, ei tähenda, et selle pidamine ei maksa midagi. Kulutan sellele tasustamata vaba aega. Kasutan mõningaid tasulisi tööriistu, sealhulgas tehisaru, et vaba aega paremini ära kasutada. Mõned tellimused on valikulised või jagatud teiste projektidega; ma ei kavatse neid kõiki määramata ajaks alles hoida. Avaldatud staatiline veebileht saab töötada ka ilma nende arendustellimusteta. Kasutan uurimisel ja hooldamisel tarkvara ja tehisaru tööriistu. Nende loodu ei ole iseenesest tõend ega asenda algallikaid, inimese kontrolli ega asjatundja hinnangut.",
      "Projektist saadav isiklik ja ametialane väärtus võimaldab mul pakkuda kataloogi tasuta ja see jääb tasuta. Avaldamiseks loa andmine ei maksa organisatsioonile kunagi midagi. Edasist hooldust ei saa garanteerida.",
    ],
  },
  bg: {
    personalTitle: "Човекът зад проекта",
    freeTitle: "Защо е безплатно",
    personal: [
      "Казвам се José Antonio Cano Trigueros и съм разработчик на софтуер. Работя в областта на технологиите, включително в среда, която свързва продуктите на земеделските производители с потребителите. FisheriesSuccession е личен проект.",
      "Нямам връзка с рибарството.",
    ],
    whyTitle: "Защо приемствеността в рибарството е важна",
    why: [
      "Приемствеността не е въпрос само на земеделието, а на цялото първично производство. Ако никой не продължи дейността, могат да изчезнат и знанията на хората, които я упражняват. В стопанския риболов и аквакултурите поемането на дейността може да включва кораби, разрешителни, права на риболов или концесии, за които се прилагат различни процедури.",
    ],
    originTitle: "Как започна",
    origin: [
      "FisheriesSuccession е естествено продължение на FarmSuccession. През първите седмици FarmSuccession получаваше посещения, намираше се в търсачките и започна да се посочва като източник в отговори на изкуствен интелект. Това ме насърчи да приложа същия метод за стопанския риболов и аквакултурите. Каталогът не посредничи и не обработва преписки; той помага да разберете към кого да се обърнете.",
    ],
    costsTitle: "Колко струва поддръжката",
    costs: [
      "Скъпото в каталога не е сайтът, а работата с данните: намирането на всеки източник, проверката по него и, когато условията му го изискват, получаването на разрешение преди публикуване. Без разрешение той не се публикува.",
      "В каталога има над 160 записа с източници от {countries} държави, информация за рамката на ЕС и стотици дословни цитати.",
      "Когато тази работа е свършена, инфраструктурата е проста: статичен сайт, генериран от данните, в GitHub Pages, който е безплатен, докато хранилището е публично. Домейнът fisheriessuccession.eu и неговият DNS са в OVH и подновяването на домейна е повтарящ се разход. За пощенската кутия за контакт в OVH платих еднократна такса. Тя не струва повече, докато домейнът е мой. За формуляра за сигнали използвам безплатния план на Formspree, а за броене на прегледите – безплатния план на GoatCounter.",
    ],
    free: [
      "Създаването и поддържането на каталога имат за мен и професионална стойност. Това е публично портфолио с конкретни проекти, в което мога да прилагам и показвам умения за разработка на софтуер, експериментиране, учене и инициативност. В работата си съм видял, че желанието за учене и инициативата се ценят. Проектът дава на това усилие практическа цел.",
      "Това, че ползването на каталога е безплатно, не означава, че поддържането му не струва нищо. Отделям за него незаплатено свободно време. Използвам някои платени инструменти, включително изкуствен интелект, за да оползотворявам по-добре свободното си време. Някои абонаменти са по избор или се споделят с други проекти; не възнамерявам да ги пазя всичките безсрочно. Публикуваният статичен сайт може да работи и без тези абонаменти за разработка. При проучването и поддръжката използвам софтуерни инструменти и инструменти с изкуствен интелект. Създаденото от тях само по себе си не е доказателство и не замества първоизточниците, човешката проверка или експертната преценка.",
      "Личната и професионалната стойност, която получавам от проекта, ми позволява да предлагам каталога безплатно и той ще остане безплатен. Даването на разрешение за публикуване никога не струва нищо на организациите. Бъдещата поддръжка не може да бъде гарантирана.",
    ],
  },
  ro: {
    personalTitle: "Persoana din spatele proiectului",
    freeTitle: "De ce este gratuit",
    personal: [
      "Mă numesc José Antonio Cano Trigueros și sunt dezvoltator de software. Lucrez în tehnologie, inclusiv într-un mediu care apropie produsele fermierilor de consumatori. FisheriesSuccession este un proiect personal.",
      "Nu am nicio legătură cu pescuitul.",
    ],
    whyTitle: "De ce contează schimbul de generații în pescuit",
    why: [
      "Schimbul de generații nu privește doar agricultura, ci întreaga producție primară. Dacă nimeni nu duce activitatea mai departe, se pot pierde și cunoștințele celor care o practică. În pescuitul comercial și în acvacultură, preluarea poate implica nave, autorizații, drepturi de pescuit sau concesiuni, fiecare cu propria procedură.",
    ],
    originTitle: "Cum a început",
    origin: [
      "FisheriesSuccession este continuarea firească a FarmSuccession. În primele săptămâni, FarmSuccession a primit vizite, a putut fi găsit în motoarele de căutare și a început să fie indicat ca sursă în răspunsuri ale inteligenței artificiale. Asta m-a încurajat să folosesc aceeași metodă pentru pescuitul comercial și acvacultură. Catalogul nu intermediază și nu instrumentează dosare; te ajută să afli cui să te adresezi.",
    ],
    costsTitle: "Cât costă întreținerea",
    costs: [
      "Partea scumpă a catalogului nu este site-ul, ci munca cu datele: găsirea fiecărei surse, verificarea informațiilor în sursa respectivă și, când condițiile acesteia o cer, obținerea permisiunii înainte de publicare. Fără permisiune nu se publică.",
      "Catalogul are peste 160 de înregistrări cu surse din {countries} de țări, informații despre cadrul UE și sute de citate textuale.",
      "După această muncă, infrastructura este simplă: un site static generat din date, pe GitHub Pages, gratuit cât timp depozitul este public. Domeniul fisheriessuccession.eu și DNS-ul lui sunt la OVH, iar reînnoirea domeniului este o cheltuială recurentă. Pentru căsuța de contact de la OVH am plătit o taxă unică. Nu implică alte costuri cât timp domeniul este al meu. Folosesc planul gratuit Formspree pentru formularul de semnalare și planul gratuit GoatCounter pentru numărarea vizualizărilor.",
    ],
    free: [
      "Crearea și întreținerea catalogului au pentru mine și o valoare profesională. Este un portofoliu public cu proiecte concrete, în care îmi pot pune în practică și demonstra capacitatea de a dezvolta software, de a experimenta, de a învăța și de a avea inițiativă. În viața profesională am văzut că dorința de a învăța și inițiativa sunt apreciate. Proiectul dă acestui efort un scop practic.",
      "Faptul că folosirea catalogului este gratuită nu înseamnă că întreținerea lui nu costă nimic. Îi dedic timp liber neplătit. Folosesc câteva instrumente plătite, inclusiv inteligență artificială, pentru a folosi mai bine timpul liber. Unele abonamente sunt opționale sau sunt folosite și pentru alte proiecte; nu intenționez să le păstrez pe toate la nesfârșit. Site-ul static publicat poate funcționa și fără aceste abonamente de dezvoltare. Folosesc instrumente software și de inteligență artificială pentru cercetare și întreținere. Ce produc ele nu este în sine o dovadă și nu înlocuiește sursele primare, verificarea umană sau judecata unui expert.",
      "Valoarea personală și profesională pe care o obțin din proiect îmi permite să ofer catalogul gratuit, iar catalogul va rămâne gratuit. Acordarea permisiunii de publicare nu implică niciodată costuri pentru organizații. Întreținerea viitoare nu poate fi garantată.",
    ],
  },
  lv: {
    personalTitle: "Kas veido projektu?",
    freeTitle: "Kāpēc tas ir bez maksas",
    personal: [
      "Mani sauc José Antonio Cano Trigueros, un es esmu programmatūras izstrādātājs. Strādāju tehnoloģiju jomā, tostarp vidē, kas palīdz lauksaimnieku produkcijai sasniegt patērētājus. FisheriesSuccession ir personīgs projekts.",
      "Man nav saistības ar zvejniecību.",
    ],
    whyTitle: "Kāpēc paaudžu maiņa zvejniecībā ir svarīga",
    why: [
      "Paaudžu maiņa attiecas ne tikai uz lauksaimniecību, bet uz visu primāro ražošanu. Ja neviens neturpina darbību, var zust arī to cilvēku zināšanas, kuri ar to nodarbojas. Komerciālajā zvejā un akvakultūrā darbības pārņemšana var ietvert kuģus, atļaujas, zvejas tiesības vai koncesijas, un katrā gadījumā ir sava kārtība.",
    ],
    originTitle: "Kā tas sākās",
    origin: [
      "FisheriesSuccession ir FarmSuccession dabisks turpinājums. Jau pirmajās nedēļās FarmSuccession vietni apmeklēja lietotāji, tā bija atrodama meklētājprogrammās un sāka parādīties kā avots mākslīgā intelekta atbildēs. Tas mani mudināja izmantot to pašu metodi komerciālajai zvejai un akvakultūrai. Katalogs nedarbojas kā starpnieks un nekārto lietas; tas palīdz noskaidrot, pie kā vērsties.",
    ],
    costsTitle: "Cik maksā uzturēšana",
    costs: [
      "Lielākās kataloga izmaksas rada nevis vietne, bet darbs ar datiem: atrast katru avotu, pārbaudīt informāciju tajā un, ja to prasa avota nosacījumi, iegūt atļauju pirms publicēšanas. Bez atļaujas nepublicē.",
      "Katalogā ir vairāk nekā 160 ierakstu ar avotiem no {countries} valstīm, informācija par ES satvaru un simtiem burtisku citātu.",
      "Savukārt tehniskā infrastruktūra ir vienkārša: no datiem ģenerēta statiska vietne GitHub Pages, bez maksas, kamēr repozitorijs ir publisks. Domēns fisheriessuccession.eu un tā DNS ir OVH, un domēna reģistrācijas pagarināšana ir regulārs izdevums. Par OVH saziņas pastkastīti samaksāju vienreizēju maksu. Citu izmaksu nav, kamēr domēns ir mans. Ziņojumu veidlapai izmantoju Formspree bezmaksas plānu un skatījumu skaitīšanai GoatCounter bezmaksas plānu.",
    ],
    free: [
      "Kataloga izveidei un uzturēšanai man ir arī profesionāla vērtība. Tas ir publisks portfolio ar konkrētiem projektiem, kuros varu likt lietā un parādīt spēju izstrādāt programmatūru, eksperimentēt, mācīties un izrādīt iniciatīvu. Darba dzīvē esmu redzējis, ka vēlmi mācīties un iniciatīvu novērtē. Projekts šīm pūlēm dod praktisku mērķi.",
      "Tas, ka katalogu var lietot bez maksas, nenozīmē, ka tā uzturēšana neko nemaksā. Veltu tam neapmaksātu brīvo laiku. Izmantoju dažus maksas rīkus, tostarp mākslīgo intelektu, lai labāk izmantotu brīvo laiku. Daži abonementi nav obligāti vai tiek izmantoti arī citiem projektiem; neplānoju tos visus paturēt bezgalīgi. Publicētā statiskā vietne var darboties arī bez šiem izstrādes abonementiem. Pētniecībai un uzturēšanai izmantoju programmatūras un mākslīgā intelekta rīkus. To radītais pats par sevi nav pierādījums un neaizstāj primāros avotus, cilvēka veiktu pārbaudi vai eksperta vērtējumu.",
      "Personīgā un profesionālā vērtība, ko gūstu no projekta, ļauj man katalogu piedāvāt bez maksas, un tas paliks bez maksas. Organizācijām par publicēšanas atļaujas sniegšanu nekad nav jāmaksā. Uzturēšanu nākotnē nevar garantēt.",
    ],
  },
  lt: {
    personalTitle: "Kas rengia projektą",
    freeTitle: "Kodėl tai nemokama",
    personal: [
      "Esu José Antonio Cano Trigueros, programinės įrangos kūrėjas. Dirbu technologijų srityje, taip pat aplinkoje, kuri padeda ūkininkų produkcijai pasiekti vartotojus. FisheriesSuccession yra asmeninis projektas.",
      "Su žvejyba nesu susijęs.",
    ],
    whyTitle: "Kodėl svarbi kartų kaita žvejyboje",
    why: [
      "Kartų kaita aktuali ne tik žemės ūkiui, bet ir visai pirminei gamybai. Jei niekas netęsia veiklos, gali dingti ir ja užsiimančių žmonių žinios. Perimant verslinės žvejybos ar akvakultūros veiklą, gali būti perimami laivai, leidimai, žvejybos teisės ar koncesijos. Kiekvienu atveju galioja sava tvarka.",
    ],
    originTitle: "Kaip viskas prasidėjo",
    origin: [
      "FisheriesSuccession yra natūralus FarmSuccession tęsinys. Jau pirmosiomis savaitėmis FarmSuccession sulaukė lankytojų, buvo randamas paieškos sistemose ir pradėtas nurodyti kaip šaltinis dirbtinio intelekto atsakymuose. Tai paskatino tą patį metodą pritaikyti verslinei žvejybai ir akvakultūrai. Katalogas netarpininkauja ir netvarko bylų; jis padeda sužinoti, į ką kreiptis.",
    ],
    costsTitle: "Kiek kainuoja katalogo priežiūra",
    costs: [
      "Brangiausia katalogo dalis yra ne svetainė, o darbas su duomenimis: surasti kiekvieną šaltinį, patikrinti jame esančią informaciją ir, jei to reikalauja šaltinio sąlygos, prieš skelbiant gauti leidimą. Be leidimo neskelbiama.",
      "Kataloge yra daugiau nei 160 įrašų su šaltiniais iš {countries} šalių, informacija apie ES sistemą ir šimtai pažodinių citatų.",
      "Atlikus šį darbą, lieka paprasta techninė infrastruktūra: iš duomenų sugeneruota statinė svetainė priglobta GitHub Pages platformoje, kuria galima naudotis nemokamai, kol saugykla vieša. Domeną fisheriessuccession.eu ir jo DNS administruoju per OVH, o už domeno registracijos pratęsimą tenka reguliariai mokėti. Už susisiekti skirtą OVH el. pašto dėžutę sumokėjau vienkartinį mokestį. Kitų išlaidų nėra, kol domenas mano. Pranešimų formai naudoju nemokamą Formspree planą, o peržiūroms skaičiuoti — nemokamą GoatCounter planą.",
    ],
    free: [
      "Katalogo kūrimas ir priežiūra man turi ir profesinę vertę. Tai viešas darbų aplankas su konkrečiais projektais, kuriuose galiu pritaikyti ir parodyti savo gebėjimus kurti programinę įrangą, eksperimentuoti, mokytis ir imtis iniciatyvos. Profesinėje veikloje įsitikinau, kad noras mokytis ir iniciatyva vertinami. Projektas šioms pastangoms suteikia praktinį tikslą.",
      "Tai, kad katalogu galima naudotis nemokamai, nereiškia, kad jo priežiūra nieko nekainuoja. Skiriu jam savo laisvalaikį ir už šį darbą atlygio negaunu. Naudoju kai kuriuos mokamus įrankius, įskaitant dirbtinį intelektą, kad geriau išnaudočiau laisvą laiką. Kai kurios prenumeratos nėra būtinos arba naudojamos ir kitiems projektams; neketinu visų jų pratęsti neribotą laiką. Paskelbta statinė svetainė gali veikti ir be jos kūrimui naudojamų įrankių prenumeratų. Tyrimams ir priežiūrai naudoju programinės įrangos ir dirbtinio intelekto įrankius. Tai, ką jie sukuria, savaime nėra įrodymas ir nepakeičia pirminių šaltinių, žmogaus atliekamos patikros ar eksperto vertinimo.",
      "Asmeninė ir profesinė vertė, kurią gaunu iš projekto, leidžia katalogą siūlyti nemokamai, ir jis liks nemokamas. Suteikti leidimą skelbti organizacijoms nieko nekainuoja. Priežiūros ateityje garantuoti negalima.",
    ],
  },
  mt: {
    personalTitle: "Il-persuna wara l-proġett",
    freeTitle: "Għaliex huwa bla ħlas",
    personal: [
      "Jisimni José Antonio Cano Trigueros u niżviluppa s-software. Naħdem fit-teknoloġija, fost l-oħrajn f’ambjent li jgħin biex il-prodotti tal-bdiewa jaslu għand il-konsumaturi. FisheriesSuccession huwa proġett personali.",
      "M’għandi l-ebda rabta mas-sajd.",
    ],
    whyTitle: "Għaliex is-suċċessjoni fis-sajd hija importanti",
    why: [
      "Is-suċċessjoni ma tikkonċernax biss l-agrikoltura, iżda l-produzzjoni primarja kollha. Jekk ħadd ma jkompli l-attività, jista’ jintilef ukoll l-għarfien ta’ min jagħmilha. Fis-sajd kummerċjali u fl-akkwakultura, meta xi ħadd jieħu attività f’idejh, dan jista’ jinvolvi bastimenti, permessi, drittijiet tas-sajd jew konċessjonijiet, u kull wieħed għandu l-proċedura tiegħu.",
    ],
    originTitle: "Kif beda",
    origin: [
      "FisheriesSuccession huwa t-tkomplija naturali ta’ FarmSuccession. Fl-ewwel ġimgħat, FarmSuccession kellu viżitaturi, seta’ jinstab permezz tal-magni tat-tiftix u beda jidher bħala sors fit-tweġibiet tal-intelliġenza artifiċjali. Dan ħeġġiġni nuża l-istess metodu għas-sajd kummerċjali u għall-akkwakultura. Il-katalgu mhux intermedjarju u ma jieħux ħsieb il-każijiet; jgħinek issir taf ma’ min għandek titkellem.",
    ],
    costsTitle: "Kemm jiswa biex jinżamm",
    costs: [
      "Il-parti għalja tal-katalgu mhix is-sit, iżda x-xogħol fuq id-dejta: li ssib kull sors, tiċċekkja l-informazzjoni fih u, jekk il-kundizzjonijiet tas-sors jitolbuh, tikseb permess qabel tippubblika. Mingħajr permess ma jiġix ippubblikat.",
      "Il-katalgu fih aktar minn 160 skeda b’sorsi minn {countries} pajjiż, informazzjoni dwar il-qafas tal-UE u mijiet ta’ kwotazzjonijiet kelma b’kelma.",
      "Wara dan ix-xogħol, l-infrastruttura hija sempliċi: sit statiku ġġenerat mid-dejta fuq GitHub Pages, bla ħlas sakemm ir-repożitorju jkun pubbliku. Id-dominju fisheriessuccession.eu u d-DNS tiegħu huma ma’ OVH, u t-tiġdid tad-dominju huwa spiża regolari. Għall-kaxxa tal-email ta’ OVH għall-kuntatt ħallast darba biss. M’hemmx spejjeż oħra sakemm id-dominju jkun tiegħi. Għall-formola tar-rapporti nuża l-pjan b’xejn ta’ Formspree, u għall-għadd taż-żjarat il-pjan b’xejn ta’ GoatCounter.",
    ],
    free: [
      "Il-ħolqien u ż-żamma tal-katalgu għandhom valur professjonali għalija wkoll. Huwa portafoll pubbliku bi proġetti konkreti li fihom nista’ nuża u nuri l-ħila li niżviluppa s-software, nesperimenta, nitgħallem u nieħu l-inizjattiva. Fil-ħajja tax-xogħol rajt li r-rieda li titgħallem u l-inizjattiva huma apprezzati. Il-proġett jagħti skop prattiku lil dawn l-isforzi.",
      "Il-fatt li l-katalgu jista’ jintuża bla ħlas ma jfissirx li ma jiswa xejn biex jinżamm. Nagħtih il-ħin liberu tiegħi mingħajr ħlas. Nuża xi għodod bi ħlas, inkluża l-intelliġenza artifiċjali, biex nisfrutta aħjar il-ħin liberu. Xi abbonamenti mhumiex meħtieġa jew jintużaw ukoll għal proġetti oħra; ma nippjanax li nżommhom kollha għal dejjem. Is-sit statiku ppubblikat jista’ jaħdem ukoll mingħajr dawn l-abbonamenti. Għar-riċerka u għaż-żamma nuża għodod tas-software u tal-intelliġenza artifiċjali. Dak li jipproduċu mhux prova minnu nnifsu u ma jiħux post is-sorsi primarji, il-verifika minn persuna jew il-ġudizzju ta’ espert.",
      "Il-valur personali u professjonali li nikseb mill-proġett jippermettili noffri l-katalgu bla ħlas, u se jibqa’ bla ħlas. L-organizzazzjonijiet qatt ma jħallsu biex jagħtu permess għall-pubblikazzjoni. Iż-żamma fil-ġejjieni ma tistax tiġi garantita.",
    ],
  },
  cs: {
    personalTitle: "Člověk za projektem",
    freeTitle: "Proč je to zdarma",
    personal: [
      "Jmenuji se José Antonio Cano Trigueros a jsem softwarový vývojář. Pracuji v technologiích, mimo jiné v prostředí, které propojuje produkty zemědělců se spotřebiteli. FisheriesSuccession je osobní projekt.",
      "S rybolovem nemám žádné spojení.",
    ],
    whyTitle: "Proč na generační obměně v rybolovu záleží",
    why: [
      "Generační obměna není jen otázkou zemědělství, ale celé prvovýroby. Pokud v činnosti nikdo nepokračuje, mohou zaniknout i znalosti lidí, kteří ji vykonávají. V rybolovu a akvakultuře může převzetí zahrnovat plavidla, povolení, rybářská práva nebo koncese, přičemž pro každý z těchto případů platí vlastní postup.",
    ],
    originTitle: "Jak to začalo",
    origin: [
      "FisheriesSuccession přirozeně navazuje na FarmSuccession. Během prvních týdnů měl FarmSuccession návštěvy, objevoval se ve vyhledávačích a začal být uváděn jako zdroj v odpovědích umělé inteligence. To mě povzbudilo použít stejný postup i pro rybolov a akvakulturu. Katalog nezprostředkovává ani nevyřizuje žádosti; pomáhá zjistit, na koho se obrátit.",
    ],
    costsTitle: "Kolik stojí údržba",
    costs: [
      "Drahá na katalogu není webová stránka, ale práce s údaji: najít každý pramen, ověřit záznam podle něj a tam, kde to jeho podmínky vyžadují, získat svolení před zveřejněním. Bez svolení se nezveřejňuje.",
      "Katalog obsahuje více než 160 doložených záznamů z {countries} států, informace o rámci EU a stovky doslovných citací.",
      "Když je tato práce hotová, je infrastruktura jednoduchá: statický web vytvořený z údajů na GitHub Pages, který je zdarma, dokud je repozitář veřejný. Doména fisheriessuccession.eu a její DNS jsou u OVH a obnova domény je opakovaný náklad. Za kontaktní e-mailovou schránku u OVH jsem zaplatil jednorázově; žádné další náklady nevznikají, dokud je doména moje. Pro formulář hlášení používám bezplatný tarif Formspree a pro počítání zobrazení bezplatný tarif GoatCounter.",
    ],
    free: [
      "Vytváření a údržba katalogu mají pro mne i profesní hodnotu. Je to veřejné portfolio s konkrétními projekty, na kterých mohu uplatňovat a ukazovat dovednosti ve vývoji softwaru, experimentování, učení a iniciativu. V práci jsem viděl, že ochota učit se a iniciativa se cení. Projekt dává tomuto úsilí praktický smysl.",
      "To, že je používání katalogu zdarma, neznamená, že jeho údržba nic nestojí. Věnuji mu neplacený volný čas. Používám některé placené nástroje včetně umělé inteligence, abych svůj volný čas lépe využil. Některá předplatná jsou volitelná nebo sdílená s jinými projekty a nehodlám je všechna držet donekonečna. Zveřejněný statický web může fungovat i bez těchto vývojových předplatných. Při výzkumu a údržbě používám softwarové nástroje a nástroje umělé inteligence. Jejich výstupy samy o sobě nejsou důkazem a nenahrazují primární prameny, lidskou kontrolu ani odborný úsudek.",
      "Osobní a profesní hodnota, kterou z projektu mám, mi umožňuje nabízet katalog zdarma. Katalog zůstane zdarma. Udělit svolení ke zveřejnění nestojí organizace nikdy nic. Budoucí údržbu nelze zaručit.",
    ],
  },
  sk: {
    personalTitle: "Človek za projektom",
    freeTitle: "Prečo je to zadarmo",
    personal: [
      "Volám sa José Antonio Cano Trigueros a som softvérový vývojár. Pracujem v technológiách, okrem iného v prostredí, ktoré prepája poľnohospodárov so spotrebiteľmi. FisheriesSuccession je osobný projekt.",
      "Nemám žiadne väzby na odvetvie rybolovu.",
    ],
    whyTitle: "Prečo na generačnej výmene v rybolove záleží",
    why: [
      "Generačná výmena nie je len otázkou poľnohospodárstva, ale celej prvovýroby. Ak v činnosti nikto nepokračuje, môžu zaniknúť aj znalosti ľudí, ktorí ju vykonávajú. V rybolove a akvakultúre môže prevzatie zahŕňať plavidlá, povolenia, rybárske práva alebo koncesie, pričom pre každú z týchto položiek platí vlastný postup.",
    ],
    originTitle: "Ako sa to začalo",
    origin: [
      "FisheriesSuccession prirodzene nadväzuje na FarmSuccession. Počas prvých týždňov mal FarmSuccession návštevy, objavoval sa vo vyhľadávačoch a začal sa uvádzať ako zdroj v odpovediach umelej inteligencie. To ma povzbudilo použiť rovnaký postup aj pre rybolov a akvakultúru. Katalóg nesprostredkúva ani nevybavuje žiadosti; pomáha zistiť, na koho sa obrátiť.",
    ],
    costsTitle: "Koľko stojí údržba",
    costs: [
      "Nákladná nie je samotná webová stránka katalógu, ale práca s údajmi: nájsť každý prameň, overiť záznam podľa neho a tam, kde to jeho podmienky vyžadujú, získať povolenie pred zverejnením. Ak sa povolenie vyžaduje, bez neho sa záznam nezverejní.",
      "Katalóg obsahuje viac ako 160 doložených záznamov z {countries} štátov, informácie o rámci EÚ a stovky doslovných citátov.",
      "Keď je táto práca hotová, infraštruktúra je jednoduchá: statický web vytvorený z údajov na GitHub Pages, ktorý je zadarmo, kým je repozitár verejný. Doména fisheriessuccession.eu a jej DNS sú u OVH a obnova domény je opakovaný náklad. Za kontaktnú e-mailovú schránku u OVH som zaplatil jednorazovo; nemám s ňou ďalšie náklady, kým je doména moja. Na formulár hlásení používam bezplatný program Formspree a na počítanie zobrazení bezplatný program GoatCounter.",
    ],
    free: [
      "Vytváranie a údržba katalógu majú pre mňa aj profesijnú hodnotu. Je to verejné portfólio s konkrétnymi projektmi, na ktorých môžem uplatňovať a preukazovať svoje zručnosti vo vývoji softvéru, schopnosť experimentovať a učiť sa, ako aj vlastnú iniciatívu. V práci som videl, že ochota učiť sa a iniciatíva sa cenia. Projekt dáva tomuto úsiliu praktický zmysel.",
      "To, že používanie katalógu je zadarmo, neznamená, že jeho údržba nič nestojí. Venujem mu neplatený voľný čas. Používam niektoré platené nástroje vrátane umelej inteligencie, aby som svoj voľný čas lepšie využil. Niektoré predplatné sú voliteľné alebo spoločné s inými projektmi a nemienim ich všetky držať donekonečna. Zverejnený statický web môže fungovať aj bez týchto vývojových predplatných. Pri výskume a údržbe používam softvérové nástroje a nástroje umelej inteligencie. Ich výstupy samy osebe nie sú dôkazom a nenahrádzajú primárne pramene, ľudskú kontrolu ani odborný úsudok.",
      "Osobná a profesijná hodnota, ktorú z projektu mám, mi umožňuje ponúkať katalóg zadarmo. Katalóg zostane zadarmo. Udeliť povolenie na zverejnenie nestojí organizácie nikdy nič. Budúcu údržbu nemožno zaručiť.",
    ],
  },
  hu: {
    personalTitle: "A projekt mögött álló ember",
    freeTitle: "Miért ingyenes",
    personal: [
      "José Antonio Cano Trigueros vagyok, szoftverfejlesztő. Technológiai területen dolgozom, többek között olyan környezetben, amely a gazdálkodók termékeit köti össze a fogyasztókkal. A FisheriesSuccession személyes projekt.",
      "A halászathoz nincs kötődésem.",
    ],
    whyTitle: "Miért fontos az utánpótlás a halászatban",
    why: [
      "Az utánpótlás nemcsak a mezőgazdaság, hanem az egész elsődleges termelés kérdése. Ha senki nem folytatja a tevékenységet, az azt végzők tudása is elveszhet. A halászatban és az akvakultúrában az átvétel hajókat, engedélyeket, halászati jogokat vagy koncessziókat érinthet, amelyekre külön eljárások vonatkozhatnak.",
    ],
    originTitle: "Hogyan kezdődött",
    origin: [
      "A FisheriesSuccession a FarmSuccession természetes folytatása. Az első hetekben a FarmSuccessionnak már voltak látogatói, megjelent a keresőkben, és mesterséges intelligencia válaszaiban is forrásként kezdték említeni. Ez bátorított arra, hogy ugyanezt a módszert a halászatra és az akvakultúrára is alkalmazzam. A katalógus nem közvetít és nem intéz ügyeket; abban segít, hogy megtalálja, kihez fordulhat.",
    ],
    costsTitle: "Mennyibe kerül a fenntartás",
    costs: [
      "A katalógusban nem a weboldal drága, hanem az adatokkal végzett munka: minden forrás felkutatása, a tétel ellenőrzése, és ahol a forrás feltételei megkívánják, engedély kérése a közzététel előtt. Engedély nélkül nem tesszük közzé.",
      "A katalógus {countries} ország több mint 160 forrással alátámasztott tételét, az uniós keretről szóló információkat és több száz szó szerinti idézetet tartalmaz.",
      "Ha ez a munka elkészült, az infrastruktúra egyszerű: az adatokból előállított statikus webhely a GitHub Pages szolgáltatáson, amely ingyenes, amíg a tároló nyilvános. A fisheriessuccession.eu domainnév és a hozzá tartozó DNS-szolgáltatás az OVH-nál van, és a domain megújítása visszatérő költség. A kapcsolattartó postafiókért az OVH-nál egyszeri díjat fizettem; amíg a domain az enyém, nem kerül többe. A bejelentő űrlaphoz a Formspree, a megtekintések számlálásához a GoatCounter ingyenes csomagját használom.",
    ],
    free: [
      "A katalógus építése és karbantartása számomra szakmai értékkel is bír. Konkrét projekteket tartalmazó nyilvános portfólió, amelyben alkalmazhatom és megmutathatom szoftverfejlesztési, kísérletezési, tanulási képességeimet és kezdeményezőkészségemet. A munkámban azt láttam, hogy a tanulni akarást és a kezdeményezést megbecsülik. A projekt gyakorlati célt ad ennek az erőfeszítésnek.",
      "Attól, hogy a katalógus használata ingyenes, a fenntartása még kerül valamibe. Fizetetlen szabadidőt fordítok rá. Néhány fizetős eszközt is használok, köztük mesterséges intelligenciát, hogy jobban kihasználjam a szabadidőmet. Egyes előfizetések nem kötelezők vagy más projektekkel közösek, és nem szándékozom mindet korlátlan ideig megtartani. A közzétett statikus webhely ezek nélkül a fejlesztői előfizetések nélkül is működhet. A kutatásban és a karbantartásban szoftvereszközöket és mesterséges intelligenciát használok. Ezek eredménye önmagában nem bizonyíték, és nem helyettesíti az elsődleges forrásokat, az emberi ellenőrzést vagy a szakértői megítélést.",
      "A projektből származó személyes és szakmai érték lehetővé teszi, hogy a katalógust ingyen kínáljam, és ingyenes marad. A közzétételi engedély megadása a szervezeteknek soha nem kerül semmibe. A jövőbeli karbantartás nem garantálható.",
    ],
  },
  sv: {
    personalTitle: "Personen bakom projektet",
    freeTitle: "Varför det är gratis",
    personal: [
      "Jag heter José Antonio Cano Trigueros och är mjukvaruutvecklare. Jag arbetar yrkesmässigt med teknik, bland annat i en miljö som kopplar samman jordbrukares produkter med konsumenter. FisheriesSuccession är ett personligt projekt.",
      "Jag har ingen koppling till fisket.",
    ],
    whyTitle: "Varför generationsskiftet i fisket är viktigt",
    why: [
      "Generationsskiftet är inte bara ett problem för jordbruket utan för hela primärnäringen. När ingen för en verksamhet vidare kan också utövarnas kunskap gå förlorad. Inom yrkesfiske och vattenbruk kan ett övertagande dessutom gälla fartyg, licenser, fiskerättigheter eller koncessioner, var och en med sina egna förfaranden.",
    ],
    originTitle: "Hur det började",
    origin: [
      "FisheriesSuccession är den naturliga fortsättningen på FarmSuccession. Under de första veckorna fick FarmSuccession besök, syntes i sökmotorer och började anges som källa i svar från artificiell intelligens. Det uppmuntrade mig att använda samma metod för yrkesfisket och vattenbruket. Katalogen förmedlar och handlägger ingenting; den hjälper dig att hitta vem du ska vända dig till.",
    ],
    costsTitle: "Vad det kostar att hålla igång",
    costs: [
      "Det dyra med katalogen är inte webbplatsen utan uppgifterna: att hitta varje resurs, kontrollera den mot källan och, när källans villkor kräver det, få tillstånd innan den publiceras. Utan tillståndet publiceras den inte.",
      "Katalogen har fler än 160 poster, med resurser från {countries} länder och det europeiska ramverket, och hundratals ordagranna citat.",
      "När det arbetet är gjort är infrastrukturen enkel: en statisk webbplats som skapas ur uppgifterna och ligger på GitHub Pages, utan kostnad så länge arkivet är offentligt. Domänen fisheriessuccession.eu och dess DNS finns hos OVH, och förnyelsen av domänen är en återkommande utgift. Jag betalade en engångsavgift för OVH:s e-postlåda för kontakt. Den kostar inget mer så länge jag behåller domänen. Jag använder Formsprees gratisnivå för anmälningsformuläret och GoatCounters gratisnivå för att räkna sidvisningar.",
    ],
    free: [
      "Att bygga och sköta katalogen har också ett yrkesmässigt värde för mig. Den är en verklig offentlig portfölj där jag kan tillämpa och visa min förmåga att utveckla mjukvara, experimentera, lära mig och ta initiativ. Under mitt yrkesliv har jag märkt att viljan att lära sig och ta initiativ värdesätts. Projektet ger den ansträngningen ett praktiskt syfte.",
      "Att katalogen är gratis att använda betyder inte att den är kostnadsfri att driva. Jag lägger obetald fritid på det. Jag använder vissa betalda verktyg, bland annat AI, för att utnyttja fritiden bättre. En del abonnemang är valfria eller delas med andra projekt; jag tänker inte behålla alla på obestämd tid. Den publicerade statiska webbplatsen kan fortsätta att fungera utan dessa utvecklingsabonnemang. Jag använder programvara och AI-verktyg som hjälp i efterforskning och underhåll. Det de tar fram är inte i sig något belägg och ersätter inte originalkällor, mänsklig granskning eller sakkunnig bedömning.",
      "Det personliga och yrkesmässiga värde jag får ut av projektet gör att jag kan erbjuda katalogen gratis, och den kommer att förbli gratis. Att ge tillstånd att publicera kostar aldrig en organisation något. Framtida underhåll kan inte garanteras.",
    ],
  },
  sl: {
    personalTitle: "Kdo stoji za projektom",
    freeTitle: "Zakaj je dostop brezplačen",
    personal: [
      "Sem José Antonio Cano Trigueros, razvijalec programske opreme. Poklicno delujem na področju tehnologije, med drugim v okolju, ki povezuje kmetijske pridelke s potrošniki. FisheriesSuccession je moj osebni projekt.",
      "Z ribištvom nisem povezan.",
    ],
    whyTitle: "Zakaj je nasledstvo v ribištvu pomembno",
    why: [
      "Generacijska pomladitev ni le izziv kmetijstva, temveč celotnega primarnega sektorja. Ko dejavnosti nihče ne nadaljuje, se lahko izgubi tudi znanje ljudi, ki jo opravljajo. V ribištvu in akvakulturi lahko prevzem vključuje tudi plovila, licence, ribolovne pravice ali koncesije, pri čemer ima vsak od teh elementov svoje postopke.",
    ],
    originTitle: "Kako se je začelo",
    origin: [
      "FisheriesSuccession je naravno nadaljevanje projekta FarmSuccession. FarmSuccession je že v prvih tednih beležil obiske, se pojavil v spletnih iskalnikih in postal eden od virov, ki jih umetna inteligenca navaja v svojih odgovorih. To me je spodbudilo, da sem isto metodo uporabil pri gospodarskem ribolovu in akvakulturi. Katalog ne posreduje pri poslih in ne vodi postopkov; pomaga vam najti, na koga se lahko obrnete.",
    ],
    costsTitle: "Koliko stane vzdrževanje kataloga",
    costs: [
      "Najdražji del tega kataloga ni spletišče, temveč podatki: odkrivanje posameznih virov, preverjanje informacij na podlagi izvirnih virov in, kadar to zahtevajo njihovi pogoji, pridobivanje dovoljenja pred objavo. Brez tega dovoljenja vir ni objavljen.",
      "Katalog vsebuje več kot 160 zapisov z viri iz {countries} držav in evropskega okvira ter na stotine dobesednih navedkov.",
      "Ko je to delo opravljeno, je infrastruktura preprosta: statično spletišče, ustvarjeno iz podatkov, gostuje na GitHub Pages brez stroškov, dokler je repozitorij javen. Domena fisheriessuccession.eu in njen DNS sta pri ponudniku OVH, podaljševanje domene pa je ponavljajoči se strošek. Za kontaktni e-poštni predal pri OVH sem plačal enkrat. Zanj ni dodatnih stroškov, dokler obdržim domeno. Za obrazec za sporočila uporabljam brezplačni paket storitve Formspree, za štetje ogledov strani pa brezplačni paket storitve GoatCounter.",
    ],
    free: [
      "Izdelava in vzdrževanje kataloga imata zame tudi poklicno vrednost. Gre za resničen javni portfelj, v katerem lahko uporabljam in prikazujem svoje znanje razvoja programske opreme, preizkušam novosti, se učim in pokažem samoiniciativnost. Na svoji poklicni poti sem ugotovil, da sta pripravljenost na učenje in samoiniciativnost cenjeni. Ta projekt daje temu trudu praktičen namen.",
      "Brezplačen dostop ne pomeni, da ni stroškov. Projektu namenjam svoj neplačani prosti čas. Uporabljam nekatera plačljiva orodja, tudi umetno inteligenco, da bolje izkoristim prosti čas. Nekatere naročnine so neobvezne ali jih uporabljam tudi pri drugih projektih; vseh ne nameravam obdržati za nedoločen čas. Objavljeno statično spletišče lahko deluje tudi brez teh naročnin na razvojna orodja. Pri raziskovanju in vzdrževanju si pomagam s programsko opremo in orodji umetne inteligence. Njihovi rezultati sami po sebi niso dokaz in ne nadomeščajo izvirnih virov, človeškega pregleda ali strokovne presoje.",
      "Osebna in poklicna vrednost, ki mi jo prinaša projekt, mi omogočata, da katalog ponujam brezplačno, in tako bo tudi ostalo. Organizacije za izdajo dovoljenja za objavo nikoli nimajo stroškov. Nadaljnje vzdrževanje ni zagotovljeno.",
    ],
  },
} as const satisfies Record<Language, FounderStory>;
