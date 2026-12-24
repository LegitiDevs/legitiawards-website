<script>
// @ts-nocheck

	import { onMount } from "svelte";
	import NomineeVoteButton from "./NomineeVoteButton.svelte";
	import { blur, fly } from "svelte/transition";
	import { CURRENT_EVENT } from "#lib/constants.ts";
	import SummaryNomineeCard from "./SummaryNomineeCard.svelte";
	import { goto } from "$app/navigation";

  let pageState = $state("loading");
  let nominees = $state(null);
  let categories = $state(null);
  let currentIndex = $state(0);
  let currentCategoryName = $derived(categories !== null ? categories.order[currentIndex] : null);
  let currentCategory = $derived(categories !== null ? categories.categories[currentCategoryName] : null);
  let lastIndex = $derived(categories !== null ? categories.order.length - 1 : null);

  onMount(async () => {
    nominees = await (await fetch("/api/nominees")).json()
    categories = await (await fetch("/api/categories")).json()
    pageState = "intro"
  })

  function switchPage(delta) {
    if (pageState == "loading") throw new ReferenceError("Variables are not yet initialized to be used in this function.")

    const newIndex = currentIndex + delta;
    if (newIndex < 0) throw new RangeError("Tried to switch pages out of bounds.")
    if (newIndex >= 0 && newIndex <= lastIndex) pageState = "voting"
    if (newIndex > lastIndex) {
      pageState = "summary"
      currentIndex = lastIndex + 1;
    }
    
    currentIndex = newIndex;
  }

  // voting logic
  let votes = $state({
    event_id: CURRENT_EVENT,
    categories: {}
  })
  let categoriesVoted = $derived(Object.keys(votes.categories).length);

  function setVoteForCategory(category, id) {
    votes.categories[category] = id
  }

  function getVoteForCategory(category) {
    return (Object.hasOwn(votes.categories, category) && votes.categories[category] !== null) ? votes.categories[category] : null
  }

  let errorMessage = $state({
    code: null,
    message: null
  })

  async function submitVotes() {
    const submitFetch = await fetch('/api/votes', {
      method: "POST",
      body: JSON.stringify(votes)
    })

    if (!submitFetch.ok) {
      errorMessage.code = submitFetch.status
      errorMessage.message = submitFetch.statusText
      if (submitFetch.headers.get("Content-Type") == "application/json") {
        errorMessage.message += `\n${JSON.stringify(await submitFetch.json())}`
      }
      pageState = "error";
      return;
    }

    pageState = "finished";
    setTimeout(async () => {await goto('/')}, 3000)
  }

  // Intro animation
  let started = $state(false);
  function startVoting() {
    started = true;
    setTimeout(() => {pageState = "voting"}, 500)
  }

  async function getVoteCopyText() {
    let copyText = "# **The 2027 Community LegitiAwards**\nI voted:\n"
    let nomineeLookup = await (await fetch('/api/nominees?lookup')).json();
    for (const category of Object.keys(votes.categories)) {
      let votedNominee = votes.categories[category]
      let categoryName = categories.categories[category].title

      copyText += `- ${categoryName} - ${nomineeLookup[votedNominee].title}\n`
    }
    copyText += "\n## Vote now at https://legitiawards.legiti.dev/vote"
    return copyText
  }

  async function copyVoteCopyText() {
    const copyText = await getVoteCopyText();
    await navigator.clipboard.writeText(copyText)
  }
</script>

<div class="main-container">
{#if pageState == "loading"}
<span class="loading-text">Loading...</span>
{:else if pageState == "intro"}
{#if !started}
<div class="intro-container" in:blur|global out:blur={{duration: 500}}>
  <h1 in:fly|global={{y:10, duration: 1000, delay: 500}}>2027 Community LegitiAwards Voting</h1>
  <span in:fly|global={{y:15, duration: 1000, delay: 1000}}>Votes will not persist when this tab is refreshed or closed!</span>
  <button class="continue-button" onclick={startVoting} in:fly|global={{y:20, duration: 3000, delay: 2000}}>Start</button>
</div>
{/if}
{:else if pageState == "voting"}
{#key currentCategoryName}
<div class="header-container" in:fly|global={{y: 20, duration: 1000}}>
  <div class="category-info-container">
    <h1>{currentCategory.title}</h1>
    <span>{currentCategory.description}</span>
  </div>
  <div class="progress-container">
    <button 
      class="continue-button" 
      onclick={() => {getVoteForCategory(currentCategoryName) !== null ? switchPage(1) : null}}
      disabled={getVoteForCategory(currentCategoryName) === null}
    >
      Continue →
    </button>
    {#if currentIndex > 0}
      <button 
        class="continue-button" 
        onclick={() => switchPage(-1)}
      >
        ← Back
      </button>
    {/if}
    <span class="progress-text">{categoriesVoted}/{lastIndex+1} categories voted</span>
  </div>
</div>
<div class="nominee-container" in:fly|global={{y: 20, duration: 1000, delay: 100}}>
  {#each nominees.category[currentCategoryName] as nomineeId}
    <NomineeVoteButton 
      id={nomineeId} 
      onclick={(id) => {setVoteForCategory(currentCategoryName, id)}}
      selected={getVoteForCategory(currentCategoryName) == nomineeId}
    />
  {/each}
</div>
{/key}
{:else if pageState == "summary"}
<div class="header-container" in:fly|global={{y: 20, duration: 1000}}>
  <div class="category-info-container">
    <h1>Summary</h1>
    <span>Double check your votes before submitting!</span>
  </div>
  <div class="progress-container">
    <button 
      class="continue-button" 
      onclick={async () => {await submitVotes()}}
    >
      Submit
    </button>
    {#if currentIndex > 0}
      <button 
        class="continue-button" 
        onclick={() => switchPage(-1)}
      >
        ← Back
      </button>
    {/if}
    <span class="progress-text">{categoriesVoted}/{lastIndex+1} categories voted</span>
  </div>
</div>
<button 
  class="continue-button" 
  onclick={async () => await copyVoteCopyText()}
>
  Copy
</button>
<div class="summary-card-container">
  {#each Object.keys(votes.categories) as category}
    {let votedNominee = votes.categories[category]}
    {let categoryName = categories.categories[category].title}
    <SummaryNomineeCard id={votedNominee} category={categoryName} />
  {/each}
</div>
{:else if pageState == "error"}
<div class="header-container">
  <div class="category-info-container">
    <h1>Something went wrong! ({errorMessage.code})</h1>
    <span>Please try again. ({errorMessage.message})</span>
  </div>
</div>
{:else if pageState == "finished"}
<div class="header-container">
  <div class="category-info-container">
    <h1>Thank you for voting!</h1>
    <span>You will be redirected soon...</span>
  </div>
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
    @media (max-width: 48rem) { padding: 1em; padding-block: 8em; }
    min-height: 100vh;

    background-image: url('/assets/img/dark_blue_background.png');
    background-position: top;
    background-size: 100%;
    background-repeat: repeat;

    font-family: "MinecraftDefault";
    color: white;
  }

  .loading-text { font-size: 2em; opacity: 0.5; }

  .intro-container {
    display: flex;
    flex-direction: column;
    gap: 1em;
    justify-content: center;
    align-items: center;
    line-height: normal;
    text-align: center;
    border-top: 4px solid var(--accent-yellow-1);
    border-bottom: 4px solid var(--accent-yellow-1);
    box-shadow: inset 0 0 15px 0 alpha(from var(--accent-yellow-1) / 50%);

    width: 100%;
    height: calc(100vh - 10em);

    h1 {
      font-size: 4.5em;
      font-weight: bold;

      color: #4EFFB8;
      text-shadow: 0 12px rgba(0, 0, 0, 0.6);
    }

    span {
      font-size: 1.5em;
    }

    @media (max-width: 48rem) { 
      h1 { font-size: 2em; }
      span { font-size: 1.25em; max-width: 80%; }
    }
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
      max-width: 80%;
      h1 {
        font-size: 4.5em;
        font-family: "MinecraftTen";
        font-weight: normal;

        color: #4EFFB8;
        text-shadow: 0 12px rgba(0, 0, 0, 0.6);
      }

      span {
        max-width: 80%;
      }
    }

    .progress-container {
      max-width: 12em;
      text-align: right;

      span {
        opacity: 0.5;
      }
    }

    @media (max-width: 48rem) {
      flex-direction: column;
      gap: 2em;

      .category-info-container {
        max-width: 100%;
        text-align: center;
        h1 { font-size: 3em; }
        span { max-width: 100% }
      }

      .progress-container {
        max-width: 100%;
        text-align: center;
      }
    }
  }

  .continue-button {
    border: none;
    padding-inline: 1em;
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

  .nominee-container {
    display: grid;
    width: 100%;

    grid-template-columns: repeat(auto-fit, minmax(16em, 1fr));
    justify-items: center;

    gap: 1.5em;
  }

  .summary-card-container {
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    width: 100%;
  }
</style>