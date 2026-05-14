/**
 * ================================================
 * PRODUCTS MODULE - Gerenciamento de Produtos
 * ================================================
 * Responsável por:
 * - Carregar dados de produtos
 * - Filtrar por categoria
 * - Renderizar produtos dinamicamente
 * - Atualizar interface
 * ================================================
 */

class ProductsManager {
  constructor() {
    this.products = [];
    this.categories = [];
    this.currentCategory = null;
  }

  /**
   * Carregar dados de produtos do JSON
   * IMPORTANTE: Este endpoint pode ser substituído por API real
   */
  async loadProducts() {
    try {
      const response = await fetch('data/products.json');
      const data = await response.json();
      this.products = data.products;
      this.categories = data.categories;
      console.log(`✓ ${this.products.length} produtos carregados`);
      return data;
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
      return null;
    }
  }

  /**
   * Obter todos os produtos
   */
  getAllProducts() {
    return [...this.products];
  }

  /**
   * Obter produtos por categoria
   * @param {string} categoryId - ID da categoria
   */
  getProductsByCategory(categoryId) {
    return this.products.filter(product => product.category === categoryId);
  }

  /**
   * Obter produto por ID
   * @param {number} productId - ID do produto
   */
  getProductById(productId) {
    return this.products.find(product => product.id === productId);
  }

  /**
   * Obter todas as categorias
   */
  getCategories() {
    return [...this.categories];
  }

  /**
   * Obter categoria por ID
   * @param {string} categoryId - ID da categoria
   */
  getCategoryById(categoryId) {
    return this.categories.find(cat => cat.id === categoryId);
  }

  /**
   * Buscar produtos
   * @param {string} query - Termo de busca
   */
  searchProducts(query) {
    const q = query.toLowerCase();
    return this.products.filter(product =>
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q)
    );
  }

  /**
   * Obter produtos limitados (Limited Drop)
   */
  getLimitedProducts() {
    return this.products.filter(p => p.isLimited).slice(0, 4);
  }

  /**
   * Obter produtos novos
   */
  getNewProducts() {
    return this.products.filter(p => p.isNew).slice(0, 3);
  }

  /**
   * Obter mais vendidos
   */
  getBestSellers() {
    return this.products
      .filter(p => p.sales)
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 3);
  }

  /**
   * Renderizar card de produto
   * @param {Object} product - Dados do produto
   */
  renderProductCard(product) {
    const stockStatus = product.stock > 5 
      ? '<span style="color: var(--color-neon-green); font-size: var(--font-size-sm);">Em estoque</span>'
      : `<span style="color: var(--color-red); font-size: var(--font-size-sm);">Apenas ${product.stock} left</span>`;

    const badge = product.badge 
      ? `<span class="badge badge-${product.isLimited ? 'limited' : 'new'}" style="margin-bottom: var(--spacing-md);">${product.badge}</span>`
      : '';

    return `
      <div class="card animate-fade-up" data-product-id="${product.id}">
        ${badge}
        <div class="card-image" style="height: 280px;">
          <img src="${product.image}" alt="${product.name}">
        </div>
        <h4 style="margin-bottom: var(--spacing-sm);">${product.name}</h4>
        <p style="color: var(--color-gray-light); font-size: var(--font-size-sm); margin-bottom: var(--spacing-md);">
          ${product.description}
        </p>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-md);">
          <span style="font-family: var(--font-primary); font-size: var(--font-size-xl); color: var(--color-neon-green);">R$ ${product.price}</span>
          ${stockStatus}
        </div>
        <button class="btn btn-primary btn-add-to-cart" style="width: 100%;" data-product-id="${product.id}">
          Adicionar
        </button>
      </div>
    `;
  }

  /**
   * Renderizar múltiplos cards
   * @param {Array} products - Array de produtos
   */
  renderProductsGrid(products) {
    return products.map(product => this.renderProductCard(product)).join('');
  }

  /**
   * Obter preço formatado
   * @param {number} price - Valor
   */
  formatPrice(price) {
    return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`;
  }
}

// Exportar instância global do gerenciador de produtos
const productsManager = new ProductsManager();
