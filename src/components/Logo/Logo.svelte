<script lang="ts">
  import TPMK from './TPMK.svelte'
  import AYY from './AYY.svelte'
  import TJ from './TJ.svelte'

  type logonName = 'TPMK' | 'AYY' | 'TJ'

  export let color: string = 'black'
  export let size: number = 240
  export let name: logonName
</script>

{#if name === 'TPMK'}
  <TPMK {color} {size} />
{:else if name === 'AYY'}
  <AYY {color} {size} />
{:else if name === 'TJ'}
  <TJ {color} {size} />
{/if}
