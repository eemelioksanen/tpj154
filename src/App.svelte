<script lang="ts">
  import Header from './components/Header.svelte'
  import Logo from './components/Logo.svelte'
  import SponsorLogo from './components/SponsorLogo.svelte'
  import Card from './components/Card.svelte'

  const ranks = [
    'A',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
    '8',
    '9',
    '10',
    'J',
    'Q',
    'K',
  ]
  const suits = [
    { sign: '♠', color: '#111827' },
    { sign: '♥', color: '#ef4444' },
    { sign: '♦', color: '#ef4444' },
    { sign: '♣', color: '#111827' },
  ]

  const createDeck = () => {
    const deck = []

    for (const suit of suits) {
      for (const rank of ranks) {
        deck.push({ rank, suit })
      }
    }

    for (let i = deck.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[deck[i], deck[j]] = [deck[j], deck[i]]
    }

    return deck
  }

  type CardData = {
    title: string
    date: string
    description: string
    organizers: string[]
  }

  const cardData: CardData[] = [
    {
      title: 'Alkupamaus',
      date: '30.10.2026',
      description: 'Pamautetaan viikko kunnolla käyntiin. Be there or be □.',
      organizers: ['tptmk'],
    },
    {
      title: 'International Grand Sitsis',
      date: '31.10.2026',
      description: '',
      organizers: ['kvtmk'],
    },
    {
      title: 'Fuksien Juhlasitsit',
      date: '1.11.2026',
      description: '',
      organizers: ['ftmk'],
    },
    {
      title: 'Punaisen Läpilaulanta',
      date: '2.11.2026',
      description: '',
      organizers: ['lutku'],
    },
    {
      title: 'Elonkorjuu',
      date: '3.11.2026',
      description: '',
      organizers: ['gayy', 'jalostajat', 'tktmk'],
    },
    {
      title: 'Polin Appro',
      date: '4.11.2026',
      description: '',
      organizers: ['ie'],
    },
    {
      title: '154. Teekkari-perinnejuhla',
      date: '6.11.2026',
      description: 'Juhistetaan yhdessä 154-vuotiasta teekkariutta.',
      organizers: ['tptmk'],
    },
    {
      title: 'Teekkarisillis',
      date: '7.11.2026',
      description: 'Tiiät mikä keissi bro',
      organizers: ['tptmk'],
    },
  ]

  const cards = createDeck()
    .slice(0, cardData.length)
    .map((card, index) => ({
      ...cardData[index],
      rank: card.rank,
      suit: card.suit,
    }))

  let flippedCards = $state(Array(cardData.length).fill(false))

  const toggleCard = (index: number) => {
    flippedCards[index] = !flippedCards[index]
  }
</script>

<div class="container">
  <Header />
  <div class="supporter-text">Teekkariperinneviikko</div>
  <div class="content">
    {#each cards as card, index}
      <div class="deal-card" style:--deal-index={index}>
        <Card
          title={card.title}
          date={card.date}
          description={card.description}
          organizers={card.organizers}
          rank={card.rank}
          suit={card.suit}
          isFlipped={flippedCards[index]}
          onFlip={() => toggleCard(index)}
        >
          {#snippet children()}{/snippet}
        </Card>
      </div>
    {/each}
  </div>

  <div class="supporting content">
    <div class="supporter-text">Teekkariutta tukemassa</div>
    <div class="supporter-logo-container">
      <SponsorLogo name="TEK" width="10rem" />
      <SponsorLogo name="Granlund" width="9rem" />
      <SponsorLogo name="A-insinoorit" width="12rem" />
      <SponsorLogo name="Aaltoes" width="9rem" />
      <SponsorLogo name="Espoo" width="8rem" />
    </div>
    <div class="logo-container">
      <Logo name="TPMK" />
      <Logo name="AYY" />
      <Logo name="TJ" />
      <Logo name="IE" />
    </div>
  </div>
</div>

<style>
  .content {
    display: flex;
    max-width: 64rem;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;
  }

  .deal-card {
    position: relative;
    display: block;
    animation: deal-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
    animation-delay: calc(var(--deal-index) * 180ms);
    z-index: calc(1 + var(--deal-index, 0));
  }

  @keyframes deal-in {
    0% {
      opacity: 0;
      transform: translate(
          calc((var(--deal-index) + 1) * -32px),
          calc((var(--deal-index) + 1) * 28px)
        )
        rotate(calc((var(--deal-index) + 1) * -6deg)) scale(0.86);
    }
    30% {
      opacity: 1;
    }
    100% {
      opacity: 1;
      transform: translate(0, 0) rotate(0deg) scale(1);
    }
  }

  .supporting {
    padding: 2rem;
    border-radius: 2rem;
    width: 100%;
  }

  .container {
    margin: 0 auto;
    min-height: 100vh;
    max-width: 64rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 10rem 1rem 4rem;
    box-sizing: border-box;
    width: 100%;
    gap: 10rem;
    background-color: var(--color-light);
  }

  .logo-container {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .supporter-logo-container {
    margin-top: 2rem;
    display: flex;
    width: 100%;
    box-sizing: border-box;
    gap: 2rem;
    justify-content: space-evenly;
    align-items: center;
    flex-wrap: wrap;
  }

  .supporter-text {
    margin-top: 1rem;
    width: 100%;
    color: var(--color-pink);
    font-size: clamp(2rem, 5vw, 3rem);
    font-style: normal;
    text-align: center;
    line-height: 1.1;
    overflow-wrap: anywhere;
    word-break: break-word;
    white-space: normal;
  }
</style>
