<script lang="ts">
	import { page } from "$app/state";
	import LegitiAwardsButton from "./LegitiAwardsButton.svelte";
	import LegitiDevsButton from "./LegitiDevsButton.svelte";

	let scrollY = $state(0);
  let prevY = $state(0);
  let scrollDelta = $state(0);

  function handleScroll() {
    scrollDelta = scrollY - prevY
    prevY = scrollY
  }

  let isHome = $derived(page.url.pathname == "/")
</script>

<svelte:window bind:scrollY onscroll={handleScroll} />

<nav style={scrollDelta > 0 ? "top: -4em;" : "top: 0;"}>
  <div class="logo-container">
    {#if isHome}
      <LegitiDevsButton />
    {:else}
      <LegitiAwardsButton />
    {/if}
  </div>
  <div class="links-container">
    <a class={{'active': page.url.pathname == "/"}} href="/">Home</a>
    <span>·</span>
    <a class={{'active': page.url.pathname == "/vote/"}} href="/vote">Vote</a>
    <span>·</span>
    <a class={{'active': page.url.pathname == "/info/"}} href="/info">Info</a>
  </div>
</nav>

<style>
  nav {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    justify-content: center;
    align-items: center;

    @media (max-width: 48rem) {
      grid-template-columns: 1fr 1fr;
    } 

    position: fixed;
    top: 0;
    left: 0;
    z-index: 1000;

    width: 100%;
    padding: 1em;

    background-color: alpha(from #070010 / 80%);
    backdrop-filter: blur(20px);

    transition: top 0.5s ease;

    font-family: 'MinecraftFive';
    color: white;

    box-shadow: 0 -5px 15px var(--purple);

    a {
      color: inherit;
      text-decoration: none;

      &:hover, &.active {
        color: var(--accent-yellow-1);
      }
    }

    .logo-container {
      justify-self: flex-start;
    }

    .links-container {
      display: flex;
      flex-direction: row;
      gap: 1em;

      @media (max-width: 48rem) {
        justify-self: end;
      } 
    }
  }
</style>