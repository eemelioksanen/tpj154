<script>
  import { onMount } from 'svelte'

  const targetDate = new Date('2026-10-30T00:00:00+02:00').getTime()

  let now = Date.now()
  let remaining = targetDate - now

  $: days = Math.floor(remaining / (1000 * 60 * 60 * 24))
  $: hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  $: minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
  $: seconds = Math.floor((remaining % (1000 * 60)) / 1000)

  onMount(() => {
    const interval = setInterval(() => {
      now = Date.now()
      remaining = targetDate - now
    }, 1000)

    return () => clearInterval(interval)
  })
</script>

<div class="countdown">
  {#if remaining > 0}
    <div class="timer">
      <div class="unit"><span>{days}</span> Days</div>
      <div class="unit"><span>{hours}</span> Hours</div>
      <div class="unit"><span>{minutes}</span> Minutes</div>
      <div class="unit"><span>{seconds}</span> Seconds</div>
    </div>
  {/if}
</div>

<style>
  .countdown {
    --font-size: 3rem;
  }

  .timer {
    color: var(--color-pink);
    display: flex;
    font-size: var(--font-size);
    gap: 1.5rem;
    font-family: sans-serif;
    justify-content: center;
    padding: 2rem;
    border-radius: 8px;
  }
  .unit {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  span {
    font-size: var(--font-size);
    font-weight: bold;
  }

  .unit {
    font-family: 'Changa One', sans-serif;
    font-weight: 400;
    font-style: normal;
  }

  .unit {
    font-family: 'Changa One', sans-serif;
    font-weight: 400;
    font-style: italic;
  }

  /* Mobile: 480px and below */
  @media (max-width: 480px) {
    .countdown {
      --font-size: 1.25rem;
    }

    .timer {
      gap: 0.75rem;
      padding: 1rem;
    }
  }

  /* Tablet: 481px - 768px */
  @media (min-width: 481px) and (max-width: 768px) {
    .countdown {
      --font-size: 2rem;
    }

    .timer {
      gap: 1rem;
      padding: 1.5rem;
    }
  }
</style>
