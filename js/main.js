(() => {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  const wa = (text) =>
    `https://wa.me/${S.contact.whatsapp}` + (text ? `?text=${encodeURIComponent(text)}` : "");
  const mail = (subject, body) =>
    `mailto:${S.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const brl = new Intl.NumberFormat(S.locale, { style: "currency", currency: S.currency });

  // ---------- Marca ----------
  $$("[data-brand]").forEach((el) => (el.textContent = S.name));
  $("#year").textContent = new Date().getFullYear();

  // ---------- Contatos (topo e rodapé) ----------
  const contactItems = [
    { icon: "i-whatsapp", label: "WhatsApp", href: wa("Olá! Vim pelo site e gostaria de saber mais."), text: "WhatsApp" },
    { icon: "i-mail", label: "E-mail", href: `mailto:${S.contact.email}`, text: S.contact.email },
    { icon: "i-instagram", label: "Instagram", href: `https://instagram.com/${S.contact.instagram}`, text: `@${S.contact.instagram}` }
  ];
  $$("[data-contacts]").forEach((ul) => {
    const withText = ul.hasAttribute("data-labels");
    ul.innerHTML = contactItems
      .map(
        (c) => `<li><a href="${c.href}" target="${c.href.startsWith("mailto") ? "_self" : "_blank"}" rel="noopener" aria-label="${c.label}">
          <svg aria-hidden="true"><use href="#${c.icon}"/></svg><span class="${withText ? "" : "sr-only-sm"}">${withText ? c.text : c.label}</span></a></li>`
      )
      .join("");
  });

  // ---------- Produtos ----------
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

  const productsEl = $("#products");
  productsEl.innerHTML = S.products
    .map(
      (p) => `
      <article class="product reveal">
        <div class="product__art">${bottle(p.color, p.id)}</div>
        <div class="product__body">
          <p class="product__style">${p.style}</p>
          <h3>${p.name}</h3>
          <p class="product__desc">${p.description}</p>
          <ul class="specs"><li><b>${p.abv}</b> ABV</li><li><b>${p.ibu}</b> IBU</li><li><b>${p.volume}</b></li></ul>
          <div class="product__buy">
            <span class="price">${brl.format(p.price)}</span>
            <button class="btn btn--primary btn--sm" data-buy="${p.id}">Comprar</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  // Checkout: gancho de API → link de pagamento → WhatsApp
  productsEl.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-buy]");
    if (!btn) return;
    const product = S.products.find((p) => p.id === btn.dataset.buy);

    if (typeof S.onCheckout === "function") {
      btn.disabled = true;
      try {
        if (await S.onCheckout(product)) return;
      } catch (err) {
        console.error("Falha no checkout:", err);
      } finally {
        btn.disabled = false;
      }
    }
    if (product.checkoutUrl) {
      window.open(product.checkoutUrl, "_blank", "noopener");
    } else {
      window.open(wa(`Olá! Quero comprar: ${product.name} (${brl.format(product.price)}).`), "_blank", "noopener");
    }
  });

  // ---------- Agenda ----------
  const form = $("#schedule-form");
  const err = $("#form-error");
  $("#f-time").innerHTML = S.schedule.slots.map((t) => `<option>${t}</option>`).join("");
  $("[data-hours]").textContent = S.schedule.hoursText;

  const today = new Date();
  const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  $("#f-date").min = iso;

  const buildMessage = () => {
    const d = Object.fromEntries(new FormData(form));
    const [y, m, day] = d.date.split("-");
    return {
      subject: `Agendamento: ${d.type} em ${day}/${m}/${y}`,
      text:
        `Olá! Gostaria de agendar:\n` +
        `• Tipo: ${d.type}\n• Data: ${day}/${m}/${y} às ${d.time}\n• Pessoas: ${d.people}\n• Nome: ${d.name}` +
        (d.notes ? `\n• Obs.: ${d.notes}` : "")
    };
  };

  const valid = () => {
    if (form.checkValidity()) {
      err.hidden = true;
      return true;
    }
    err.textContent = "Preencha nome, data, horário e número de pessoas para continuar.";
    err.hidden = false;
    form.reportValidity();
    return false;
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!valid()) return;
    window.open(wa(buildMessage().text), "_blank", "noopener");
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
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setNav(false));

  // ---------- Animação ao rolar ----------
  const reveals = $$(".reveal");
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
    reveals.forEach((el) => {
      el.classList.add("will-reveal");
      io.observe(el);
    });
  }
})();
