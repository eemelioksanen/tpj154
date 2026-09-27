<script>
  import OrganizerLogo from './OrganizerLogo.svelte'
  import { messages } from '../i18n'

  let {
    children,
    width = '250px',
    isFlipped = false,
    title = '',
    date = '',
    description = '',
    organizers = [],
    locale = 'fi',
    rank = null,
    suit = null,
    onFlip = () => {},
  } = $props()
  const cardMessages = $derived(messages[locale === 'en' ? 'en' : 'fi'])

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

  const cardRank = rank ?? ranks[Math.floor(Math.random() * ranks.length)]
  const cardSuit = suit ?? suits[Math.floor(Math.random() * suits.length)]

  const flipCard = () => {
    onFlip()
  }
</script>

<button
  class="playing-card"
  class:flipped={isFlipped}
  style:--card-width={width}
  style:--suit-color={cardSuit.color}
  type="button"
  aria-label={isFlipped ? cardMessages.showFront : cardMessages.showBack}
  onclick={flipCard}
>
  <div class="card-3d">
    <div class="card-face card-front">
      <div class="card-inner">
        {#if organizers.length}
          <div
            class="organizer-watermarks"
            class:single={organizers.length === 1}
            aria-hidden="true"
          >
            {#each organizers as organizer}
              <div class="organizer-mark">
                <OrganizerLogo name={organizer} />
              </div>
            {/each}
          </div>
        {/if}

        {#if title}
          <div class="card-title">{title}</div>
        {/if}

        {#if date}
          <div class="card-date">{date}</div>
        {/if}

        <div class="corner top-left">
          <span class="rank">{cardRank}</span>
          <span class="suit">{cardSuit.sign}</span>
        </div>

        <div class="center-content">
          {#if children}
            {@render children()}
          {/if}
        </div>

        <div class="corner bottom-right">
          <span class="rank">{cardRank}</span>
          <span class="suit">{cardSuit.sign}</span>
        </div>
      </div>
    </div>

    <div class="card-face card-back">
      <div class="card-back-inner">
        <div class="back-description">{description}</div>
      </div>
    </div>
  </div>
</button>

<style>
  .playing-card {
    width: var(--card-width);
    aspect-ratio: 2.5 / 3.5;
    background: transparent;
    border: none;
    padding: 0;
    cursor: pointer;
    border-radius: calc(var(--card-width) * 0.05);
    perspective: 1200px;
    position: relative;
    box-sizing: border-box;
    transition: transform 0.2s ease;
    -webkit-tap-highlight-color: transparent;
    outline: none;
  }

  .playing-card:hover {
    transform: translateY(-5px);
  }

  .playing-card:focus,
  .playing-card:active,
  .playing-card:focus-visible {
    outline: none;
    box-shadow: none;
    -webkit-box-shadow: none;
    background: transparent;
  }

  .card-3d {
    position: relative;
    width: 100%;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  .playing-card.flipped .card-3d {
    transform: rotateY(180deg);
  }

  .card-face {
    position: absolute;
    inset: 0;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
    border-radius: calc(var(--card-width) * 0.05);
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .card-front {
    background-color: white;
    color: var(--suit-color);
    transform: rotateY(0deg);
    border: none;
  }

  .card-back {
    background: linear-gradient(135deg, #f9a8d4, #f472b6);
    color: white;
    transform: rotateY(180deg);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    align-content: center;
    justify-content: center;
  }

  .card-inner {
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    flex-direction: column;
    padding: calc(var(--card-width) * 0.12);
    box-sizing: border-box;
  }

  .organizer-watermarks {
    position: absolute;
    top: calc(var(--card-width) * 0.04);
    right: 5%;
    width: 56%;
    height: 14%;
    z-index: 0;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 0.2rem;
    opacity: 0.4;
    pointer-events: none;
  }

  .organizer-mark {
    display: flex;
    flex: 0 0 auto;
    height: 100%;
    align-items: center;
    justify-content: center;
  }

  .organizer-watermarks.single {
    right: 4%;
  }

  .organizer-watermarks.single .organizer-mark {
    justify-content: flex-end;
  }

  .card-back-inner {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
    padding: 1.2rem;
    box-sizing: border-box;
  }

  .back-label {
    font-size: calc(var(--card-width) * 0.12);
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    opacity: 0.8;
    margin-bottom: 0.75rem;
  }

  .back-description {
    font-size: 1rem;
    line-height: 1.35;
    max-width: 80%;
    text-wrap: pretty;
    overflow-wrap: break-word;
    word-break: normal;
    white-space: normal;
  }

  .card-title {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    font-weight: 700;
    font-size: 1.35rem;
    line-height: 1.1;
    color: #111827;
    text-align: center;
    width: 80%;
    text-wrap: balance;
    overflow-wrap: break-word;
    word-break: normal;
    white-space: normal;
  }

  .card-date {
    position: absolute;
    left: 50%;
    bottom: calc(var(--card-width) * 0.12);
    transform: translateX(-50%);
    z-index: 1;
    font-size: 0.9rem;
    line-height: 1.2;
    color: #6b7280;
    text-align: center;
    width: 80%;
    text-wrap: balance;
    overflow-wrap: break-word;
    word-break: normal;
    white-space: normal;
  }

  .corner {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-weight: bold;
    font-size: calc(var(--card-width) * 0.15);
    line-height: 0.9;
    z-index: 1;
  }

  .top-left {
    top: calc(var(--card-width) * 0.04);
    left: calc(var(--card-width) * 0.04);
  }

  .bottom-right {
    bottom: calc(var(--card-width) * 0.04);
    right: calc(var(--card-width) * 0.04);
    transform: rotate(180deg);
  }

  .center-content {
    position: relative;
    z-index: 1;
    width: 100%;
    flex: 1;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    box-sizing: border-box;
  }
</style>
