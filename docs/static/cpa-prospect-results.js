
window.initCpaResults=(campaignId)=>{
 if(!campaignId)throw new Error("A campaign ID is required to load results.");
 const runId=(window.__cpaResultsRunId=(window.__cpaResultsRunId||0)+1);
 const root=document.getElementById("leadWorkspaceRoot");
 const statusCard=document.getElementById("statusCard");
 const statusTitle=document.getElementById("statusTitle");
 const statusCopy=document.getElementById("statusCopy");
 const statusMeta=document.getElementById("statusMeta");
 const refresh=document.getElementById("statusRefresh");
 const heading=document.getElementById("pageHeading");
 const intro=document.getElementById("pageIntro");
 const api="https://finer-dog-88001-5678.box.upstash.dev/webhook/";
 const taskApi="https://finer-dog-88001-3000.box.upstash.dev/api/tasks/";
 const campaignTaskApi="https://finer-dog-88001-3000.box.upstash.dev/api/tasks/campaign/";
 const sharedView=new URLSearchParams(window.location.search).get("shared")==="1";
 const campaignStorageKey="nimbus.recentCampaigns.v1";
 const rememberCampaign=(details={},touch=false)=>{
  try{
   const saved=JSON.parse(window.localStorage.getItem(campaignStorageKey)||"[]");
   const items=Array.isArray(saved)?saved:[];
   const previous=items.find(item=>item&&item.campaignId===campaignId)||{};
   const next={...previous,...details,campaignId,url:window.location.pathname,lastOpenedAt:touch?new Date().toISOString():(previous.lastOpenedAt||new Date().toISOString())};
   const updated=[next,...items.filter(item=>item&&item.campaignId!==campaignId)].slice(0,50);
   window.localStorage.setItem(campaignStorageKey,JSON.stringify(updated));
  }catch(storageError){}
 };
 rememberCampaign({status:"Opening"},true);
 let stopped=false,polling=false,attempts=0,currentData=null,allLeads=[],selected=new Set(),searchTerm="",agentViewTimer=null,agentRequestSeq=0,selectedAgentTaskId="",agentTasks=[],agentTasksLoaded=false,agentTasksLoading=false;
 // Never let a previous campaign's polling loop paint into the current view.
 root.innerHTML="";
 statusCard.style.display="block";
 refresh.style.display="none";
 heading.textContent="Your prospect list is taking shape.";
 intro.textContent="We’ve received your brief and are preparing the search. You can keep this page open while we find and validate matching prospects.";
 setStatus("Preparing your search","Your new campaign has been received. We’re preparing the prospect research.","New campaign · Waiting for results");
 const isCurrentRun=()=>window.__cpaResultsRunId===runId;
 const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[ch]));
 const parseJson=value=>{try{return typeof value==="string"?JSON.parse(value||"{}"):value||{}}catch{return {}}};
 function setStatus(title,copy,meta){statusTitle.textContent=title;statusCopy.textContent=copy;statusMeta.textContent=meta||"This page updates automatically.";}
 const toast=message=>{const old=document.querySelector(".workspace-toast");if(old)old.remove();const el=document.createElement("div");el.className="workspace-toast";el.textContent=message;document.body.appendChild(el);setTimeout(()=>el.remove(),3200);};
 const request=async(path,options)=>{const response=await fetch(api+path,options||{cache:"no-store"});let data={};try{data=await response.json()}catch{}if(!response.ok)throw new Error(data.message||"The request could not be completed.");return data;};
 const getStatus=()=>request("portfolio-campaign-status?campaignId="+encodeURIComponent(campaignId));
 const getResults=()=>request("portfolio-campaign-results?campaignId="+encodeURIComponent(campaignId));
 const fields=[
  ["industry","Industry","Company filters"],["employeeCount","Target company size"],["geography","Company geography"],["keywords","Keywords / prospect brief"],["annualRevenue","Annual revenue"],["companyType","Company type"],["yearFounded","Company age"],["technologies","Technologies used"],["exclusions","Companies to exclude"],["jobTitles","Job titles"],["seniority","Seniority"],["department","Department"],["contactLocation","Contact location"],["emailStatus","Email requirement"],["linkedinAvailability","LinkedIn requirement"],["leadTarget","Lead target"],["maxContactsPerCompany","Maximum contacts per company"],["clientOffer","Your offer / service description"],["senderName","Sender name"],["senderCompany","Sender company"],["bookingLink","Booking link"]
 ];
 const templates=[
  ["emailInitial","Email · Initial"],["emailFollowup","Email · Follow-up 1"],["emailFollowup2","Email · Follow-up 2"],["emailFollowup3","Email · Follow-up 3"],
  ["linkedinInitial","LinkedIn · Initial"],["linkedinFollowup","LinkedIn · Follow-up 1"],["linkedinFollowup2","LinkedIn · Follow-up 2"],["linkedinFollowup3","LinkedIn · Follow-up 3"]
 ];
 const leadValue=(lead,key)=>lead?.[key]??"";
 const filteredLeads=()=>{const q=searchTerm.trim().toLowerCase();if(!q)return allLeads;return allLeads.filter(l=>Object.values(l||{}).some(v=>String(v??"").toLowerCase().includes(q)));};
 const link=(url,label)=>url?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(label||url)+'</a>':'<span class="muted">—</span>';
 const messageSequence=(lead,channel)=>{
  const touches=channel==="email"?["Email Touch 1","Email Touch 2","Email Touch 3","Email Touch 4"]:["LinkedIn Touch 1","LinkedIn Touch 2","LinkedIn Touch 3","LinkedIn Touch 4"];
  const labels=channel==="email"?["Initial","Follow-up 1","Follow-up 2","Follow-up 3"]:["Initial","Follow-up 1","Follow-up 2","Follow-up 3"];
  const entries=touches.map((key,i)=>({label:labels[i],message:String(leadValue(lead,key)||"").trim()})).filter(item=>item.message);
  const emptyReason=String(currentData?.filters?.clientOffer||"").trim()?"No message draft was saved for this prospect":"Not generated: add your offer to create personalised drafts";
  return entries.length?'<div class="workspace-message-sequence">'+entries.map(item=>'<div class="workspace-message"><span>'+esc(item.label)+'</span><p>'+esc(item.message)+'</p></div>').join("")+'</div>':'<span class="muted workspace-message-empty">'+esc(emptyReason)+'</span>';
 };
 const leadKeyOf=lead=>String(lead?.["LinkedIn URL"]||lead?.["Work Email"]||lead?.["Company Name"]+"|"+lead?.["First Name"]+"|"+lead?.["Last Name"]||"");
 const agentTaskName=(task,index)=>{const title=String(task?.title||"").trim();return !title||title==="Nimbus agent execution"?("Agent run "+(index+1)):title;};
 const stopAgentPolling=()=>{if(agentViewTimer){clearTimeout(agentViewTimer);agentViewTimer=null;}agentRequestSeq++;};
 const activeAgentTask=()=>agentTasks.find(task=>String(task.id)===selectedAgentTaskId)||null;
 const loadAgentConversation=async task=>{
  const taskId=String(task?.id||""),requestId=++agentRequestSeq;
  const feed=document.getElementById("agentConversationFeed"),state=document.getElementById("agentTaskState");
  if(!feed||!taskId)return;
  feed.innerHTML='<div class="agent-empty">Loading the saved Gateway conversation…</div>';
  try{
   const response=await fetch(taskApi+encodeURIComponent(taskId)+"?include=progressLogFull",{cache:"no-store"});
   let detail={};try{detail=await response.json();}catch{}
   if(requestId!==agentRequestSeq||!document.getElementById("agentConversationFeed"))return;
   if(!response.ok)throw new Error(response.status===404?"No saved Gateway task was found for this run.":(detail.error||"Could not load the agent conversation."));
   if(state)state.textContent=String(detail.status||task.status||"unknown").replace(/_/g," ");
   const entries=Array.isArray(detail.progressLog)?detail.progressLog:(Array.isArray(detail.progress_log)?detail.progress_log:[]);
   const logHtml=entries.map(entry=>{const message=String(entry?.message||entry?.text||"").trim();if(!message)return "";const stamp=Number(entry?.ts||entry?.timestamp||0);const time=stamp?new Date(stamp).toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"}):"";return '<article class="agent-log-entry"><div><span>'+esc(String(entry?.event_type||"progress").replace(/_/g," "))+'</span><time>'+esc(time)+'</time></div><p>'+esc(message)+'</p></article>';}).join("");
   const finalResult=detail.result!==undefined&&detail.result!==null?'<details class="agent-final-result"><summary>Final result</summary><pre>'+esc(JSON.stringify(detail.result,null,2).slice(0,16000))+'</pre></details>':"";
   feed.innerHTML=(logHtml||'<div class="agent-empty">No progress entries have been saved yet.</div>')+finalResult;
   if(["running","working","pending_approval","input_required"].includes(String(detail.status||"").toLowerCase()))agentViewTimer=setTimeout(()=>loadAgentConversation(task),2500);
  }catch(error){if(requestId!==agentRequestSeq)return;if(state)state.textContent="Unavailable";feed.innerHTML='<div class="agent-empty">'+esc(error.message||"Could not load this conversation.")+'</div>';}
 };
 const loadCampaignAgentTasks=async()=>{
  if(agentTasksLoading)return;
  agentTasksLoading=true;
  const panel=document.getElementById("workspaceAgentPanel");
  if(panel)panel.innerHTML='<div class="agent-empty">Loading agent activity for this campaign…</div>';
  try{
   const response=await fetch(campaignTaskApi+encodeURIComponent(campaignId),{cache:"no-store"});
   let data={};try{data=await response.json();}catch{}
   if(!response.ok)throw new Error(data.error||"Could not load campaign agent activity.");
   agentTasks=Array.isArray(data.items)?data.items:[];
   agentTasksLoaded=true;
   renderAgentActivity();
  }catch(error){
   if(panel)panel.innerHTML='<div class="agent-empty">'+esc(error.message||"Could not load campaign agent activity.")+'</div>';
  }finally{agentTasksLoading=false;}
 };
 const renderAgentActivity=()=>{
  const panel=document.getElementById("workspaceAgentPanel");if(!panel)return;
  if(!agentTasksLoaded){loadCampaignAgentTasks();return;}
  const items=agentTasks;
  if(!items.length){stopAgentPolling();panel.innerHTML='<div class="agent-empty"><strong>No agent conversations saved for this campaign yet</strong><p>When Nimbus runs with this campaign ID, its progress and final responses will appear here automatically.</p></div>';return;}
  if(!items.some(task=>String(task.id)===selectedAgentTaskId))selectedAgentTaskId=String(items[items.length-1].id);
  const active=activeAgentTask()||items[items.length-1];
  panel.innerHTML='<div class="agent-activity-layout"><aside class="agent-prospect-list"><div class="agent-list-heading"><strong>Agent runs</strong><span>'+items.length+'</span></div>'+items.map((task,i)=>'<button type="button" class="agent-prospect '+(String(task.id)===selectedAgentTaskId?'active':'')+'" data-agent-task="'+esc(task.id)+'"><strong>'+esc(agentTaskName(task,i))+'</strong><span>'+esc(String(task.status||"unknown").replace(/_/g," "))+'</span><small>'+esc(task.runAt?new Date(task.runAt).toLocaleString():"Campaign execution")+'</small></button>').join("")+'</aside><section class="agent-conversation" aria-live="polite"><div class="agent-conversation-heading"><div><span class="workspace-eyebrow">NIMBUS AGENT</span><h3>'+esc(agentTaskName(active,items.indexOf(active)))+'</h3><p>Campaign agent execution</p></div><span class="agent-task-state" id="agentTaskState">'+esc(String(active.status||"Loading history…").replace(/_/g," "))+'</span></div><div class="agent-conversation-feed" id="agentConversationFeed"><div class="agent-empty">Loading the saved Gateway conversation…</div></div></section></div>';
  panel.querySelectorAll("[data-agent-task]").forEach(button=>button.addEventListener("click",()=>{selectedAgentTaskId=button.dataset.agentTask;stopAgentPolling();renderAgentActivity();}));
  loadAgentConversation(active);
 };
 const setWorkspaceTab=tab=>{
  const prospects=document.getElementById("workspaceProspectsPanel"),agents=document.getElementById("workspaceAgentPanel");if(!prospects||!agents)return;
  prospects.hidden=tab!=="prospects";agents.hidden=tab!=="agents";
  document.querySelectorAll("[data-workspace-tab]").forEach(button=>button.classList.toggle("active",button.dataset.workspaceTab===tab));
  if(tab==="agents")renderAgentActivity();else stopAgentPolling();
 };
 const renderRows=()=>{
  const rows=filteredLeads();
  const body=rows.map((lead,i)=>{
   const key=String(lead["LinkedIn URL"]||lead["Work Email"]||lead["Company Name"]+"|"+lead["First Name"]+"|"+lead["Last Name"]||i);
   const name=[lead["First Name"],lead["Last Name"]].filter(Boolean).join(" ")||lead["Person Name"]||"—";
   return '<tr>'+(sharedView?'':'<td><input class="workspace-check lead-select" type="checkbox" data-key="'+esc(key)+'" '+(selected.has(key)?"checked":"")+'></td>')+'<td><div class="person">'+esc(name)+'</div><div class="muted">'+esc(lead["Job Title"]||"")+'</div></td><td>'+esc(lead["Company Name"]||"—")+'<div class="muted">'+link(lead["Company Website"],"Website")+'</div></td><td>'+esc(lead["Company Location"]||"—")+'</td><td>'+ (lead["Work Email"]?'<a href="mailto:'+esc(lead["Work Email"])+'">'+esc(lead["Work Email"])+'</a>':'<span class="muted">—</span>')+'</td><td>'+link(lead["LinkedIn URL"],"Profile")+'</td><td>'+messageSequence(lead,"email")+'</td><td>'+messageSequence(lead,"linkedin")+'</td><td>'+esc(lead["Email Verification Status"]||"—")+'</td><td>'+esc(lead["Overall Status"]||"Ready for review")+'</td><td>'+link(lead["Source URL"],"Source")+'</td></tr>';
  }).join("");
  const tbody=document.getElementById("workspaceRows");
  if(tbody)tbody.innerHTML=body||'<tr><td colspan="'+(sharedView?10:11)+'" class="workspace-empty">No prospects match this search.</td></tr>';
  const count=document.getElementById("workspaceCount");if(count)count.textContent=rows.length+" shown · "+allLeads.length+" total";const summary=document.getElementById("workspaceSummary");if(summary)summary.textContent=allLeads.length+" prospects found";
  const selection=document.getElementById("workspaceSelected");if(selection)selection.textContent=selected.size+" selected";
  document.querySelectorAll(".lead-select").forEach(el=>el.addEventListener("change",()=>{const k=el.dataset.key;if(el.checked)selected.add(k);else selected.delete(k);const s=document.getElementById("workspaceSelected");if(s)s.textContent=selected.size+" selected";}));
 };
 const renderWorkspace=data=>{
  stopAgentPolling();agentTasks=[];agentTasksLoaded=false;selectedAgentTaskId="";currentData=data;allLeads=Array.isArray(data.leads)?data.leads.map(x=>parseJson(x)):[];selected.clear();
  statusCard.style.display="none";heading.textContent=sharedView?"Shared prospect results":"Your prospects are ready.";intro.textContent=sharedView?"Review the prospect list and the search criteria used to build it.":data.status==="partial"?"Your search has finished with a partial result. The prospects that passed your criteria are available below; you can review, export or refine the search.":"Review the matching people and companies below. Refine the filters, edit message drafts and export your list.";
  const visibleFilterKeys=new Set(["industry","employeeCount","geography","keywords","annualRevenue","companyType","yearFounded","technologies","exclusions","jobTitles","seniority","department","contactLocation","emailStatus","linkedinAvailability","leadTarget","maxContactsPerCompany"]);
  const filterSummary=Object.entries(data.filters||{}).filter(([key,value])=>visibleFilterKeys.has(key)&&value!==null&&value!==undefined&&String(Array.isArray(value)?value.join(", "):value).trim()!=="").map(([key,value])=>'<div class="shared-filter"><span>'+esc(key.replace(/([A-Z])/g," $1").replace(/^./,c=>c.toUpperCase()))+'</span><strong>'+esc(Array.isArray(value)?value.join(", "):value)+'</strong></div>').join("");
  const sharedFilters=sharedView?'<section class="shared-filters"><div class="workspace-eyebrow">SEARCH CRITERIA</div><h3>Campaign filters</h3><div class="shared-filter-grid">'+(filterSummary||'<p class="muted">No additional filters were saved for this campaign.</p>')+'</div></section>':"";
  const actions=sharedView?'<span class="shared-view-label">Shared · Read only</span><button class="workspace-button primary" id="workspaceExport">Export CSV</button>':'<button class="workspace-button" id="workspaceShare">Share results</button><button class="workspace-button" id="workspaceFilters">Edit filters</button><button class="workspace-button" id="workspaceTemplates">Message templates</button><button class="workspace-button primary" id="workspaceExport">Export CSV</button>';
  const selectionHead=sharedView?"":'<th><input class="workspace-check" id="workspaceSelectAll" type="checkbox" aria-label="Select all"></th>';
  root.innerHTML='<div class="lead-workspace"><div class="workspace-heading"><div><div class="workspace-eyebrow">PROSPECT RESEARCH</div><h2>'+esc(data.campaignName||"Campaign results")+'</h2><p id="workspaceSummary">'+allLeads.length+' prospects found</p></div><div class="workspace-heading-actions">'+actions+'</div></div>'+sharedFilters+'<nav class="workspace-tabs" aria-label="Campaign views"><button type="button" class="workspace-tab active" data-workspace-tab="prospects">Prospects</button><button type="button" class="workspace-tab" data-workspace-tab="agents">Agent activity'+'</button></nav><div id="workspaceProspectsPanel"><div class="workspace-body"><div class="workspace-toolbar"><label class="workspace-search"><input id="workspaceSearch" type="search" placeholder="Search people, companies, email or location"></label>'+(sharedView?'':'<span class="workspace-selection" id="workspaceSelected">0 selected</span>')+'<span class="workspace-selection" id="workspaceCount">'+allLeads.length+' prospects</span>'+(sharedView?'':'<button class="workspace-button" id="workspaceExportSelected">Export selected</button>')+'</div><div class="workspace-table-wrap"><table class="workspace-table"><thead><tr>'+selectionHead+'<th>Person</th><th>Company</th><th>Location</th><th>Work email</th><th>LinkedIn</th><th>Email messages</th><th>LinkedIn messages</th><th>Email status</th><th>Review status</th><th>Source</th></tr></thead><tbody id="workspaceRows"></tbody></table></div><div class="workspace-footer"><span id="workspaceCountFooter">'+allLeads.length+' prospects · '+(data.status==="partial"?'Partial results · search finished':'Research complete')+'</span><span>'+(sharedView?'Shared read-only results. Campaign settings cannot be changed from this link.':'Sending is disabled. Review and export your list.')+'</span></div></div></div><div id="workspaceAgentPanel" hidden></div></div><div class="workspace-panel-backdrop" id="workspacePanelBackdrop"><aside class="workspace-panel" role="dialog" aria-modal="true" aria-labelledby="workspacePanelTitle"><div class="workspace-panel-heading"><div><h3 id="workspacePanelTitle">Campaign settings</h3><p>Update your search criteria and outreach drafts.</p></div><button class="workspace-panel-close" id="workspacePanelClose" aria-label="Close">×</button></div><div id="workspacePanelContent"></div><div class="workspace-panel-actions"><button class="workspace-button" id="workspacePanelCancel">Close</button><button class="workspace-button" id="workspaceSave">Save changes</button><button class="workspace-button primary" id="workspaceRerun">Run search again</button></div></aside></div>';
  if(!sharedView){
   document.getElementById("workspaceFilters").addEventListener("click",()=>openPanel("filters"));
   document.getElementById("workspaceTemplates").addEventListener("click",()=>openPanel("templates"));
   document.getElementById("workspaceShare").addEventListener("click",shareResults);
   document.getElementById("workspaceExportSelected").addEventListener("click",()=>{const rows=allLeads.filter(l=>selected.has(String(l["LinkedIn URL"]||l["Work Email"]||l["Company Name"]+"|"+l["First Name"]+"|"+l["Last Name"])));if(!rows.length){toast("Select at least one prospect first.");return;}exportCsv(rows,"selected-prospects.csv");});
   document.getElementById("workspaceSelectAll").addEventListener("change",e=>{filteredLeads().forEach(l=>{const k=String(l["LinkedIn URL"]||l["Work Email"]||l["Company Name"]+"|"+l["First Name"]+"|"+l["Last Name"]);if(e.target.checked)selected.add(k);else selected.delete(k);});renderRows();});
  }
  document.querySelectorAll("[data-workspace-tab]").forEach(button=>button.addEventListener("click",()=>setWorkspaceTab(button.dataset.workspaceTab)));
  document.getElementById("workspaceExport").addEventListener("click",()=>exportCsv(allLeads,"portfolio-prospects.csv"));
  document.getElementById("workspaceSearch").addEventListener("input",e=>{searchTerm=e.target.value;renderRows();});
  document.getElementById("workspacePanelClose").addEventListener("click",closePanel);
  document.getElementById("workspacePanelCancel").addEventListener("click",closePanel);
  document.getElementById("workspacePanelBackdrop").addEventListener("click",e=>{if(e.target.id==="workspacePanelBackdrop")closePanel();});
  document.getElementById("workspaceSave").addEventListener("click",saveSettings);
  document.getElementById("workspaceRerun").addEventListener("click",rerunCampaign);
  renderRows();
 };
 const openPanel=mode=>{
  const backdrop=document.getElementById("workspacePanelBackdrop"),content=document.getElementById("workspacePanelContent");
  if(!backdrop||!content)return;
  const filters={...(currentData.filters||{})};const templatesNow={...(currentData.messageTemplates||{}),...filters};
  let html="";
  if(mode==="filters"){
   html='<section class="workspace-section"><h4>Company and people filters</h4><div class="workspace-fields">';
   fields.forEach(([key,label,group])=>{const full=["keywords","geography","technologies","exclusions","jobTitles","contactLocation"].includes(key);html+='<div class="workspace-field '+(full?"full":"")+'"><label for="wf-'+key+'">'+esc(label)+'</label>'+(full?'<textarea id="wf-'+key+'" data-filter="'+key+'">'+esc(filters[key]||"")+'</textarea>':'<input id="wf-'+key+'" data-filter="'+key+'" type="text" value="'+esc(filters[key]||"")+'">')+'</div>';});
   html+='</div></section>';
  }else{
   html='<section class="workspace-section"><h4>Email message sequence</h4><div class="workspace-fields">';
   templates.slice(0,4).forEach(([key,label])=>{html+='<div class="workspace-field full"><label for="wf-'+key+'">'+esc(label)+'</label><textarea id="wf-'+key+'" data-template="'+key+'">'+esc(templatesNow[key]||"")+'</textarea></div>';});
   html+='</div></section><section class="workspace-section"><h4>LinkedIn message sequence</h4><div class="workspace-fields">';
   templates.slice(4).forEach(([key,label])=>{html+='<div class="workspace-field full"><label for="wf-'+key+'">'+esc(label)+'</label><textarea id="wf-'+key+'" data-template="'+key+'">'+esc(templatesNow[key]||"")+'</textarea></div>';});
   html+='</div></section>';
  }
  content.innerHTML=html;document.getElementById("workspacePanelTitle").textContent=mode==="filters"?"Edit search filters":"Edit message templates";
  backdrop.dataset.mode=mode;backdrop.classList.add("open");document.body.style.overflow="hidden";
 };
 const closePanel=()=>{const b=document.getElementById("workspacePanelBackdrop");if(b)b.classList.remove("open");document.body.style.overflow="";};
 const readPanel=()=>{
  const filterOverrides={...(currentData.filters||{})},messageTemplates={...(currentData.messageTemplates||{})};
  document.querySelectorAll("[data-filter]").forEach(el=>filterOverrides[el.dataset.filter]=el.value.trim());
  document.querySelectorAll("[data-template]").forEach(el=>{messageTemplates[el.dataset.template]=el.value;filterOverrides[el.dataset.template]=el.value;});
  return {filterOverrides,messageTemplates};
 };
 const saveSettings=async()=>{
  const b=document.getElementById("workspacePanelBackdrop");const payload=readPanel();
  try{
   const result=await request("portfolio-campaign-update-filters",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({campaignId,filterOverrides:payload.filterOverrides,messageTemplates:payload.messageTemplates})});
   if(!result.ok)throw new Error(result.message||"Could not save campaign settings.");
   currentData.filters=payload.filterOverrides;currentData.messageTemplates=payload.messageTemplates;closePanel();toast("Campaign settings saved.");
  }catch(e){toast(e.message);}
 };
 const rerunCampaign=async()=>{
  const payload=readPanel();const button=document.getElementById("workspaceRerun");button.disabled=true;button.textContent="Starting…";
  try{
   const filters=payload.filterOverrides;const whoToFind=currentData.whoToFind||filters.keywords||filters.industry||currentData.campaignName||"";
   const result=await request("portfolio-campaign-rerun",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({campaignId,clientEmail:currentData.clientEmail||"",clientCompany:currentData.clientCompany||String(currentData.campaignName||"").split(" | ")[0],clientWebsite:currentData.clientWebsite||"",clientOffer:filters.clientOffer||currentData.clientOffer||"",senderName:filters.senderName||"",senderCompany:filters.senderCompany||"",bookingLink:filters.bookingLink||"",whoToFind,filterOverrides:filters})});
   if(!result.ok)throw new Error(result.message||"The campaign could not be restarted.");
   currentData.filters=filters;currentData.messageTemplates=payload.messageTemplates;allLeads=[];selected.clear();closePanel();root.innerHTML="";statusCard.style.display="block";setStatus("Researching matching prospects","Your updated filters have been submitted. We’re searching again.","This page will refresh automatically when the new results are ready.");heading.textContent="Your prospect list is taking shape.";intro.textContent="Your updated campaign is running.";poll();
  }catch(e){toast(e.message);button.disabled=false;button.textContent="Run search again";}
 };
 const shareResults=async()=>{
  const url=new URL(window.location.href);
  url.searchParams.set("campaignId",campaignId);
  url.searchParams.set("shared","1");
  url.searchParams.delete("view");
  try{
   if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(url.toString());
   else{const field=document.createElement("textarea");field.value=url.toString();field.style.position="fixed";field.style.opacity="0";document.body.appendChild(field);field.select();const copied=document.execCommand("copy");field.remove();if(!copied)throw new Error("Clipboard access is unavailable.");}
   toast("Read-only client link copied.");
  }catch(e){window.prompt("Copy this read-only results link:",url.toString());}
 };
 const exportCsv=(rows,filename)=>{
  if(!rows.length){toast("There are no prospects to export.");return;}
  const keys=Array.from(new Set(rows.flatMap(row=>Object.keys(row||{}))));const quote=v=>'"'+String(v??"").replace(/"/g,'""')+'"';
  const csv=[keys.map(quote).join(","),...rows.map(row=>keys.map(k=>quote(row[k])).join(","))].join("\r\n");
  const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 };
 const showError=message=>{if(!isCurrentRun())return;stopped=true;root.innerHTML="";statusCard.style.display="block";refresh.style.display="inline-flex";refresh.textContent="Check again";setStatus("Your prospect search needs another attempt",message||"Your brief was received, but the search did not return results. Your submission is saved; check again shortly or retry once the search issue is resolved.","Your form was submitted successfully. You do not need to submit it again.");};
 const loadResults=async state=>{
  setStatus("Loading your prospect list","The search is complete. We’re opening your results workspace.");
  const data=await getResults();if(!isCurrentRun())return;if(data.ok===false)throw new Error(data.errorMessage||data.message||"Could not load this campaign.");
  data.status=state.status||data.status;
  rememberCampaign({campaignName:data.campaignName||"Campaign results",status:data.status||"Saved",prospectCount:Array.isArray(data.leads)?data.leads.length:(data.leadCount||0)});
  renderWorkspace(data);
  if(data.status==="failed"){statusCard.style.display="block";setStatus("The search finished without qualifying prospects","Your brief was processed, but no prospects passed the current matching and validation checks.","You can update the filters and run the search again.");}
 };
 const poll=async()=>{
  if(polling)return;polling=true;stopped=false;refresh.style.display="none";attempts=0;
  try{
   while(!stopped&&isCurrentRun()&&attempts<180){
    attempts++;let state={};
    try{state=await getStatus();if(!isCurrentRun())return;}catch(e){if(!isCurrentRun())return;setStatus("Reconnecting to your search","The campaign service did not respond. We’ll retry automatically.");await sleep(5000);continue;}
    // A campaign can be persisted as failed even when the intake webhook itself succeeded.
    // Handle terminal states before checking the response's generic `ok` flag.
    if(["failed","error"].includes(String(state.status||"").toLowerCase())){
     showError(state.errorMessage||state.message||state.error||"The prospect providers did not return qualifying results. Your brief was received, but the search needs another attempt.");
     return;
    }
    if(state.ok){
     rememberCampaign({status:state.status||"Processing"});
     if(["leads_researched","completed","complete","partial"].includes(String(state.status||"").toLowerCase())){await loadResults(state);stopped=true;return;}
     if(["searching","processing","running"].includes(state.status))setStatus("Researching matching prospects","We’re searching for relevant people and companies, then checking the results against your brief.","Search in progress · This page refreshes automatically.");
     else setStatus("Preparing your search","Your brief has been received. We’re getting the research ready.","Campaign status: "+String(state.status||"processing"));
    }else setStatus("Preparing your search","Your brief has been received. We’re organising the search criteria before prospect research begins.","You don’t need to submit the form again.");
    if(attempts===30){setStatus("Your search is taking a little longer","The research is still being prepared. Keep this page open and we’ll show the results as soon as they’re ready.","Still working · You can also check again manually.");refresh.style.display="inline-flex";}
    await sleep(5000);
   }
   if(!stopped){setStatus("Your search is still in progress","The research is taking longer than expected. Your submission is saved and the search may still complete.","You can check the campaign again without submitting another request.");refresh.style.display="inline-flex";refresh.textContent="Check again";stopped=true;}
  }catch(error){if(isCurrentRun())showError(error.message);}finally{polling=false;}
 };
 refresh.addEventListener("click",()=>{if(!polling)poll();});
 poll();
};
