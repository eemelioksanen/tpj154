export type Locale = 'fi' | 'en'

type CardMessage = {
  title: string
  description: string
}

type Messages = {
  weekTitle: string
  supportersTitle: string
  showFront: string
  showBack: string
  cards: CardMessage[]
}

export const messages: Record<Locale, Messages> = {
  fi: {
    weekTitle: 'Teekkariperinneviikko',
    supportersTitle: 'Teekkariutta tukemassa',
    showFront: 'Näytä kortin etupuoli',
    showBack: 'Näytä kortin kääntöpuoli',
    cards: [
      {
        title: 'Alkupamaus',
        description:
          'Pamautetaan viikko kunnolla käyntiin. Tule mukaan tai jää paitsi.',
      },
      { title: 'International Grand Sitsis', description: '' },
      { title: 'Fuksien Juhlasitsit', description: '' },
      { title: 'Punaisen Läpilaulanta', description: '' },
      { title: 'Elonkorjuu', description: '' },
      { title: 'Polin Appro', description: '' },
      {
        title: '154. Teekkari-perinnejuhla',
        description: 'Juhlistetaan yhdessä 154-vuotiasta teekkariutta.',
      },
      { title: 'Teekkarisillis', description: 'Tiiät mikä keissi bro' },
    ],
  },
  en: {
    weekTitle: 'Teekkari Tradition Week',
    supportersTitle: 'Supporting Teekkari traditions',
    showFront: 'Show card front',
    showBack: 'Show card back',
    cards: [
      {
        title: 'Opening Event',
        description: "Let's kick off the week with a bang. Be there or be □.",
      },
      { title: 'International Grand Sitsis', description: '' },
      { title: "Fuksis' Jubilee Sitsit", description: '' },
      { title: 'Red songbook Sing-Along', description: '' },
      { title: 'Harvest Festival', description: '' },
      { title: 'Poli Appro', description: '' },
      {
        title: '154th Teekkari Heritage Celebration',
        description: "Let's celebrate 154 years of Teekkari culture together.",
      },
      {
        title: 'Teekkari Herring Brunch',
        description: 'You know the deal, bro.',
      },
    ],
  },
}
