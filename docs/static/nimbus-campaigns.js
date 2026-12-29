(() => {
  const STORAGE_KEY = "nimbus.recentCampaigns.v1";
  const root = document.getElementById("nimbusCampaigns");
  if (!root) return;
  const search = document.getElementById("nimbusCampaignSearch");
  const clearButton = document.getElementById("nimbusCampaignClear");
  const grid = document.getElementById("nimbusCampaignGrid");
  const empty = document.getElementById("nimbusCampaignEmpty");
  const emptyTitle = document.getElementById("nimbusCampaignEmptyTitle");
  const emptyCopy = document.getElementById("nimbusCampaignEmptyCopy");
  const count = document.getElementById("nimbusCampaignCount");
  const read = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value.filter(item => item && item.campaignId) : [];
    } catch (_) { return []; }
  };
  const esc = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const dateLabel = value => {
    if (!value) return "Opened recently";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "Opened recently";
    const delta = Math.max(0, Date.now() - date.getTime());
    if (delta < 60000) return "Opened just now";
    if (delta < 3600000) return "Opened " + Math.floor(delta / 60000) + "m ago";
    if (delta < 86400000) return "Opened " + Math.floor(delta / 3600000) + "h ago";
    return "Opened " + date.toLocaleDateString(undefined, {day:"numeric",month:"short",year:date.getFullYear() === new Date().getFullYear() ? undefined : "numeric"});
  };
  const statusLabel = value => String(value || "Saved").replace(/[_-]+/g," ").toLowerCase().replace(/\b\w/g,char=>char.toUpperCase());
  const render = () => {
    const items = read();
    const query = search.value.trim().toLowerCase();
    const filtered = items.filter(item => [item.campaignName,item.campaignId,item.status].some(value => String(value || "").toLowerCase().includes(query)));
    count.textContent = items.length + (items.length === 1 ? " campaign" : " campaigns");
    if (!items.length || !filtered.length) {
      grid.innerHTML = "";
      empty.hidden = false;
      emptyTitle.textContent = items.length ? "No matching campaigns" : "No campaigns opened yet";
      emptyCopy.textContent = items.length ? "Try another search. You can only search campaigns opened in this browser." : "When you open a campaign link, it will appear here so you can easily return to it.";
      return;
    }
    empty.hidden = true;
    grid.innerHTML = filtered.map(item => {
      const url = new URL(item.url || "../use-cases/cpa-prospect-research/", window.location.href);
      url.searchParams.set("campaignId", item.campaignId);
      const prospects = Math.max(0, Number(item.prospectCount) || 0);
      return '<article class="nimbus-campaign-card-wrap">' +
        '<a class="nimbus-campaign-card" href="' + esc(url.pathname + url.search) + '">' +
        '<span class="nimbus-campaign-card__top"><span class="nimbus-campaign-card__mark" aria-hidden="true">↗</span><span class="nimbus-campaign-card__status">' + esc(statusLabel(item.status)) + '</span></span>' +
        '<strong>' + esc(item.campaignName || "Untitled campaign") + '</strong><span class="nimbus-campaign-card__id">' + esc(item.campaignId) + '</span>' +
        '<span class="nimbus-campaign-card__bottom"><span>' + prospects + (prospects === 1 ? " prospect" : " prospects") + '</span><span>' + esc(dateLabel(item.lastOpenedAt)) + '</span></span></a>' +
        '<div class="nimbus-campaign-card__actions"><a href="' + esc(url.pathname + url.search) + '">Open campaign <span aria-hidden="true">→</span></a>' +
        '<button class="nimbus-campaign-card__remove" type="button" data-remove-campaign="' + esc(item.campaignId) + '" aria-label="Remove ' + esc(item.campaignName || "campaign") + ' from this list" title="Remove campaign">Remove</button></div>' +
        '</article>';
    }).join("");
  };
  grid.addEventListener("click", event => {
    const button = event.target.closest("[data-remove-campaign]");
    if (!button) return;
    event.preventDefault();
    event.stopPropagation();
    const campaignId = button.getAttribute("data-remove-campaign");
    const item = read().find(entry => String(entry.campaignId) === campaignId);
    if (!item) return;
    const name = item.campaignName || "this campaign";
    if (!window.confirm('Remove "' + name + '" from this browser’s campaign list? This will not delete its campaign data or prospects.')) return;
    const remaining = read().filter(entry => String(entry.campaignId) !== campaignId);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
      render();
    } catch (_) {
      window.alert("Could not update the campaign list. Please check your browser storage settings.");
    }
  });
  clearButton.addEventListener("click", () => {
    const items = read();
    if (!items.length) return;
    if (!window.confirm(clearButton.dataset.confirm || "Clear the recent campaign list?")) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
      search.value = "";
      render();
    } catch (_) {
      window.alert("Could not clear the campaign list. Please check your browser storage settings.");
    }
  });
  search.addEventListener("input", render);
  search.addEventListener("keydown", event => { if (event.key === "Escape") { search.value = ""; render(); } });
  document.addEventListener("keydown", event => {
    if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName) && !event.metaKey && !event.ctrlKey && !event.altKey) { event.preventDefault(); search.focus(); }
  });
  window.addEventListener("storage", event => { if (event.key === STORAGE_KEY) render(); });
  render();
})();
