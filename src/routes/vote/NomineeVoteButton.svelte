<script lang="ts">
	import { CURRENT_EVENT } from "#lib/constants.ts";
	import { onMount } from "svelte";

  type Props = {
    id: string,
    selected: boolean,
    onclick?: (id: string) => any
  }

  let { id, selected, onclick }: Props = $props();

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

<button onclick={() => onclick?.(id)} class={{'selected': selected}}>
  <div class="img-container" style={`background-image: url('/assets/events/${CURRENT_EVENT}/nominees/${id}.png');`}>
    <span class="title">{title}</span>
    {#if subtitle != null}<span class="subtitle">{subtitle}</span>{/if}
  </div>
  <span class="vote-text">Vote</span>
</button>

<style>
  button {
    display: flex;
    flex-direction: column;
    position: relative;

    border: none;
    background-image: linear-gradient(to bottom, #005D84, #00CEC4);
    border-top: 4px solid #01BDB3;
    border-bottom: 4px solid #00484D;

    padding: 0;

    &.selected {
      background-image: linear-gradient(to bottom, var(--accent-yellow-3), var(--accent-yellow-1));
      border-top: 4px solid var(--accent-yellow-1);
      border-bottom: 4px solid var(--accent-yellow-3);
    }

    .img-container {
      display: flex;
      flex-direction: column;
      justify-content: end;
      align-items: start;
      padding: 1em;
      position: relative;
      width: 16em;
      height: 16em;
      margin-top: 1.25em;
      box-shadow: inset 0 8px 10px 0 rgba(0, 0, 0, 0.5);
      background-position: center;
      background-size: cover;

      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;

        width: 100%;
        height: 100%;
        background-image: linear-gradient(20deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0) 40%);
      }

      line-height: normal;
      text-align: left;
      overflow-wrap: anywhere;
      word-break: break-word;

      span { z-index: 1; }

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

    .vote-text {
      margin-block: 0.4em;
      font-size: 1.25em;
      font-family: 'MinecraftFive';
      color: #002F3A;
    }

    transition: all 0.2s ease;

    &:hover {
      outline: 2px white solid;
      scale: 1.05;
    }

    &:active {
      outline: 2px #01BDB3 solid;
      scale: 0.95;
    }

    &:hover::before {
      content: '';
      position: absolute;
      
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;

      animation: scalePulse 1s ease-out infinite;
    }

    &:active::before {
      content: '';
      position: absolute;
      
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;

      animation: scalePulse 0.5s ease-out infinite;
    }
  }

  @keyframes scalePulse {
    0% {
      outline: 2px solid var(--pulse-color, #01BDB3);
      scale: 1;
      opacity: 0.5;
      filter: blur(5px);
    }
    100% {
      outline: 10px solid var(--pulse-color, #01BDB3);
      scale: 1.2;
      opacity: 0;
      filter: blur(20px);
    }
  }
</style>