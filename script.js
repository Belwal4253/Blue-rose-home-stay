// ===== BRILLIANT MOBILE MENU INTERACTIONS =====

// Initialize AOS (Animate On Scroll) library
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true,
        offset: 50
    });
    
    // Initialize all interactive features
    initializeLoadingScreen();
    initializeMenuNavigation();
    initializeCollapsibleSections();
    initializeMicroInteractions();
    initializeQRCode();
    initializeParticleAnimation();
    initializeSmoothScrolling();
});

// ===== LOADING SCREEN =====
function initializeLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    const progressBar = document.querySelector('.loading-progress');
    
    // Simulate loading progress
    let progress = 0;
    const loadingInterval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            
            // Hide loading screen with elegant transition
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }, 200);
        }
        
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
    }, 80);
}

// ===== MENU NAVIGATION =====
function initializeMenuNavigation() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuSections = document.querySelectorAll('.menu-section');
    
    // Enhanced category button interactions
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetCategory = this.getAttribute('data-category');
            
            // Remove active states with animation
            categoryButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.style.transform = 'scale(1)';
            });
            
            menuSections.forEach(section => {
                section.classList.remove('active');
            });
            
            // Add active state with bounce effect
            this.classList.add('active');
            this.style.transform = 'scale(1.05)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show target section with fade effect
            const targetSection = document.getElementById(targetCategory);
            if (targetSection) {
                targetSection.classList.add('active');
                
                // Re-trigger AOS animations for new content
                setTimeout(() => {
                    AOS.refresh();
                }, 100);
            }
        });
        
        // Hover effects
        button.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px) scale(1.02)';
            }
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// ===== COLLAPSIBLE SECTIONS =====
function initializeCollapsibleSections() {
    const subsectionTitles = document.querySelectorAll('.subsection-title');
    
    subsectionTitles.forEach(title => {
        title.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const toggleIcon = this.querySelector('.toggle-icon');
            
            // Toggle active state
            this.classList.toggle('active');
            content.classList.toggle('active');
            
            // Animate toggle icon
            if (this.classList.contains('active')) {
                toggleIcon.textContent = '−';
                toggleIcon.style.transform = 'rotate(0deg)';
            } else {
                toggleIcon.textContent = '+';
                toggleIcon.style.transform = 'rotate(0deg)';
            }
            
            // Smooth scroll to section if opening
            if (this.classList.contains('active')) {
                setTimeout(() => {
                    this.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);
            }
        });
        
        // Add hover effects
        title.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
        });
        
        title.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// ===== MICRO INTERACTIONS =====
function initializeMicroInteractions() {
    // Menu item hover effects
    const menuItems = document.querySelectorAll('.menu-item-compact');
    
    menuItems.forEach(item => {
        // Enhanced hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(4px)';
            this.style.boxShadow = '0 2px 8px rgba(212, 175, 55, 0.2)';
            
            // Animate price
            const price = this.querySelector('.item-price');
            if (price) {
                price.style.transform = 'scale(1.05)';
                price.style.color = '#8b1538';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            this.style.boxShadow = 'none';
            
            const price = this.querySelector('.item-price');
            if (price) {
                price.style.transform = 'scale(1)';
                price.style.color = '#8b1538';
            }
        });
        
        // Click ripple effect
        item.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Logo animation on hover
    const logoIcon = document.querySelector('.logo-icon');
    if (logoIcon) {
        logoIcon.addEventListener('mouseenter', function() {
            this.style.transform = 'rotate(5deg) scale(1.05)';
            this.style.transition = 'transform 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        });
        
        logoIcon.addEventListener('mouseleave', function() {
            this.style.transform = 'rotate(0deg) scale(1)';
        });
    }
}

// ===== PARALLAX EFFECTS =====
function initializeParallaxEffects() {
    const particles = document.querySelectorAll('.particle');
    const header = document.querySelector('.header');
    
    // Parallax scrolling for particles
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        particles.forEach((particle, index) => {
            const speed = (index + 1) * 0.1;
            particle.style.transform = `translateY(${rate * speed}px)`;
        });
        
        // Header parallax
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
}

// ===== QR CODE GENERATION =====
function initializeQRCode() {
    const qrContainer = document.getElementById('qrcode');
    if (!qrContainer) return;
    
    // Get current URL
    const currentUrl = window.location.href;
    
    // Clear container
    qrContainer.innerHTML = '';
    
    // Generate QR code with enhanced styling
    QRCode.toCanvas(qrContainer, currentUrl, {
        width: 120,
        height: 120,
        color: {
            dark: '#1a1a2e',
            light: '#ffffff'
        },
        margin: 2,
        errorCorrectionLevel: 'M'
    }, function (error) {
        if (error) {
            console.error('QR Code generation failed:', error);
            qrContainer.innerHTML = '<p style="color: #d4af37; font-size: 0.8rem;">QR Code unavailable</p>';
        } else {
            // Add hover effect to QR code
            const canvas = qrContainer.querySelector('canvas');
            if (canvas) {
                canvas.style.transition = 'transform 0.3s ease';
                canvas.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.05)';
                });
                canvas.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                });
            }
        }
    });
}

// ===== PARTICLE ANIMATION =====
function initializeParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        // Randomize animation properties
        const duration = 8 + Math.random() * 4; // 8-12 seconds
        const delay = Math.random() * 3; // 0-3 seconds
        const size = 2 + Math.random() * 2; // 2-4px
        
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Add random colors
        const colors = ['#d4af37', '#f4e4bc', '#8b1538', '#1a1a2e'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
    });
}

// ===== SMOOTH SCROLLING =====
function initializeSmoothScrolling() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function createRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(212, 175, 55, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.4s linear;
        pointer-events: none;
        z-index: 1000;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 400);
}

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== TOUCH/SWIPE SUPPORT =====
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY;
});

document.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    touchEndY = e.changedTouches[0].screenY;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeDistanceX = touchEndX - touchStartX;
    const swipeDistanceY = touchEndY - touchStartY;
    
    // Only handle horizontal swipes
    if (Math.abs(swipeDistanceX) > Math.abs(swipeDistanceY) && Math.abs(swipeDistanceX) > swipeThreshold) {
        const activeButton = document.querySelector('.category-btn.active');
        const buttons = Array.from(document.querySelectorAll('.category-btn'));
        const currentIndex = buttons.indexOf(activeButton);
        
        if (swipeDistanceX > 0 && currentIndex > 0) {
            // Swipe right - previous category
            buttons[currentIndex - 1].click();
        } else if (swipeDistanceX < 0 && currentIndex < buttons.length - 1) {
            // Swipe left - next category
            buttons[currentIndex + 1].click();
        }
    }
}

// ===== KEYBOARD NAVIGATION =====
document.addEventListener('keydown', function(e) {
    const activeButton = document.querySelector('.category-btn.active');
    const buttons = Array.from(document.querySelectorAll('.category-btn'));
    const currentIndex = buttons.indexOf(activeButton);
    
    switch(e.key) {
        case 'ArrowLeft':
            if (currentIndex > 0) {
                e.preventDefault();
                buttons[currentIndex - 1].click();
            }
            break;
        case 'ArrowRight':
            if (currentIndex < buttons.length - 1) {
                e.preventDefault();
                buttons[currentIndex + 1].click();
            }
            break;
        case 'Escape':
            // Reset to first category
            buttons[0].click();
            break;
        case 'Enter':
        case ' ':
            // Toggle first subsection
            const firstSubsection = document.querySelector('.subsection-title');
            if (firstSubsection) {
                firstSubsection.click();
            }
            break;
    }
});

// ===== PERFORMANCE OPTIMIZATIONS =====
// Throttle scroll events for better performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Optimized scroll handler
const optimizedScrollHandler = throttle(function() {
    // Parallax and other scroll-based animations
    const scrolled = window.pageYOffset;
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.1;
        particle.style.transform = `translateY(${scrolled * speed * -0.3}px)`;
    });
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// ===== ACCESSIBILITY ENHANCEMENTS =====
// Focus management for keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        // Add focus indicators
        document.querySelectorAll('.category-btn:focus, .subsection-title:focus, .menu-item-compact:focus').forEach(element => {
            element.style.outline = '2px solid #d4af37';
            element.style.outlineOffset = '2px';
        });
    }
});

// ===== LOADING STATES =====
// Show loading state for slow connections
if ('connection' in navigator && navigator.connection.effectiveType === 'slow-2g') {
    document.body.classList.add('slow-connection');
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Menu application error:', e.error);
    // Graceful degradation - ensure basic functionality works
    const fallbackNavigation = document.querySelector('.menu-categories');
    if (fallbackNavigation) {
        fallbackNavigation.style.display = 'block';
    }
});

// ===== INTERSECTION OBSERVER FOR PERFORMANCE =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
        }
    });
}, observerOptions);

// Observe menu items for lazy loading effects
document.querySelectorAll('.menu-item-compact').forEach(item => {
    observer.observe(item);
});

// ===== AUTO-EXPAND FIRST SUBSECTION =====
// Auto-expand first subsection for better UX
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const firstSubsection = document.querySelector('.subsection-title');
        if (firstSubsection) {
            firstSubsection.click();
        }
    }, 500);
});

console.log('🌹 Blue Rose Restaurant - Brilliant Mobile Menu Loaded');
console.log('✨ Collapsible sections with smooth animations');
console.log('📱 Perfect mobile optimization');
console.log('🎨 Elegant interactions and micro-animations');
