<script lang="ts">
  import type { Locale } from '../i18n'

  let { locale, onToggle }: { locale: Locale; onToggle: () => void } = $props()
</script>

<button class="language-toggle" type="button" onclick={onToggle}>
  <span class="language-flag" aria-hidden="true">
    {#if locale === 'fi'}
      <svg viewBox="0 0 30 18">
        <rect width="30" height="18" fill="#012169" />
        <path d="M0 0 30 18M30 0 0 18" stroke="#fff" stroke-width="4.8" />
        <path d="M0 0 30 18M30 0 0 18" stroke="#c8102e" stroke-width="2.2" />
        <path d="M15 0v18M0 9h30" stroke="#fff" stroke-width="6" />
        <path d="M15 0v18M0 9h30" stroke="#c8102e" stroke-width="3.2" />
      </svg>
    {:else}
      <svg viewBox="0 0 30 18">
        <rect width="30" height="18" fill="#fff" />
        <path d="M8 0h4v7h18v4H12v7H8v-7H0V7h8z" fill="#003580" />
      </svg>
    {/if}
  </span>
  <span>{locale === 'fi' ? 'In English' : 'Suomeksi'}</span>
</button>

<style>
  .language-toggle {
    position: absolute;
    top: 1rem;
    right: 1rem;
    z-index: 20;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    margin: 0;
    padding: 0.4rem 0.8rem;
    border: 1px solid var(--color-brown);
    border-radius: 999px;
    background: var(--color-light);
    color: var(--color-brown);
    font: inherit;
    cursor: pointer;
  }

  .language-flag {
    display: block;
    flex: 0 0 auto;
    width: 1.25rem;
    height: 0.75rem;
    overflow: hidden;
    border-radius: 2px;
    box-shadow: 0 0 0 1px rgb(0 0 0 / 18%);
  }

  .language-flag svg {
    display: block;
    width: 100%;
    height: 100%;
  }

  .language-toggle:focus-visible {
    outline: 2px solid var(--color-blue);
    outline-offset: 2px;
  }
</style>
