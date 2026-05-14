/**
 * ================================================
 * UTILS - Funções Utilitárias Globais
 * ================================================
 * Responsável por:
 * - Notificações (Toast)
 * - Animações
 * - Helpers gerais
 * - Event handling
 * ================================================
 */

/**
 * Exibir notificação de sucesso/erro
 * @param {string} message - Mensagem a exibir
 * @param {string} type - 'success', 'error', 'info'
 * @param {number} duration - Duração em ms (padrão: 3000)
 */
function showNotification(message, type = 'success', duration = 3000) {
  const toast = document.createElement('div');
  const bgColor = type === 'success' ? '#00FF88' : 
                  type === 'error' ? '#FF0050' : '#3498db';
  const textColor = type === 'success' ? '#000000' : '#FFFFFF';

  toast.style.cssText = `
    position: fixed;
    bottom: 24px;
    right: 24px;
    background-color: ${bgColor};
    color: ${textColor};
    padding: 16px 24px;
    border-radius: 8px;
    font-family: 'Montserrat', sans-serif;
    font-weight: 700;
    font-size: 14px;
    z-index: 2000;
    animation: slideInRight 0.3s ease-out;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  `;

  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease-out forwards';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Debounce para otimizar eventos frequentes
 * @param {Function} func - Função a executar
 * @param {number} delay - Delay em ms
 */
function debounce(func, delay = 300) {
  let timeoutId;
  return function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttle para limitar execução de função
 * @param {Function} func - Função a executar
 * @param {number} limit - Intervalo mínimo em ms
 */
function throttle(func, limit = 300) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * Formatar número como moeda brasileira
 * @param {number} value - Valor em reais
 */
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Animar elemento suavemente
 * @param {HTMLElement} element - Elemento a animar
 * @param {string} animationName - Nome da animação CSS
 * @param {number} duration - Duração em ms
 */
function animateElement(element, animationName, duration = 300) {
  element.style.animation = `${animationName} ${duration}ms ease-out`;
  setTimeout(() => element.style.animation = '', duration);
}

/**
 * Scroll suave para um elemento
 * @param {string} selector - Seletor do elemento
 */
function smoothScroll(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Detectar se dispositivo é mobile
 */
function isMobile() {
  return window.innerWidth < 768;
}

/**
 * Detectar se está em viewport
 * @param {HTMLElement} element - Elemento
 */
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

/**
 * Obter parâmetro da URL
 * @param {string} paramName - Nome do parâmetro
 */
function getUrlParam(paramName) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(paramName);
}

/**
 * Event delegation para elementos dinâmicos
 * @param {string} selector - Seletor do elemento
 * @param {string} event - Tipo de evento
 * @param {Function} handler - Função handler
 */
function delegateEvent(selector, event, handler) {
  document.addEventListener(event, (e) => {
    const element = e.target.closest(selector);
    if (element) {
      handler.call(element, e);
    }
  });
}

/**
 * Validar email
 * @param {string} email - Email a validar
 */
function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

/**
 * Copiar texto para clipboard
 * @param {string} text - Texto a copiar
 */
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    showNotification('✓ Copiado para clipboard!');
  });
}

/**
 * Log estruturado (apenas em desenvolvimento)
 * @param {string} label - Label do log
 * @param {any} data - Dados a logar
 */
function logDebug(label, data) {
  if (window.DEBUG_MODE) {
    console.log(`[${label}]`, data);
  }
}

// Adicionar ao window global
window.Utils = {
  showNotification,
  debounce,
  throttle,
  formatCurrency,
  animateElement,
  smoothScroll,
  isMobile,
  isInViewport,
  getUrlParam,
  delegateEvent,
  isValidEmail,
  copyToClipboard,
  logDebug
};
