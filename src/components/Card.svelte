<script>
let {
    children,
    width = "250px",
    isFlipped = false,
    title = "",
    date = "",
    rank = null,
    suit = null
  } = $props();

  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const suits = [
    { sign: '♠', color: '#111827' },
    { sign: '♥', color: '#ef4444' },
    { sign: '♦', color: '#ef4444' },
    { sign: '♣', color: '#111827' }
  ];

  const cardRank = rank ?? ranks[Math.floor(Math.random() * ranks.length)];
  const cardSuit = suit ?? suits[Math.floor(Math.random() * suits.length)];
</script>

<div 
  class="playing-card" 
  class:flipped={isFlipped} 
  style:--card-width={width}
  style:--suit-color={cardSuit.color}
>
  <div class="card-inner">
    {#if title || date}
      <div class="info-section">
        {#if title}
          <div class="card-title">{title}</div>
        {/if}
        {#if date}
          <div class="card-date">{date}</div>
        {/if}
      </div>
    {/if}

    <!-- Top Left Corner -->
    <div class="corner top-left">
      <span class="rank">{cardRank}</span>
      <span class="suit">{cardSuit.sign}</span>
    </div>

    <!-- Center Content -->
    <div class="center-content">
      {#if children}
        {@render children()}
      {/if}
    </div>

    <!-- Bottom Right Corner (Upside Down) -->
    <div class="corner bottom-right">
      <span class="rank">{cardRank}</span>
      <span class="suit">{cardSuit.sign}</span>
    </div>

  </div>
</div>

<style>
  .playing-card {
    width: var(--card-width);
    aspect-ratio: 2.5 / 3.5;
    background-color: white;
    /* Scale the border-radius with the card width */
    border-radius: calc(var(--card-width) * 0.05); 
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    border: none;
    box-sizing: border-box;
    position: relative;
    color: var(--suit-color);
    font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
    transition: transform 0.2s ease;
    user-select: none;
  }

  .playing-card:hover {
    transform: translateY(-5px);
  }

  .flipped {
    background: repeating-linear-gradient(
      45deg,
      #1d4ed8,
      #1d4ed8 10px,
      #1e40af 10px,
      #1e40af 20px
    );
    border: none;
  }

  .flipped .card-inner {
    display: none;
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

  .info-section {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    width: 80%;
    pointer-events: none;
  }

  .card-title {
    font-weight: 700;
    font-size: calc(var(--card-width) * 0.14);
    line-height: 1.1;
    color: #111827;
  }

  .card-date {
    font-size: calc(var(--card-width) * 0.09);
    line-height: 1.2;
    color: #6b7280;
  }

  /* ABSOLUTE POSITIONING FOR CORNERS */
  .corner {
    position: absolute;
    display: flex;
    flex-direction: column;
    align-items: center;
    font-weight: bold;
    font-size: calc(var(--card-width) * 0.15); /* Scales font with card width */
    line-height: 0.9; /* Tighter spacing between rank and suit */
    z-index: 1;
  }

  /* Pushes corners to the very edge using a percentage of the width */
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