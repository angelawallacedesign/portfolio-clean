import { motion, initializeMotionPreviews } from "./motion.js";
import { components } from "./components.js";
import { initializeIcons } from "../shared/js/createIcon.js";

const rows = document.querySelector("#kit-rows");
const search = document.querySelector("#kit-search");
const kind = document.querySelector("#kit-kind");
const count = document.querySelector("#kit-count");

const previews = {
  primary: '<a class="primary-btn intro" href="../index.html#work">Featured work</a><button class="primary-btn small" type="button">Contact</button>',
  "text-link": '<a class="text-link" href="../index.html#about">LinkedIn Profile ↗</a>',
  cta: '<a class="cta-btn xl" href="../work/">View all projects <span aria-hidden="true">↗</span></a>',
  heading: '<h2 class="section-heading medium"><span class="heading-main">About</span> <span class="heading-accent">me</span></h2>',
  card: '<div class="cards"><article class="card"><h3>DESIGN</h3><ul><li>Visual Design</li><li>Product Design</li><li>Interface Design</li></ul></article></div>',
  icon: '<span class="icon" data-icon="arrow" aria-label="Arrow"></span>',
  control: '<a class="control control--fixed is-bottom-right" href="#top" aria-label="Back to top"><span class="icon" data-icon="arrow" aria-hidden="true"></span></a>',
  theme: '<div class="theme-switcher" aria-label="Color theme"><button class="theme-switcher__button is-active" type="button" aria-pressed="true">AWD</button><button class="theme-switcher__button" type="button" aria-pressed="false">Dark</button><button class="theme-switcher__button" type="button" aria-pressed="false">Night</button></div>',
  breadcrumb: '<nav class="work-breadcrumb" aria-label="Breadcrumb"><a href="../work/">Work</a><a href="../work/interface-design/">Interface Design</a><span aria-current="page">Norwegian iConcierge</span></nav>',
  filter: '<div class="work-filter-list" role="group" aria-label="Work category"><button class="work-nav-control is-active" type="button" aria-pressed="true">All</button><button class="work-nav-control" type="button" aria-pressed="false">Case Studies</button><button class="work-nav-control" type="button" aria-pressed="false">Interface Design</button></div>',
  gallery: '<div class="work-gallery-grid work-gallery-grid--screens"><figure><a class="work-lightbox-trigger" href="../assets/work/2019/interface-design/norwegian/1.jpg" data-lightbox aria-label="Expand iPhone"><img src="../assets/work/2019/interface-design/norwegian/1.jpg" alt="Norwegian iConcierge dashboard on iPhone"></a><figcaption>iPhone</figcaption></figure></div>',
  'work-card': '<div class="work-card-grid"><article class="work-card"><a href="../work/visual-design/flamingo-gardens.html"><img src="../assets/work/2019/branding/flamingo-gardens/flamingo-gardens-category.webp" alt="View Flamingo Gardens style guide project"><h2 class="section-heading small"><span class="heading-main">Flamingo Gardens</span></h2></a></article></div>',
  'project-heading': '<header class="work-heading project-hero"><h1 class="section-heading"><span class="heading-main">Norwegian</span> <span class="heading-accent">app</span></h1><div class="project-hero__copy"><p>Following brand guidelines, I designed skins for an app.</p></div></header>',
  'case-callout': '<blockquote class="pattern-callout--hero">Research identified friction in locating balances and payment actions. I used those findings to prioritize billing information within a reusable dashboard component.</blockquote>',
  'case-list': '<div class="list list-bulleted"><h3 class="list__title">Design Judgement</h3><ul class="list__items"><li>Maintain consistency with the existing design system and component library</li><li>Improve user journey scannability of balances, payment status, and actions</li></ul></div>',
  'case-result': '<blockquote class="component-blockquote result"><span class="result-label">Solution</span><p>Introducing a payment dashboard component allowed members to immediately see their current balance and access the payment center, improving payment conversions and user satisfaction by 30%.</p></blockquote>',
  'case-summary': '<aside class="component-summary"><h3>Project Summary</h3><dl><dt>Company:</dt><dd>Florida Blue</dd><dt>Role:</dt><dd>Visual Designer</dd><dt>Platform:</dt><dd>Web + Mobile</dd></dl><div class="summary-media"></div></aside>',
  pagination: '<div class="progress-pagination" role="group" aria-label="Choose intro slide"><button type="button" class="is-active" aria-label="Show slide 1: High-fidelity prototypes" aria-current="true">01</button><button type="button" aria-label="Show slide 2: High-fidelity prototypes">02</button><button type="button" aria-label="Show slide 3: Digital hospitality">03</button></div>',
  'case-nav': '<nav class="global-nav" aria-label="Case study sections"><ul class="global-nav__list"><li><a href="../includes/case-studies/fb-payments-experience.html#context"><span class="nav-step">1</span><span class="nav-text">CONTEXT</span></a></li><li><a href="../includes/case-studies/fb-payments-experience.html#reflection"><span class="nav-step">2</span><span class="nav-text">REFLECTION</span></a></li></ul></nav>',
  'back-link': '<div class="back-link"><a class="back" href="../work/"><span class="icon rotate-360" data-icon="chevron" aria-hidden="true"></span><span>Back to Work</span></a></div>',
  'contact-field': '<div class="contact-dialog kit-contact-field"><label for="kit-contact-email">Email</label><input id="kit-contact-email" type="email" autocomplete="email" maxlength="254" required><p class="contact-dialog__error" role="alert"></p></div>',
};

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function link(label, href) {
  const node = element("a", "", label);
  node.href = href;
  return node;
}

function render() {
  const query = search.value.trim().toLowerCase();
  const selectedKind = kind.value;
  const visible = components.filter((item) =>
    (selectedKind === "all" || item.kind === selectedKind) &&
    [item.name, item.id, item.selector, item.source, item.variants].some((value) => value.toLowerCase().includes(query))
  );

  rows.replaceChildren();
  for (const item of visible) {
    const row = element("tr");
    row.id = item.id;

    const identity = element("td");
    identity.append(element("span", "kit-kind", item.kind), element("strong", "kit-name", item.name), element("code", "kit-id", item.id));
    const anchor = link("Link to row", `#${item.id}`);
    anchor.className = "kit-row-link";
    identity.append(anchor);

    const example = element("td");
    if (item.preview === "pattern") {
      example.append(element("p", "kit-pattern-note", "Production composition"), link("View on production page ↗", item.live));
    } else {
      const stage = element("div", `kit-preview kit-preview--${item.preview}`);
      stage.innerHTML = previews[item.preview];
      example.append(stage);
    }
    const source = element("p", "kit-source");
    source.append(element("code", "", item.selector), document.createTextNode(` · ${item.source}`));
    example.append(source);
    if (item.dependencies) example.append(element("p", "kit-source", `Dependencies: ${item.dependencies}`));
    if (item.preview === "theme") example.append(element("p", "kit-source", "Currently hidden on the portfolio site."));

    const variants = element("td", "kit-variants", item.variants);
    const mapping = element("td");
    if (item.figma) mapping.append(link("Open Figma component ↗", item.figma));
    else mapping.append(element("span", "kit-unmapped", "Unmapped"));
    const review = element("td", "kit-review", item.review);
    row.append(identity, example, variants, mapping, review);
    rows.append(row);
  }
  initializeIcons();
  count.textContent = `${visible.length} of ${components.length} entries`;
}

search.addEventListener("input", render);
kind.addEventListener("change", render);
rows.addEventListener("click", (event) => {
  const control = event.target.closest(".kit-preview--filter .work-nav-control");
  if (!control) return;
  for (const button of control.parentElement.querySelectorAll(".work-nav-control")) {
    const active = button === control;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  }
});
render();
if (location.hash) {
  requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
}

// A separate section preserves the component inventory, filtering and mappings.
for (const item of motion) {
  const row = element("tr");
  row.id = item.id;
  const identity = element("td");
  identity.append(element("span", "kit-kind", "Motion behavior"), element("strong", "kit-name", item.name), element("code", "kit-id", item.id), element("p", "", item.description), link("Link to row", `#${item.id}`));
  const example = element("td");
  const stage = element("div", "kit-preview kit-preview--motion");
  stage.innerHTML = item.preview;
  const source = element("p", "kit-source");
  source.append(element("code", "", item.selector), document.createTextNode(" · "), link(item.source.slice(3), item.source));
  if (item.css) source.append(document.createTextNode(" · "), link(item.css.slice(3), item.css));
  example.append(stage, source);
  const specs = element("td");
  const list = element("dl", "kit-motion-specs");
  for (const [label, value] of item.specs) list.append(element("dt", "", label), element("dd", "", value));
  specs.append(list);
  row.append(identity, example, specs);
  document.querySelector("#kit-motion-rows").append(row);
}
initializeMotionPreviews();
