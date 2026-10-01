<script lang="ts">
  import hevonen from '../assets/hevonen.svg'
  import kuningas from '../assets/kuningas.svg'
  import sotilas from '../assets/sotilas.svg'

  const icons = {
    hevonen,
    kuningas,
    sotilas,
  } as const

  export let name: keyof typeof icons = 'kuningas'
  export let size: 'small' | 'medium' | 'large' = 'medium'
</script>

<img src={icons[name]} alt={name} class={`header-icon header-icon--${size}`} />

<style>
  .header-icon {
    height: auto;
    flex-shrink: 0;
    filter: drop-shadow(0 0.125rem 0.25rem rgba(0, 0, 0, 0.08));
  }

  .header-icon--small {
    width: clamp(2.5rem, 5vw, 4rem);
  }

  .header-icon--medium {
    width: clamp(2rem, 4vw, 3rem);
  }

  .header-icon--large {
    width: clamp(3rem, 6vw, 5rem);
  }
</style>
