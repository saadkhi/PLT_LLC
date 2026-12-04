// Static kit markup for the home page (written here, never visitor data). Rendered with
// dangerouslySetInnerHTML on its container so the kit's scripts can animate it after hydration.

const ic = (id: string) => `<img data-icon="${id}" src="/assets/icons/${id}.svg" alt="" width="20" height="20">`;

/** The hero collage: three sets of AI work that crossfade (assets/layout/layout.js). */
export const HERO_COLLAGE = `
<div class="ly-collage__set is-on">
  <div class="ly-piece pc-chat" style="left:2%;top:8%;width:68%">
    <div class="pc-head"><span class="pc-dot"></span><b>Support agent</b><span class="pc-muted">Online</span></div>
    <p class="pc-me">Can you move my delivery to Friday?</p>
    <p class="pc-bot">Done. Order <b>4821</b> now arrives Friday between 10 and 12. I sent the new time to your email.</p>
    <div class="pc-srcs"><span>${ic("shopify")}Order 4821</span><span>${ic("gmail")}Confirmation sent</span></div>
  </div>
  <div class="ly-piece pc-intent" style="left:34%;top:60%;width:64%">
    <span class="pc-label">What the message is about</span>
    <div class="pc-bar is-top"><span>Change delivery</span><i style="--w:97%"></i><em>0.97</em></div>
    <div class="pc-bar"><span>Refund</span><i style="--w:2%"></i><em>0.02</em></div>
    <div class="pc-bar"><span>Other</span><i style="--w:1%"></i><em>0.01</em></div>
  </div>
  <div class="ly-piece pc-toggle" style="left:58%;top:40%;width:40%">
    <div class="pc-row"><span>Reply on its own</span><span class="pc-tg is-on"></span></div>
    <div class="pc-row"><span>Hand off when unsure</span><span class="pc-tg is-on"></span></div>
  </div>
</div>
<div class="ly-collage__set" aria-hidden="true">
  <div class="ly-piece pc-code" style="left:2%;top:6%;width:76%">
    <div class="pc-tabs"><span class="is-on">agent.ts</span><span>tools.ts</span></div>
<pre><code><i>1</i><b>const</b> reply = <b>await</b> agent.draft({
<i>2</i>  ticket, order, tone: <s>"friendly"</s>,
<i>3</i>});
<i>4</i><b>if</b> (reply.confidence &lt; <u>0.8</u>) {
<i>5</i>  <b>await</b> handOff(ticket, <s>"support-team"</s>);
<i>6</i>}</code></pre>
  </div>
  <div class="ly-piece pc-term" style="left:30%;top:62%;width:68%">
    <span><i>$</i> npm run deploy</span>
    <span class="ok">42 tests passed</span>
    <span class="ok">Deployed to production in 38 s</span>
  </div>
  <div class="ly-piece pc-steps" style="left:66%;top:40%;width:32%">
    <span class="done">Build</span><span class="done">Test</span><span class="run">Deploy</span>
  </div>
</div>
<div class="ly-collage__set" aria-hidden="true">
  <div class="ly-piece pc-chart" style="left:2%;top:6%;width:70%;height:52%">
    <span class="pc-label">Orders a week, with forecast</span>
    <div class="pc-cols"><i style="--h:42%"></i><i style="--h:55%"></i><i style="--h:48%"></i><i style="--h:63%"></i><i style="--h:70%"></i><i class="fc" style="--h:78%"></i><i class="fc" style="--h:84%"></i></div>
  </div>
  <div class="ly-piece pc-insight" style="left:30%;top:64%;width:68%">
    <span class="pc-label">Forecast</span>
    <p>Reorder <b>240 units</b> of the oak shelf by Thursday to cover next week.</p>
    <span class="pc-btn">Create purchase order</span>
  </div>
  <div class="ly-piece pc-sources" style="left:62%;top:26%;width:36%">
    <span class="pc-label">Synced</span>
    <div>${ic("shopify")}Shopify<em>2 min</em></div>
    <div>${ic("stripe")}Stripe<em>2 min</em></div>
    <div>${ic("hubspot")}HubSpot<em>5 min</em></div>
  </div>
</div>`;

const rows: [string, string, string, string, string, string][] = [
    ["1", "CM", "Carla Mendes", "Move delivery to Friday", "done", "1m"],
    ["3", "DK", "Daniel Kim", "Invoice for March", "done", "4m"],
    ["4", "SA", "Sofia Alvarez", "Change billing email", "work", "6m"],
    ["2", "PL", "Peter Lindqvist", "Damaged on arrival", "you", "9m"],
    ["5", "LP", "Lucy Park", "Where is my refund?", "done", "12m"],
    ["3", "AN", "Arjun Nair", "Add a second user", "done", "15m"],
    ["1", "EB", "Emma Brooks", "Cancel the yearly plan", "you", "21m"],
    ["4", "TH", "Tom Hughes", "Bulk order quote", "work", "26m"],
    ["2", "NC", "Nina Costa", "Size exchange", "done", "31m"],
    ["5", "RG", "Ravi Gupta", "Password reset", "done", "38m"],
];
const status = { done: ["is-done", "Replied"], work: ["", "Drafting"], you: ["is-you", "Needs you"] } as const;

/** The app frame's list pane: the agent's inbox (assets/ui/window, rewritten). */
export const APP_WINDOW = `
<div class="ui ui-panel ui-win" data-ui="window" data-open="New" data-work="Drafting" data-done="Replied">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">Support <i>/</i> <b>Inbox</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg><span class="ui-win__ph">Search</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>Inbox<em>38</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg>Needs you<em>2</em></span>
      <span class="ui-win__nav"><svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>Replied</span>
      <span class="ui-win__label">Views</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Delivery</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Billing</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Customer</span><span>Subject</span><span>Status</span><span>Age</span></div>
      <ul class="ui-win__rows">
        ${rows.map(([tone, ini, who, sub, st, age]) => `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${ini}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st ${status[st as keyof typeof status][0]}" data-st>${status[st as keyof typeof status][1]}</span><span class="ui-win__age">${age}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </div>
</div>`;

/** The app frame's open pane: the thread the agent is answering (assets/ui/chat, rewritten). */
export const APP_CHAT = `
<div class="ui ui-panel ui-chat" data-ui="chat">
  <div class="ui-head">
    <span class="ui-agent" aria-hidden="true"></span>
    <div class="ui-title">Carla Mendes</div>
    <span class="ui-chat__online">Order 4821</span>
    <span class="ui-spacer"></span>
  </div>
  <div class="ui-chat__body">
    <div class="ui-chat__day">Today, 9:41</div>
    <div class="ui-msg ui-msg--me" data-chat-q>
      <span class="ui-msg__text">Hi, I won't be home on Wednesday. Can you move my delivery to Friday?</span>
    </div>
    <div class="ui-msg ui-msg--bot" data-chat-a>
      <span class="ui-agent ui-msg__av" aria-hidden="true"></span>
      <span class="ui-msg__col">
        <span class="ui-chat__typing" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ui-chat__answer">Of course. Your order now arrives <b>Friday between 10 and 12</b>, and the courier has the new date.</span>
        <span class="ui-chat__srcs">
          <span class="ui-chat__src">${ic("shopify")}Order 4821</span>
          <span class="ui-chat__src"><svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>Delivery policy</span>
        </span>
      </span>
    </div>
    <div class="ui-msg ui-msg--me">
      <span class="ui-msg__text">Perfect, thank you!</span>
    </div>
  </div>
  <div class="ui-chat__input">
    <span class="ui-chat__ph">Reply as the agent</span>
    <span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
  </div>
</div>`;

/** Diagram specs (assets/diagrams): one input, the agent, three lanes; many sources into one place. */
export const DG_AGENT = JSON.stringify({
    layout: "lanes",
    alt: "Mail from the support inbox goes to the agent, which drafts a reply, updates the ticket and adds the lead at once.",
    input: { label: "Inbox", icon: "gmail", sub: "support@" },
    core: { label: "Agent", icon: "ui:bot" },
    lanes: [
        { label: "Reply", icon: "ui:pen-line", done: true, sub: "Drafted" },
        { label: "Ticket", icon: "zendesk", done: true, sub: "Updated" },
        { label: "Lead", icon: "hubspot", done: true, sub: "Added" },
    ],
});

export const DG_DATA = JSON.stringify({
    layout: "fanin",
    alt: "Orders, payments, app data, ads and contacts flow into one warehouse and one dashboard.",
    sources: [
        { label: "Shopify", icon: "shopify", sub: "Orders" },
        { label: "Stripe", icon: "stripe", sub: "Payments" },
        { label: "Postgres", icon: "postgres", sub: "App data" },
        { label: "Analytics", icon: "google-analytics", sub: "Visits" },
        { label: "HubSpot", icon: "hubspot", sub: "Contacts" },
    ],
    target: { label: "Warehouse", icon: "ui:database" },
    then: { label: "Dashboard", icon: "ui:chart-column", meta: "live" },
});
