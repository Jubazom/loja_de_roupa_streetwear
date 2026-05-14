/**
 * ================================================
 * CART MODULE - Gerenciamento de Carrinho
 * ================================================
 * Responsável por:
 * - Adicionar/remover produtos
 * - Calcular totais
 * - Persistir em localStorage
 * - Emitir eventos de mudança
 * ================================================
 */

class ShoppingCart {
  constructor() {
    this.STORAGE_KEY = 'urban_collective_cart';
    this.cart = this.loadCart();
    this.listeners = [];
  }

  /**
   * Carregar carrinho do localStorage
   * Se não existir, retorna array vazio
   */
  loadCart() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Erro ao carregar carrinho:', error);
      return [];
    }
  }

  /**
   * Salvar carrinho no localStorage
   */
  saveCart() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cart));
      this.notifyListeners();
    } catch (error) {
      console.error('Erro ao salvar carrinho:', error);
    }
  }

  /**
   * Adicionar produto ao carrinho
   * @param {Object} product - Produto a adicionar
   * @param {number} quantity - Quantidade (padrão: 1)
   */
  addProduct(product, quantity = 1) {
    const existingItem = this.cart.find(item => item.id === product.id);

    if (existingItem) {
      // Se já existe, incrementar quantidade
      existingItem.quantity += quantity;
    } else {
      // Adicionar novo item
      this.cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }

    this.saveCart();
    console.log(`✓ ${product.name} adicionado ao carrinho`);
  }

  /**
   * Remover produto do carrinho
   * @param {number} productId - ID do produto
   */
  removeProduct(productId) {
    this.cart = this.cart.filter(item => item.id !== productId);
    this.saveCart();
  }

  /**
   * Atualizar quantidade de produto
   * @param {number} productId - ID do produto
   * @param {number} quantity - Nova quantidade
   */
  updateQuantity(productId, quantity) {
    const item = this.cart.find(item => item.id === productId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      if (quantity === 0) {
        this.removeProduct(productId);
      } else {
        this.saveCart();
      }
    }
  }

  /**
   * Obter quantidade total de itens
   */
  getTotalItems() {
    return this.cart.reduce((total, item) => total + item.quantity, 0);
  }

  /**
   * Obter total do carrinho em R$
   */
  getTotal() {
    return this.cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  /**
   * Limpar carrinho completamente
   */
  clear() {
    this.cart = [];
    this.saveCart();
  }

  /**
   * Obter todos os itens do carrinho
   */
  getItems() {
    return [...this.cart];
  }

  /**
   * Registrar listener para mudanças no carrinho
   * @param {Function} callback - Função chamada ao modificar carrinho
   */
  onChange(callback) {
    this.listeners.push(callback);
  }

  /**
   * Notificar todos os listeners sobre mudança
   */
  notifyListeners() {
    this.listeners.forEach(callback => callback(this.getItems(), this.getTotalItems(), this.getTotal()));
  }

  /**
   * Verificar se produto está no carrinho
   * @param {number} productId - ID do produto
   */
  hasProduct(productId) {
    return this.cart.some(item => item.id === productId);
  }

  /**
   * Obter quantidade de um produto específico
   * @param {number} productId - ID do produto
   */
  getProductQuantity(productId) {
    const item = this.cart.find(item => item.id === productId);
    return item ? item.quantity : 0;
  }
}

// Exportar instância global do carrinho
const cart = new ShoppingCart();
