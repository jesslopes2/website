/*
 * Configuração central do site — edite apenas este arquivo para trocar
 * contatos, experiências, kits, preços e links de pagamento.
 * Textos fixos da interface ficam em js/i18n.js.
 */
window.SITE = {
  name: "Jéssica Lopes Cerveja",

  // Contatos (usados no topo, no rodapé e no formulário de agenda)
  // Deixe em branco o que ainda não estiver pronto: o item some do site.
  contact: {
    whatsapp: "",   // DDI + número, só dígitos → https://wa.me/351912345678
    email: "",      // → mailto:
    instagram: ""   // usuário, sem o @
  },

  // Horários exibidos no formulário de agenda
  schedule: {
    hours: {
      pt: "Atendimento: terça a sábado, das 14h às 20h. Porto, Portugal.",
      en: "Opening hours: Tuesday to Saturday, 2pm to 8pm. Porto, Portugal."
    },
    slots: ["14:00", "15:30", "17:00", "18:30"]
  },

  /*
   * PAGAMENTO
   * Cada item aceita um `checkoutUrl`. Pode ser:
   *   - Stripe Payment Link (cartão + MB WAY, se ativado na conta)
   *   - Link de gateway português (IfThenPay, EasyPay, SIBS…)
   *   - Página de vendas própria
   * Se estiver vazio, o botão abre o WhatsApp (ou e-mail) com o pedido pré-preenchido.
   *
   * Para checkout dinâmico (carrinho, API própria), implemente `onCheckout` abaixo.
   */
  currency: "EUR",

  // Experiências presenciais — o carro-chefe
  experiences: [
    {
      id: "visita-guiada",
      name: "Visita Guiada + Degustação",
      style: "Experiência · Presencial",
      description: "Visita a cervejaria local parceira com 3 degustações comentadas e 1 harmonização gourmet. Até 10 pessoas, não pode cachorro.",
      specs: ["3 degustações + 1 harmonização", "Até 10 pessoas"],
      price: 15,
      color: ["#d98e04", "#8a5a0a"],
      checkoutUrl: "",
      en: {
        name: "Guided Visit + Tasting",
        style: "Experience · In person",
        description: "Visit a partner local brewery with 3 commented tastings and 1 gourmet pairing. Up to 10 people, no dogs allowed.",
        specs: ["3 tastings + 1 pairing", "Up to 10 people"]
      }
    }
  ],

  // Kits para levar para casa — produtos vendidos e entregues
  products: [
    {
      id: "kit-sensorial-pale-ale",
      name: "Kit Sensorial — Pale Ale",
      style: "Pale Ale · Kit",
      description: "1 cerveja Pale Ale, folhetim de perfil sensorial, guia de degustação e alimentos para harmonização.",
      specs: ["Cerveja + folhetim", "Guia + alimentos"],
      price: 15,
      color: ["#f2a431", "#b8610f"],
      checkoutUrl: "",
      en: {
        name: "Sensory Kit — Pale Ale",
        style: "Pale Ale · Kit",
        description: "1 Pale Ale beer, sensory profile booklet, tasting guide and food for pairing.",
        specs: ["Beer + booklet", "Guide + food"]
      }
    },
    {
      id: "kit-sensorial-ipa",
      name: "Kit Sensorial — IPA",
      style: "IPA · Kit",
      description: "1 cerveja IPA, folhetim de perfil sensorial, guia de degustação e alimentos para harmonização.",
      specs: ["Cerveja + folhetim", "Guia + alimentos"],
      price: 15,
      color: ["#e48a1f", "#9a4a0a"],
      checkoutUrl: "",
      en: {
        name: "Sensory Kit — IPA",
        style: "IPA · Kit",
        description: "1 IPA beer, sensory profile booklet, tasting guide and food for pairing.",
        specs: ["Beer + booklet", "Guide + food"]
      }
    },
    {
      id: "kit-sensorial-stout",
      name: "Kit Sensorial — Stout",
      style: "Stout · Kit",
      description: "1 cerveja Stout, folhetim de perfil sensorial, guia de degustação e alimentos para harmonização.",
      specs: ["Cerveja + folhetim", "Guia + alimentos"],
      price: 15,
      color: ["#4a2a18", "#1c0e07"],
      checkoutUrl: "",
      en: {
        name: "Sensory Kit — Stout",
        style: "Stout · Kit",
        description: "1 Stout beer, sensory profile booklet, tasting guide and food for pairing.",
        specs: ["Beer + booklet", "Guide + food"]
      }
    }
  ],

  /*
   * Gancho opcional para integração com API de pagamento.
   * Retorne true se você tratou o checkout (o site não faz mais nada);
   * retorne false/undefined para usar o comportamento padrão
   * (checkoutUrl ou WhatsApp).
   *
   * Exemplo:
   *   onCheckout: async (item) => {
   *     const r = await fetch("https://sua-api.com/checkout", {
   *       method: "POST",
   *       headers: { "Content-Type": "application/json" },
   *       body: JSON.stringify({ productId: item.id, quantity: 1 })
   *     });
   *     const { url } = await r.json();
   *     window.location.href = url;
   *     return true;
   *   }
   */
  onCheckout: null
};
