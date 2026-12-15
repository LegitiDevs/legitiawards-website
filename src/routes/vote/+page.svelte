<script>
	import { onMount } from "svelte";
	import NomineeVoteButton from "./NomineeVoteButton.svelte";

  let pageState = $state("loading");
  let nominees = $state();

  onMount(async () => {
    nominees = await (await fetch("/api/nominees")).json()
    pageState = "voting"
  })
</script>

<div class="main-container">
{#if pageState == "loading"}
<span>...</span>
{:else if pageState == "intro"}
<span>intro</span>
{:else if pageState == "voting"}
<div class="header-container">
  <div class="category-info-container">
    <h1>World of the Year</h1>
    <span>The world that stands out in all aspects of creative, community, and technical fields and defines the best world of the year.</span>
  </div>
  <div class="progress-container">
    <button class="continue-button">Continue →</button>
    <span class="progress-text">0/16 categories voted</span>
  </div>
</div>
<div class="nominee-container">
  <NomineeVoteButton id="no leaking" />
  <NomineeVoteButton id="no leaking" />
  <NomineeVoteButton id="no leaking" />
  <NomineeVoteButton id="no leaking" />
  <NomineeVoteButton id="no leaking" />
</div>
{/if}
</div>

<style>
  .main-container {
    display: flex;
    flex-direction: column;
    gap: 4em;
    align-items: center;

    padding: 8em;
    min-height: 100vh;

    background-image: url('/assets/img/dark_blue_background.png');
    background-position: top;
    background-size: 100%;
    background-repeat: repeat;

    font-family: "MinecraftDefault";
    color: white;
  }

  .header-container {
    display: flex;
    flex-direction: row;
    width: 100%;
    gap: 1em;

    justify-content: space-between;
    align-items: center;
    line-height: normal;

    > div {
      display: flex;
      flex-direction: column;
      gap: 1em;
    }

    span { font-size: 1.5em; }

    .category-info-container {
      flex-grow: 1;
      h1 {
        font-size: 4.5em;
        font-family: "MinecraftTen";
        font-weight: normal;

        color: #4EFFB8;
        text-shadow: 0 12px alpha(from black / 60%);
      }

      span {
        max-width: 80%;
      }
    }

    .progress-container {
      max-width: 12em;
      text-align: right;

      .continue-button {
        border: none;
        padding-block: 0.3em;

        background-color: #c5006d;
        color: white;
        border-top: 4px solid #E90BB9;
        border-bottom: 4px solid #77001A;

        font-size: 1.5em;

        transition: all 0.1s ease;

        box-shadow: 0 0 0 0 transparent;

        &:hover:not(:disabled) {
          outline: white 2px solid;
          scale: 1.02;
          translate: 0 -5px;
          box-shadow: 0px 6px 10px 0 alpha(from #c5006d / 50%);
        }

        &:active:not(:disabled) {
          outline: white 2px solid;
          scale: 1;
          translate: 0 0;
          box-shadow: 0px 6px 10px 0 alpha(from #c5006d / 50%);
        }

        &:disabled {
          filter: grayscale(1.0);
          color: alpha(from white / 50%);
        }
      }

      span {
        opacity: 0.5;
      }
    }
  }

  .nominee-container {
    display: grid;
    width: 100%;

    grid-template-columns: repeat(auto-fit, minmax(16em, 1fr));
    justify-items: center;

    gap: 1.5em;
  }
</style>