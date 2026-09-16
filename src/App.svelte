<script lang="ts">
  import Countdown from './components/Countdown.svelte'
  import Header from './components/Header.svelte'
  import Logo from './components/Logo.svelte'
  import SponsorLogo from './components/SponsorLogo.svelte'
</script>

<div class="container">
  <Header />
  <div class="content">
    <Countdown />
  </div>
  <div class="supporting content">
    <div class="supporter-text">Teekkariutta tukemassa</div>
    <div class="supporter-logo-container">
      <SponsorLogo name="TEK" width="12rem" />
      <SponsorLogo name="Granlund" width="10rem" />
      <SponsorLogo name="A-insinoorit" width="14rem" />
      <SponsorLogo name="Aaltoes" width="11rem" />
      <SponsorLogo name="Espoo" width="10rem" />
    </div>
        <div class="logo-container">
      <Logo name="TPMK" />
      <Logo name="AYY" />
      <Logo name="TJ" />
      <Logo name="IE" />
    </div>
  </div>
</div>

<style>
  .content {
    display: flex;
    max-width: 80rem;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
  }

  .supporting {
    padding: 2rem;
    border-radius: 2rem;
    width: 100%;
  }

  .container {
    margin: 0 auto;
    min-height: 100vh;
    max-width: 80rem;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 10rem 1rem 4rem;
    box-sizing: border-box;
    width: 100%;
    gap: 10rem;
    background-color: var(--color-light);
  }

  .logo-container {
    margin-top: 2rem;
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .supporter-logo-container {
    margin-top: 2rem;
    display: flex;
    width: 100%;
    box-sizing: border-box;
    gap: 2rem;
    justify-content: space-evenly;
    align-items: center;
    flex-wrap: wrap;
  }

  .supporter-text {
    margin-top: 1rem;
    width: 100%;
    color: var(--color-pink);
    font-size: 3rem;
    font-style: normal;
    text-align: center;
  }
</style>
