/* js/lang-de.js — German translations */

const LANG_DE = {
  nav_home:     'Startseite',
  nav_services: 'Leistungen',
  nav_contact:  'Kontakt',
  nav_book:     'Buchen',

  hero_eyebrow: 'Stuttgart · Nur für Damen · Balayage & Color Experts',
  hero_title:   'every<br>woman<br><em>has the right</em><br>to feel<br><em>sexy as f*ck</em>',
  hero_sub:     'Exklusives Haarsalon-Studio<br>Mozartstrasse 10 · 70180 Stuttgart<br>Di–Do 9–19 · Fr 10–20',
  hero_btn:     'Leistungen entdecken',

  reviews_label: 'Kundenstimmen',
  reviews: [
    { text: '"Zum ersten Mal gehe ich vollkommen zufrieden mit meiner Haarfarbe aus einem Salon. Das ist Kunst."', author: '— Elena K.' },
    { text: '"Die Atmosphäre hier ist etwas Besonderes. Man kommt für einen Haarschnitt und geht wie neu geboren."', author: '— Maria T.' },
    { text: '"Der Balayage, den sie hier gemacht haben, ist der schönste, den ich je hatte. Natürlich und warm."', author: '— Anna S.' }
  ],

  services_label:      'Leistungen',
  home_services_title: 'Unsere<br><em>Leistungen</em>',
  click_detail:        'Klicken für Details',
  services_all_label:  'Alle Leistungen',
  services_title:      'Vollständige<br><em>Preisliste</em>',

  about_label: 'Über das Studio',
  about_title: 'Dein Space<br><em>für echten Hair Impact</em>',
  about_p1: 'Willkommen im Patrick Susic Lab — hier dreht sich alles um dich, deine Haare und die Verwirklichung deiner ganz persönlichen Hair Goals. Ladies only.',
  about_p2: 'Unser Fachgebiet: ein breites Spektrum an Farbbehandlungen und Haarverlängerungen. Wir verleihen deinem Haar die perfekte Farbe, mehr Volumen und genau die Länge, die du dir immer gewünscht hast.',
  about_p3: 'Was uns besonders macht? Die individuelle Beratung steht bei uns an erster Stelle. Gemeinsam entwickeln wir einen maßgeschneiderten Plan für deinen Wunsch-Look — für ein Ergebnis, das dich wirklich glücklich macht.',
  about_btn: 'Beratungstermin buchen',

  insta_label: 'Folge uns',
  insta_title: '@patricksusiclab',

  back_home:     '← Startseite',
  back_services: '← Leistungen',
  includes_label: 'Beinhaltet',
  book_q:   'Bereit für eine Veränderung?',
  book_sub: 'Online-Buchung oder WhatsApp',

  contact_label: 'Besuche uns',
  contact_title: 'So erreichst<br><em>du uns</em>',
  contact_items: [
    { label: 'Adresse',           value: 'Mozartstrasse 10<br>70180 Stuttgart' },
    { label: 'Öffnungszeiten',    value: 'Dienstag – Donnerstag 9:00–19:00<br>Freitag 10:00–20:00' },
    { label: 'WhatsApp / Telefon',value: '+49 162 5120625' },
    { label: 'Instagram',         value: '@patricksusiclab' }
  ],
  c_btn: 'Via WhatsApp buchen',

  footer_info: 'Mozartstrasse 10, 70180 Stuttgart<br>Di–Do 09–19 · Fr 10–20<br>@patricksusiclab',
  footer_links: [
    { label: 'Startseite', page: 'home' },
    { label: 'Leistungen', page: 'services' },
    { label: 'Kontakt',    page: 'contact' },
    { label: 'Buchen',     action: 'whatsapp' }
  ],

  /* ── 12 LEISTUNGSKATEGORIEN ── */
  cats: {
    haarschnitte: {
      name: 'Haarschnitte', price: 'ab 113 €',
      tagline: 'Klassik · Geometrie · Signatur-Form',
      intro: 'Der richtige Haarschnitt ist die Basis von allem. Eine Form, die Sie betont.',
      body: 'Jeder Haarschnitt im Patrick Susic Lab ist individuelle Arbeit. Unsere Meister berücksichtigen Gesichtsform, Haarstruktur und Lebensstil. Inklusive Waschmassage und finalem Styling. Patrick betreut persönlich jeden Termin.',
      features: [['Beratung',''],['Wäsche mit Kopfmassage',''],['Individuelle Schnitttechnik',''],['Föhnen & Styling',''],['Haarschnitte ab','113 €']],
      p1: 'Schnitt-Prozess', p2: 'Vorher & Nachher', p3: 'Finales Ergebnis'
    },
    farbe: {
      name: 'Farbe & Tönung', price: 'ab 226 €',
      tagline: 'Farbe · Tönung · Individuell',
      intro: 'Eine Farbe, die mit Ihnen lebt. Von sanften Pastellen bis satten Tönen.',
      body: 'Vollständige Colorations- und Tönungsbehandlungen werden individuell abgestimmt. Wir verwenden ausschließlich schonenste Formeln — von satten Brunette-Tönen bis zu leuchtenden Transformationen.',
      features: [['Colorist-Beratung',''],['Wurzelfärbung',''],['Vollcoloration',''],['Tönung / Gloss-Finish',''],['Farbe & Tönung ab','226 €']],
      p1: 'Farbberatung', p2: 'Auftrag', p3: 'Ergebnis'
    },
    fohnen: {
      name: 'Föhnen & Styling', price: 'ab 89 €',
      tagline: 'Blowout · Volumen · Glanz',
      intro: 'Perfektes Styling für jeden Anlass. Von lässig-natürlich bis glamourös.',
      body: 'Professionelles Föhnstyling verleiht dem Haar maximalen Glanz und Form. Unsere Meister kreieren natürliches Volumen sowie effektvolle Abend-Looks. Ausschließlich mit Hitzeschutzprodukten.',
      features: [['Wäsche inklusive',''],['Hitzeschutzbehandlung',''],['Styling nach Wahl',''],['Ab','89 €']],
      p1: 'Styling-Prozess', p2: 'Volumen', p3: 'Finales Ergebnis'
    },
    farbpakete: {
      name: 'Farbpakete', price: 'ab 349 €',
      tagline: 'Komplett · Wirtschaftlich · Vollservice',
      intro: 'Komplette Farbtransformation in einem Paket. Maximales Ergebnis.',
      body: 'Farbpakete beinhalten alles für eine vollständige Transformation: Beratung, Coloration, Tönung, Olaplex-Behandlung und Styling. Ideal für alle, die einen ganzheitlichen Ansatz wünschen.',
      features: [['Colorist-Beratung',''],['Vollcoloration',''],['Tönung / Gloss',''],['Olaplex-Behandlung',''],['Farbpakete ab','349 €']],
      p1: 'Paketübersicht', p2: 'Prozess', p3: 'Ergebnis'
    },
    balayage: {
      name: 'Strähnen-/Balayage-Pakete', price: 'ab 299 €',
      tagline: 'Handtechnik · Sonneneffekt · Zeitlos',
      intro: 'Balayage ist eine in Frankreich geborene Kunst. Jeder Pinselstrich ist einzigartig.',
      body: 'Handbemalte Balayage ohne Folie für maximalen natürlichen Farbübergang. Pakete umfassen verschiedene Komplexitätsstufen. Ergebnis hält 3–5 Monate ohne sichtbares Nachwachsen.',
      features: [['Colorist-Beratung',''],['Balayage (Handtechnik, ohne Folie)',''],['Tönung / Gloss-Finish',''],['Föhnen & Styling',''],['Balayage-Pakete ab','299 €']],
      p1: 'Balayage-Prozess', p2: 'Vorher & Nachher', p3: 'Finales Ergebnis'
    },
    airtouch: {
      name: 'Airtouch-Pakete', price: 'ab 349 €',
      tagline: 'Lufttechnik · Ultra-natürlich · Premium',
      intro: 'Airtouch — die sanfteste Aufhelltechnik. Unglaublich natürliche Ergebnisse.',
      body: 'Die Airtouch-Technik verwendet einen Luftstrom statt eines Pinsels für noch weichere Übergänge. Ideal für minimalen Kontrast und maximale Natürlichkeit. Exklusives Studioangebot.',
      features: [['Colorist-Beratung',''],['Airtouch (Luftstrom-Technik)',''],['Tönung',''],['Föhnen & Styling',''],['Airtouch-Pakete ab','349 €']],
      p1: 'Airtouch-Prozess', p2: 'Technik', p3: 'Natürliches Ergebnis'
    },
    locken: {
      name: 'Locken', price: 'ab 79 €',
      tagline: 'Locken · Wellen · Styling',
      intro: 'Federnde Locken oder weiche, romantische Wellen — wir kreieren deinen Traumlook.',
      body: 'Styling mit Locken oder Wellen mit professionellen Zangen und Stäben. Ideal für besondere Anlässe oder als tägliches Styling. Immer inklusive Hitzeschutz und Fixier-Spray.',
      features: [['Wäsche & Vorbereitung',''],['Hitzeschutz',''],['Locken oder Wellen (nach Wahl)',''],['Fixier-Spray',''],['Ab','79 €']],
      p1: 'Styling-Prozess', p2: 'Locken', p3: 'Fertiger Look'
    },
    keratin: {
      name: 'Keratinbehandlungen', price: 'ab 199 €',
      tagline: 'Regeneration · Glätte · Langanhaltend',
      intro: 'Keratin verwandelt geschädigtes Haar. Frizz-freie Glätte und Glanz für 3–5 Monate.',
      body: 'Keratinbehandlung repariert die Haarstruktur von innen, beseitigt Frizz und verleiht unglaubliche Glätte. Hält 3–5 Monate. Geeignet für alle Haartypen.',
      features: [['Haardiagnose',''],['Professioneller Keratinauftrag',''],['Thermofixierung',''],['Feuchtigkeitspflege',''],['Keratinbehandlung ab','199 €']],
      p1: 'Diagnose', p2: 'Auftrag', p3: 'Ergebnis'
    },
    extensions: {
      name: 'Extensions (Bellami)', price: 'ab 450 €',
      tagline: 'Bellami Professional · Weft · Tape · Nano',
      intro: 'Luxuriöses langes, volles Haar — noch heute. Nur Bellami Professional.',
      body: 'Offizieller Bellami Professional Partner. Drei Verlängerungsmethoden individuell gewählt: Weft für maximales Volumen, Tape-in für natürliches Ergebnis, Nano Rings für feines Haar. Refresh alle 4–6 Wochen.',
      features: [['Nur Bellami Professional Haar',''],['Weft / Tape-in / Nano Ring Methoden',''],['Manuelle Farbauswahl',''],['Refresh nach 4–6 Wochen',''],['Extensions ab','450 €']],
      p1: 'Farbauswahl', p2: 'Auftrag', p3: 'Ergebnis'
    },
    specials: {
      name: 'Specials', price: '—',
      tagline: 'Saisonal · Exklusiv · Begrenzt',
      intro: 'Besondere Angebote und exklusive Pakete für unsere Kundinnen.',
      body: 'Das Studio bietet regelmäßig saisonale Sonderpakete und Aktionen. Folge uns auf Instagram @patricksusiclab oder buche eine Beratung für aktuelle Angebote.',
      features: [['Saisonale Pakete',''],['Stammkundinnen-Rabatte',''],['Exklusive Kombinationsbehandlungen',''],['Instagram','@patricksusiclab']],
      p1: 'Aktuelle Angebote', p2: 'Saisonpakete', p3: '@patricksusiclab'
    },
    trainee: {
      name: 'Modelle für Trainees', price: 'reduziert',
      tagline: 'Ausbildung · Günstige Preise · Qualität',
      intro: 'Als Trainee-Modell sparen Sie — sicher und professionell.',
      body: 'Das Studio sucht gelegentlich Modelle für Trainee-Ausbildungen. Alle Behandlungen unter direkter Aufsicht erfahrener Meister. Deutlich reduzierte Preise mit voller Qualitätsgarantie.',
      features: [['Alles unter Meisteraufsicht',''],['Deutlich reduzierte Preise',''],['Volle Qualitätsgarantie',''],['Nach Voranmeldung','']],
      p1: 'Ausbildungssitzung', p2: 'Meisteraufsicht', p3: 'Ergebnis'
    },
    beratung: {
      name: 'Beratungstermine', price: 'auf Anfrage',
      tagline: 'Analyse · Auswahl · Planung',
      intro: 'Der erste Schritt zur perfekten Farbe ist das Gespräch mit dem Meister.',
      body: 'Beratung umfasst detaillierte Haaranalyse, Farb- und Technikauswahl sowie individuellen Pflegeplan. Der Beratungspreis wird vollständig bei der nächsten Buchung angerechnet.',
      features: [['Detaillierte Haarstruktur-Analyse',''],['Farb- & Tonauswahl',''],['Technik und Pflegeplan',''],['Preis wird angerechnet','']],
      p1: 'Haaranalyse', p2: 'Farbauswahl', p3: 'Planung'
    }
  }
};
