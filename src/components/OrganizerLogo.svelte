<script lang="ts">
  import ftmk from '../assets/organizer_logos/ftmk.svg'
  import gayy from '../assets/organizer_logos/gayy.svg'
  import ie from '../assets/organizer_logos/ie.svg'
  import jalostajat from '../assets/organizer_logos/jalostajat_logo.svg'
  import kvtmk from '../assets/organizer_logos/kvtmk.svg'
  import lutku from '../assets/organizer_logos/lutku.svg'
  import tktmk from '../assets/organizer_logos/tktmk.svg'

  type OrganizerName =
    | 'ftmk'
    | 'gayy'
    | 'ie'
    | 'jalostajat'
    | 'kvtmk'
    | 'lutku'
    | 'tktmk'

  export let name: OrganizerName

  const logos = { ftmk, gayy, ie, jalostajat, kvtmk, lutku, tktmk }
</script>

<img src={logos[name]} alt={`${name} organizer logo`} />

<style>
  img {
    max-width: 60%;
    max-height: 28%;
    object-fit: contain;
  }
</style>
