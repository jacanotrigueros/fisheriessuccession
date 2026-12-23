/** The EU record's card in each country's language; the record page and its official name stay in English. */
const CARDS: Record<string, { name: string; offers: string }> = {
  es: {
    name: "FEMPA: primera adquisición de un buque de pesca",
    offers:
      "El reglamento europeo permite financiar la primera compra de un buque pesquero o de una parte de él. La ayuda se solicita en la convocatoria estatal o autonómica que corresponda.",
  },
  pt: {
    name: "FEAMPA: primeira aquisição de um navio de pesca",
    offers:
      "O regulamento europeu permite financiar a primeira compra de um navio de pesca ou de parte dele. O apoio é concedido através de avisos nacionais ou regionais que apliquem essa regra.",
  },
  it: {
    name: "FEAMPA: primo acquisto di un peschereccio",
    offers:
      "Il regolamento europeo consente di finanziare il primo acquisto di un peschereccio o di una sua quota. Il sostegno è concesso tramite bandi nazionali o regionali che applicano la regola.",
  },
  fr: {
    name: "FEAMPA : première acquisition d’un navire de pêche",
    offers:
      "Le règlement européen permet de financer la première acquisition d’un navire de pêche ou d’une partie de celui-ci. L’aide peut être accordée dans le cadre d’appels à projets nationaux ou régionaux mettant en œuvre cette disposition.",
  },
  de: {
    name: "EMFAF: erstmaliger Erwerb eines Fischereifahrzeugs",
    offers:
      "Nach der EU-Verordnung kann der erstmalige Erwerb eines Fischereifahrzeugs oder eines Anteils daran gefördert werden. Eine Förderung ist im Rahmen nationaler oder regionaler Förderaufrufe möglich, die diese Regelung umsetzen.",
  },
  nl: {
    name: "EFMZVA: eerste verwerving van een vissersvaartuig",
    offers:
      "De Europese verordening maakt steun mogelijk voor de eerste verwerving van een vissersvaartuig of een deel ervan. De steun kan worden verleend via nationale of regionale openstellingen waarin deze regel wordt toegepast.",
  },
  pl: {
    name: "EFMRA: pierwsze nabycie statku rybackiego",
    offers:
      "Rozporządzenie unijne pozwala finansować pierwsze nabycie statku rybackiego lub udziału w nim. Wsparcie może być przyznawane w ramach krajowych lub regionalnych naborów wniosków, w których stosuje się tę zasadę.",
  },
  hr: {
    name: "EFPRA: prvo stjecanje ribarskog plovila",
    offers:
      "Europska uredba dopušta financiranje prvog stjecanja ribarskog plovila ili njegova dijela. Potpora se može dodijeliti putem nacionalnih ili regionalnih natječaja u kojima se primjenjuje to pravilo.",
  },
  sl: {
    name: "ESPRA: prva pridobitev ribiškega plovila",
    offers:
      "Evropska uredba omogoča financiranje prve pridobitve ribiškega plovila ali deleža v njem. Podpora se lahko dodeli na podlagi nacionalnih ali regionalnih javnih razpisov, v katerih se uporablja to pravilo.",
  },
  da: {
    name: "EU-støtte til den første erhvervelse af et fiskefartøj",
    offers:
      "EU-forordningen gør det muligt at finansiere den første erhvervelse af et fiskefartøj eller en andel i det. Støtte kan ydes gennem nationale eller regionale ansøgningsrunder, der anvender reglen.",
  },
  et: {
    name: "ELi toetus esimese kalalaeva soetamiseks",
    offers:
      "ELi määrus võimaldab rahastada kalalaeva või selle osa esmakordset soetamist. Toetust võib anda riiklike või piirkondlike taotlusvoorude kaudu, kus seda reeglit rakendatakse.",
  },
  bg: {
    name: "Помощ от ЕС за първи риболовен кораб",
    offers:
      "Регламент на ЕС позволява финансиране на първото придобиване на риболовен кораб или на част от него. Помощта може да се предоставя чрез национални или регионални покани там, където това правило се прилага.",
  },
  ro: {
    name: "Sprijin UE pentru prima navă de pescuit",
    offers:
      "Un regulament al UE permite finanțarea primei achiziții a unei nave de pescuit sau a unei părți din ea. Sprijinul poate fi acordat prin apeluri naționale sau regionale acolo unde această regulă este aplicată.",
  },
  lv: {
    name: "ES atbalsts pirmā zvejas kuģa iegādei",
    offers:
      "ES regula ļauj finansēt pirmā zvejas kuģa vai tā daļas iegādi. Atbalstu var piešķirt valsts vai reģionālā līmeņa pieteikšanās kārtās tur, kur šo noteikumu piemēro.",
  },
  lt: {
    name: "ES parama pirmajam žvejybos laivui įsigyti",
    offers:
      "ES reglamentas leidžia finansuoti pirmą kartą įsigyjamą žvejybos laivą ar jo dalį. Ten, kur ši taisyklė taikoma, parama gali būti skiriama pagal šalies ar regiono kvietimus teikti paraiškas.",
  },
  mt: {
    name: "Għajnuna tal-UE għall-ewwel bastiment tas-sajd",
    offers:
      "Ir-regolament tal-UE jippermetti li jiġi ffinanzjat l-ewwel akkwist ta’ bastiment tas-sajd jew ta’ parti minnu. L-għajnuna tista’ tingħata permezz ta’ sejħiet nazzjonali jew reġjonali fejn din ir-regola tiġi applikata.",
  },
  cs: {
    name: "Podpora EU na první rybářské plavidlo",
    offers:
      "Nařízení EU umožňuje financovat první nabytí rybářského plavidla nebo jeho části. Podpora může být poskytována prostřednictvím národních či regionálních výzev tam, kde se toto pravidlo uplatňuje.",
  },
  sk: {
    name: "Podpora EÚ na prvé rybárske plavidlo",
    offers:
      "Nariadenie EÚ umožňuje financovať prvé nadobudnutie rybárskeho plavidla alebo jeho časti. Podpora sa môže poskytovať prostredníctvom národných či regionálnych výziev tam, kde sa toto pravidlo uplatňuje.",
  },
  hu: {
    name: "Uniós támogatás az első halászhajóhoz",
    offers:
      "Egy uniós rendelet lehetővé teszi a halászhajó teljes vagy részleges tulajdonjogának első alkalommal történő megszerzéséhez nyújtott támogatást. A támogatás nemzeti vagy regionális felhívásokon keresztül nyújtható ott, ahol ezt a szabályt alkalmazzák.",
  },
  sv: {
    name: "EU-stöd för det första förvärvet av ett fiskefartyg",
    offers:
      "EU-förordningen gör det möjligt att finansiera det första förvärvet av ett fiskefartyg eller en andel i det. Stöd kan beviljas genom nationella eller regionala utlysningar där regeln tillämpas.",
  },
  fi: {
    name: "EMKVR: kalastusaluksen ensimmäinen hankinta",
    offers:
      "EU-asetus sallii tuen kalastusaluksen tai sen osan ensimmäiseen hankintaan. Tukea myönnetään kansallisissa tai alueellisissa hauissa, joissa sääntöä sovelletaan.",
  },
  el: {
    name: "ΕΤΘΑΥ: πρώτη απόκτηση αλιευτικού σκάφους",
    offers:
      "Ο ευρωπαϊκός κανονισμός επιτρέπει τη χρηματοδότηση της πρώτης απόκτησης αλιευτικού σκάφους ή μέρους του. Η στήριξη μπορεί να χορηγηθεί μέσω εθνικών ή περιφερειακών προσκλήσεων στις οποίες εφαρμόζεται ο κανόνας αυτός.",
  },
};

export function euCardIn(id: string, language: string) {
  return id === "eu-emfaf-first-vessel-acquisition" ? CARDS[language] : undefined;
}
