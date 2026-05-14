# 📖 GUIA DE MANUTENÇÃO - Urban Collective

Bem-vindo ao guia técnico do e-commerce Urban Collective. Este documento explica como o projeto foi reestruturado e como fazer manutenções.

---

## 📦 ESTRUTURA DO PROJETO

```
Esboço_site/
├── index.html              ← Página principal (HTML limpo)
├── css/
│   ├── styles.css          ← CSS principal (responsivo, mobile-first)
│   └── components/
│       ├── animations.css  ← Animações e efeitos
│       └── responsive.css  ← Media queries
├── js/
│   ├── main.js             ← Orquestrador da aplicação
│   ├── utils/
│   │   └── helpers.js      ← Funções auxiliares
│   └── modules/
│       ├── cart.js         ← Gerenciamento do carrinho
│       └── products.js     ← Gerenciamento de produtos
├── data/
│   └── products.json       ← Banco de dados de produtos (JSON)
├── pages/
│   ├── categoria.html      ← Página de categoria (futuro)
│   └── produto.html        ← Página de produto (futuro)
└── assets/                 ← Imagens e recursos (vazio por enquanto)
```

---

## 🛍️ COMO ADICIONAR NOVOS PRODUTOS

### Método: Editar `data/products.json`

1. **Abra o arquivo** `data/products.json` em um editor de texto
2. **Localize a seção `"products"`**
3. **Adicione um novo produto** seguindo este formato:

```json
{
  "id": 11,
  "name": "Nome do Produto",
  "category": "shorts",
  "price": 199,
  "originalPrice": 199,
  "description": "Descrição breve",
  "image": "URL_DA_IMAGEM_AQUI",
  "badge": "Novo",
  "stock": 15,
  "isNew": true,
  "isLimited": false,
  "rating": 5,
  "sales": null
}
```

### Campos Explicados:

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | número | ID único do produto (nunca repita!) |
| `name` | texto | Nome do produto |
| `category` | texto | Categoria: `shorts`, `camisas`, `blusas` ou `conjuntos` |
| `price` | número | Preço em reais (sem R$) |
| `originalPrice` | número | Preço original (igual a price se sem desconto) |
| `description` | texto | Descrição curta do produto |
| `image` | texto | URL da imagem OU dados SVG |
| `badge` | texto | Badge exibido: `"Novo"`, `"Limited"` ou deixar `null` |
| `stock` | número | Quantidade em estoque |
| `isNew` | booleano | `true` se é produto novo |
| `isLimited` | booleano | `true` se é edição limitada |
| `rating` | número | Avaliação (1-5 estrelas) |
| `sales` | número | Quantidade vendida (para top sellers) |

### Exemplo Prático:

```json
{
  "id": 12,
  "name": "Ultra Comfort Tee",
  "category": "camisas",
  "price": 89,
  "originalPrice": 109,
  "description": "Camiseta ultra confortável",
  "image": "https://exemplo.com/tee.jpg",
  "badge": "Novo",
  "stock": 20,
  "isNew": true,
  "isLimited": false,
  "rating": 5
}
```

---

## 🎨 ADICIONAR NOVAS CATEGORIAS

1. **Abra** `data/products.json`
2. **Na seção `"categories"`**, adicione:

```json
{
  "id": "mochilas",
  "name": "Mochilas",
  "description": "Mochilas urbanas de qualidade",
  "displayOrder": 5
}
```

Produtos com `"category": "mochilas"` aparecerão automaticamente!

---

## 🎯 COMO FUNCIONA O CARRINHO

### Fluxo de Funcionamento:

1. **Usuário clica** em "Adicionar ao Carrinho"
2. **Módulo `cart.js`** captura o evento
3. **Produto é salvo** no `localStorage` (persiste após atualizar página)
4. **Badge atualiza** automaticamente (canto superior direito)
5. **Notificação aparece** com confirmação

### Dados do Carrinho (localStorage):

```javascript
// Chave: 'urban_collective_cart'
[
  {
    "id": 1,
    "name": "VOID Hoodie",
    "price": 199,
    "quantity": 2
  },
  {
    "id": 5,
    "name": "Classic Tee",
    "price": 69,
    "quantity": 1
  }
]
```

### Acessar o Carrinho (Developer Console):

```javascript
// Ver conteúdo
cart.getItems()

// Adicionar produto
cart.addProduct({id: 1, name: "Tee", price: 89}, 1)

// Remover produto
cart.removeProduct(1)

// Limpar tudo
cart.clear()

// Total
cart.getTotal()
```

---

## 🔧 PERSONALIZAR CORES E FONTES

### Cores (CSS Variables):

Edite `css/styles.css` na seção `:root`:

```css
:root {
  --color-neon-green: #00FF88;      /* Verde neon */
  --color-red: #FF0050;              /* Vermelho */
  --color-black: #000000;            /* Fundo */
  --color-white: #FFFFFF;            /* Texto principal */
}
```

### Fontes:

Altere em `css/styles.css`:

```css
--font-primary: 'Bebas Neue', sans-serif;      /* Títulos */
--font-secondary: 'Montserrat', sans-serif;    /* Botões */
--font-body: 'Inter', sans-serif;              /* Corpo */
```

---

## 📱 RESPONSIVIDADE

### Breakpoints Definidos:

```css
--breakpoint-mobile: 480px       /* Celulares pequenos */
--breakpoint-tablet: 768px       /* Tablets */
--breakpoint-desktop: 1024px     /* Desktops */
--breakpoint-wide: 1440px        /* Telas largas */
```

### Como Testar:

1. **Chrome DevTools** (F12)
2. **Ctrl + Shift + M** para modo mobile
3. **Teste em diferentes tamanhos**

---

## 🚀 COMO FUNCIONA A BUSCA

Usuários podem buscar produtos por:
- Nome
- Descrição
- Categoria (futuro)

A busca é **client-side** (no navegador), sem servidor necessário.

---

## 🎯 MELHORIAS FUTURAS

- [ ] Página de categoria dinâmica
- [ ] Filtros avançados
- [ ] Sistema de cupons
- [ ] Painel administrativo
- [ ] Integração com Stripe/PayPal
- [ ] Sistema de reviews
- [ ] Sugestões personalizadas

---

## 🐛 TROUBLESHOOTING

### Produtos não aparecem:

1. Abra **DevTools (F12)**
2. Vá para **Console**
3. Digite: `productsManager.getAllProducts()`
4. Se retornar `[]`, há erro no `products.json`

### Carrinho não funciona:

1. Limpe localStorage: `localStorage.clear()`
2. Atualize a página
3. Tente adicionar produto novamente

### Estilos quebrados:

1. Verifique se CSS está sendo carregado (F12 > Network)
2. Limpe cache do navegador (Ctrl + Shift + Delete)
3. Recarregue (Ctrl + F5)

---

## 📊 PERFORMANCE

- **Mobile-first design** ✓
- **Lazy loading** ✓
- **Compressão CSS/JS** (pendente - implementar build)
- **Caching inteligente** (localStorage para carrinho)

---

## 🔐 SEGURANÇA

⚠️ **IMPORTANTE**: Este é um protótipo frontend. Para produção:

1. ✅ Validar dados no servidor
2. ✅ Proteger API com autenticação
3. ✅ Usar HTTPS
4. ✅ Implementar rate limiting
5. ✅ Não guardar dados sensíveis no localStorage

---

## 📝 CHANGELOG

### v1.0 - Lançamento Inicial

✅ Refatoração completa da estrutura
✅ Sistema de carrinho funcional
✅ Responsividade mobile-first
✅ Busca de produtos
✅ Gerenciamento de produtos em JSON
✅ Animações suaves
✅ Navbar responsiva
✅ LocalStorage para persistência

---

## 🤝 SUPORTE

Para dúvidas ou problemas:
1. Verifique o Console (F12)
2. Leia este documento
3. Procure comentários no código

**Boa sorte! 🚀**
