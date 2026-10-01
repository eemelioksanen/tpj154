<script lang="ts">
  import TEK from '../assets/TEK.png'
  import Granlund from '../assets/Granlund.png'
  import AInsinoorit from '../assets/A-insinoorit.png'
  import Aaltoes from '../assets/Aaltoes.png'
  import Espoo from '../assets/Espoo.png'
  import Neste from '../assets/Neste.png'
  import TTER from '../assets/TTER.png'

  type SponsorName =
    | 'TEK'
    | 'Granlund'
    | 'A-insinoorit'
    | 'Aaltoes'
    | 'Espoo'
    | 'Neste'
    | 'TTER'

  export let name: SponsorName
  export let width = '12rem'
  export let height = 'auto'

  const logos = {
    TEK,
    Granlund,
    'A-insinoorit': AInsinoorit,
    Aaltoes,
    Espoo,
    Neste,
    TTER,
  }
</script>

<img
  src={logos[name]}
  alt={`${name} logo`}
  style:--sponsor-logo-width={width}
  style:--sponsor-logo-height={height}
/>

<style>
  img {
    width: var(--sponsor-logo-width, 12rem);
    height: var(--sponsor-logo-height, auto);
  }
</style>
