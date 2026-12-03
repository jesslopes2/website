/*
 * Configuração central do site — edite apenas este arquivo para trocar
 * contatos, produtos, preços e links de pagamento.
 */
window.SITE = {
  name: "Jéssica Lopes Cerveja",

  // Contatos (usados no topo, no rodapé e no formulário de agenda)
  contact: {
    whatsapp: "",          // será adicionado em breve
    email: "", // será adicionado em breve
    instagram: ""             // será adicionado em breve
  },

  // Horários exibidos no formulário de agenda
  schedule: {
    hoursText: "Atendimento: terça a sábado, das 14h às 20h. Porto, Portugal.",
    slots: ["14:00", "15:30", "17:00", "18:30"]
  },

  /*
   * PAGAMENTO
   * Cada produto aceita um `checkoutUrl`. Pode ser:
   *   - Stripe Payment Link      https://buy.stripe.com/xxxx
   *   - Mercado Pago / Pix link  https://mpago.la/xxxx
   *   - Página de vendas própria https://loja.seudominio.com/produto/xxx
   * Se estiver vazio, o botão abre o WhatsApp com o pedido pré-preenchido.
   *
   * Para integrar uma API de pagamento (checkout dinâmico, carrinho etc.),
   * implemente a função `window.SITE.onCheckout(product)` — veja js/main.js.
   */
  currency: "EUR",
  locale: "pt-PT",

  products: [
    {
      id: "kit-sensorial-pale-ale",
      name: "Kit Sensorial — Pale Ale",
      style: "Harmonização · Educativo",
      description: "3 cervejas com perfil sensorial progressivo + 1 harmonização. Folhetim de análise sensorial e guia de degustação inclusos.",
      abv: "5–6%", ibu: "14–32", volume: "Kit",
      price: 15,
      color: ["#f2a431", "#b8610f"],
      checkoutUrl: ""
    },
    {
      id: "kit-sensorial-ipa",
      name: "Kit Sensorial — IPA",
      style: "Harmonização · Educativo",
      description: "3 cervejas com progressão de amargor e aromas cítricos. Folhetim sensorial e sugestões de harmonização.",
      abv: "5–7%", ibu: "32–60", volume: "Kit",
      price: 15,
      color: ["#e48a1f", "#9a4a0a"],
      checkoutUrl: ""
    },
    {
      id: "kit-sensorial-stout",
      name: "Kit Sensorial — Stout",
      style: "Harmonização · Educativo",
      description: "3 cervejas escuras com notas de café, chocolate e torrado. Harmonização com queijos e chocolates.",
      abv: "5–7%", ibu: "14–28", volume: "Kit",
      price: 15,
      color: ["#4a2a18", "#1c0e07"],
      checkoutUrl: ""
    },
    {
      id: "visita-guiada",
      name: "Visita Guiada + Degustação",
      style: "Experiência · Presencial",
      description: "Visita a cervejaria parceira com 3 degustações comentadas e 1 harmonização gourmet. Até 10 pessoas.",
      abv: "—", ibu: "—", volume: "Presencial",
      price: 15,
      color: ["#d98e04", "#8a5a0a"],
      checkoutUrl: ""
    }
  ],

  /*
   * Gancho opcional para integração com API de pagamento.
   * Retorne true se você tratou o checkout (o site não faz mais nada);
   * retorne false/undefined para usar o comportamento padrão
   * (checkoutUrl ou WhatsApp).
   *
   * Exemplo:
   *   onCheckout: async (product) => {
   *     const r = await fetch("https://sua-api.com/checkout", {
   *       method: "POST",
   *       headers: { "Content-Type": "application/json" },
   *       body: JSON.stringify({ productId: product.id, quantity: 1 })
   *     });
   *     const { url } = await r.json();
   *     window.location.href = url;
   *     return true;
   *   }
   */
  onCheckout: null
};
