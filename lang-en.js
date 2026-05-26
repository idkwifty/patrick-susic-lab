/* js/lang-en.js — English translations */

const LANG_EN = {
  nav_home:     'Home',
  nav_services: 'Services',
  nav_contact:  'Contact',
  nav_book:     'Book Now',

  hero_eyebrow: 'Stuttgart · Ladies only · Balayage & Color Experts',
  hero_title:   'every<br>woman<br><em>has the right</em><br>to feel<br><em>sexy as f*ck</em>',
  hero_sub:     'Exclusive hair studio<br>Mozartstrasse 10 · 70180 Stuttgart<br>Tue–Thu 9–19 · Fri 10–20',
  hero_btn:     'Discover Services',

  reviews_label: 'Client Reviews',
  reviews: [
    { text: '"For the first time I leave a salon completely happy with my colour. This is art, not just colouring."', author: '— Elena K.' },
    { text: '"The atmosphere here is something special. You come for a haircut and leave feeling like a new person."', author: '— Maria T.' },
    { text: '"The balayage they did for me is the best I\'ve ever had. Natural, warm, alive. Only coming here."', author: '— Anna S.' }
  ],

  services_label:      'Services',
  home_services_title: 'Our<br><em>services</em>',
  click_detail:        'Click for details',
  services_all_label:  'All Services',
  services_title:      'Full<br><em>price list</em>',

  about_label: 'About the Studio',
  about_title: 'Your space<br><em>for real hair impact</em>',
  about_p1: 'Welcome to Patrick Susic Lab — where everything revolves around you, your hair and the realisation of your personal hair goals. Ladies only.',
  about_p2: 'Our speciality: an extensive range of colour treatments and hair extensions. We give your hair the perfect colour, more volume and exactly the length you\'ve always wanted.',
  about_p3: 'What sets us apart? Individual consultation comes first. Together we develop a tailor-made plan for your desired look — for a result that truly makes you happy.',
  about_btn: 'Book a Consultation',

  insta_label: 'Follow Us',
  insta_title: '@patricksusiclab',

  back_home:     '← Home',
  back_services: '← Services',
  includes_label: 'Includes',
  book_q:   'Ready for a change?',
  book_sub: 'Book online or via WhatsApp',

  contact_label:   'Find Us',
  contact_title:   'Get in<br><em>touch</em>',
  contact_items: [
    { label: 'Address',           value: 'Mozartstrasse 10<br>70180 Stuttgart' },
    { label: 'Opening Hours',     value: 'Tuesday – Thursday 9:00–19:00<br>Friday 10:00–20:00' },
    { label: 'WhatsApp / Phone',  value: '+49 162 5120625' },
    { label: 'Instagram',         value: '@patricksusiclab' }
  ],
  c_btn: 'Book via WhatsApp',

  footer_info: 'Mozartstrasse 10, 70180 Stuttgart<br>Tue–Thu 09–19 · Fri 10–20<br>@patricksusiclab',
  footer_links: [
    { label: 'Home',     page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'Contact',  page: 'contact' },
    { label: 'Book Now', action: 'whatsapp' }
  ],

  /* ── 12 SERVICE CATEGORIES ── */
  cats: {
    haarschnitte: {
      name: 'Haircuts', price: 'from 113 €',
      tagline: 'Classic · Geometry · Signature Shape',
      intro: 'The right haircut is the foundation of everything. A shape that highlights you.',
      body: 'Every haircut at Patrick Susic Lab is individual work. Our masters consider face shape, hair texture and your lifestyle to create a cut that works for you every day. Includes wash massage and final styling. Patrick personally oversees every appointment.',
      features: [['Consultation',''],['Wash with scalp massage',''],['Signature cut technique',''],['Blow-dry & styling',''],['Haircuts from','113 €']],
      p1: 'Cut process', p2: 'Before & after', p3: 'Final result'
    },
    farbe: {
      name: 'Colour & Toning', price: 'from 226 €',
      tagline: 'Colour · Toning · Individual',
      intro: 'A colour that lives with you. From soft pastels to rich, saturated tones.',
      body: 'Full colour and toning treatments are tailored individually. We use only the gentlest formulas — from rich brunette tones to bold transformations. Every result is unique to you.',
      features: [['Colourist consultation',''],['Root touch-up',''],['Full colour treatment',''],['Toning / Gloss finish',''],['Colour & Toning from','226 €']],
      p1: 'Colour consultation', p2: 'Application', p3: 'Result'
    },
    fohnen: {
      name: 'Blowout & Styling', price: 'from 89 €',
      tagline: 'Blowout · Volume · Shine',
      intro: 'Perfect styling for any occasion. From effortlessly casual to full glamour.',
      body: 'Professional blowout styling gives hair maximum shine and lasting shape. Our masters create both natural-looking volume and dramatic evening looks. Heat protection products always used.',
      features: [['Wash included',''],['Heat protection treatment',''],['Blowout of your choice',''],['From','89 €']],
      p1: 'Styling process', p2: 'Volume', p3: 'Final look'
    },
    farbpakete: {
      name: 'Colour Packages', price: 'from 349 €',
      tagline: 'Complete · Value · Full Service',
      intro: 'A complete colour transformation in one package. Maximum results.',
      body: 'Colour packages include everything for a full transformation: consultation, colouring, toning, Olaplex treatment and styling. Ideal for those who want a truly holistic approach.',
      features: [['Colourist consultation',''],['Full colour treatment',''],['Toning / Gloss',''],['Olaplex repair treatment',''],['Colour Packages from','349 €']],
      p1: 'Package overview', p2: 'Process', p3: 'Result'
    },
    balayage: {
      name: 'Balayage Packages', price: 'from 299 €',
      tagline: 'Hand-painted · Sun-kissed · Timeless',
      intro: 'Balayage is an art born in France. Every brushstroke is unique — just like you.',
      body: 'Hand-painted balayage without foil for the most natural colour transition possible. Packages cover various levels. Results last 3–5 months without noticeable regrowth.',
      features: [['Colourist consultation',''],['Balayage (hand-painted, no foil)',''],['Toning / Gloss finish',''],['Blow-dry & styling',''],['Balayage Packages from','299 €']],
      p1: 'Balayage process', p2: 'Before & after', p3: 'Final result'
    },
    airtouch: {
      name: 'Airtouch Packages', price: 'from 349 €',
      tagline: 'Air technique · Ultra-natural · Premium',
      intro: 'Airtouch — the softest lightening technique. Impossibly natural results.',
      body: 'The Airtouch technique uses a controlled airstream instead of a brush for even softer transitions. Ideal for minimal contrast and maximum naturalness. An exclusive studio speciality.',
      features: [['Colourist consultation',''],['Airtouch (air-stream technique)',''],['Toning finish',''],['Blow-dry & styling',''],['Airtouch Packages from','349 €']],
      p1: 'Airtouch process', p2: 'Technique', p3: 'Natural result'
    },
    locken: {
      name: 'Curls & Waves', price: 'from 79 €',
      tagline: 'Curls · Waves · Styling',
      intro: 'Bouncy curls or soft romantic waves — we create the look of your dreams.',
      body: 'Curl and wave styling created with professional tongs and wands of various diameters. Perfect for special occasions or every day. Always includes heat protection and finishing spray.',
      features: [['Wash & prep',''],['Heat protection',''],['Curls or waves (your choice)',''],['Finishing spray',''],['From','79 €']],
      p1: 'Styling process', p2: 'Curls', p3: 'Final look'
    },
    keratin: {
      name: 'Keratin Treatment', price: 'from 199 €',
      tagline: 'Restoration · Smoothness · Long-lasting',
      intro: 'Keratin transforms damaged hair. Frizz-free smoothness and shine for 3–5 months.',
      body: 'Keratin treatment repairs hair structure from within, eliminates frizz and delivers incredible lasting smoothness. Results last 3–5 months. Suitable for all hair types.',
      features: [['Hair diagnosis',''],['Professional keratin application',''],['Thermal sealing',''],['Moisturising aftercare',''],['Keratin Treatment from','199 €']],
      p1: 'Diagnosis', p2: 'Application', p3: 'Result'
    },
    extensions: {
      name: 'Extensions (Bellami)', price: 'from 450 €',
      tagline: 'Bellami Professional · Weft · Tape · Nano',
      intro: 'The luxury of long, full hair — today. Bellami Professional only.',
      body: 'Official Bellami Professional partner studio. Three extension methods chosen individually: Weft for maximum volume, Tape-in for natural result, Nano rings for fine hair. Refresh every 4–6 weeks.',
      features: [['Bellami Professional hair only',''],['Weft / Tape-in / Nano ring methods',''],['Manual colour matching',''],['Refresh after 4–6 weeks',''],['Extensions from','450 €']],
      p1: 'Colour matching', p2: 'Application', p3: 'Result'
    },
    specials: {
      name: 'Specials', price: '—',
      tagline: 'Seasonal · Exclusive · Limited',
      intro: 'Special offers and exclusive packages for our clients.',
      body: 'The studio regularly offers seasonal packages and promotions for returning clients. Follow us on Instagram @patricksusiclab or book a consultation for current offers.',
      features: [['Seasonal packages',''],['Loyalty discounts',''],['Exclusive combo treatments',''],['Instagram','@patricksusiclab']],
      p1: 'Current offers', p2: 'Seasonal packages', p3: '@patricksusiclab'
    },
    trainee: {
      name: 'Trainee Models', price: 'reduced',
      tagline: 'Training · Reduced Prices · Quality Assured',
      intro: 'Become a trainee model — save money safely and professionally.',
      body: 'The studio occasionally seeks models for trainee training sessions. All treatments under direct supervision of experienced masters. Significantly reduced prices with full quality assurance.',
      features: [['All work under master supervision',''],['Significantly reduced prices',''],['Full quality guarantee',''],['By appointment only','']],
      p1: 'Training session', p2: 'Master supervision', p3: 'Result'
    },
    beratung: {
      name: 'Consultations', price: 'on request',
      tagline: 'Analysis · Selection · Planning',
      intro: 'The first step to perfect colour is a conversation with the master.',
      body: 'Consultation includes detailed hair analysis, colour and technique selection, and individual care plan. The consultation fee is credited in full towards your next treatment booking.',
      features: [['Detailed hair structure analysis',''],['Colour & shade selection',''],['Technique and care plan',''],['Fee credited at booking','']],
      p1: 'Hair analysis', p2: 'Colour selection', p3: 'Planning'
    }
  }
};
