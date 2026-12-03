(() => {
  const S = window.SITE;
  const TXT = window.I18N;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  let lang = localStorage.getItem("lang") || "pt";
  const expIds = new Set(S.experiences.map((x) => x.id));
  const byId = Object.fromEntries([...S.experiences, ...S.products].map((x) => [x.id, x]));

  // ---------- Idioma ----------
  const t = (key, vars = {}) => {
    let s = TXT[lang][key] ?? TXT.pt[key] ?? key;
    Object.entries(vars).forEach(([k, v]) => (s = s.replaceAll(`{${k}}`, v)));
    return s;
  };
  const loc = (item, field) => item[lang]?.[field] ?? item[field];
  const money = (n) =>
    new Intl.NumberFormat(lang === "pt" ? "pt-PT" : "en-GB", { style: "currency", currency: S.currency }).format(n);

  // ---------- Links de contato ----------
  const wa = (text) =>
    `https://wa.me/${S.contact.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const mail = (subject, body) =>
    `mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  // Abre WhatsApp se configurado; senão, e-mail
  const send = (text, subject) => {
    if (S.contact.whatsapp) return window.open(wa(text), "_blank", "noopener");
    window.location.href = mail(subject, text);
  };

  const contactList = () =>
    [
      S.contact.whatsapp && { icon: "i-whatsapp", label: t("contact.whatsapp"), href: wa(t("contact.hello")), text: t("contact.whatsapp") },
      S.contact.email && { icon: "i-mail", label: t("contact.email"), href: `mailto:${S.contact.email}`, text: S.contact.email },
      S.contact.instagram && { icon: "i-instagram", label: "Instagram", href: `https://instagram.com/${S.contact.instagram}`, text: `@${S.contact.instagram}` }
    ].filter(Boolean);

  const renderContacts = () => {
    $$("[data-contacts]").forEach((ul) => {
      const withText = ul.hasAttribute("data-labels");
      ul.innerHTML = contactList()
        .map(
          (c) => `<li><a href="${c.href}" target="${c.href.startsWith("mailto") ? "_self" : "_blank"}" rel="noopener" aria-label="${c.label}">
          <svg aria-hidden="true"><use href="#${c.icon}"/></svg><span class="${withText ? "" : "sr-only-sm"}">${withText ? c.text : c.label}</span></a></li>`
        )
        .join("");
    });
  };

  // ---------- Cards (experiências e kits) ----------
  const bottle = ([c1, c2], id) => `
    <svg viewBox="0 0 120 220" class="bottle" aria-hidden="true">
      <defs><linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
      <path d="M50 8 h20 v6 h-20z" fill="#c9a24b"/>
      <path d="M52 14 h16 v42 C68 74 90 80 90 112 V196 Q90 212 74 212 H46 Q30 212 30 196 V112 C30 80 52 74 52 56z" fill="url(#g-${id})"/>
      <path d="M52 14 h16 v42 C68 74 90 80 90 112 V196 Q90 212 74 212 H46 Q30 212 30 196 V112 C30 80 52 74 52 56z" fill="none" stroke="#f3e6c8" stroke-opacity=".45" stroke-width="2"/>
      <rect x="34" y="118" width="52" height="62" rx="4" fill="#f3e6c8"/>
      <rect x="34" y="118" width="52" height="62" rx="4" fill="none" stroke="#2a1c11" stroke-width="1.5"/>
      <use href="#hop" x="48" y="124" width="24" height="36" style="color:#6b7a2f"/>
      <rect x="41" y="164" width="38" height="3" fill="#2a1c11" opacity=".7"/><rect x="46" y="170" width="28" height="3" fill="#2a1c11" opacity=".5"/>
      <path d="M38 100 v70" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round" transform="translate(-4 0)"/>
    </svg>`;

  const card = (p, exp) => `
    <article class="product${exp ? " product--wide" : ""}">
      <div class="product__art">${exp ? `<svg class="exp-art" viewBox="0 0 60 200" aria-hidden="true"><use href="#barley"/></svg>` : bottle(p.color, p.id)}</div>
      <div class="product__body">
        <p class="product__style">${loc(p, "style")}</p>
        <h3>${loc(p, "name")}</h3>
        <p class="product__desc">${loc(p, "description")}</p>
        <ul class="specs">${loc(p, "specs").map((s) => `<li>${s}</li>`).join("")}</ul>
        <div class="product__buy">
          <span class="price">${money(p.price)}</span>
          <button class="btn btn--primary btn--sm" data-buy="${p.id}">${t(exp ? "book" : "buy")}</button>
        </div>
      </div>
    </article>`;

  // Checkout: gancho de API → link de pagamento → WhatsApp/e-mail
  const onBuy = async (e) => {
    const btn = e.target.closest("[data-buy]");
    if (!btn) return;
    const item = byId[btn.dataset.buy];

    if (typeof S.onCheckout === "function") {
      btn.disabled = true;
      try {
        if (await S.onCheckout(item)) return;
      } catch (err) {
        console.error("Falha no checkout:", err);
      } finally {
        btn.disabled = false;
      }
    }
    if (item.checkoutUrl) return window.open(item.checkoutUrl, "_blank", "noopener");

    const name = loc(item, "name");
    const text = expIds.has(item.id)
      ? t("msg.book", { name })
      : t("msg.buy", { name, price: money(item.price) });
    send(text, name);
  };
  $("#experiences").addEventListener("click", onBuy);
  $("#kits-list").addEventListener("click", onBuy);

  // ---------- Agenda ----------
  const form = $("#schedule-form");
  const err = $("#form-error");
  $("#f-time").innerHTML = S.schedule.slots.map((h) => `<option>${h}</option>`).join("");

  const today = new Date();
  $("#f-date").min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const buildMessage = () => {
    const d = Object.fromEntries(new FormData(form));
    const type = form.elements.type.selectedOptions[0].text.trim();
    const [y, m, day] = d.date.split("-");
    const date = `${day}/${m}/${y}`;
    const lines = [
      t("msg.schedule"),
      `• ${t("msg.type")}: ${type}`,
      `• ${t("msg.date")}: ${date} · ${d.time}`,
      `• ${t("msg.people")}: ${d.people}`,
      `• ${t("msg.name")}: ${d.name}`
    ];
    if (d.notes) lines.push(`• ${t("msg.notes")}: ${d.notes}`);
    return { subject: t("msg.subject", { type, date }), text: lines.join("\n") };
  };

  const valid = () => {
    if (form.checkValidity()) {
      err.hidden = true;
      return true;
    }
    err.textContent = t("form.error");
    err.hidden = false;
    form.reportValidity();
    return false;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!valid()) return;
    const m = buildMessage();
    send(m.text, m.subject);
  });
  $("#schedule-mail").addEventListener("click", () => {
    if (!valid()) return;
    const m = buildMessage();
    window.location.href = mail(m.subject, m.text);
  });

  // ---------- Menu mobile ----------
  const toggle = $(".nav-toggle");
  const nav = $("#nav");
  const setNav = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? t("menu.close") : t("menu.open"));
  };
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setNav(false));

  // ---------- Troca de idioma ----------
  const render = () => {
    document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
    document.title = t("title");
    $('meta[name="description"]').content = t("metaDescription");

    $$("[data-i18n]").forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-i18n-placeholder]").forEach((el) => el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder)));
    $$("[data-brand]").forEach((el) => (el.textContent = S.name));
    $("[data-hours]").textContent = S.schedule.hours[lang];

    $("#experiences").innerHTML = S.experiences.map((p) => card(p, true)).join("");
    $("#kits-list").innerHTML = S.products.map((p) => card(p, false)).join("");
    renderContacts();
    setNav(nav.classList.contains("is-open"));
  };

  $("#lang-toggle").addEventListener("click", () => {
    lang = lang === "pt" ? "en" : "pt";
    localStorage.setItem("lang", lang);
    render();
  });

  $("#year").textContent = new Date().getFullYear();
  render();

  // ---------- Animação ao rolar ----------
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => {
      el.classList.add("will-reveal");
      io.observe(el);
    });
  }
})();
