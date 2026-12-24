<script lang="ts">
	import { CURRENT_EVENT } from "#lib/constants.ts";
	import { onMount } from "svelte";

  type Props = {
    id: string,
    category: string
  }

  let { id, category }: Props = $props();

  type NomineeLookup = {
    [nominee: string]: {
      title: string,
      subtitle?: string
    }
  }

  let title = $state("...");
  let subtitle = $state<string | null>(null);

  onMount(async () => {
    let nomineeLookup: NomineeLookup = await (await fetch("/api/nominees?lookup")).json();
    title = nomineeLookup![id].title
    subtitle = nomineeLookup![id].subtitle ?? null
  })
</script>


<div class="img-container" style={`background-image: url('/assets/events/${CURRENT_EVENT}/nominees/${id}.png');`}>
  <h1>{category}</h1>
  <div class="nominee-container">
    <span class="title">{title}</span>
    {#if subtitle}
      <div class="subtitle">{subtitle}</div>
    {/if}
  </div>
</div>

<style>
  .img-container {
    display: flex;
    flex-direction: row;
    gap: 1em;
    justify-content: space-between;
    align-items: center;
    position: relative;
    padding: 1em;

    background-position: center;
    background-size: cover;

    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;

      width: 100%;
      height: 100%;
      background-color: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(10px);
    }

    h1 {
      font-family: "MinecraftTen";
      font-size: 3em;
      font-weight: normal;

      color: #4EFFB8;
      text-shadow: 0 12px rgba(0, 0, 0, 0.6);
      z-index: 1;
    }

    .nominee-container {
      display: flex;
      flex-direction: column;
      line-height: normal;
      z-index: 1;
      text-align: right;

      .title {
        color: white;
        font-size: 2em;
        font-weight: bold;
      }

      .subtitle {
        color: rgba(255, 255, 255, 0.5);
        font-size: 1.5em;
        font-style: italic;
      }
    }

    @media (max-width: 48rem) {
      flex-direction: column;
      h1 { font-size: 2em; }
      h1, .nominee-container { text-align: center; }
    }
  }
</style>