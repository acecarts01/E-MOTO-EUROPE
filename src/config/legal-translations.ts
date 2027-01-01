// src/config/legal-translations.ts - the legal pages in the languages other than German and English.
// Same content as the German and English texts in app/[locale]/<page>/page.tsx: change all of them together.
import { CONTACT, SITE } from '@/src/config/site';

type Lang = 'fr' | 'it' | 'es' | 'pt' | 'nl' | 'pl' | 'cs';
type LegalPage = 'agb' | 'datenschutz' | 'impressum' | 'widerruf' | 'batteriehinweise';

const page = (...sections: [string, ...string[]][]) =>
  sections.map(([h, ...ps]) => `<h2>${h}</h2>\n${ps.map((p) => `<p>${p}</p>`).join('\n')}`).join('\n');

const COMPANY = `${SITE.legalName}<br />\n${CONTACT.address}`;
const COURT = CONTACT.commercialRegistry.split(' ')[1];
const REGISTER = CONTACT.commercialRegistry.split(' ').slice(2).join(' ');

export const LEGAL_TRANSLATIONS: Record<LegalPage, Record<Lang, string>> = {
  agb: {
    fr: page(
      ['1. Champ d’application', `Les présentes conditions générales de vente s’appliquent à toutes les commandes passées sur la boutique en ligne de ${SITE.legalName}.`],
      ['2. Conclusion du contrat', 'La présentation des produits dans la boutique en ligne ne constitue pas une offre juridiquement contraignante, mais un catalogue en ligne sans engagement. En cliquant sur le bouton de commande, vous passez une commande ferme des articles contenus dans votre panier.'],
      ['3. Conditions de paiement', 'Nous proposons uniquement les moyens de paiement sécurisés indiqués lors de la commande : virement SEPA à l’avance, virement SEPA instantané, carte bancaire et cryptomonnaies (BTC/USDT). PayPal n’est pas proposé en raison de contraintes réglementaires applicables aux batteries de traction haute tension.'],
      ['4. Avertissement et homologation routière', 'Le client est expressément informé que les kits de conversion de plus de 250 W et les motos électriques sans certificat de conformité (CoC) sont des engins de sport exclusivement tout-terrain et ne doivent pas être utilisés sur la voie publique.'],
    ),
    it: page(
      ['1. Ambito di applicazione', `Le presenti condizioni generali si applicano a tutti gli ordini effettuati tramite il negozio online di ${SITE.legalName}.`],
      ['2. Conclusione del contratto', 'La presentazione dei prodotti nel negozio online non costituisce un’offerta giuridicamente vincolante, ma un catalogo online non impegnativo. Cliccando sul pulsante d’ordine inviate un ordine vincolante per gli articoli nel carrello.'],
      ['3. Condizioni di pagamento', 'Offriamo esclusivamente i metodi di pagamento sicuri indicati durante l’ordine: bonifico SEPA anticipato, bonifico istantaneo, carta di credito e criptovalute (BTC/USDT). PayPal non è disponibile a causa di vincoli normativi per le batterie di trazione ad alta tensione.'],
      ['4. Avvertenza e omologazione stradale', 'Il cliente è espressamente informato che i kit di conversione oltre 250 W e le moto elettriche senza documenti CoC sono attrezzature sportive esclusivamente off-road e non possono essere utilizzati su strade pubbliche.'],
    ),
    es: page(
      ['1. Ámbito de aplicación', `Las presentes condiciones generales se aplican a todos los pedidos realizados a través de la tienda en línea de ${SITE.legalName}.`],
      ['2. Celebración del contrato', 'La presentación de los productos en la tienda en línea no constituye una oferta jurídicamente vinculante, sino un catálogo en línea sin compromiso. Al hacer clic en el botón de pedido, realiza un pedido vinculante de los artículos de su cesta.'],
      ['3. Condiciones de pago', 'Ofrecemos únicamente los métodos de pago seguros indicados durante el pedido: transferencia SEPA anticipada, transferencia instantánea, tarjeta de crédito y criptomonedas (BTC/USDT). PayPal no se ofrece debido a restricciones normativas para baterías de tracción de alta tensión.'],
      ['4. Advertencia y homologación', 'Se informa expresamente al cliente de que los kits de conversión de más de 250 W y las motos eléctricas sin certificado CoC son equipos deportivos exclusivamente off-road y no pueden utilizarse en vías públicas.'],
    ),
    pt: page(
      ['1. Âmbito de aplicação', `As presentes condições gerais aplicam-se a todas as encomendas efetuadas através da loja online da ${SITE.legalName}.`],
      ['2. Celebração do contrato', 'A apresentação dos produtos na loja online não constitui uma proposta juridicamente vinculativa, mas sim um catálogo online sem compromisso. Ao clicar no botão de encomenda, efetua uma encomenda vinculativa dos artigos que estão no carrinho.'],
      ['3. Condições de pagamento', 'Disponibilizamos exclusivamente os métodos de pagamento seguros indicados durante a encomenda: transferência SEPA antecipada, transferência instantânea, cartão de crédito e criptomoedas (BTC/USDT). O PayPal não é disponibilizado devido a restrições regulamentares para baterias de tração de alta tensão.'],
      ['4. Aviso e homologação para estrada', 'O cliente é expressamente informado de que os kits de conversão acima de 250 W e as motos elétricas sem certificado CoC são equipamento desportivo exclusivamente off-road e não podem ser utilizados na via pública.'],
    ),
    nl: page(
      ['1. Toepassingsgebied', `Deze algemene voorwaarden gelden voor alle bestellingen die via de webshop van ${SITE.legalName} worden geplaatst.`],
      ['2. Totstandkoming van de overeenkomst', 'De weergave van producten in de webshop is geen juridisch bindend aanbod, maar een vrijblijvende onlinecatalogus. Door op de bestelknop te klikken plaatst u een bindende bestelling voor de artikelen in uw winkelwagen.'],
      ['3. Betalingsvoorwaarden', 'Wij bieden uitsluitend de veilige betaalmethoden aan die tijdens het bestellen worden genoemd: SEPA-vooruitbetaling, SEPA Instant, creditcard en cryptovaluta (BTC/USDT). PayPal wordt niet aangeboden vanwege wettelijke beperkingen voor hoogspannings-tractieaccu’s.'],
      ['4. Waarschuwing en toelating op de weg', 'De klant wordt er uitdrukkelijk op gewezen dat ombouwsets van meer dan 250 W en e-moto’s zonder CoC-papieren uitsluitend offroad-sportmateriaal zijn en niet op de openbare weg mogen worden gebruikt.'],
    ),
    pl: page(
      ['1. Zakres obowiązywania', `Niniejsze ogólne warunki handlowe obowiązują dla wszystkich zamówień składanych w sklepie internetowym ${SITE.legalName}.`],
      ['2. Zawarcie umowy', 'Prezentacja produktów w sklepie internetowym nie stanowi prawnie wiążącej oferty, lecz niezobowiązujący katalog online. Klikając przycisk zamówienia, składają Państwo wiążące zamówienie na towary znajdujące się w koszyku.'],
      ['3. Warunki płatności', 'Oferujemy wyłącznie bezpieczne metody płatności wskazane podczas składania zamówienia: przedpłatę SEPA, przelew SEPA Instant, kartę kredytową oraz kryptowaluty (BTC/USDT). PayPal nie jest oferowany ze względu na ograniczenia regulacyjne dotyczące wysokonapięciowych akumulatorów trakcyjnych.'],
      ['4. Ostrzeżenie i dopuszczenie do ruchu', 'Klient zostaje wyraźnie poinformowany, że zestawy konwersyjne powyżej 250 W oraz motocykle elektryczne bez dokumentów CoC są sprzętem sportowym wyłącznie do użytku terenowego i nie mogą być używane na drogach publicznych.'],
    ),
    cs: page(
      ['1. Rozsah platnosti', `Tyto všeobecné obchodní podmínky platí pro všechny objednávky zadané v internetovém obchodě ${SITE.legalName}.`],
      ['2. Uzavření smlouvy', 'Prezentace výrobků v internetovém obchodě nepředstavuje právně závaznou nabídku, ale nezávazný online katalog. Kliknutím na objednávkové tlačítko zadáváte závaznou objednávku zboží v košíku.'],
      ['3. Platební podmínky', 'Nabízíme výhradně bezpečné způsoby platby uvedené v průběhu objednávky: platbu předem převodem SEPA, okamžitý převod SEPA Instant, kreditní kartu a kryptoměny (BTC/USDT). PayPal nenabízíme z důvodu regulatorních omezení pro vysokonapěťové trakční baterie.'],
      ['4. Upozornění a provoz na silnicích', 'Zákazník je výslovně upozorněn, že přestavbové sady nad 250 W a elektrické motocykly bez dokladů CoC jsou sportovním vybavením určeným výhradně do terénu a nesmějí se používat na veřejných komunikacích.'],
    ),
  },
  datenschutz: {
    fr: page(
      ['1. La protection des données en bref', 'Nous prenons la protection de vos données personnelles très au sérieux. Nous les traitons de manière confidentielle et conformément à la réglementation en matière de protection des données (RGPD).'],
      ['2. Collecte de données sur notre site', 'Le traitement des données sur ce site est effectué par l’exploitant du site. Vous trouverez ses coordonnées dans les mentions légales.'],
      ['3. Chiffrement SSL ou TLS', 'Pour des raisons de sécurité et afin de protéger la transmission de contenus confidentiels, ce site utilise un chiffrement SSL ou TLS.'],
      ['4. Cookies', 'Nous utilisons uniquement des cookies techniquement nécessaires au fonctionnement du panier et au choix de la langue.'],
    ),
    it: page(
      ['1. La protezione dei dati in breve', 'Prendiamo molto sul serio la protezione dei vostri dati personali. Li trattiamo in modo riservato e nel rispetto delle norme sulla protezione dei dati (GDPR).'],
      ['2. Raccolta dei dati sul nostro sito', 'Il trattamento dei dati su questo sito è effettuato dal gestore del sito. I dati di contatto si trovano nelle note legali.'],
      ['3. Crittografia SSL o TLS', 'Per motivi di sicurezza e per proteggere la trasmissione di contenuti riservati, questo sito utilizza la crittografia SSL o TLS.'],
      ['4. Cookie', 'Utilizziamo esclusivamente cookie tecnici necessari per il funzionamento del carrello e per la scelta della lingua.'],
    ),
    es: page(
      ['1. La protección de datos de un vistazo', 'Nos tomamos muy en serio la protección de sus datos personales. Los tratamos de forma confidencial y conforme a la normativa de protección de datos (RGPD).'],
      ['2. Recogida de datos en nuestro sitio web', 'El tratamiento de datos en este sitio web lo realiza el titular del sitio. Encontrará los datos de contacto en el aviso legal.'],
      ['3. Cifrado SSL o TLS', 'Por motivos de seguridad y para proteger la transmisión de contenidos confidenciales, este sitio utiliza cifrado SSL o TLS.'],
      ['4. Cookies', 'Utilizamos únicamente cookies técnicamente necesarias para el funcionamiento de la cesta y la selección de idioma.'],
    ),
    pt: page(
      ['1. A proteção de dados em resumo', 'Levamos muito a sério a proteção dos seus dados pessoais. Tratamo-los de forma confidencial e de acordo com a legislação de proteção de dados (RGPD).'],
      ['2. Recolha de dados no nosso site', 'O tratamento de dados neste site é efetuado pelo operador do site. Os dados de contacto encontram-se no aviso legal.'],
      ['3. Encriptação SSL ou TLS', 'Por motivos de segurança e para proteger a transmissão de conteúdos confidenciais, este site utiliza encriptação SSL ou TLS.'],
      ['4. Cookies', 'Utilizamos exclusivamente cookies tecnicamente necessários para o funcionamento do carrinho e para a escolha do idioma.'],
    ),
    nl: page(
      ['1. Privacy in het kort', 'Wij nemen de bescherming van uw persoonsgegevens zeer serieus. Wij behandelen uw gegevens vertrouwelijk en volgens de wettelijke privacyregels (AVG).'],
      ['2. Gegevensverzameling op onze website', 'De gegevensverwerking op deze website wordt uitgevoerd door de exploitant van de website. De contactgegevens vindt u in het colofon.'],
      ['3. SSL- of TLS-versleuteling', 'Om veiligheidsredenen en om de overdracht van vertrouwelijke inhoud te beschermen, gebruikt deze site SSL- of TLS-versleuteling.'],
      ['4. Cookies', 'Wij gebruiken uitsluitend technisch noodzakelijke cookies die nodig zijn voor de winkelwagen en de taalkeuze.'],
    ),
    pl: page(
      ['1. Ochrona danych w skrócie', 'Bardzo poważnie traktujemy ochronę Państwa danych osobowych. Przetwarzamy je poufnie i zgodnie z przepisami o ochronie danych (RODO).'],
      ['2. Gromadzenie danych na naszej stronie', 'Dane na tej stronie przetwarza jej operator. Dane kontaktowe znajdują się w nocie prawnej.'],
      ['3. Szyfrowanie SSL lub TLS', 'Ze względów bezpieczeństwa oraz w celu ochrony przesyłania poufnych treści ta strona korzysta z szyfrowania SSL lub TLS.'],
      ['4. Pliki cookie', 'Używamy wyłącznie technicznie niezbędnych plików cookie, które są potrzebne do działania koszyka i wyboru języka.'],
    ),
    cs: page(
      ['1. Ochrana údajů ve zkratce', 'Ochranu vašich osobních údajů bereme velmi vážně. Zacházíme s nimi důvěrně a v souladu s předpisy o ochraně osobních údajů (GDPR).'],
      ['2. Shromažďování údajů na našem webu', 'Údaje na tomto webu zpracovává jeho provozovatel. Kontaktní údaje najdete v impresu.'],
      ['3. Šifrování SSL nebo TLS', 'Z bezpečnostních důvodů a k ochraně přenosu důvěrného obsahu používá tento web šifrování SSL nebo TLS.'],
      ['4. Soubory cookie', 'Používáme výhradně technicky nezbytné soubory cookie, které jsou potřebné pro fungování košíku a volbu jazyka.'],
    ),
  },
  impressum: {
    fr: page(
      ['Informations conformément au § 5 DDG (Allemagne)', COMPANY],
      ['Contact', `Téléphone : ${CONTACT.phone}<br />\nE-mail : ${CONTACT.emailEncoded}`],
      ['Inscription au registre', `Inscription au registre du commerce.<br />\nTribunal d’enregistrement : ${COURT}<br />\nNuméro d’enregistrement : ${REGISTER}`],
      ['Numéro de TVA', `Numéro d’identification TVA conformément au § 27 a de la loi allemande sur la TVA :<br />\n${CONTACT.vatId}`],
      ['Règlement des litiges dans l’UE', 'La plateforme européenne de règlement en ligne des litiges (RLL) a été fermée le 20 juillet 2025.'],
    ),
    it: page(
      ['Informazioni ai sensi del § 5 DDG (Germania)', COMPANY],
      ['Contatti', `Telefono: ${CONTACT.phone}<br />\nE-mail: ${CONTACT.emailEncoded}`],
      ['Iscrizione al registro', `Iscrizione nel registro delle imprese.<br />\nTribunale del registro: ${COURT}<br />\nNumero di registro: ${REGISTER}`],
      ['Partita IVA', `Numero di identificazione IVA ai sensi del § 27 a della legge tedesca sull’IVA:<br />\n${CONTACT.vatId}`],
      ['Risoluzione delle controversie UE', 'La piattaforma europea per la risoluzione online delle controversie (ODR) è stata chiusa il 20 luglio 2025.'],
    ),
    es: page(
      ['Información según el § 5 DDG (Alemania)', COMPANY],
      ['Contacto', `Teléfono: ${CONTACT.phone}<br />\nCorreo electrónico: ${CONTACT.emailEncoded}`],
      ['Inscripción registral', `Inscripción en el registro mercantil.<br />\nTribunal de registro: ${COURT}<br />\nNúmero de registro: ${REGISTER}`],
      ['NIF-IVA', `Número de identificación a efectos del IVA según el § 27 a de la ley alemana del IVA:<br />\n${CONTACT.vatId}`],
      ['Resolución de litigios en la UE', 'La plataforma europea de resolución de litigios en línea (RLL) se cerró el 20 de julio de 2025.'],
    ),
    pt: page(
      ['Informações nos termos do § 5 DDG (Alemanha)', COMPANY],
      ['Contacto', `Telefone: ${CONTACT.phone}<br />\nE-mail: ${CONTACT.emailEncoded}`],
      ['Registo comercial', `Inscrição no registo comercial.<br />\nTribunal de registo: ${COURT}<br />\nNúmero de registo: ${REGISTER}`],
      ['Número de IVA', `Número de identificação de IVA nos termos do § 27 a da lei alemã do IVA:<br />\n${CONTACT.vatId}`],
      ['Resolução de litígios na UE', 'A plataforma europeia de resolução de litígios em linha (RLL) foi encerrada em 20 de julho de 2025.'],
    ),
    nl: page(
      ['Gegevens volgens § 5 DDG (Duitsland)', COMPANY],
      ['Contact', `Telefoon: ${CONTACT.phone}<br />\nE-mail: ${CONTACT.emailEncoded}`],
      ['Registerinschrijving', `Inschrijving in het handelsregister.<br />\nRegisterrechtbank: ${COURT}<br />\nRegisternummer: ${REGISTER}`],
      ['Btw-nummer', `Btw-identificatienummer volgens § 27 a van de Duitse btw-wet:<br />\n${CONTACT.vatId}`],
      ['Geschillenbeslechting in de EU', 'Het Europese platform voor onlinegeschillenbeslechting (ODR) is op 20 juli 2025 gesloten.'],
    ),
    pl: page(
      ['Informacje zgodnie z § 5 DDG (Niemcy)', COMPANY],
      ['Kontakt', `Telefon: ${CONTACT.phone}<br />\nE-mail: ${CONTACT.emailEncoded}`],
      ['Wpis do rejestru', `Wpis do rejestru handlowego.<br />\nSąd rejestrowy: ${COURT}<br />\nNumer rejestru: ${REGISTER}`],
      ['Numer VAT', `Numer identyfikacji podatkowej VAT zgodnie z § 27 a niemieckiej ustawy o VAT:<br />\n${CONTACT.vatId}`],
      ['Rozstrzyganie sporów w UE', 'Unijna platforma internetowego rozstrzygania sporów (ODR) została zamknięta 20 lipca 2025 r.'],
    ),
    cs: page(
      ['Údaje podle § 5 DDG (Německo)', COMPANY],
      ['Kontakt', `Telefon: ${CONTACT.phone}<br />\nE-mail: ${CONTACT.emailEncoded}`],
      ['Zápis v rejstříku', `Zápis v obchodním rejstříku.<br />\nRejstříkový soud: ${COURT}<br />\nČíslo zápisu: ${REGISTER}`],
      ['DIČ', `Daňové identifikační číslo (DPH) podle § 27 a německého zákona o DPH:<br />\n${CONTACT.vatId}`],
      ['Řešení sporů v EU', 'Evropská platforma pro řešení sporů on-line (ODR) byla ukončena 20. července 2025.'],
    ),
  },
  widerruf: {
    fr: page(
      ['Droit de rétractation', 'Vous avez le droit de vous rétracter du présent contrat dans un délai de quatorze jours sans donner de motif.', 'Le délai de rétractation expire quatorze jours après le jour où vous-même, ou un tiers désigné par vous et autre que le transporteur, avez pris possession des biens.'],
      ['Exclusion du droit de rétractation', 'Le droit de rétractation ne s’applique pas aux contrats portant sur la livraison de biens qui ne sont pas préfabriqués et dont la fabrication repose sur un choix individuel ou une décision du consommateur, ou qui sont clairement adaptés à ses besoins personnels (par exemple les kits de conversion sur mesure).'],
      ['Frais de retour', 'Nous prenons en charge les frais de renvoi des marchandises.'],
    ),
    it: page(
      ['Diritto di recesso', 'Avete il diritto di recedere dal presente contratto entro quattordici giorni senza indicarne le ragioni.', 'Il periodo di recesso scade dopo quattordici giorni dal giorno in cui voi, o un terzo da voi designato e diverso dal vettore, avete acquisito il possesso fisico dei beni.'],
      ['Esclusione del diritto di recesso', 'Il diritto di recesso non si applica ai contratti per la fornitura di beni non prefabbricati, realizzati sulla base di una scelta o decisione individuale del consumatore o chiaramente personalizzati in base alle sue esigenze (ad esempio kit di conversione su misura).'],
      ['Spese di restituzione', 'Le spese per la restituzione della merce sono a nostro carico.'],
    ),
    es: page(
      ['Derecho de desistimiento', 'Tiene derecho a desistir del presente contrato en un plazo de catorce días sin necesidad de justificación.', 'El plazo de desistimiento expira a los catorce días del día en que usted, o un tercero indicado por usted distinto del transportista, adquirió la posesión material de los bienes.'],
      ['Exclusión del derecho de desistimiento', 'El derecho de desistimiento no se aplica a los contratos de suministro de bienes no prefabricados, para cuya fabricación sea determinante una elección o decisión individual del consumidor, o que estén claramente adaptados a sus necesidades personales (por ejemplo, kits de conversión a medida).'],
      ['Gastos de devolución', 'Nosotros asumimos los gastos de devolución de los bienes.'],
    ),
    pt: page(
      ['Direito de livre resolução', 'Tem o direito de resolver o presente contrato no prazo de catorze dias sem necessidade de indicar qualquer motivo.', 'O prazo de resolução termina catorze dias a contar do dia em que o consumidor, ou um terceiro por si indicado que não seja o transportador, adquiriu a posse física dos bens.'],
      ['Exclusão do direito de livre resolução', 'O direito de livre resolução não se aplica a contratos de fornecimento de bens não pré-fabricados, para cuja produção seja determinante uma escolha ou decisão individual do consumidor, ou que sejam claramente personalizados de acordo com as suas necessidades (por exemplo, kits de conversão à medida).'],
      ['Custos de devolução', 'Os custos da devolução dos bens são suportados por nós.'],
    ),
    nl: page(
      ['Herroepingsrecht', 'U heeft het recht om deze overeenkomst binnen veertien dagen zonder opgave van redenen te herroepen.', 'De herroepingstermijn verstrijkt veertien dagen na de dag waarop u, of een door u aangewezen derde die niet de vervoerder is, de goederen fysiek in bezit heeft gekregen.'],
      ['Uitsluiting van het herroepingsrecht', 'Het herroepingsrecht geldt niet voor overeenkomsten voor de levering van goederen die niet geprefabriceerd zijn en die worden vervaardigd op basis van een individuele keuze of beslissing van de consument, of die duidelijk zijn afgestemd op de persoonlijke behoeften van de consument (bijvoorbeeld ombouwsets op maat).'],
      ['Retourkosten', 'Wij dragen de kosten voor het terugzenden van de goederen.'],
    ),
    pl: page(
      ['Prawo do odstąpienia od umowy', 'Mają Państwo prawo odstąpić od niniejszej umowy w terminie czternastu dni bez podania przyczyny.', 'Termin do odstąpienia od umowy wygasa po upływie czternastu dni od dnia, w którym Państwo lub wskazana przez Państwa osoba trzecia, inna niż przewoźnik, weszli w posiadanie towaru.'],
      ['Wyłączenie prawa do odstąpienia', 'Prawo do odstąpienia nie przysługuje w przypadku umów o dostawę towarów, które nie są prefabrykowane i do których wytworzenia decydujący jest indywidualny wybór lub decyzja konsumenta, albo które są wyraźnie dostosowane do jego osobistych potrzeb (np. zestawy konwersyjne na zamówienie).'],
      ['Koszty zwrotu', 'Koszty zwrotu towarów ponosimy my.'],
    ),
    cs: page(
      ['Právo na odstoupení od smlouvy', 'Máte právo odstoupit od této smlouvy do čtrnácti dnů bez udání důvodu.', 'Lhůta pro odstoupení činí čtrnáct dnů ode dne, kdy jste vy nebo vámi určená třetí osoba, která není dopravcem, převzali zboží.'],
      ['Vyloučení práva na odstoupení', 'Právo na odstoupení se nevztahuje na smlouvy o dodání zboží, které není předem vyrobené a pro jehož výrobu je rozhodující individuální volba nebo rozhodnutí spotřebitele, nebo které je zjevně přizpůsobeno jeho osobním potřebám (např. přestavbové sady na zakázku).'],
      ['Náklady na vrácení', 'Náklady na vrácení zboží neseme my.'],
    ),
  },
  batteriehinweise: {
    fr: page(
      ['Informations sur l’élimination des piles et batteries (BattG)', 'Dans le cadre de la vente de batteries ou de la livraison d’appareils contenant des batteries, nous sommes tenus de vous informer de ce qui suit :', 'En tant qu’utilisateur final, vous êtes légalement tenu de rapporter les batteries usagées. Vous pouvez remettre gratuitement à notre entrepôt d’expédition (adresse de livraison) les batteries usagées que nous proposons ou avons proposées à l’état neuf.'],
      ['Déchets d’équipements électriques et électroniques (ElektroG)', 'Les équipements électriques et électroniques usagés ne doivent pas être jetés avec les ordures ménagères. Le symbole de la poubelle barrée signifie que l’appareil doit être collecté séparément des déchets municipaux non triés.', `Notre numéro d’enregistrement DEEE : ${CONTACT.weeeReg}`],
    ),
    it: page(
      ['Informazioni sullo smaltimento delle batterie (BattG)', 'In relazione alla vendita di batterie o alla fornitura di apparecchi contenenti batterie, siamo tenuti a informarvi di quanto segue:', 'Come utenti finali siete tenuti per legge a restituire le batterie usate. Potete riconsegnare gratuitamente al nostro magazzino di spedizione (indirizzo di consegna) le batterie usate che vendiamo o abbiamo venduto come nuove.'],
      ['Rifiuti di apparecchiature elettriche ed elettroniche (ElektroG)', 'Le apparecchiature elettriche ed elettroniche usate non devono essere smaltite con i rifiuti domestici. Il simbolo del bidone barrato indica che l’apparecchio va raccolto separatamente dai rifiuti urbani indifferenziati.', `Il nostro numero di registrazione RAEE: ${CONTACT.weeeReg}`],
    ),
    es: page(
      ['Información sobre la eliminación de baterías (BattG)', 'En relación con la venta de baterías o el suministro de aparatos que contienen baterías, estamos obligados a informarle de lo siguiente:', 'Como usuario final, está obligado por ley a devolver las baterías usadas. Puede entregar gratuitamente en nuestro almacén de envíos (dirección de entrega) las baterías usadas que vendemos o hemos vendido como nuevas.'],
      ['Residuos de aparatos eléctricos y electrónicos (ElektroG)', 'Los aparatos eléctricos y electrónicos usados no deben desecharse con la basura doméstica. El símbolo del contenedor tachado significa que el aparato debe recogerse por separado de los residuos municipales sin clasificar.', `Nuestro número de registro RAEE: ${CONTACT.weeeReg}`],
    ),
    pt: page(
      ['Informações sobre a eliminação de baterias (BattG)', 'No âmbito da venda de baterias ou do fornecimento de aparelhos que contêm baterias, somos obrigados a informá-lo do seguinte:', 'Como utilizador final, é legalmente obrigado a devolver as baterias usadas. Pode entregar gratuitamente no nosso armazém de expedição (morada de entrega) as baterias usadas que vendemos ou vendemos anteriormente como novas.'],
      ['Resíduos de equipamentos elétricos e eletrónicos (ElektroG)', 'Os equipamentos elétricos e eletrónicos usados não podem ser eliminados com o lixo doméstico. O símbolo do contentor riscado significa que o aparelho deve ser recolhido separadamente dos resíduos urbanos indiferenciados.', `O nosso número de registo REEE: ${CONTACT.weeeReg}`],
    ),
    nl: page(
      ['Informatie over het inleveren van batterijen (BattG)', 'In verband met de verkoop van batterijen of de levering van apparaten die batterijen bevatten, zijn wij verplicht u op het volgende te wijzen:', 'Als eindgebruiker bent u wettelijk verplicht gebruikte batterijen in te leveren. Oude batterijen die wij als nieuw in ons assortiment hebben of hebben gehad, kunt u kosteloos inleveren bij ons verzendmagazijn (afleveradres).'],
      ['Afgedankte elektrische en elektronische apparatuur (ElektroG)', 'Afgedankte elektrische en elektronische apparatuur mag niet met het huisvuil worden weggegooid. Het symbool van de doorgestreepte vuilnisbak betekent dat het apparaat gescheiden van ongesorteerd huishoudelijk afval moet worden ingezameld.', `Ons WEEE-registratienummer: ${CONTACT.weeeReg}`],
    ),
    pl: page(
      ['Informacje o utylizacji baterii (BattG)', 'W związku ze sprzedażą baterii lub dostawą urządzeń zawierających baterie jesteśmy zobowiązani poinformować o następujących kwestiach:', 'Jako użytkownicy końcowi są Państwo prawnie zobowiązani do zwrotu zużytych baterii. Zużyte baterie, które oferujemy lub oferowaliśmy jako nowe, można bezpłatnie oddać w naszym magazynie wysyłkowym (adres dostawy).'],
      ['Zużyty sprzęt elektryczny i elektroniczny (ElektroG)', 'Zużytego sprzętu elektrycznego i elektronicznego nie wolno wyrzucać razem z odpadami domowymi. Symbol przekreślonego kosza oznacza, że urządzenie należy zbierać oddzielnie od niesortowanych odpadów komunalnych.', `Nasz numer rejestracyjny WEEE: ${CONTACT.weeeReg}`],
    ),
    cs: page(
      ['Informace o likvidaci baterií (BattG)', 'V souvislosti s prodejem baterií nebo dodáním zařízení obsahujících baterie jsme povinni vás upozornit na následující:', 'Jako koncoví uživatelé jste ze zákona povinni použité baterie vrátit. Staré baterie, které máme nebo jsme měli v sortimentu jako nové, můžete bezplatně odevzdat v našem expedičním skladu (dodací adresa).'],
      ['Odpadní elektrická a elektronická zařízení (ElektroG)', 'Vysloužilá elektrická a elektronická zařízení se nesmějí vyhazovat do domovního odpadu. Symbol přeškrtnuté popelnice znamená, že zařízení musí být sbíráno odděleně od netříděného komunálního odpadu.', `Naše registrační číslo WEEE: ${CONTACT.weeeReg}`],
    ),
  },
};
