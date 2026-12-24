<div class="main-container">
  <h1>Info</h1>
  <span>Here, you will find commonly asked questions about the awards, and how nominees and winners are selected for the Community LegitiAwards.</span>
  
  <br />
  <br />
  <br />

  <h2>Scheduling</h2>
  <div class="row space-evenly">
    <div class="box">
      <span class="title">Nominations</span>
      <span>Start of August - End of August</span>
    </div>
    <div class="box">
      <span class="title">Voting</span>
      <span>Start of September - Mid November</span>
    </div>
    <div class="box">
      <span class="title">Ceremony</span>
      <span>Around December</span>
    </div>
  </div>
  
  <br />
  <br />
  <br />

  <h2>The Process</h2>
  <span>There are two phases that happen each year: nominations, and voting. During these phases, all results are determined by the community. There are no juries, panels, or any special group of people that pick nominees and winners for the awards.</span>
  <br />
  <span>However, there are rules for eligibility for nominations to ensure the greatest nominees are picked for the awards while still maintaining the guarantee that all results are picked entirely by the community.</span>
  <br />
  <div class="box">
    <span class="title">During nominations</span>
    <ol>
      <li>There can only be a maximum of 5 nominees per category.</li>
      <li>If a potential nominee only has one (1) vote, it is not counted and removed from the list.</li>
      <li>On select categories such as Still Playing or others, the nominee must have been publicly available before the current CLA cycle.</li>
      <li>On select categories where it is for recognizing new worlds, the world must only have been publicly available during the current CLA cycle.</li>
      <li>On select categories where it is for recognizing the community of Legitimoose.com, any votes for Legitimoose (the person) will not be counted.</li>
    </ol>
  </div>
  <br />
  <div class="box">
    <span class="title">Tiebreaking</span>
    <span>Since categories can only have a maximum of 5 nominees, ties are a possibility.</span>
    <br />
    <span>For worlds, we follow this sequence of checks in order to rank tied worlds from highest to lowest. Whichever tied world is lower is removed from the list.</span>
    <ol>
      <li>If the world has lower votes, it is placed lower.</li>
      <li>If the world has lower visits, it is placed lower.</li>
      <li>If the world is whitelisted, it is placed lower.</li>
    </ol>
    <br />
    <span>For players, there is no quantitative way to rank people. This is more subjective and open to meetings and discussions with the community to pick which nominee wins the tiebreaker.</span>
    <br />
    <span>In the case where the majority agrees that both tied player nominees should pass, the 5 nominees per category rule will be bypassed.</span>
  </div>

  <br />
  <br />
  <br />

  <h2>Can I contribute to the event?</h2>
  <span>Yes! This event is ran and managed mostly by only Trplnr & hazel, with the rest of the LegitiDevs team for input on some suggestions. We truly appreciate any form of help you can give us.</span>
  <br />
  <span>Of course, we don't really want any results to leak so you must be officially part of the team to get access to the main process and behind the scenes. Meaning you have to commit to this yearly event if you want to! (It's a huge task).</span>
  <br />
  <span>We accept volunteers for people revealing nominees for the nominee reveal videos, and announcing the winners live on the in-game stage during the ceremony. Builders and artists are welcome to help with building the stage too since it changes every year to match with the last year's winner of World of the Year.</span>
  <br />
  <span>Just DM @trplnr, @hablethedev, or ask in the LegitiDevs Discord if you wanna volunteer for the stuff said above. You can also apply to be a permanent team member of the CLAs.</span>
  <br />
  <span>Thank you so much!</span>
</div>

<style>
  .main-container {
    display: flex;
    flex-direction: column;
    line-height: normal;

    padding: 8em;
    @media (max-width: 48rem) { padding: 1em; padding-block: 8em; }
    min-height: 100vh;

    background-image: url('/assets/img/dark_blue_background.png');
    background-position: top;
    background-size: 100%;
    background-repeat: repeat;

    color: white;
  }

  h1, h2 {
    font-family: 'MinecraftTen';
    font-weight: normal;
    color: var(--accent-yellow-1);
  }

  h1 {
    font-size: 3em;
  }

  h2 {
    position: relative;
    margin-bottom: 1em;
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      right: 0;
      width: 100%;
      height: 2px;
      background-image: linear-gradient(to right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
    }
  }

  span, ol, li {
    font-family: 'Poppins'
  }

  .row {
    display: flex;
    flex-direction: row;
    align-items: stretch;
    gap: 1em;

    &.space-evenly {
      justify-content: space-evenly;
      > * {
        flex: 1;
        min-width: 0;
      }
    }

    @media (max-width: 48rem) {
      flex-direction: column;
    }
  }

  .box {
    display: flex;
    flex-direction: column;
    background-color: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(15px);
    border: rgba(255, 255, 255, 0.5) solid 1px;
    padding: 1em;

    .title {
      position: relative;
      margin-bottom: 0.5em;
      font-family: 'MinecraftDefault';
      font-size: 1.5em;
      font-weight: bold;
      color: var(--accent-yellow-1);

      &::after {
        content: '';
        position: absolute;
        bottom: -2px;
        right: 0;
        width: 100%;
        height: 1px;
        background-image: linear-gradient(to right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1));
      }
    }
  }
</style>