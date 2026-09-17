<script>
  let { children, width = "250px", isFlipped = false } = $props();

  const ranks = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  const suits = [
    { sign: '♠', color: '#111827' }, // Black
    { sign: '♥', color: '#ef4444' }, // Red
    { sign: '♦', color: '#ef4444' }, // Red
    { sign: '♣', color: '#111827' }  // Black
  ];

  const rank = ranks[Math.floor(Math.random() * ranks.length)];
  const suit = suits[Math.floor(Math.random() * suits.length)];
</script>

<div 
  class="playing-card" 
  class:flipped={isFlipped} 
  style:--card-width={width}
  style:--suit-color={suit.color}
>
  <div class="card-inner">
    
    <!-- Top Left Corner -->
    <div class="corner top-left">
      <span class="rank">{rank}</span>
      <span class="suit">{suit.sign}</span>
    </div>

    <!-- Center Content -->
    <div class="center-content">
      {#if children}
        {@render children()}
      {:else}
        <span class="giant-suit">{suit.sign}</span>
      {/if}
    </div>

    <!-- Bottom Right Corner (Upside Down) -->
    <div class="corner bottom-right">
      <span class="rank">{rank}</span>
      <span class="suit">{suit.sign}</span>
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
    position: relative; /* Context for absolute corners */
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
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    /* Padding prevents custom child elements from overlapping the absolute corners */
    padding: calc(var(--card-width) * 0.2); 
    box-sizing: border-box;
  }

  .giant-suit {
    font-size: calc(var(--card-width) * 0.4);
  }
</style>