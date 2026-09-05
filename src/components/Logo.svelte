<script lang="ts">
  import TPMK from '../assets/TPTMK.svg'
  import AYY from '../assets/AYY.svg'
  import TJ from '../assets/TJ.svg'
  import IE from '../assets/IE.svg'

  type LogoName = 'TPMK' | 'AYY' | 'TJ' | 'IE'

  export let name: LogoName

  const logos = { TPMK, AYY, TJ, IE }
</script>

<img src={logos[name]} alt={`${name} logo`} />

<style>
  img {
    width: var(--logo-size);
  }
</style>
