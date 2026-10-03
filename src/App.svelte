<script lang="ts">
  import Header from './components/Header.svelte'
  import Logo from './components/Logo.svelte'
  import SponsorLogo from './components/SponsorLogo.svelte'
  import Card from './components/Card.svelte'
  import LanguageToggle from './components/LanguageToggle.svelte'
  import HeaderIcon from './components/HeaderIcon.svelte'
  import { messages, type Locale } from './i18n'

  const ranks = ['A', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K']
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

  const cardData = [
    {
      date: '30.10.2026',
      organizers: ['tptmk'],
    },
    {
      date: '31.10.2026',
      organizers: ['kvtmk'],
    },
    {
      date: '1.11.2026',
      organizers: ['ftmk'],
    },
    {
      date: '2.11.2026',
      organizers: ['lutku'],
    },
    {
      date: '3.11.2026',
      organizers: ['gayy', 'jalostajat', 'tktmk'],
    },
    {
      date: '4.11.2026',
      organizers: ['ie'],
    },
    {
      date: '6.11.2026',
      organizers: ['tptmk'],
    },
    {
      date: '7.11.2026',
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

  const heritageCardIndex = 6
  const heritageCardId = 'teekkari-perinnejuhla-card'
  let flippedCards = $state(Array(cardData.length).fill(false))
  let locale = $state<Locale>('fi')

  $effect(() => {
    document.documentElement.lang = locale
  })

  const toggleCard = (index: number) => {
    flippedCards[index] = !flippedCards[index]
  }

  const scrollToHeritageCard = (target: HTMLElement) => {
    const startY = window.scrollY
    const targetBounds = target.getBoundingClientRect()
    const targetY =
      startY + targetBounds.top - (window.innerHeight - targetBounds.height) / 2
    const startTime = performance.now()
    const duration = 700

    const animate = (currentTime: number) => {
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easedProgress = (1 - Math.cos(Math.PI * progress)) / 2

      window.scrollTo(0, startY + (targetY - startY) * easedProgress)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }

  const goToHeritageCard = (event: MouseEvent) => {
    event.preventDefault()

    const target = document.getElementById(heritageCardId)

    if (target) {
      scrollToHeritageCard(target)
    }
  }
</script>

<div class="container">
  <Header />
  <div class="description">
    {messages[locale].intro.beforeLink}{' '}
    <a href={`#${heritageCardId}`} onclick={goToHeritageCard}
      >{messages[locale].intro.linkText}</a
    >.
  </div>
  <LanguageToggle
    {locale}
    onToggle={() => (locale = locale === 'fi' ? 'en' : 'fi')}
  />
  <div class="event-section">
    <div class="title-row">
      <HeaderIcon name="hevonen" size="small" />
      <div class="supporter-text">{messages[locale].weekTitle}</div>
      <HeaderIcon name="sotilas" size="small" />
    </div>
    <div class="description compact-description">
      {messages[locale].calendarHint}
    </div>
    <div class="content">
      {#each cards as card, index}
        <div
          id={index === heritageCardIndex ? heritageCardId : undefined}
          class="deal-card"
          style:--deal-index={index}
        >
          <Card
            title={messages[locale].cards[index].title}
            date={card.date}
            description={messages[locale].cards[index].description}
            organizers={card.organizers}
            rank={card.rank}
            suit={card.suit}
            {locale}
            isFlipped={flippedCards[index]}
            onFlip={() => toggleCard(index)}
          >
            {#snippet children()}{/snippet}
          </Card>
        </div>
      {/each}
    </div>
  </div>

  <div class="supporting content">
    <div class="title-row supporter-title-row">
      <HeaderIcon name="sotilas" size="small" />
      <div class="supporter-text">{messages[locale].supportersTitle}</div>
      <HeaderIcon name="kuningas" size="small" />
    </div>
    <div class="supporter-logo-container">
      <div class="sponsor-logo-item">
        <SponsorLogo name="TEK" width="10rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="Granlund" width="8rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="A-insinoorit" width="12rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="Aaltoes" width="9rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="Espoo" width="10rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="Neste" width="10rem" />
      </div>
      <div class="sponsor-logo-item">
        <SponsorLogo name="TTER" width="5rem" />
      </div>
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
  .description {
    width: 100%;
    max-width: 48rem;
    box-sizing: border-box;
    margin: 0;
    padding: 1.5rem 2rem;
    border-block: 1px solid var(--color-pink);
    color: var(--color-brown);
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 1.125rem;
    line-height: 1.7;
    text-align: center;
    text-wrap: pretty;
  }

  .description a {
    color: var(--color-pink);
  }

  .compact-description {
    padding: 0.25rem 1rem;
    border: 0;
  }

  .event-section {
    display: flex;
    width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 3rem;
  }

  .event-section .supporter-text {
    margin-top: 0;
  }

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
    position: relative;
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
    gap: 2rem 1rem;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
  }

  .sponsor-logo-item {
    box-sizing: border-box;
    flex: 0 0 calc((100% - 3rem) / 4);
    display: flex;
    justify-content: center;
    min-width: 0;
  }

  .sponsor-logo-item :global(img) {
    max-width: 100%;
  }

  @media (max-width: 480px) {
    .sponsor-logo-item {
      flex-basis: calc((100% - 1rem) / 2);
    }
  }

  .title-row {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: center;
    gap: 2.5rem;
  }

  .supporter-title-row {
    margin-bottom: 1rem;
  }

  .supporter-text {
    margin-top: 1rem;
    width: auto;
    color: var(--color-pink);
    font-size: clamp(2rem, 5vw, 3rem);
    font-style: normal;
    text-align: center;
    line-height: 1.1;
    overflow-wrap: normal;
    word-break: normal;
    white-space: normal;
  }
</style>
