export type Product = {
  slug: string
  name: string
  tagline: string
  price: string
  size: string
  img: string
  category: 'haus' | 'wasser' | 'raum' | 'mobil' | 'persoenlich' | 'flex'
  forWhat: string[]
  description: string
  details: string
  technique: string
}

export const PRODUCTS: Product[] = [
  {
    slug: 'terra',
    name: 'Torveon Terra',
    tagline: 'Das Fundament der Harmonisierung',
    price: '210 €',
    size: 'Ø 62 × 42 mm',
    img: '/products/terra.jpg',
    category: 'haus',
    forWhat: ['Geopathogene Zonen', 'Wasseradern', 'Erdverwerfungen', 'Hauserdung'],
    description: 'Torveon Terra adressiert das Fundament jedes Gebäudes: die geopathogenen Belastungen aus dem Erdreich. Wasseradern, Verwerfungslinien und Hartmann-Gitter — Terra harmonisiert diese Quellen dauerhaft und präzise.',
    details: 'Das Gerät wird an einer strategisch ermittelten Position im oder am Gebäude platziert. Die Wirkung entfaltet sich über das gesamte Objekt, ohne elektrische Energie zu benötigen.',
    technique: 'Fotopolymerrohr groß · Torsionsfeld-Technologie · 24/7 aktiv',
  },
  {
    slug: 'flow',
    name: 'Torveon Flow',
    tagline: 'Harmonisierung aller Leitungssysteme',
    price: '168 €',
    size: 'Ø 49 × 56 mm',
    img: '/products/flow.jpg',
    category: 'wasser',
    forWhat: ['Trinkwasser', 'Heizungssysteme', 'Photovoltaik', 'Gasleitung', 'Solar'],
    description: 'Wasser trägt Information. Torveon Flow harmonisiert das Leitungswasser Ihres Hauses — und damit alle Flüssigkeiten, die durch Ihr System fließen. Messbar, dokumentiert, dauerhaft.',
    details: 'Flow wird direkt an der Hauptwasserzuleitung oder am Leitungssystem befestigt. Keine Installation, kein Strom. Sofortige Wirkung auf alle Entnahmestellen.',
    technique: 'Fotopolymerrohr klein halbiert · Leitungsmontage · wartungsfrei',
  },
  {
    slug: 'menhir',
    name: 'Torveon Menhir',
    tagline: 'Für Großräume und starke Quellen',
    price: '420 €',
    size: '26 × 42 mm',
    img: '/products/menhir.jpg',
    category: 'raum',
    forWhat: ['Großräume', 'Gewerbe', 'Praxen', 'Mobilfunkmast in der Nähe', 'Elektrofahrzeuge'],
    description: 'Torveon Menhir ist das leistungsstärkste Gerät im Torveon-Ökosystem. Entwickelt für Situationen, in denen eine einzelne Quelle das gesamte Umfeld dominiert — ein Mobilfunkmast, ein Industriebetrieb, ein großes Gewerbeobjekt.',
    details: 'Die Drei-Torus-Konfiguration erzeugt ein außergewöhnlich weitreichendes harmonisierendes Feld. Einsatz auch in Elektrofahrzeugen möglich.',
    technique: 'Drei-Torus-Scheibe · maximale Reichweite · ohne Strom',
  },
  {
    slug: 'motion',
    name: 'Torveon Motion',
    tagline: 'Ihr Begleiter im Fahrzeug',
    price: '97 €',
    size: 'Ø 50 mm',
    img: '/products/motion.jpg',
    category: 'mobil',
    forWhat: ['Personenkraftwagen', 'Fahrzeugkabine', 'Pendler', 'Langstrecke'],
    description: 'Das Auto ist ein geschlossener Raum mit erhöhter elektromagnetischer Belastung — Motor, Bordcomputer, Mobilfunk gleichzeitig. Torveon Motion harmonisiert die Fahrzeugkabine dauerhaft und diskret.',
    details: 'Motion wird unauffällig im Fahrzeuginnenraum platziert. Keine Montage, keine Energie. Geeignet für alle Fahrzeugtypen.',
    technique: 'Ein-Torus-Scheibe · kompakt · für Fahrzeuganwendung optimiert',
  },
  {
    slug: 'rflex',
    name: 'Torveon R-Flex',
    tagline: 'Am Smartphone — am direktesten',
    price: '63 €',
    size: 'Ø 48 mm',
    img: '/products/rflex.jpg',
    category: 'flex',
    forWhat: ['Mobiltelefon', 'Smartphone', 'Schnurloses Telefon'],
    description: 'Das Smartphone ist immer dabei — und immer aktiv. Torveon R-Flex sitzt direkt an der Quelle: auf der Rückseite Ihres Geräts. Runde Nanotechnik-Folie, unsichtbar unter der Schutzhülle, 24 Stunden wirksam.',
    details: 'Selbstklebende runde Folie (Ø 48 mm), haftet auf Glas und Kunststoff. Kompatibel mit allen Smartphone-Modellen und kabellosen Ladesystemen.',
    technique: 'Aufkleber rund · Nanobeschichtung · Qi-kompatibel',
  },
  {
    slug: 'flex',
    name: 'Torveon Flex',
    tagline: 'Harmonisierung für jedes Gerät',
    price: 'ab 31 €',
    size: 'S · M · L · X',
    img: '/products/flex.jpg',
    category: 'flex',
    forWhat: ['Notebook', 'PC', 'TV', 'Spielkonsole', 'WLAN-Router', 'Stromzähler', 'Wechselrichter'],
    description: 'Die Torveon Flex-Serie bringt Harmonisierung an jeden Ort, an dem ein Aufkleber haftet. Vier Größen — S, M, L, X — für unterschiedliche Geräte und Belastungsquellen.',
    details: 'S-Flex (31×50 mm) · M-Flex (36×58 mm) · L-Flex (44×71 mm) · X-Flex (52×84 mm). Selbstklebend, langlebig, ohne Wartung.',
    technique: 'Aufkleber-Serie · Nanobeschichtung · für alle Oberflächen',
  },
]

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug)
}
