export type Locale = 'fi' | 'en';

type CardMessage = {
  title: string;
  description: string;
};

type Messages = {
  weekTitle: string;
  supportersTitle: string;
  calendarHint: string;
  intro: {
    beforeLink: string;
    linkText: string;
  };
  showFront: string;
  showBack: string;
  cards: CardMessage[];
};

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
          'Pamautetaan viikko kunnolla käyntiin. Tule mukaan tai ole neliö.',
      },
      {
        title: 'International Grand Sitsis',
        description:
          'The most grand and spectacular sitsit of the entire international fuksi year!',
      },
      {
        title: 'Fuksien Juhlasitsit',
        description: 'Fuksivuoden juhlallisimmat sitsit.',
      },
      {
        title: 'Punaisen Läpilaulanta',
        description:
          'Tervetuloa laulamaan Punainen laulukirja läpi! Tässä ilmaisessa ja kaikille avoimessa tapahtumassa voi piipahtaa omien aikataulujensa mukaan, tai ottaa haasteen vastaan ja laulaa kaikki laulut läpi.',
      },
      {
        title: 'Elonkorjuu',
        description:
          'Elonkorjuu on laadukkaan kulttuurin yhtymä, jossa pääset ympäröimään itsesi aistikkailla elämyksillä – maistelemaan herkullista ruokaa ja virvokkeita, osallistumaan juomamaisteluihin sekä nauttimaan upeista esityksistä!',
      },
      {
        title: 'Polin Appro',
        description:
          'Tervetuloa syksyn suurimmille ja eläväisimmille approille.',
      },
      {
        title: '154. Teekkari-perinnejuhla',
        description: 'Juhlistetaan yhdessä 154-vuotiasta teekkariutta.',
      },
      {
        title: 'Teekkarisillis',
        description:
          'Teekkariperinneviikko huipentuu vuosijuhlien jälkeiseen sillikseen!',
      },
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
      {
        title: 'International Grand Sitsis',
        description:
          'The most grand and spectacular sitsit of the entire international first-year cohort!',
      },
      {
        title: "Fuksis' Jubilee Sitsit",
        description: 'The most festive sitsit of the fuksi year.',
      },
      {
        title: 'Red songbook Sing-Along',
        description:
          'Welcome to sing through the Red Songbook together! This free and open event welcomes everyone, and you can stop by whenever it suits you or take on the challenge to sing every song through.',
      },
      {
        title: 'Harvest Festival',
        description:
          'Harvest Festival is a celebration of culture and sensory experiences, where you can enjoy delicious food and drinks, participate in tasting sessions, and take in fantastic performances!',
      },
      {
        title: 'Poli Appro',
        description: "Welcome to the autumn's biggest and liveliest appro.",
      },
      {
        title: '154th Teekkari Tradition Ball',
        description: "Let's celebrate 154 years of Teekkari culture together.",
      },
      {
        title: 'Teekkari Herring Brunch',
        description: 'You know the deal, bro.',
      },
    ],
  },
};
