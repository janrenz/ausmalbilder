// Ergänzung für den YouTube-API-Audit: Absatz in den Datenschutzhinweisen und Seite „Nutzungsbedingungen“ (Schlüssel `nutzung`).
// build.mjs hängt `datenschutzZusatz` an seiten.datenschutz.html und fügt seiten.nutzung hinzu.
const T = "https://www.youtube.com/t/terms";
const G = "https://policies.google.com/privacy";
const R = "https://security.google.com/settings/security/permissions";
const L = (u, t) => `<a href="${u}">${t}</a>`;

export default {
  de: {
    ds: `<h2>YouTube-Kanal und YouTube API Services</h2>
<p>Die Videos des Kanals Malkiste (@malkiste_eu) lade ich über die YouTube API Services hoch, und ich lese die Kanalstatistik (Aufrufe, Wiedergabezeit, Abos) darüber aus. Das betrifft nur zusammengefasste Daten meines eigenen Kanals. Personenbezogene Daten der Besucherinnen und Besucher dieser Seite werden dabei nicht verarbeitet, und diese Seite bindet keine YouTube-Videos ein. Für die Datenverarbeitung durch YouTube gelten die ${L(T, "YouTube-Nutzungsbedingungen")} und die ${L(G, "Datenschutzerklärung von Google")}. Die der App erteilten Zugriffsrechte kannst du jederzeit in den ${L(R, "Google-Sicherheitseinstellungen")} widerrufen.</p>`,
    nb: { pfad: "nutzungsbedingungen", nav: "Nutzungsbedingungen", titel: "Nutzungsbedingungen", beschreibung: "Nutzungsbedingungen von Malkiste: Ausmalbilder sind gemeinfrei (CC0), Nutzung der Seite und des YouTube-Kanals.",
      html: `<h1>Nutzungsbedingungen</h1>
<h2>Ausmalbilder</h2>
<p>Die Ausmalbilder sind gemeinfrei (CC0 1.0). Du darfst sie frei nutzen, ausdrucken, verändern und weitergeben, auch gewerblich und ohne Quellenangabe.</p>
<h2>Nutzung der Seite</h2>
<p>Die Seite ist kostenlos und werbefrei. Ich bemühe mich um Richtigkeit und Verfügbarkeit, übernehme dafür aber keine Gewähr. Ich kann Inhalte jederzeit ändern oder entfernen.</p>
<h2>Videos auf YouTube</h2>
<p>Für die Videos auf dem Kanal Malkiste gelten die ${L(T, "YouTube-Nutzungsbedingungen")}. Zum Veröffentlichen der Videos und zur Auswertung der Kanalstatistik nutze ich die YouTube API Services; Näheres steht in den Datenschutzhinweisen und in der ${L(G, "Datenschutzerklärung von Google")}.</p>
<h2>Kontakt</h2>
<p>Fragen und Hinweise an <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  en: {
    ds: `<h2>YouTube channel and YouTube API Services</h2>
<p>I publish the videos of the Malkiste channel (@malkiste_eu) and read the channel statistics (views, watch time, subscribers) using the YouTube API Services. This only concerns aggregated data of my own channel. No personal data of visitors to this website is processed, and this website embeds no YouTube videos. YouTube's own data processing is governed by the ${L(T, "YouTube Terms of Service")} and the ${L(G, "Google Privacy Policy")}. You can revoke the access granted to the app at any time in the ${L(R, "Google security settings")}.</p>`,
    nb: { pfad: "terms-of-use", nav: "Terms of Use", titel: "Terms of Use", beschreibung: "Terms of use of Malkiste: the colouring pages are public domain (CC0); use of the website and the YouTube channel.",
      html: `<h1>Terms of Use</h1>
<h2>Colouring pages</h2>
<p>The colouring pages are in the public domain (CC0 1.0). You may use, print, change and share them freely, including commercially and without attribution.</p>
<h2>Use of the website</h2>
<p>The website is free and ad-free. I take care to keep it correct and available, but give no warranty. I may change or remove content at any time.</p>
<h2>Videos on YouTube</h2>
<p>The videos on the Malkiste channel are subject to the ${L(T, "YouTube Terms of Service")}. I use the YouTube API Services to publish the videos and to read the channel statistics; see the privacy notice and the ${L(G, "Google Privacy Policy")} for details.</p>
<h2>Contact</h2>
<p>Questions and feedback: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  fr: {
    ds: `<h2>Chaîne YouTube et services d'API YouTube</h2>
<p>Je publie les vidéos de la chaîne Malkiste (@malkiste_eu) et je consulte les statistiques de la chaîne (vues, durée de visionnage, abonnés) via les services d'API YouTube. Cela ne concerne que des données agrégées de ma propre chaîne. Aucune donnée personnelle des visiteurs de ce site n'est traitée, et ce site n'intègre aucune vidéo YouTube. Le traitement des données par YouTube est régi par les ${L(T, "Conditions d'utilisation de YouTube")} et la ${L(G, "Politique de confidentialité de Google")}. Tu peux révoquer à tout moment l'accès accordé à l'application dans les ${L(R, "paramètres de sécurité Google")}.</p>`,
    nb: { pfad: "conditions-d-utilisation", nav: "Conditions d'utilisation", titel: "Conditions d'utilisation", beschreibung: "Conditions d'utilisation de Malkiste : les coloriages sont dans le domaine public (CC0) ; utilisation du site et de la chaîne YouTube.",
      html: `<h1>Conditions d'utilisation</h1>
<h2>Coloriages</h2>
<p>Les coloriages sont dans le domaine public (CC0 1.0). Tu peux les utiliser, les imprimer, les modifier et les partager librement, y compris à titre commercial et sans mention de la source.</p>
<h2>Utilisation du site</h2>
<p>Le site est gratuit et sans publicité. Je m'efforce d'en garantir l'exactitude et la disponibilité, sans toutefois offrir de garantie. Je peux modifier ou supprimer des contenus à tout moment.</p>
<h2>Vidéos sur YouTube</h2>
<p>Les vidéos de la chaîne Malkiste sont soumises aux ${L(T, "Conditions d'utilisation de YouTube")}. J'utilise les services d'API YouTube pour publier les vidéos et consulter les statistiques de la chaîne ; voir la politique de confidentialité et la ${L(G, "Politique de confidentialité de Google")}.</p>
<h2>Contact</h2>
<p>Questions et remarques : <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  it: {
    ds: `<h2>Canale YouTube e servizi API di YouTube</h2>
<p>Pubblico i video del canale Malkiste (@malkiste_eu) e leggo le statistiche del canale (visualizzazioni, tempo di visualizzazione, iscritti) tramite i servizi API di YouTube. Riguarda solo dati aggregati del mio canale. Non vengono trattati dati personali dei visitatori di questo sito, e il sito non incorpora video di YouTube. Il trattamento dei dati da parte di YouTube è disciplinato dai ${L(T, "Termini di servizio di YouTube")} e dall'${L(G, "Informativa sulla privacy di Google")}. Puoi revocare in qualsiasi momento l'accesso concesso all'app nelle ${L(R, "impostazioni di sicurezza di Google")}.</p>`,
    nb: { pfad: "condizioni-d-uso", nav: "Condizioni d'uso", titel: "Condizioni d'uso", beschreibung: "Condizioni d'uso di Malkiste: i disegni da colorare sono di pubblico dominio (CC0); uso del sito e del canale YouTube.",
      html: `<h1>Condizioni d'uso</h1>
<h2>Disegni da colorare</h2>
<p>I disegni da colorare sono di pubblico dominio (CC0 1.0). Puoi usarli, stamparli, modificarli e condividerli liberamente, anche a scopo commerciale e senza citare la fonte.</p>
<h2>Uso del sito</h2>
<p>Il sito è gratuito e senza pubblicità. Mi impegno a mantenerlo corretto e disponibile, ma non offro alcuna garanzia. Posso modificare o rimuovere contenuti in qualsiasi momento.</p>
<h2>Video su YouTube</h2>
<p>I video del canale Malkiste sono soggetti ai ${L(T, "Termini di servizio di YouTube")}. Uso i servizi API di YouTube per pubblicare i video e leggere le statistiche del canale; vedi l'informativa sulla privacy e l'${L(G, "Informativa sulla privacy di Google")}.</p>
<h2>Contatto</h2>
<p>Domande e segnalazioni: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  es: {
    ds: `<h2>Canal de YouTube y servicios de API de YouTube</h2>
<p>Publico los vídeos del canal Malkiste (@malkiste_eu) y consulto las estadísticas del canal (visualizaciones, tiempo de reproducción, suscriptores) mediante los servicios de API de YouTube. Solo se trata de datos agregados de mi propio canal. No se tratan datos personales de los visitantes de este sitio, y el sitio no incrusta vídeos de YouTube. El tratamiento de datos por parte de YouTube se rige por las ${L(T, "Condiciones del servicio de YouTube")} y la ${L(G, "Política de privacidad de Google")}. Puedes revocar en cualquier momento el acceso concedido a la aplicación en la ${L(R, "configuración de seguridad de Google")}.</p>`,
    nb: { pfad: "condiciones-de-uso", nav: "Condiciones de uso", titel: "Condiciones de uso", beschreibung: "Condiciones de uso de Malkiste: los dibujos para colorear son de dominio público (CC0); uso del sitio y del canal de YouTube.",
      html: `<h1>Condiciones de uso</h1>
<h2>Dibujos para colorear</h2>
<p>Los dibujos para colorear son de dominio público (CC0 1.0). Puedes usarlos, imprimirlos, modificarlos y compartirlos libremente, también con fines comerciales y sin indicar la fuente.</p>
<h2>Uso del sitio</h2>
<p>El sitio es gratuito y sin publicidad. Me esfuerzo por mantenerlo correcto y disponible, pero no ofrezco garantía alguna. Puedo modificar o eliminar contenidos en cualquier momento.</p>
<h2>Vídeos en YouTube</h2>
<p>Los vídeos del canal Malkiste están sujetos a las ${L(T, "Condiciones del servicio de YouTube")}. Uso los servicios de API de YouTube para publicar los vídeos y consultar las estadísticas del canal; consulta el aviso de privacidad y la ${L(G, "Política de privacidad de Google")}.</p>
<h2>Contacto</h2>
<p>Preguntas y comentarios: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  pt: {
    ds: `<h2>Canal do YouTube e serviços de API do YouTube</h2>
<p>Publico os vídeos do canal Malkiste (@malkiste_eu) e consulto as estatísticas do canal (visualizações, tempo de exibição, inscritos) através dos serviços de API do YouTube. Isto diz respeito apenas a dados agregados do meu próprio canal. Não são tratados dados pessoais dos visitantes deste site, e o site não incorpora vídeos do YouTube. O tratamento de dados pelo YouTube rege-se pelos ${L(T, "Termos de Serviço do YouTube")} e pela ${L(G, "Política de Privacidade da Google")}. Podes revogar a qualquer momento o acesso concedido à aplicação nas ${L(R, "definições de segurança da Google")}.</p>`,
    nb: { pfad: "termos-de-utilizacao", nav: "Termos de utilização", titel: "Termos de utilização", beschreibung: "Termos de utilização do Malkiste: os desenhos para colorir são de domínio público (CC0); utilização do site e do canal do YouTube.",
      html: `<h1>Termos de utilização</h1>
<h2>Desenhos para colorir</h2>
<p>Os desenhos para colorir são de domínio público (CC0 1.0). Podes usá-los, imprimi-los, alterá-los e partilhá-los livremente, também para fins comerciais e sem indicar a fonte.</p>
<h2>Utilização do site</h2>
<p>O site é gratuito e sem publicidade. Esforço-me por mantê-lo correto e disponível, mas não dou qualquer garantia. Posso alterar ou remover conteúdos a qualquer momento.</p>
<h2>Vídeos no YouTube</h2>
<p>Os vídeos do canal Malkiste estão sujeitos aos ${L(T, "Termos de Serviço do YouTube")}. Uso os serviços de API do YouTube para publicar os vídeos e consultar as estatísticas do canal; consulta o aviso de privacidade e a ${L(G, "Política de Privacidade da Google")}.</p>
<h2>Contacto</h2>
<p>Perguntas e sugestões: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  nl: {
    ds: `<h2>YouTube-kanaal en YouTube API Services</h2>
<p>Ik publiceer de video's van het kanaal Malkiste (@malkiste_eu) en lees de kanaalstatistieken (weergaven, kijktijd, abonnees) uit via de YouTube API Services. Het gaat alleen om samengevoegde gegevens van mijn eigen kanaal. Er worden geen persoonsgegevens van bezoekers van deze website verwerkt, en deze website sluit geen YouTube-video's in. Voor de gegevensverwerking door YouTube gelden de ${L(T, "Servicevoorwaarden van YouTube")} en het ${L(G, "Privacybeleid van Google")}. Je kunt de aan de app verleende toegang op elk moment intrekken in de ${L(R, "beveiligingsinstellingen van Google")}.</p>`,
    nb: { pfad: "gebruiksvoorwaarden", nav: "Gebruiksvoorwaarden", titel: "Gebruiksvoorwaarden", beschreibung: "Gebruiksvoorwaarden van Malkiste: de kleurplaten zijn publiek domein (CC0); gebruik van de website en het YouTube-kanaal.",
      html: `<h1>Gebruiksvoorwaarden</h1>
<h2>Kleurplaten</h2>
<p>De kleurplaten zijn publiek domein (CC0 1.0). Je mag ze vrij gebruiken, printen, aanpassen en delen, ook commercieel en zonder bronvermelding.</p>
<h2>Gebruik van de website</h2>
<p>De website is gratis en reclamevrij. Ik doe mijn best om haar correct en beschikbaar te houden, maar geef daarvoor geen garantie. Ik kan inhoud op elk moment wijzigen of verwijderen.</p>
<h2>Video's op YouTube</h2>
<p>Voor de video's op het kanaal Malkiste gelden de ${L(T, "Servicevoorwaarden van YouTube")}. Ik gebruik de YouTube API Services om de video's te publiceren en de kanaalstatistieken uit te lezen; zie de privacyverklaring en het ${L(G, "Privacybeleid van Google")}.</p>
<h2>Contact</h2>
<p>Vragen en opmerkingen: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  sv: {
    ds: `<h2>YouTube-kanal och YouTube API Services</h2>
<p>Jag publicerar videorna på kanalen Malkiste (@malkiste_eu) och läser kanalstatistik (visningar, visningstid, prenumeranter) via YouTube API Services. Det gäller bara sammanställda uppgifter från min egen kanal. Inga personuppgifter om besökare på den här webbplatsen behandlas, och webbplatsen bäddar inte in några YouTube-videor. För YouTubes databehandling gäller ${L(T, "YouTubes användarvillkor")} och ${L(G, "Googles integritetspolicy")}. Du kan när som helst återkalla åtkomsten som getts till appen i ${L(R, "Googles säkerhetsinställningar")}.</p>`,
    nb: { pfad: "anvandarvillkor", nav: "Användarvillkor", titel: "Användarvillkor", beschreibung: "Användarvillkor för Malkiste: målarbilderna är i det fria (CC0); användning av webbplatsen och YouTube-kanalen.",
      html: `<h1>Användarvillkor</h1>
<h2>Målarbilder</h2>
<p>Målarbilderna är i det fria (CC0 1.0). Du får använda, skriva ut, ändra och dela dem fritt, även kommersiellt och utan källhänvisning.</p>
<h2>Användning av webbplatsen</h2>
<p>Webbplatsen är gratis och reklamfri. Jag försöker hålla den korrekt och tillgänglig men lämnar ingen garanti. Jag kan ändra eller ta bort innehåll när som helst.</p>
<h2>Videor på YouTube</h2>
<p>För videorna på kanalen Malkiste gäller ${L(T, "YouTubes användarvillkor")}. Jag använder YouTube API Services för att publicera videorna och läsa kanalstatistik; se integritetsmeddelandet och ${L(G, "Googles integritetspolicy")}.</p>
<h2>Kontakt</h2>
<p>Frågor och synpunkter: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  da: {
    ds: `<h2>YouTube-kanal og YouTube API Services</h2>
<p>Jeg udgiver videoerne på kanalen Malkiste (@malkiste_eu) og læser kanalstatistikken (visninger, visningstid, abonnenter) via YouTube API Services. Det drejer sig kun om samlede data fra min egen kanal. Der behandles ingen personoplysninger om besøgende på denne hjemmeside, og hjemmesiden indlejrer ingen YouTube-videoer. For YouTubes databehandling gælder ${L(T, "YouTubes servicevilkår")} og ${L(G, "Googles privatlivspolitik")}. Du kan til enhver tid tilbagekalde den adgang, der er givet til appen, i ${L(R, "Googles sikkerhedsindstillinger")}.</p>`,
    nb: { pfad: "brugsvilkar", nav: "Brugsvilkår", titel: "Brugsvilkår", beschreibung: "Brugsvilkår for Malkiste: farvelægningsbillederne er offentlig ejendom (CC0); brug af hjemmesiden og YouTube-kanalen.",
      html: `<h1>Brugsvilkår</h1>
<h2>Farvelægningsbilleder</h2>
<p>Farvelægningsbillederne er offentlig ejendom (CC0 1.0). Du må frit bruge, printe, ændre og dele dem, også kommercielt og uden kildeangivelse.</p>
<h2>Brug af hjemmesiden</h2>
<p>Hjemmesiden er gratis og reklamefri. Jeg bestræber mig på at holde den korrekt og tilgængelig, men giver ingen garanti. Jeg kan til enhver tid ændre eller fjerne indhold.</p>
<h2>Videoer på YouTube</h2>
<p>For videoerne på kanalen Malkiste gælder ${L(T, "YouTubes servicevilkår")}. Jeg bruger YouTube API Services til at udgive videoerne og læse kanalstatistikken; se privatlivsoplysningerne og ${L(G, "Googles privatlivspolitik")}.</p>
<h2>Kontakt</h2>
<p>Spørgsmål og bemærkninger: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  no: {
    ds: `<h2>YouTube-kanal og YouTube API Services</h2>
<p>Jeg publiserer videoene på kanalen Malkiste (@malkiste_eu) og leser kanalstatistikken (visninger, visningstid, abonnenter) via YouTube API Services. Dette gjelder bare samlede data fra min egen kanal. Det behandles ingen personopplysninger om besøkende på denne nettsiden, og nettsiden bygger ikke inn YouTube-videoer. For YouTubes databehandling gjelder ${L(T, "YouTubes vilkår for bruk")} og ${L(G, "Googles personvernerklæring")}. Du kan når som helst trekke tilbake tilgangen som er gitt til appen, i ${L(R, "Googles sikkerhetsinnstillinger")}.</p>`,
    nb: { pfad: "bruksvilkar", nav: "Bruksvilkår", titel: "Bruksvilkår", beschreibung: "Bruksvilkår for Malkiste: fargeleggingsbildene er offentlig eiendom (CC0); bruk av nettsiden og YouTube-kanalen.",
      html: `<h1>Bruksvilkår</h1>
<h2>Fargeleggingsbilder</h2>
<p>Fargeleggingsbildene er offentlig eiendom (CC0 1.0). Du kan fritt bruke, skrive ut, endre og dele dem, også kommersielt og uten kildehenvisning.</p>
<h2>Bruk av nettsiden</h2>
<p>Nettsiden er gratis og reklamefri. Jeg forsøker å holde den korrekt og tilgjengelig, men gir ingen garanti. Jeg kan når som helst endre eller fjerne innhold.</p>
<h2>Videoer på YouTube</h2>
<p>For videoene på kanalen Malkiste gjelder ${L(T, "YouTubes vilkår for bruk")}. Jeg bruker YouTube API Services til å publisere videoene og lese kanalstatistikken; se personvernopplysningene og ${L(G, "Googles personvernerklæring")}.</p>
<h2>Kontakt</h2>
<p>Spørsmål og tilbakemeldinger: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  fi: {
    ds: `<h2>YouTube-kanava ja YouTube API Services</h2>
<p>Julkaisen Malkiste-kanavan (@malkiste_eu) videot ja luen kanavan tilastoja (katselukerrat, katseluaika, tilaajat) YouTube API Services -palvelun kautta. Tämä koskee vain oman kanavani koostettuja tietoja. Tämän sivuston kävijöiden henkilötietoja ei tällöin käsitellä, eikä sivustolle ole upotettu YouTube-videoita. YouTuben suorittamaan tietojenkäsittelyyn sovelletaan ${L(T, "YouTuben käyttöehtoja")} ja ${L(G, "Googlen tietosuojakäytäntöä")}. Voit milloin tahansa peruuttaa sovellukselle myönnetyt käyttöoikeudet ${L(R, "Googlen suojausasetuksissa")}.</p>`,
    nb: { pfad: "kayttoehdot", nav: "Käyttöehdot", titel: "Käyttöehdot", beschreibung: "Malkiste-sivuston käyttöehdot: värityskuvat ovat tekijänoikeuksista vapaita (CC0); sivuston ja YouTube-kanavan käyttö.",
      html: `<h1>Käyttöehdot</h1>
<h2>Värityskuvat</h2>
<p>Värityskuvat ovat tekijänoikeuksista vapaita (CC0 1.0). Saat vapaasti käyttää, tulostaa, muokata ja jakaa niitä, myös kaupallisesti ja lähdettä mainitsematta.</p>
<h2>Sivuston käyttö</h2>
<p>Sivusto on maksuton ja mainokseton. Pyrin pitämään sen tiedot oikeina ja sivuston saatavilla, mutta en anna siitä takuuta. Voin muuttaa sisältöä tai poistaa sitä milloin tahansa.</p>
<h2>Videot YouTubessa</h2>
<p>Malkiste-kanavan videoihin sovelletaan ${L(T, "YouTuben käyttöehtoja")}. Käytän YouTube API Services -palvelua videoiden julkaisemiseen ja kanavan tilastojen lukemiseen; lisätietoja on tietosuojaselosteessa ja ${L(G, "Googlen tietosuojakäytännössä")}.</p>
<h2>Yhteystiedot</h2>
<p>Kysymykset ja huomautukset: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  cs: {
    ds: `<h2>Kanál YouTube a služby YouTube API</h2>
<p>Videa kanálu Malkiste (@malkiste_eu) nahrávám prostřednictvím služeb YouTube API a jejich pomocí také načítám statistiky kanálu (zhlédnutí, doba sledování, odběratelé). Týká se to pouze souhrnných údajů mého vlastního kanálu. Osobní údaje návštěvníků této stránky se přitom nezpracovávají a tato stránka nevkládá žádná videa z YouTube. Zpracování údajů službou YouTube se řídí ${L(T, "smluvními podmínkami služby YouTube")} a ${L(G, "zásadami ochrany soukromí společnosti Google")}. Přístup udělený aplikaci můžete kdykoli odvolat v ${L(R, "nastavení zabezpečení Google")}.</p>`,
    nb: { pfad: "podminky-pouziti", nav: "Podmínky použití", titel: "Podmínky použití", beschreibung: "Podmínky použití Malkiste: omalovánky jsou volná díla (CC0); používání stránky a kanálu YouTube.",
      html: `<h1>Podmínky použití</h1>
<h2>Omalovánky</h2>
<p>Omalovánky jsou volná díla (CC0 1.0). Můžete je volně používat, tisknout, upravovat a šířit, a to i komerčně a bez uvedení zdroje.</p>
<h2>Používání stránky</h2>
<p>Stránka je bezplatná a bez reklam. Snažím se o správnost a dostupnost, neposkytuji však na ně žádnou záruku. Obsah mohu kdykoli změnit nebo odstranit.</p>
<h2>Videa na YouTube</h2>
<p>Pro videa na kanálu Malkiste platí ${L(T, "smluvní podmínky služby YouTube")}. Ke zveřejňování videí a vyhodnocování statistik kanálu používám služby YouTube API; podrobnosti najdete v informacích o ochraně osobních údajů a v ${L(G, "zásadách ochrany soukromí společnosti Google")}.</p>
<h2>Kontakt</h2>
<p>Dotazy a připomínky: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
  pl: {
    ds: `<h2>Kanał YouTube i usługi API YouTube</h2>
<p>Publikuję filmy na kanale Malkiste (@malkiste_eu) i odczytuję statystyki kanału (wyświetlenia, czas oglądania, subskrybenci) za pomocą usług API YouTube. Dotyczy to wyłącznie zbiorczych danych mojego własnego kanału. Dane osobowe odwiedzających tę stronę nie są przetwarzane, a strona nie osadza filmów z YouTube. Przetwarzanie danych przez YouTube podlega ${L(T, "Warunkom korzystania z usługi YouTube")} oraz ${L(G, "Polityce prywatności Google")}. Dostęp udzielony aplikacji możesz w każdej chwili cofnąć w ${L(R, "ustawieniach zabezpieczeń Google")}.</p>`,
    nb: { pfad: "warunki-korzystania", nav: "Warunki korzystania", titel: "Warunki korzystania", beschreibung: "Warunki korzystania z Malkiste: kolorowanki są własnością publiczną (CC0); korzystanie ze strony i kanału YouTube.",
      html: `<h1>Warunki korzystania</h1>
<h2>Kolorowanki</h2>
<p>Kolorowanki są własnością publiczną (CC0 1.0). Możesz je swobodnie wykorzystywać, drukować, zmieniać i udostępniać, także komercyjnie i bez podawania źródła.</p>
<h2>Korzystanie ze strony</h2>
<p>Strona jest bezpłatna i bez reklam. Dbam o jej poprawność i dostępność, ale nie udzielam gwarancji. W każdej chwili mogę zmienić lub usunąć treści.</p>
<h2>Filmy na YouTube</h2>
<p>Filmy na kanale Malkiste podlegają ${L(T, "Warunkom korzystania z usługi YouTube")}. Korzystam z usług API YouTube, aby publikować filmy i odczytywać statystyki kanału; zobacz informacje o ochronie danych oraz ${L(G, "Politykę prywatności Google")}.</p>
<h2>Kontakt</h2>
<p>Pytania i uwagi: <a href="mailto:kontakt@janrenz.de">kontakt@janrenz.de</a>.</p>` },
  },
};
