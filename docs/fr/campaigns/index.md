---
title: Campaigns
---

<div class="nimbus-campaigns" id="nimbusCampaigns">
  <header class="nimbus-campaigns__heading">
    <div>
      <div class="nimbus-campaigns__eyebrow"><span></span> YOUR WORKSPACE</div>
      <h1>Campaigns</h1>
      <p>Pick up where you left off, or start a new campaign.</p>
    </div>
    <a class="nimbus-campaigns__create" href="../use-cases/" aria-label="Choose a use case and create a campaign"><span aria-hidden="true">+</span> Create campaign</a>
  </header>
  <section class="nimbus-campaigns__section" aria-labelledby="nimbusCampaignsTitle">
    <div class="nimbus-campaigns__section-head">
      <div><h2 id="nimbusCampaignsTitle">Recently opened</h2><p>Your campaign history is saved in this browser.</p></div>
      <span class="nimbus-campaigns__count" id="nimbusCampaignCount">0 campaigns</span>
    </div>
    <div class="nimbus-campaigns__toolbar">
      <label class="nimbus-campaigns__search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 5 5"></path></svg>
        <input id="nimbusCampaignSearch" type="search" placeholder="Search your campaigns..." autocomplete="off"><kbd>/</kbd>
      </label>
      <button class="nimbus-campaigns__clear" type="button" id="nimbusCampaignClear" data-confirm="Clear your recent campaign list? This will not delete any campaigns or prospects.">Vider la liste</button>
    </div>
    <div class="nimbus-campaigns__grid" id="nimbusCampaignGrid" aria-live="polite"></div>
    <div class="nimbus-campaigns__empty" id="nimbusCampaignEmpty" hidden>
      <div class="nimbus-campaigns__empty-icon" aria-hidden="true">↗</div>
      <h3 id="nimbusCampaignEmptyTitle">No campaigns opened yet</h3>
      <p id="nimbusCampaignEmptyCopy">When you open a campaign link, it will appear here so you can easily return to it.</p>
      <a href="../use-cases/" class="nimbus-campaigns__empty-link">Explore use cases <span aria-hidden="true">→</span></a>
    </div>
  </section>
  <p class="nimbus-campaigns__privacy">This list belongs to this browser. It is not shared with other visitors or devices.</p>
</div>
<script src="../../static/nimbus-campaigns.js?v=4"></script>
