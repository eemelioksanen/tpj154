<script lang="ts">
  import TPMK from './TPMK.svelte'
  import AYY from './AYY.svelte'
  import TJ from './TJ.svelte'

  type logonName = 'TPMK' | 'AYY' | 'TJ'

  export let name: logonName
</script>

{#if name === 'TPMK'}
  <TPMK />
{:else if name === 'AYY'}
  <AYY />
{:else if name === 'TJ'}
  <TJ />
{/if}
