export type Locale = 'fi' | 'en'

type CardMessage = {
  title: string
  description: string
}

type IntroBlock = {
  type: 'title' | 'paragraph'
  text: string
  suffix?: string
  link?: {
    text: string
    href: string
  }
}

type Messages = {
  weekTitle: string
  supportersTitle: string
  calendarHint: string
  intro: IntroBlock[]
  showFront: string
  showBack: string
  cards: CardMessage[]
}

export const messages: Record<Locale, Messages> = {
  fi: {
    weekTitle: 'Teekkari\u00adperinneviikko',
    supportersTitle: 'Teekkariutta tukemassa',
    calendarHint:
      'Teekkariperinneviikon tapahtumakalenteri. Lisätietoja tapahtumasta löydät klikkaamalla korttia.',
    intro: [
      { type: 'title', text: 'Mikä on Teekkariperinnejuhla?' },
      {
        type: 'paragraph',
        text: 'Teekkariperinnejuhla on koko Otaniemen teekkariyhteisön yhteinen vuosijuhla, joka kokoaa nykyiset opiskelijat ja alumnit yhteen juhlistamaan meille rakasta teekkarikulttuuria. Teekkariperinnejuhla on kaikkien teekkareiden ja teekkarinmielisten juhla, joka on avoin kaikille ainejärjestöstä tai vuosikurssista riippumatta. Tänä vuonna juhlimme jo 154 vuotta jatkunutta Teekkariuden perinnettä.',
      },
      { type: 'title', text: '154. Teekkariperinnejuhla' },
      {
        type: 'paragraph',
        text: '154-vuotiasta Teekkariutta juhlitaan Teekkariperinnejuhlan ja Teekkarisilliksen muodossa perjantaina ja lauantaina 6.–7. marraskuuta 2026.',
      },
      {
        type: 'paragraph',
        text: 'Illalliskortin hinta on 99 € opiskelijoille ja 154 € alumneille. Sillislippu kustantaa 25€ ja sen voi ostaa illalliskortin yhteydessä.',
      },
      {
        type: 'paragraph',
        text: 'Teekkariperinnejuhla on loppunmyyty, mutta voit ilmoittautua peruutuspaikkajonoon ',
        link: {
          text: 'Kide.appissa',
          href: 'https://kide.app/events/214db63e-6e91-42ad-bec8-26a44021b7e8',
        },
        suffix: '.',
      },
      {
        type: 'paragraph',
        text: 'Tilaisuudessa noudatetaan AYY:n turvallisemman tilan periaatteita. Jos jokin juhliin liittyvä asia mietityttää, pyydämme ystävällisesti olemaan yhteydessä Teekkariperinnetirehtööri Heidiin (heidi.lemmetty@ayy.fi / TG @lempiheidi).',
      },
    ],
    showFront: 'Näytä kortin etupuoli',
    showBack: 'Näytä kortin kääntöpuoli',
    cards: [
      {
        title: 'AlkuBÄMÄys',
        description:
          'Kohotetaan lasit 154-vuotiaalle Teekkariudelle ja pamautetaan viikko käyntiin juhlallisin menoin! Ole täällä tai ole neliö.',
      },
      {
        title: 'International Grand Sitsis',
        description:
          'The most grand and spectacular sitsit of the international fuksi year.',
      },
      {
        title: 'Fuksien Juhlasitsit',
        description:
          'Fuksivuoden hienoimmat ja kaikkien fuksien yhteiset sitsit.',
      },
      {
        title: 'Punaisen Läpilaulanta',
        description:
          'Tervetuloa laulamaan punainen laulukirja läpi yhdessä, sillä teekkari laulaa mieluummin kuin hyvin. Voit joko piipahtaa paikalla hetkeksi tai tarttua haasteeseen ja laulaa koko kirjan läpi.',
      },
      {
        title: 'Elonkorjuu',
        description:
          'Elonkorjuu on laadukkaan kulttuurin yhtymä, jossa pääset ympäröimään itsesi aistikkailla elämyksillä. Maistele herkullista ruokaa ja virvokkeita, osallistu juomamaisteluihin ja nauti upeista esityksistä!',
      },
      {
        title: 'Polin Appro',
        description:
          'Otaniemen oma IE tarjoilee syksyn suurimmat ja eläväisimmät approt!',
      },
      {
        title: '154. Teekkari-perinnejuhla',
        description:
          'Kokoonnutaan yhdessä juhlistamaan 154-vuotiasta Teekkariutta.',
      },
      {
        title: 'Teekkarisillis',
        description:
          'Teekkariperinneviikko huipentuu Teekkarisillikseen, jossa toivutaan eilisestä ilman huolta huomisesta!',
      },
    ],
  },
  en: {
    weekTitle: 'Teekkari Tradition Week',
    supportersTitle: 'Supporting Teekkari traditions',
    calendarHint:
      'Teekkari Tradition Week event calendar. Click a card to find out more about the event.',
    intro: [
      { type: 'title', text: 'What is the Teekkari Tradition Ball?' },
      {
        type: 'paragraph',
        text: 'The Teekkari Tradition Ball is the annual gala for the entire Otaniemi teekkari community, bringing current students and alumni together to celebrate the teekkari culture we cherish. It is a celebration for all teekkari and teekkari-minded people, open to everyone regardless of guild or year of study. This year, we celebrate 154 years of Teekkari tradition.',
      },
      { type: 'title', text: '154th Teekkari Tradition Ball' },
      {
        type: 'paragraph',
        text: 'The 154th anniversary of Teekkari culture will be celebrated at the Teekkari Tradition Ball and Teekkari Herring Brunch on Friday and Saturday, November 6–7, 2026.',
      },
      {
        type: 'paragraph',
        text: 'Dinner tickets cost €99 for students and €154 for alumni. Herring brunch tickets cost €25 and can be purchased together with a dinner ticket.',
      },
      {
        type: 'paragraph',
        text: 'The Teekkari Tradition Ball is sold out, but you can join the cancellation waiting list on ',
        link: {
          text: 'Kide.app',
          href: 'https://kide.app/events/214db63e-6e91-42ad-bec8-26a44021b7e8',
        },
        suffix: '.',
      },
      {
        type: 'paragraph',
        text: 'The event follows AYY’s Safer Space Principles. If you have any questions about the celebration, please contact Teekkari Tradition Director Heidi (heidi.lemmetty@ayy.fi / Telegram @lempiheidi).',
      },
    ],
    showFront: 'Show card front',
    showBack: 'Show card back',
    cards: [
      {
        title: 'Opening Event',
        description:
          'Raise your glasses to 154 years of Teekkari culture and kick off the week in grand style! Be there or be □.',
      },
      {
        title: 'International Grand Sitsis',
        description:
          'The grandest and most spectacular sitsit of the international fuksi year.',
      },
      {
        title: "First-Year Students' Celebration Sitsit",
        description:
          'The finest sitsit of the fuksi year, bringing all fuksis together.',
      },
      {
        title: 'Red songbook Sing-Along',
        description:
          'Come sing through the Red Songbook together—after all, a teekkari would rather sing than sing well! Drop by for a while or take on the challenge of singing the whole book.',
      },
      {
        title: 'Harvest Festival',
        description:
          'Harvest Festival brings together high-quality culture and sensory experiences. Enjoy delicious food and refreshments, take part in drink tastings, and enjoy wonderful performances!',
      },
      {
        title: 'Poli Appro',
        description:
          "Otaniemi's own IE presents the autumn's biggest and liveliest appro!",
      },
      {
        title: '154th Teekkari Tradition Ball',
        description: "Let's gather to celebrate 154 years of Teekkari culture.",
      },
      {
        title: 'Teekkari Herring Brunch',
        description:
          'Teekkari Tradition Week culminates in the Teekkari Herring Brunch, where you can recover from the night before without worrying about tomorrow!',
      },
    ],
  },
}
