<script lang="ts">
  import Countdown from './components/Countdown.svelte'
  import Logo from './components/Logo/Logo.svelte'

  const logoSize: number = 150
  const logoColor: string = 'black'
</script>

<div class="container">
  <Countdown />
  <div class="logo-container">
    <Logo size={logoSize} color={logoColor} name="TPMK" />
    <Logo size={logoSize} color={logoColor} name="AYY" />
    <Logo size={logoSize} color={logoColor} name="TJ" />
  </div>
</div>

<style>
  .container {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .logo-container {
    margin-top: 2rem;
    display: flex;
  }
</style>
