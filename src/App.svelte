<script lang="ts">
  import Countdown from './components/Countdown.svelte'
  import Logo from './components/Logo/Logo.svelte'

  const logoColor: string = 'black'
</script>

<div class="container">
  <Countdown />
  <div class="logo-container">
    <Logo name="TPMK" />
    <Logo name="AYY" />
    <Logo name="TJ" />
  </div>
</div>

<style>
  .container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 0 1rem;
    box-sizing: border-box;
    width: 100%;
  }

  .logo-container {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }
</style>
