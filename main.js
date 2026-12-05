(function () {
  "use strict";
  const d = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id) => `<svg class="ic" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const IMG = "assets/projects/";
  const KIND = { arc: "Architectural view", st: "Structural model, ETABS", plan: "Plan view, structural model" };

  // simple bindings
  const binds = { name: d.name, title: d.title, credentials: d.credentials, statement: d.statement,
    location: d.location, currentRole: d.current.role, currentOrg: d.current.org };
  $$("[data-bind]").forEach((el) => (el.textContent = binds[el.dataset.bind] ?? ""));
  $$("[data-bind-src]").forEach((el) => (el.src = d[el.dataset.bindSrc]));
  $$("[data-href=mailto]").forEach((a) => (a.href = "mailto:" + d.contact.email));
  $$("[data-href=cv]").forEach((a) => (d.cv ? (a.href = d.cv) : a.remove()));
  $("#foot-name").textContent = `© ${new Date().getFullYear()} ${d.name}`;

  // projects
  const list = $("#projects");
  list.innerHTML = d.projects.map((p, i) => {
    const model = p.images.find((im, j) => j > 0 && im[1] !== "arc");
    const cover = p.images[0];
    const dir = cover[0].split("/")[0];
    const coverIsModel = cover[1] !== "arc";
    return `<li class="project" data-type="${esc(p.type)}">
      <button class="tile" data-i="${i}" aria-label="Open ${esc(p.title)}, ${p.images.length} images">
        <span class="tile-media${coverIsModel ? " is-model" : ""}">
          <img src="${IMG}${dir}/thumb.jpg" alt="" loading="lazy" decoding="async" />
          ${model ? `<img class="tile-model" src="${IMG}${dir}/thumb-model.jpg" alt="" loading="lazy" decoding="async" /><span class="tile-tag">Structural model</span>` : ""}
          <span class="tile-open">${icon("expand")}</span>
        </span>
        <span class="tile-body">
          <span class="tile-title">${esc(p.title)}</span>
          <span class="tile-meta"><span class="num">${esc(p.storeys)}</span><span class="dot" aria-hidden="true"></span><span class="num">${esc(p.area)}</span></span>
          <span class="tile-loc">${esc(p.location)}</span>
        </span>
      </button>
    </li>`;
  }).join("");

  // filter
  const groups = [["all", "All"], ["multi", "Multi-storey"], ["low", "Duplex and low-rise"]];
  const count = (t) => (t === "all" ? d.projects.length : d.projects.filter((p) => p.type === t).length);
  const filter = $("#filter");
  filter.innerHTML = groups.map(([k, l], i) =>
    `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${l}<span class="num">${count(k)}</span></button>`).join("");
  let visible = d.projects.map((_, i) => i);
  filter.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    $$("button", filter).forEach((x) => x.setAttribute("aria-pressed", x === b));
    const f = b.dataset.f;
    $$(".project", list).forEach((li) => (li.hidden = f !== "all" && li.dataset.type !== f));
    visible = d.projects.map((p, i) => (f === "all" || p.type === f ? i : -1)).filter((i) => i >= 0);
  });

  // experience
  $("#experience-list").innerHTML = d.experience.map((e) => `<li>
    <p class="period num">${esc(e.period)}</p>
    <div>
      <h3>${esc(e.role)}</h3>
      <p class="org">${esc(e.org)}<span class="place">, ${esc(e.place)}</span></p>
      ${e.points.length ? `<ul class="points">${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
    </div></li>`).join("");

  // profile
  $("#education-list").innerHTML = d.education.map((e) => `<li>
    <p class="item-title">${esc(e.title)}</p><p>${esc(e.org)}</p>
    <p class="muted"><span class="num">${esc(e.period)}</span> · ${esc(e.note)}</p></li>`).join("");
  $("#thesis").innerHTML = `${esc(d.thesis.title)} <span class="muted num">(${esc(d.thesis.year)})</span>`;
  $("#software").innerHTML = d.software.map(([n, u]) => `<div><dt>${esc(n)}</dt><dd>${esc(u)}</dd></div>`).join("");
  $("#codes").textContent = d.codes.join(", ");
  $("#training").innerHTML = d.training.map(([t, o]) => `<li><p class="item-title">${esc(t)}</p><p class="muted">${esc(o)}</p></li>`).join("");
  $("#activities").innerHTML = d.activities.map((a) => `<li>${esc(a)}</li>`).join("");

  // contact
  const c = d.contact, rows = [];
  rows.push(["mail", "Email", c.email, "mailto:" + c.email]);
  if (c.phone) rows.push(["phone", "Phone", c.phone, "tel:" + (c.phoneHref || c.phone)]);
  if (c.linkedin) rows.push(["in", "LinkedIn", c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), c.linkedin]);
  rows.push(["pin", "Based in", d.location, ""]);
  if (d.cv) rows.push(["down", "Curriculum vitae", "Download PDF", d.cv]);
  $("#contact-list").innerHTML = rows.map(([ic, label, val, href]) => `<li>
    ${icon(ic)}<span class="c-label">${esc(label)}</span>
    ${href ? `<a href="${esc(href)}"${href === d.cv ? " download" : ""}${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ""}>${esc(val)}</a>` : `<span>${esc(val)}</span>`}
  </li>`).join("");

  // viewer
  const dlg = $("#viewer"), vImg = $("#viewer-img");
  let pi = 0, ii = 0;
  function show() {
    const p = d.projects[pi], [src, kind] = p.images[ii];
    vImg.classList.toggle("on-white", kind !== "arc");
    vImg.src = IMG + src;
    vImg.alt = `${p.title}: ${KIND[kind]}`;
    $("#viewer-title").textContent = p.title;
    $("#viewer-spec").innerHTML = `<div><dt>Storeys</dt><dd class="num">${esc(p.storeys)}</dd></div>
      <div><dt>Land area</dt><dd class="num">${esc(p.area)}</dd></div>
      <div><dt>Location</dt><dd>${esc(p.location)}</dd></div>`;
    $("#viewer-caption").innerHTML = `${esc(KIND[kind])} <span class="num muted">${ii + 1} / ${p.images.length}</span>`;
    $("#viewer-thumbs").innerHTML = p.images.map(([s, k], j) =>
      `<li><button data-j="${j}" aria-label="${esc(KIND[k])}" aria-current="${j === ii}"><img src="${IMG + s}" alt="" class="${k !== "arc" ? "on-white" : ""}" /></button></li>`).join("");
    const many = p.images.length > 1;
    $("#v-prev").hidden = $("#v-next").hidden = !many;
  }
  function open(i) { pi = i; ii = 0; show(); if (!dlg.open) dlg.showModal(); document.documentElement.classList.add("locked"); }
  function step(n) { const L = d.projects[pi].images.length; ii = (ii + n + L) % L; show(); }
  function proj(n) { const k = visible.indexOf(pi); pi = visible[(k + n + visible.length) % visible.length]; ii = 0; show(); }
  list.addEventListener("click", (e) => { const t = e.target.closest(".tile"); if (t) open(+t.dataset.i); });
  $("#v-prev").onclick = () => step(-1);
  $("#v-next").onclick = () => step(1);
  $("#p-prev").onclick = () => proj(-1);
  $("#p-next").onclick = () => proj(1);
  $("#v-close").onclick = () => dlg.close();
  $("#viewer-thumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { ii = +b.dataset.j; show(); } });
  dlg.addEventListener("close", () => document.documentElement.classList.remove("locked"));
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") step(1);
    else if (e.key === "ArrowLeft") step(-1);
  });
})();
