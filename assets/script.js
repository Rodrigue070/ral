// RAL Studio - Script moderne cyberpunk
document.addEventListener('DOMContentLoaded', () => {
  initializeAnimations();
  initializeNavigation();
  initializeFormHandling();
  initializeInteractiveEffects();
  initializeParticles();
  initializeDecryptSystem(); // Nouveau système de décryptage
});

// Système de décryptage cyberpunk
function initializeDecryptSystem() {
  const decryptButtons = document.querySelectorAll('.decrypt-btn');
  
  // Crypter le contenu initial
  cryptInitialContent();
  
  decryptButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetId = button.getAttribute('data-target');
      const targetElement = document.getElementById(targetId);
      
      if (targetElement && targetElement.classList.contains('encrypted')) {
        decryptContent(button, targetElement);
      }
    });
  });
}

function cryptInitialContent() {
  // Crypter tous les éléments avec data-encrypted
  const encryptedElements = document.querySelectorAll('[data-encrypted]');
  
  encryptedElements.forEach(element => {
    // Sauvegarder le texte original complet (y compris HTML)
    const originalHTML = element.innerHTML;
    element.setAttribute('data-original', originalHTML);
    
    // Ne pas crypter les éléments h3 (prénoms) et .role (titres)
    if (element.tagName === 'H3' || element.classList.contains('role')) {
      return;
    }
    
    // Crypter le contenu visible en préservant les balises HTML
    const cryptedContent = cryptTextPreservingHTML(originalHTML);
    element.innerHTML = cryptedContent;
  });
}

function cryptTextPreservingHTML(htmlContent) {
  // Créer un élément temporaire pour traiter le HTML
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = htmlContent;
  
  // Crypter récursivement tout le texte
  cryptTextInNode(tempDiv);
  
  return tempDiv.innerHTML;
}

function cryptTextInNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    // Crypter le texte en préservant espaces et ponctuation
    node.textContent = node.textContent.replace(/[a-zA-ZÀ-ÿ0-9]/g, () => {
      const cryptChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
      return cryptChars[Math.floor(Math.random() * cryptChars.length)];
    });
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    // Traiter récursivement tous les enfants
    for (let child of node.childNodes) {
      cryptTextInNode(child);
    }
  }
}

function decryptContent(button, targetElement) {
  // Marquer le bouton comme en cours de décryptage
  button.classList.add('decrypting');
  button.innerHTML = '<span class="decrypt-icon">⚡</span>Décryptage...';
  
  // Marquer le contenu comme en cours de décryptage
  targetElement.classList.add('decrypting');
  
  // Obtenir tous les éléments avec des données cryptées
  const encryptedElements = targetElement.querySelectorAll('[data-encrypted]');
  
  let decryptedCount = 0;
  const totalElements = encryptedElements.length;
  
  // Décrypter chaque élément avec un délai
  encryptedElements.forEach((element, index) => {
    setTimeout(() => {
      decryptElement(element, () => {
        decryptedCount++;
        
        // Quand tous les éléments sont décryptés
        if (decryptedCount === totalElements) {
          finishDecryption(button, targetElement);
        }
      });
    }, index * 800); // Délai progressif entre chaque élément
  });
}

function decryptElement(element, callback) {
  // Ne pas décrypter les prénoms et titres (ils restent lisibles)
  if (element.tagName === 'H3' || element.classList.contains('role')) {
    callback();
    return;
  }
  
  const originalHTML = element.getAttribute('data-original') || element.innerHTML;
  
  // Extraire le texte pur pour l'animation (sans HTML)
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = originalHTML;
  const originalText = tempDiv.textContent || tempDiv.innerText || '';
  
  // Créer une animation de décryptage caractère par caractère
  let currentIndex = 0;
  const decryptInterval = setInterval(() => {
    // Créer un texte partiellement décrypté
    let displayText = '';
    
    for (let i = 0; i < originalText.length; i++) {
      if (originalText[i] === ' ' || originalText[i] === '.' || originalText[i] === ',' || originalText[i] === '…' || originalText[i] === ':') {
        // Préserver la ponctuation et espaces
        displayText += originalText[i];
      } else if (i < currentIndex) {
        // Caractères déjà décryptés
        displayText += originalText[i];
      } else if (i < currentIndex + 3) {
        // Zone de décryptage actif (caractères qui changent)
        displayText += getRandomCryptChar();
      } else {
        // Caractères encore cryptés
        displayText += getCryptedChar(originalText[i]);
      }
    }
    
    element.innerHTML = displayText;
    element.classList.add('decrypting-text');
    
    currentIndex++;
    
    // Quand tout est décrypté
    if (currentIndex > originalText.length + 3) {
      clearInterval(decryptInterval);
      element.innerHTML = originalHTML; // Restaurer le HTML original
      element.classList.remove('decrypting-text');
      callback();
    }
  }, 80); // Vitesse de décryptage ralentie pour plus d'effet
}

function getRandomCryptChar() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
  return chars[Math.floor(Math.random() * chars.length)];
}

function getCryptedChar(originalChar) {
  // Retourner un caractère crypté stable pour chaque caractère original
  if (/[a-zA-ZÀ-ÿ0-9]/.test(originalChar)) {
    const cryptChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    // Utiliser le code du caractère pour avoir un mapping stable
    return cryptChars[originalChar.charCodeAt(0) % cryptChars.length];
  }
  return originalChar; // Préserver la ponctuation
}

function finishDecryption(button, targetElement) {
  // Finaliser l'état du bouton
  button.classList.remove('decrypting');
  button.classList.add('decrypted');
  button.innerHTML = '<span class="decrypt-icon">✓</span>Décrypté';
  button.disabled = true;
  
  // Finaliser l'état du contenu
  targetElement.classList.remove('decrypting');
  targetElement.classList.add('decrypted');
  
  // Effet de flash final
  createDecryptFlash(targetElement);
}

function createDecryptFlash(element) {
  const flash = document.createElement('div');
  flash.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, rgba(0, 255, 136, 0.3), rgba(0, 212, 255, 0.3));
    pointer-events: none;
    animation: decryptFlash 0.5s ease-out;
    z-index: 10;
  `;
  
  element.style.position = 'relative';
  element.appendChild(flash);
  
  setTimeout(() => flash.remove(), 500);
}

// Animations et effets visuels
function initializeAnimations() {
  // Effet de scan line cyberpunk
  createScanLine();
  
  // Animation du titre principal
  const title = document.querySelector('header h1');
  if (title) {
    title.addEventListener('mouseenter', () => {
      title.style.animation = 'none';
      title.offsetHeight; // Trigger reflow
      title.style.animation = 'glitchEffect 0.3s ease-in-out';
    });
  }
  
  // Observer pour animations au scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });
  
  // Observer tous les éléments avec animation
  document.querySelectorAll('.services li, .contact, .hero > *').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(el);
  });
}

// Navigation interactive
function initializeNavigation() {
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
      createRippleEffect(link);
    });
    
    link.addEventListener('click', (e) => {
      // Effet de transition fluide
      if (link.href !== window.location.href) {
        e.preventDefault();
        fadeTransition(() => {
          window.location.href = link.href;
        });
      }
    });
  });
}

// Gestion du formulaire avec animations
function initializeFormHandling() {
  const form = document.getElementById('contact-form');
  const inputs = document.querySelectorAll('input, textarea');
  
  if (form) {
    // Animation des champs de saisie
    inputs.forEach(input => {
      input.addEventListener('focus', () => {
        input.parentElement.classList.add('focused');
        createFieldGlow(input);
      });
      
      input.addEventListener('blur', () => {
        if (!input.value) {
          input.parentElement.classList.remove('focused');
        }
      });
    });
    
    // Soumission du formulaire
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleFormSubmission(form);
    });
  }
}

// Effets interactifs avancés
function initializeInteractiveEffects() {
  // Effet de suivi de souris
  document.addEventListener('mousemove', (e) => {
    createMouseTrail(e.clientX, e.clientY);
  });
  
  // Effet hover sur les services
  const serviceItems = document.querySelectorAll('.services li');
  serviceItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'translateX(15px) scale(1.02)';
      item.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.4)';
      
      // Effet sonore visuel
      createPulseEffect(item);
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
      item.style.boxShadow = '';
    });
  });
  
  // Parallax subtle sur le hero
  const hero = document.querySelector('.hero');
  if (hero) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      hero.style.transform = `translateY(${scrolled * 0.1}px)`;
    });
  }
}

// Système de particules cyberpunk
function initializeParticles() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '-1';
  canvas.style.opacity = '0.3';
  
  document.body.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  const particles = [];
  
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  
  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      life: Math.random() * 100,
      decay: Math.random() * 0.5 + 0.5
    };
  }
  
  function updateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      
      if (p.life <= 0 || p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
        particles.splice(i, 1);
        continue;
      }
      
      const alpha = p.life / 100;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = `hsl(${180 + Math.sin(p.life * 0.1) * 60}, 70%, 60%)`;
      ctx.fillRect(p.x, p.y, 1, 1);
    }
    
    // Ajouter de nouvelles particules
    if (particles.length < 50 && Math.random() < 0.1) {
      particles.push(createParticle());
    }
    
    requestAnimationFrame(updateParticles);
  }
  
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);
  updateParticles();
}

// Fonctions utilitaires
function createScanLine() {
  const scanLine = document.createElement('div');
  scanLine.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
    background: linear-gradient(90deg, transparent, #00d4ff, transparent);
    z-index: 9999;
    animation: scanMove 3s linear infinite;
    pointer-events: none;
  `;
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes scanMove {
      0% { transform: translateY(-100vh); }
      100% { transform: translateY(100vh); }
    }
    @keyframes glitchEffect {
      0%, 100% { transform: translate(0); }
      20% { transform: translate(-2px, 2px); }
      40% { transform: translate(-2px, -2px); }
      60% { transform: translate(2px, 2px); }
      80% { transform: translate(2px, -2px); }
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(scanLine);
  
  // Repositionner périodiquement
  setInterval(() => {
    scanLine.style.animation = 'none';
    scanLine.offsetHeight;
    scanLine.style.animation = 'scanMove 3s linear infinite';
  }, 8000);
}

function createRippleEffect(element) {
  const ripple = document.createElement('span');
  const rect = element.getBoundingClientRect();
  
  ripple.style.cssText = `
    position: absolute;
    border-radius: 50%;
    background: rgba(0, 212, 255, 0.3);
    transform: scale(0);
    animation: rippleAnim 0.6s linear;
    pointer-events: none;
    left: 50%;
    top: 50%;
    width: 20px;
    height: 20px;
    margin-left: -10px;
    margin-top: -10px;
  `;
  
  element.style.position = 'relative';
  element.style.overflow = 'hidden';
  element.appendChild(ripple);
  
  setTimeout(() => ripple.remove(), 600);
}

function createFieldGlow(input) {
  input.style.boxShadow = '0 0 20px rgba(0, 212, 255, 0.4)';
  setTimeout(() => {
    input.style.boxShadow = '';
  }, 2000);
}

function createMouseTrail(x, y) {
  const trail = document.createElement('div');
  trail.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: 4px;
    height: 4px;
    background: radial-gradient(circle, #00d4ff, transparent);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    animation: trailFade 1s ease-out forwards;
  `;
  
  document.body.appendChild(trail);
  setTimeout(() => trail.remove(), 1000);
}

function createPulseEffect(element) {
  const pulse = document.createElement('div');
  pulse.style.cssText = `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border: 2px solid #00d4ff;
    border-radius: inherit;
    pointer-events: none;
    animation: pulseAnim 0.6s ease-out;
  `;
  
  element.style.position = 'relative';
  element.appendChild(pulse);
  setTimeout(() => pulse.remove(), 600);
}

function fadeTransition(callback) {
  document.body.style.transition = 'opacity 0.3s ease';
  document.body.style.opacity = '0';
  
  setTimeout(() => {
    callback();
  }, 300);
}

function handleFormSubmission(form) {
  const button = form.querySelector('button[type="submit"]');
  const originalText = button.textContent;
  
  button.textContent = 'Transmission en cours...';
  button.disabled = true;
  
  // Simulation d'envoi
  setTimeout(() => {
    button.textContent = 'Message transmis !';
    button.style.background = 'linear-gradient(90deg, #00ff88, #00d4ff)';
    
    setTimeout(() => {
      form.reset();
      button.textContent = originalText;
      button.disabled = false;
      button.style.background = '';
    }, 2000);
  }, 1500);
}

// Style CSS pour les animations
const additionalStyles = `
  @keyframes rippleAnim {
    to { transform: scale(4); opacity: 0; }
  }
  
  @keyframes trailFade {
    to { opacity: 0; transform: scale(0); }
  }
  
  @keyframes pulseAnim {
    to { transform: scale(1.05); opacity: 0; }
  }
  
  .form-group.focused label {
    color: var(--primary-cyber);
    transform: translateY(-2px);
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
