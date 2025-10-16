// Application Data
const menuData = {
    "menuItems": [
      {
        "category": "Nebula Nectars",
        "items": [
          {
            "name": "Andromeda Aurora",
            "description": "A mesmerizing layered smoothie inspired by the swirling colors of distant galaxies, blended with exotic fruits from across the cosmos.",
            "price": "$8.99"
          },
          {
            "name": "Stellar Storm Smoothie", 
            "description": "A turbulent blend of tropical flavors that mirrors the chaotic beauty of stellar formation in the Eagle Nebula.",
            "price": "$9.49"
          }
        ]
      },
      {
        "category": "Dark Matter Coffee",
        "items": [
          {
            "name": "Black Hole Brew",
            "description": "An intensely dark roast so rich and deep, it pulls you into its gravitational embrace with notes of dark chocolate and cosmic spices.",
            "price": "$4.99"
          },
          {
            "name": "Pulsar Punch Espresso",
            "description": "A rhythmic burst of energy like the regular pulses from a neutron star, delivering precise shots of caffeine across spacetime.",
            "price": "$3.99"
          }
        ]
      },
      {
        "category": "Meteorite Munchies",
        "items": [
          {
            "name": "Asteroid Belt Bagels",
            "description": "Uniquely shaped pastries that float through your morning like rocky debris, filled with cosmic cream cheese from distant star systems.",
            "price": "$6.99"
          },
          {
            "name": "Comet Tail Croissants",
            "description": "Flaky, buttery crescents that trail golden crumbs like a comet streaking across the breakfast horizon.",
            "price": "$5.49"
          }
        ]
      },
      {
        "category": "Astro-Gourmet Pizzas",
        "items": [
          {
            "name": "Martian Margherita",
            "description": "A classic pizza from the red planet, topped with crimson tomatoes, white mozzarella stars, and basil grown in Martian soil.",
            "price": "$14.99"
          },
          {
            "name": "Jupiter Storm Special",
            "description": "A swirling masterpiece of flavors as complex as the Great Red Spot, with pepperoni, mushrooms, and space-aged cheese.",
            "price": "$16.99"
          }
        ]
      },
      {
        "category": "Martian Macarons",
        "items": [
          {
            "name": "Red Planet Raspberry",
            "description": "Delicate Martian-red shells filled with tart raspberry ganache, as mysterious as the ancient river valleys of Mars.",
            "price": "$3.99"
          },
          {
            "name": "Europa Ice Crystal",
            "description": "Crystalline blue macarons that capture the essence of Jupiter's frozen moon, filled with vanilla ice cream ganache.",
            "price": "$4.49"
          }
        ]
      },
      {
        "category": "Saturn Rings",
        "items": [
          {
            "name": "Cosmic Onion Rings",
            "description": "Perfectly circular golden rings served on a Saturn-inspired stand, crispy and light as the ice particles orbiting the gas giant.",
            "price": "$7.99"
          }
        ]
      }
    ],
    "reviews": [
      {
        "name": "Commander Sarah",
        "rating": 5,
        "text": "The ambience here is out of this world! Felt like I was dining on a space station while watching nebulae form. The Dark Matter Coffee really gave me the energy for my next interstellar mission!",
        "date": "2025-09-15"
      },
      {
        "name": "Captain Alex Rivera",
        "rating": 5, 
        "text": "Cosmic Brew isn't just a cafe - it's a portal to another dimension. The constellation creator had me mesmerized for hours, and the Martian Margherita was perfectly authentic!",
        "date": "2025-09-20"
      },
      {
        "name": "Dr. Luna Chen",
        "rating": 4,
        "text": "As an astrophysicist, I appreciate the attention to detail in both the decor and menu descriptions. The Saturn Rings were surprisingly accurate in their orbital presentation!",
        "date": "2025-09-28"
      },
      {
        "name": "Pilot Jake Morrison",
        "rating": 5,
        "text": "After months in deep space, this place feels like home. The staff are genuine Star Guides, and the interactive floor projections made my kids feel like they were spacewalking!",
        "date": "2025-10-02"
      }
    ],
    "socialMedia": [
      {"platform": "Instagram", "handle": "@cosmicbrewcafe", "icon": "📸"},
      {"platform": "Twitter", "handle": "@cosmicbrew", "icon": "🐦"}, 
      {"platform": "Facebook", "handle": "CosmicBrewCafe", "icon": "📘"},
      {"platform": "TikTok", "handle": "@cosmicbrewcafe", "icon": "🎵"}
    ]
  };
  
  // Constellation Creator Class
  class ConstellationCreator {
    constructor() {
      this.stars = [];
      this.starField = document.getElementById('star-field');
      this.starCount = document.getElementById('star-count');
      this.savedPatterns = [];
      this.init();
    }
  
    init() {
      this.bindEvents();
      this.updateStarCount();
    }
  
    bindEvents() {
      // Star field click to add stars
      this.starField.addEventListener('click', (e) => {
        this.addStarAt(e);
      });
  
      // Control buttons
      document.getElementById('add-star').addEventListener('click', () => {
        this.addRandomStar();
      });
  
      document.getElementById('clear-constellation').addEventListener('click', () => {
        this.clearConstellation();
      });
  
      document.getElementById('save-constellation').addEventListener('click', () => {
        this.savePattern();
      });
    }
  
    addStarAt(event) {
      const rect = this.starField.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      
      // Ensure star is within circular boundary
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const distance = Math.sqrt((x - centerX) ** 2 + (y - centerY) ** 2);
      const radius = Math.min(centerX, centerY) - 10;
      
      if (distance <= radius) {
        this.createStar(x, y);
      }
    }
  
    addRandomStar() {
      const angle = Math.random() * 2 * Math.PI;
      const radius = Math.random() * (140 - 20) + 20; // Random radius within field
      const centerX = 150;
      const centerY = 150;
      
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);
      
      this.createStar(x, y);
    }
  
    createStar(x, y) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.left = (x - 3) + 'px';
      star.style.top = (y - 3) + 'px';
      
      // Random star properties
      const size = Math.random() * 4 + 4;
      const twinkleDelay = Math.random() * 2;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.animationDelay = twinkleDelay + 's';
      
      // Click to remove star
      star.addEventListener('click', (e) => {
        e.stopPropagation();
        this.removeStar(star);
      });
      
      this.starField.appendChild(star);
      this.stars.push({ element: star, x, y, size });
      this.updateStarCount();
      
      // Add connection lines for constellation effect
      if (this.stars.length > 1) {
        this.drawConnections();
      }
    }
  
    removeStar(starElement) {
      const index = this.stars.findIndex(star => star.element === starElement);
      if (index > -1) {
        this.stars[index].element.remove();
        this.stars.splice(index, 1);
        this.updateStarCount();
        this.drawConnections();
      }
    }
  
    drawConnections() {
      // Remove existing connections
      const existingLines = this.starField.querySelectorAll('.constellation-line');
      existingLines.forEach(line => line.remove());
      
      // Draw lines between adjacent stars
      for (let i = 0; i < this.stars.length - 1; i++) {
        const star1 = this.stars[i];
        const star2 = this.stars[i + 1];
        this.drawLine(star1, star2);
      }
      
      // Connect last star to first if more than 2 stars
      if (this.stars.length > 2) {
        const firstStar = this.stars[0];
        const lastStar = this.stars[this.stars.length - 1];
        this.drawLine(lastStar, firstStar);
      }
    }
  
    drawLine(star1, star2) {
      const line = document.createElement('div');
      line.className = 'constellation-line';
      
      const x1 = star1.x;
      const y1 = star1.y;
      const x2 = star2.x;
      const y2 = star2.y;
      
      const length = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
      const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      
      line.style.position = 'absolute';
      line.style.width = length + 'px';
      line.style.height = '1px';
      line.style.backgroundColor = 'rgba(79, 209, 199, 0.6)';
      line.style.left = x1 + 'px';
      line.style.top = y1 + 'px';
      line.style.transformOrigin = '0 0';
      line.style.transform = `rotate(${angle}deg)`;
      line.style.pointerEvents = 'none';
      line.style.boxShadow = '0 0 5px rgba(79, 209, 199, 0.8)';
      
      this.starField.appendChild(line);
    }
  
    clearConstellation() {
      this.stars.forEach(star => star.element.remove());
      const lines = this.starField.querySelectorAll('.constellation-line');
      lines.forEach(line => line.remove());
      this.stars = [];
      this.updateStarCount();
    }
  
    savePattern() {
      if (this.stars.length < 3) {
        alert('Create at least 3 stars to save a constellation pattern!');
        return;
      }
      
      const pattern = {
        stars: this.stars.map(star => ({ x: star.x, y: star.y, size: star.size })),
        timestamp: Date.now()
      };
      
      this.savedPatterns.push(pattern);
      this.renderSavedPatterns();
      
      // Show success message
      this.showSuccessMessage('Constellation pattern saved to your personal star map! ✨');
    }
  
    renderSavedPatterns() {
      const container = document.getElementById('saved-patterns');
      container.innerHTML = '';
      
      this.savedPatterns.forEach((pattern, index) => {
        const patternElement = document.createElement('div');
        patternElement.className = 'saved-pattern';
        patternElement.title = `Pattern ${index + 1}`;
        
        // Create mini constellation preview
        pattern.stars.forEach(star => {
          const miniStar = document.createElement('div');
          miniStar.style.position = 'absolute';
          miniStar.style.width = '2px';
          miniStar.style.height = '2px';
          miniStar.style.backgroundColor = '#ffd700';
          miniStar.style.borderRadius = '50%';
          miniStar.style.left = (star.x / 300 * 60) + 'px';
          miniStar.style.top = (star.y / 300 * 60) + 'px';
          miniStar.style.boxShadow = '0 0 3px rgba(255, 215, 0, 0.8)';
          patternElement.appendChild(miniStar);
        });
        
        // Load pattern on click
        patternElement.addEventListener('click', () => {
          this.loadPattern(pattern);
        });
        
        container.appendChild(patternElement);
      });
    }
  
    loadPattern(pattern) {
      this.clearConstellation();
      
      setTimeout(() => {
        pattern.stars.forEach(starData => {
          this.createStar(starData.x, starData.y);
        });
      }, 100);
    }
  
    updateStarCount() {
      this.starCount.textContent = `Stars: ${this.stars.length}`;
    }
  
    showSuccessMessage(message) {
      const messageEl = document.createElement('div');
      messageEl.style.position = 'fixed';
      messageEl.style.top = '20px';
      messageEl.style.right = '20px';
      messageEl.style.background = 'rgba(79, 209, 199, 0.9)';
      messageEl.style.color = 'white';
      messageEl.style.padding = '1rem 2rem';
      messageEl.style.borderRadius = '10px';
      messageEl.style.zIndex = '3000';
      messageEl.style.boxShadow = '0 4px 15px rgba(79, 209, 199, 0.3)';
      messageEl.textContent = message;
      
      document.body.appendChild(messageEl);
      
      setTimeout(() => {
        messageEl.style.opacity = '0';
        messageEl.style.transition = 'opacity 0.5s ease';
        setTimeout(() => messageEl.remove(), 500);
      }, 3000);
    }
  }
  
  // Application Class
  class CosmicBrewApp {
    constructor() {
      this.constellation = null;
      this.init();
    }
  
    init() {
      this.populateMenu();
      this.populateReviews();
      this.populateSocialMedia();
      this.bindEvents();
      this.setupSmoothScrolling();
      this.constellation = new ConstellationCreator();
      this.setupParticles();
    }
  
    populateMenu() {
      const container = document.getElementById('menu-container');
      
      menuData.menuItems.forEach(category => {
        const categoryEl = document.createElement('div');
        categoryEl.className = 'menu-category';
        
        categoryEl.innerHTML = `
          <h3>${category.category}</h3>
          ${category.items.map(item => `
            <div class="menu-item">
              <div class="menu-item-header">
                <h4>${item.name}</h4>
                <span class="menu-price">${item.price}</span>
              </div>
              <p>${item.description}</p>
            </div>
          `).join('')}
        `;
        
        container.appendChild(categoryEl);
      });
    }
  
    populateReviews() {
      const container = document.getElementById('reviews-container');
      
      menuData.reviews.forEach(review => {
        const reviewEl = document.createElement('div');
        reviewEl.className = 'review-card';
        
        const stars = '⭐'.repeat(review.rating);
        const date = new Date(review.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
        
        reviewEl.innerHTML = `
          <div class="review-header">
            <span class="review-name">${review.name}</span>
            <span class="review-stars">${stars}</span>
          </div>
          <p class="review-text">${review.text}</p>
          <span class="review-date">${date}</span>
        `;
        
        container.appendChild(reviewEl);
      });
    }
  
    populateSocialMedia() {
      const container = document.getElementById('social-links');
      
      menuData.socialMedia.forEach(social => {
        const socialEl = document.createElement('a');
        socialEl.className = 'social-link';
        socialEl.href = '#';
        socialEl.target = '_blank';
        
        socialEl.innerHTML = `
          <span class="social-icon">${social.icon}</span>
          <div>
            <div style="font-weight: 600;">${social.platform}</div>
            <div style="font-size: 0.9rem; opacity: 0.8;">${social.handle}</div>
          </div>
        `;
        
        container.appendChild(socialEl);
      });
    }
  
    bindEvents() {
      // Navigation links
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const href = link.getAttribute('href');
          
          // Check for broken link (404 trigger)
          if (href === '#broken-link') {
            this.show404();
            return;
          }
          
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({ 
              behavior: 'smooth',
              block: 'start'
            });
          }
        });
      });
  
      // CTA buttons
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        if (!link.classList.contains('nav-link')) {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
              });
            }
          });
        }
      });
  
      // Reservation form
      document.getElementById('reservation-form').addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleReservation(e.target);
      });
  
      // Modal close buttons
      document.getElementById('return-to-base').addEventListener('click', () => {
        this.hide404();
      });
  
      document.getElementById('close-modal').addEventListener('click', () => {
        this.hideReservationModal();
      });
  
      // Close modals on backdrop click
      document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            modal.classList.add('hidden');
          }
        });
      });
    }
  
    setupSmoothScrolling() {
      // Add smooth scrolling to all anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          const href = this.getAttribute('href');
          if (href !== '#broken-link') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
              target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
              });
            }
          }
        });
      });
    }
  
    setupParticles() {
      // Enhanced particle system
      const container = document.getElementById('particles-container');
      
      // Create shooting stars
      setInterval(() => {
        this.createShootingStar();
      }, 5000);
      
      // Create floating particles
      for (let i = 0; i < 50; i++) {
        setTimeout(() => {
          this.createFloatingParticle();
        }, i * 100);
      }
    }
  
    createShootingStar() {
      const star = document.createElement('div');
      star.style.position = 'fixed';
      star.style.width = '2px';
      star.style.height = '2px';
      star.style.backgroundColor = '#ffffff';
      star.style.boxShadow = '0 0 6px 2px rgba(255, 255, 255, 0.8)';
      star.style.borderRadius = '50%';
      star.style.zIndex = '-1';
      star.style.top = Math.random() * 100 + '%';
      star.style.left = '-5px';
      star.style.opacity = '0';
      
      document.body.appendChild(star);
      
      // Animate shooting star
      star.style.transition = 'all 3s linear';
      setTimeout(() => {
        star.style.left = '105vw';
        star.style.opacity = '1';
        star.style.transform = 'rotate(45deg) scale(2)';
      }, 100);
      
      // Remove after animation
      setTimeout(() => {
        star.remove();
      }, 3100);
    }
  
    createFloatingParticle() {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.width = '1px';
      particle.style.height = '1px';
      particle.style.backgroundColor = 'rgba(79, 209, 199, 0.6)';
      particle.style.borderRadius = '50%';
      particle.style.zIndex = '-1';
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.top = '100vh';
      particle.style.boxShadow = '0 0 3px rgba(79, 209, 199, 0.8)';
      
      document.body.appendChild(particle);
      
      // Animate upward float
      const duration = 10000 + Math.random() * 5000;
      particle.style.transition = `all ${duration}ms linear`;
      
      setTimeout(() => {
        particle.style.top = '-10px';
        particle.style.transform = `translateX(${(Math.random() - 0.5) * 200}px)`;
      }, 100);
      
      // Remove after animation
      setTimeout(() => {
        particle.remove();
        // Create new particle to maintain count
        setTimeout(() => this.createFloatingParticle(), Math.random() * 2000);
      }, duration + 100);
    }
  
    handleReservation(form) {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      
      // Simulate API call
      setTimeout(() => {
        this.showReservationModal();
        form.reset();
      }, 1000);
    }
  
    show404() {
      const modal = document.getElementById('wormhole-404');
      modal.classList.remove('hidden');
    }
  
    hide404() {
      const modal = document.getElementById('wormhole-404');
      modal.classList.add('hidden');
    }
  
    showReservationModal() {
      const modal = document.getElementById('reservation-modal');
      modal.classList.remove('hidden');
    }
  
    hideReservationModal() {
      const modal = document.getElementById('reservation-modal');
      modal.classList.add('hidden');
    }
  }
  
  // Initialize app when DOM is loaded
  document.addEventListener('DOMContentLoaded', () => {
    new CosmicBrewApp();
  });
  
  // Add some interactive effects
  document.addEventListener('mousemove', (e) => {
    // Create trailing particles on mouse move
    if (Math.random() < 0.1) {
      const particle = document.createElement('div');
      particle.style.position = 'fixed';
      particle.style.width = '2px';
      particle.style.height = '2px';
      particle.style.backgroundColor = 'rgba(79, 209, 199, 0.4)';
      particle.style.borderRadius = '50%';
      particle.style.left = e.clientX + 'px';
      particle.style.top = e.clientY + 'px';
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '-1';
      particle.style.transition = 'all 2s ease-out';
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.style.opacity = '0';
        particle.style.transform = 'scale(3)';
      }, 50);
      
      setTimeout(() => particle.remove(), 2000);
    }
  });
  
  // Add scroll animations
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = scrolled * 0.5;
    
    // Parallax effect for floating elements
    document.querySelectorAll('.floating-elements .planet').forEach((planet, index) => {
      const speed = 0.3 + (index * 0.1);
      planet.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    // Press 'C' to clear constellation
    if (e.key.toLowerCase() === 'c' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
      const constellationSection = document.getElementById('constellation');
      if (constellationSection) {
        const clearBtn = document.getElementById('clear-constellation');
        if (clearBtn) clearBtn.click();
      }
    }
    
    // Press 'Escape' to close modals
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not(.hidden)').forEach(modal => {
        modal.classList.add('hidden');
      });
    }
  });