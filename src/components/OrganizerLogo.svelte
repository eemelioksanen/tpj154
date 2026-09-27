<script lang="ts">
  import ftmk from '../assets/organizer_logos/ftmk.svg'
  import gayy from '../assets/organizer_logos/gayy.svg'
  import ie from '../assets/organizer_logos/ie.svg'
  import jalostajat from '../assets/organizer_logos/jalostajat_logo.svg'
  import kvtmk from '../assets/organizer_logos/kvtmk.svg'
  import lutku from '../assets/organizer_logos/lutku.svg'
  import tktmk from '../assets/organizer_logos/tktmk.svg'
  import tptmk from '../assets/organizer_logos/tptmk.svg'

  type OrganizerName =
    | 'ftmk'
    | 'gayy'
    | 'ie'
    | 'jalostajat'
    | 'kvtmk'
    | 'lutku'
    | 'tktmk'
    | 'tptmk'

  export let name: OrganizerName

  const logos = { ftmk, gayy, ie, jalostajat, kvtmk, lutku, tktmk, tptmk }
</script>

<img src={logos[name]} alt={`${name} organizer logo`} />

<style>
  img {
    flex: 0 0 auto;
    width: auto;
    height: 78%;
    max-height: 90%;
    object-fit: contain;
  }
</style>
