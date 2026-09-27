export type Locale = 'fi' | 'en'

type CardMessage = {
  title: string
  description: string
}

type Messages = {
  weekTitle: string
  supportersTitle: string
  calendarHint: string
  intro: {
    beforeLink: string
    linkText: string
  }
  showFront: string
  showBack: string
  cards: CardMessage[]
}

export const messages: Record<Locale, Messages> = {
  fi: {
    weekTitle: 'Teekkariperinneviikko',
    supportersTitle: 'Teekkariutta tukemassa',
    calendarHint:
      'Teekkariperinneviikon tapahtumakalenteri. Lisätietoja tapahtumasta löydät klikkaamalla korttia.',
    intro: {
      beforeLink:
        'Teekkariperinnejuhla on koko Otaniemen teekkariyhteisön arvokas vuosijuhla, joka kokoaa nykyiset opiskelijat ja alumnit yhteen juhlistamaan meille rakasta teekkarikulttuuria. Teekkariperinnejuhla on kaikkien teekkareiden ja teekkarinmielisten juhla, joka on avoin kaikille ainejärjestöstä tai vuosikurssista riippumatta. Lisätietoa teekkariperinnejuhlasta löydät',
      linkText: 'alempaa',
    },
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
    calendarHint:
      'Teekkari Tradition Week event calendar. Click a card to find out more about the event.',
    intro: {
      beforeLink:
        'The Teekkari Tradition Party is an annual highlight for the Otaniemi teekkari community, bringing current students and alumni together to celebrate the culture we cherish. It is a celebration for all teekkari and teekkari-minded people, open to everyone regardless of guild or year of study. Find out more about the Teekkari Tradition Party',
      linkText: 'below',
    },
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
        title: '154th Teekkari Tradition Party',
        description: "Let's celebrate 154 years of Teekkari culture together.",
      },
      {
        title: 'Teekkari Herring Brunch',
        description: 'You know the deal, bro.',
      },
    ],
  },
}
