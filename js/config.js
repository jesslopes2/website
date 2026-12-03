/*
 * Configuração central do site — edite apenas este arquivo para trocar
 * contatos, produtos, preços e links de pagamento.
 */
window.SITE = {
  name: "Malte & Lúpulo",

  // Contatos (usados no topo, no rodapé e no formulário de agenda)
  contact: {
    whatsapp: "5511999999999",          // DDI + DDD + número, só dígitos → https://wa.me/5511999999999
    email: "contato@maltelupulo.com.br", // → mailto:
    instagram: "maltelupulo"             // @usuario, sem o @
  },

  // Horários exibidos no formulário de agenda
  schedule: {
    hoursText: "Atendimento: quinta a domingo, das 14h às 22h.",
    slots: ["14:00", "15:30", "17:00", "18:30", "20:00"]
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
  currency: "BRL",
  locale: "pt-BR",

  products: [
    {
      id: "weiss-dourada",
      name: "Weiss Dourada",
      style: "Trigo · Weizen",
      description: "Leve, cremosa e frutada, com notas de banana e cravo. Perfeita para dias quentes.",
      abv: "5,0%", ibu: 14, volume: "500 ml",
      price: 24.9,
      color: ["#f7cf5a", "#d9942a"],
      checkoutUrl: ""
    },
    {
      id: "pale-ale-campo",
      name: "Pale Ale do Campo",
      style: "American Pale Ale",
      description: "Equilíbrio entre malte de cevada e lúpulo cítrico. Aroma de laranja e flores do campo.",
      abv: "5,5%", ibu: 32, volume: "500 ml",
      price: 27.9,
      color: ["#f2a431", "#b8610f"],
      checkoutUrl: ""
    },
    {
      id: "ipa-lupulada",
      name: "IPA Lupulada",
      style: "India Pale Ale",
      description: "Lúpulo em abundância: resinosa, tropical e com amargor marcante que desce macio.",
      abv: "6,8%", ibu: 60, volume: "500 ml",
      price: 31.9,
      color: ["#e48a1f", "#9a4a0a"],
      checkoutUrl: ""
    },
    {
      id: "stout-do-celeiro",
      name: "Stout do Celeiro",
      style: "Oatmeal Stout",
      description: "Escura e aveludada, com cevada torrada, café e chocolate amargo. Para saborear devagar.",
      abv: "6,2%", ibu: 28, volume: "500 ml",
      price: 29.9,
      color: ["#4a2a18", "#1c0e07"],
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
