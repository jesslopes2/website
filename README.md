# Malte & Lúpulo — site

Site estático (HTML + CSS + JS puro, sem build) para cervejaria artesanal.
Pronto para o **GitHub Pages** e fácil de integrar a páginas de venda e APIs de pagamento.

## Estrutura

```
index.html        # página única: Sobre nós, Produtos, Agende
css/style.css     # visual rústico (madeira, pergaminho, âmbar, verde-lúpulo)
js/config.js      # ← EDITE AQUI: nome, contatos, produtos, preços, links de pagamento
js/main.js        # renderiza produtos, contatos, agenda e checkout
assets/favicon.svg
.nojekyll
```

## Personalizar

Tudo que muda com frequência está em `js/config.js`:

- **Contatos**: `whatsapp` (DDI+DDD+número, só dígitos → `wa.me`), `email` (`mailto:`), `instagram`.
- **Produtos**: nome, estilo, descrição, preço, cores da garrafa e `checkoutUrl`.
- **Agenda**: horários disponíveis e texto de atendimento.

## Pagamento

Três níveis, do mais simples ao mais flexível:

1. **Link de pagamento** — preencha `checkoutUrl` do produto com um Stripe Payment Link,
   link do Mercado Pago, PagSeguro, Pix etc. O botão *Comprar* abre o link.
2. **Página de vendas própria** — aponte `checkoutUrl` para a página/loja (Shopify, Nuvemshop, Hotmart, Kiwify…).
3. **API própria** — implemente `onCheckout(product)` em `config.js` (há um exemplo comentado)
   para chamar seu backend/serverless (Stripe Checkout Session, Mercado Pago Preferences…) e redirecionar.
   **Nunca** coloque chaves secretas no front-end; use um backend ou função serverless.

Sem `checkoutUrl`, o botão abre o WhatsApp com o pedido pré-preenchido.

## Rodar localmente

```bash
python -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

1. Envie o repositório para o GitHub (`git push`).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. O site fica em `https://<usuario>.github.io/<repositorio>/`.
   (Todos os caminhos são relativos, então funciona em subpasta.)

### Domínio próprio (futuro)

1. Crie um arquivo `CNAME` na raiz contendo só o domínio (ex.: `www.maltelupulo.com.br`).
2. No provedor do domínio, aponte `www` com um registro **CNAME** para `<usuario>.github.io`
   (e, para o domínio raiz, os registros **A** do GitHub Pages).
3. Em **Settings → Pages**, informe o domínio e ative *Enforce HTTPS*.

## Fontes e imagens

Fontes via Google Fonts (Alfa Slab One, IM Fell English, Lora). As ilustrações de
trigo, cevada, lúpulo, caneca e garrafas são SVG próprios (inline) — sem dependência
de imagens externas. Para usar fotos reais, coloque-as em `assets/` e referencie no HTML/CSS.
