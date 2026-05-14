/**
 * ================================================
 * MAIN.JS - Orquestrador da Aplicação
 * ================================================
 * Responsável por:
 * - Inicializar a aplicação
 * - Coordenar modules (cart, products, utils)
 * - Gerenciar eventos globais
 * - Renderizar componentes dinâmicos
 * ================================================
 */

// Iniciar quando DOM está pronto
document.addEventListener('DOMContentLoaded', async function() {
  console.log('🚀 Urban Collective - Inicializando...');
  
  try {
    // 1. Carregar dados de produtos
    await productsManager.loadProducts();
    console.log('✓ Produtos carregados');
    
    // 2. Renderizar componentes dinâmicos
    renderAllProducts();
    console.log('✓ Produtos renderizados');
    
    // 3. Inicializar funcionalidades
    initNavbar();
    initCart();
    initEvents();
    initAnimations();
    initCountdown();
    
    console.log('✓ Aplicação pronta!');
  } catch (error) {
    console.error('❌ Erro na inicialização:', error);
  }
});

/**
 * ================================================
 * RENDERIZAÇÃO DE PRODUTOS
 * ================================================
 */

function renderAllProducts() {
  // CATEGORIAS
  renderCategories();
  
  // LIMITED DROP
  renderLimitedDrop();
  
  // NOVIDADES
  renderNewProducts();
  
  // MAIS VENDIDOS
  renderBestsellers();
}

function renderCategories() {
  const sections = document.querySelectorAll('section');
  for (let section of sections) {
    const h2 = section.querySelector('h2');
    if (h2 && h2.textContent.includes('Explorar Coleção')) {
      const grid = section.querySelector('.grid-4');
      if (grid) {
        const categories = productsManager.getCategories();
        grid.innerHTML = categories.map(cat => `
          <div class="card animate-fade-up">
            <div class="card-image">
              <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'%3E%3Crect fill='%231A1A1A'/%3E%3Ctext x='150' y='200' font-size='24' fill='%23BFBFBF' text-anchor='middle' dominant-baseline='middle'%3E${cat.name.toUpperCase()}%3C/text%3E%3C/svg%3E" alt="${cat.name}">
            </div>
            <h3>${cat.name}</h3>
            <p style="color: var(--color-gray-light); font-size: var(--font-size-sm); margin-bottom: var(--spacing-md);">
              ${cat.description}
            </p>
            <button class="btn btn-primary btn-explore-category" style="width: 100%;" data-category="${cat.id}">
              Explorar
            </button>
          </div>
        `).join('');
      }
      break;
    }
  }
}

function renderLimitedDrop() {
  const sections = document.querySelectorAll('section');
  for (let section of sections) {
    const h2 = section.querySelector('h2');
    if (h2 && h2.textContent.includes('Limited Drop')) {
      const grid = section.querySelector('.grid-4');
      if (grid) {
        const products = productsManager.getLimitedProducts();
        grid.innerHTML = productsManager.renderProductsGrid(products);
      }
      break;
    }
  }
}

function renderNewProducts() {
  const sections = document.querySelectorAll('section');
  for (let section of sections) {
    const h2 = section.querySelector('h2');
    if (h2 && h2.textContent.includes('Novidades')) {
      const grid = section.querySelector('.grid-3');
      if (grid) {
        const products = productsManager.getNewProducts();
        grid.innerHTML = productsManager.renderProductsGrid(products);
      }
      break;
    }
  }
}

function renderBestsellers() {
  const sections = document.querySelectorAll('section');
  for (let section of sections) {
    const h2 = section.querySelector('h2');
    if (h2 && h2.textContent.includes('Mais Vendidos')) {
      const grid = section.querySelector('.grid-3');
      if (grid) {
        const products = productsManager.getBestSellers();
        grid.innerHTML = products.map(p => `
          <div class="card animate-fade-up" style="background-color: var(--color-black);">
            <div class="card-image">
              <img src="${p.image}" alt="${p.name}">
            </div>
            <h4 style="margin: var(--spacing-md) 0 var(--spacing-sm) 0;">${p.name}</h4>
            <p style="color: var(--color-gray-light); font-size: var(--font-size-sm); margin-bottom: var(--spacing-md);">
              Vendidos: ${(p.sales || 0).toLocaleString('pt-BR')} un.
            </p>
            <button class="btn btn-primary btn-add-to-cart" style="width: 100%;" data-product-id="${p.id}">
              Comprar
            </button>
          </div>
        `).join('');
      }
      break;
    }
  }
}

/**
 * ================================================
 * NAVBAR
 * ================================================
 */

function initNavbar() {
  // Atualizar badge do carrinho
  updateCartBadge();
  
  // Scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 50) {
      navbar.style.borderBottomColor = 'rgba(0, 255, 136, 0.2)';
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
    } else {
      navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
      navbar.style.boxShadow = 'none';
    }
  });

  // Logo click
  const logo = document.querySelector('.navbar-logo');
  if (logo) {
    logo.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Ícones da navbar
  const icons = document.querySelectorAll('.navbar-icon');
  if (icons[0]) icons[0].addEventListener('click', openSearchModal); // Busca
  if (icons[2]) icons[2].addEventListener('click', openCartModal);    // Carrinho
}

function updateCartBadge() {
  const badge = document.querySelector('.navbar-badge');
  const total = cart.getTotalItems();
  if (badge) {
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }
}

/**
 * ================================================
 * CARRINHO
 * ================================================
 */

function initCart() {
  // Listener para mudanças no carrinho
  cart.onChange(() => updateCartBadge());
  
  // Event delegation para botões de adicionar
  delegateEvent('.btn-add-to-cart', 'click', function(e) {
    e.preventDefault();
    const productId = parseInt(this.getAttribute('data-product-id'));
    const product = productsManager.getProductById(productId);
    
    if (product) {
      if (product.stock <= 0) {
        showNotification('❌ Produto fora de estoque', 'error');
        return;
      }
      cart.addProduct(product, 1);
      showNotification(`✓ ${product.name} adicionado!`);
    }
  });
}

function openCartModal() {
  const items = cart.getItems();
  const total = cart.getTotal();

  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    z-index: 1200;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    animation: slideInRight 0.3s ease-out;
  `;

  const content = document.createElement('div');
  content.style.cssText = `
    width: 90%;
    max-width: 400px;
    height: 100vh;
    background: #1A1A1A;
    border-left: 1px solid rgba(0, 255, 136, 0.3);
    display: flex;
    flex-direction: column;
    overflow-y: auto;
  `;

  let itemsHTML = '';
  if (items.length > 0) {
    itemsHTML = items.map(item => `
      <div style="padding: var(--spacing-lg); border-bottom: 1px solid rgba(255, 255, 255, 0.1); display: flex; justify-content: space-between; align-items: center;">
        <div style="flex: 1;">
          <h4 style="margin-bottom: var(--spacing-xs);">${item.name}</h4>
          <p style="color: var(--color-gray-light); font-size: var(--font-size-sm);">R$ ${item.price}</p>
          <p style="color: var(--color-neon-green);">Qty: ${item.quantity}</p>
        </div>
        <button class="btn-remove-cart" data-id="${item.id}" style="background: var(--color-red); border: none; color: white; padding: 8px 12px; border-radius: 4px; cursor: pointer;">
          ✕
        </button>
      </div>
    `).join('');
  } else {
    itemsHTML = '<div style="padding: var(--spacing-lg); color: var(--color-gray-light); text-align: center;">Carrinho vazio</div>';
  }

  content.innerHTML = `
    <div style="padding: var(--spacing-lg); border-bottom: 1px solid rgba(0, 255, 136, 0.3); display: flex; justify-content: space-between;">
      <h3>Carrinho (${items.length})</h3>
      <button style="background: none; border: none; color: white; font-size: 24px; cursor: pointer;" class="btn-close-modal">✕</button>
    </div>
    <div style="flex: 1; overflow-y: auto;">${itemsHTML}</div>
    <div style="padding: var(--spacing-lg); border-top: 1px solid rgba(0, 255, 136, 0.3);">
      <div style="display: flex; justify-content: space-between; margin-bottom: var(--spacing-lg); font-size: var(--font-size-xl);">
        <span>Total:</span>
        <span style="color: var(--color-neon-green);">R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
      </div>
      <button style="width: 100%; padding: var(--spacing-md); background: var(--color-neon-green); color: black; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; margin-bottom: var(--spacing-md);">
        Finalizar Compra
      </button>
      <button style="width: 100%; padding: var(--spacing-md); background: transparent; color: white; border: 1px solid var(--color-gray-light); border-radius: 8px; cursor: pointer;" class="btn-close-modal">
        Continuar
      </button>
    </div>
  `;

  modal.appendChild(content);
  document.body.appendChild(modal);

  // Eventos
  content.querySelectorAll('.btn-close-modal').forEach(btn => {
    btn.addEventListener('click', () => modal.remove());
  });

  content.querySelectorAll('.btn-remove-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.getAttribute('data-id'));
      cart.removeProduct(id);
      modal.remove();
      openCartModal();
    });
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
}

/**
 * ================================================
 * BUSCA
 * ================================================
 */

function openSearchModal() {
  const modal = document.createElement('div');
  modal.style.cssText = `
    position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0, 0, 0, 0.8); backdrop-filter: blur(10px);
    z-index: 1100; display: flex; align-items: center; justify-content: center;
    animation: fadeIn 0.3s ease-out;
  `;

  const content = document.createElement('div');
  content.style.cssText = `
    width: 90%; max-width: 600px; background: #1A1A1A;
    border-radius: 12px; padding: 32px; border: 1px solid rgba(0, 255, 136, 0.3);
  `;

  content.innerHTML = `
    <h2 style="margin-bottom: 24px;">Buscar</h2>
    <input type="text" id="search-input" placeholder="Digite..." style="
      width: 100%; padding: 12px; background: #0A0A0A; border: 1px solid #BFBFBF;
      border-radius: 8px; color: white; margin-bottom: 16px;" autofocus>
    <div id="results" style="max-height: 300px; overflow-y: auto; margin-bottom: 16px;"></div>
    <div style="display: flex; gap: 12px;">
      <button class="btn-search" style="flex: 1; padding: 12px; background: #00FF88; color: black; border: none; border-radius: 8px; font-weight: bold; cursor: pointer;">Buscar</button>
      <button class="btn-close-search" style="flex: 1; padding: 12px; background: transparent; color: white; border: 1px solid #BFBFBF; border-radius: 8px; cursor: pointer;">Fechar</button>
    </div>
  `;

  modal.appendChild(content);
  document.body.appendChild(modal);

  const input = content.querySelector('#search-input');
  const results = content.querySelector('#results');

  function search() {
    const query = input.value.trim();
    if (!query) { results.innerHTML = ''; return; }
    
    const products = productsManager.searchProducts(query);
    if (products.length === 0) {
      results.innerHTML = '<p style="color: var(--color-gray-light);">Nenhum produto encontrado</p>';
    } else {
      results.innerHTML = products.map(p => `
        <div style="padding: 12px; background: #0A0A0A; border-radius: 8px; margin-bottom: 8px; cursor: pointer;" onclick="handleSearchClick(${p.id})">
          <h4>${p.name}</h4>
          <p style="color: var(--color-neon-green);">R$ ${p.price}</p>
        </div>
      `).join('');
    }
  }

  input.addEventListener('input', search);
  content.querySelector('.btn-search').addEventListener('click', search);
  content.querySelector('.btn-close-search').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  document.addEventListener('keydown', function closeSearch(e) {
    if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', closeSearch); }
  });
}

function handleSearchClick(productId) {
  const product = productsManager.getProductById(productId);
  if (product) {
    cart.addProduct(product, 1);
    showNotification(`✓ ${product.name} adicionado!`);
    const modal = document.querySelector('[style*="z-index: 1100"]');
    if (modal) modal.remove();
  }
}

/**
 * ================================================
 * EVENTOS GERAIS
 * ================================================
 */

function initEvents() {
  // Explorar categoria
  delegateEvent('.btn-explore-category', 'click', function(e) {
    e.preventDefault();
    const categoryId = this.getAttribute('data-category');
    showNotification(`🛍️ Abrindo categoria...`);
    // Futuramente: navegar para página de categoria
  });

  // Links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Newsletter
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[type="email"]').value;
      if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showNotification(`✓ Email ${email} inscrito!`);
        form.reset();
      } else {
        showNotification('❌ Email inválido', 'error');
      }
    });
  }
}

/**
 * ================================================
 * ANIMAÇÕES
 * ================================================
 */

function initAnimations() {
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-up');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

  document.querySelectorAll('.card').forEach(el => observer.observe(el));
}

/**
 * ================================================
 * COUNTDOWN
 * ================================================
 */

function initCountdown() {
  let countdown = { days: 2, hours: 14, minutes: 32 };
  
  setInterval(() => {
    countdown.minutes--;
    if (countdown.minutes < 0) {
      countdown.minutes = 59;
      countdown.hours--;
      if (countdown.hours < 0) {
        countdown.hours = 23;
        countdown.days--;
      }
    }
  }, 60000);
}

/**
 * ================================================
 * UTILITÁRIOS
 * ================================================
 */

function showNotification(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  const colors = {
    success: { bg: '#00FF88', color: '#000000' },
    error: { bg: '#FF0050', color: '#FFFFFF' },
    info: { bg: '#3498db', color: '#FFFFFF' }
  };
  const { bg, color } = colors[type] || colors.success;

  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px;
    background: ${bg}; color: ${color}; padding: 16px 24px;
    border-radius: 8px; font-weight: 700; font-size: 14px;
    z-index: 2000; animation: slideInRight 0.3s ease-out;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3); font-family: 'Montserrat', sans-serif;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

function delegateEvent(selector, event, handler) {
  document.addEventListener(event, (e) => {
    const element = e.target.closest(selector);
    if (element) handler.call(element, e);
  });
}

// Log de sucesso
console.log('✓ main.js carregado com sucesso');
