/* ===================================
   ADVANCED TRANSITIONS & 3D EFFECTS
   Page transitions, scroll effects, and interactions
   =================================== */

(function() {
    'use strict';
    
    function init() {
        initPageTransitions();
        init3DCardEffects();
        initScrollReveal();
        initParallaxEffects();
        initMouseTrail();
        initSectionTransitions();
    }
    
    /* ===================================
       PAGE LOAD TRANSITIONS
       =================================== */
    function initPageTransitions() {
        // Add page loaded class for transitions
        window.addEventListener('load', () => {
            document.body.classList.add('page-loaded');
        });
        
        // Smooth scroll reveal for all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
        });
    }
    
    /* ===================================
       3D CARD EFFECTS
       =================================== */
    function init3DCardEffects() {
        // Only enable on desktop devices with hover capability
        if (!window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
            return;
        }
        
        const cards = document.querySelectorAll('.project-card, .service-card, .contact-card, .skill-category');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', handleCardTilt);
            card.addEventListener('mouseleave', resetCardTilt);
            card.addEventListener('mouseenter', () => {
                card.style.willChange = 'transform';
            });
        });
    }
    
    function handleCardTilt(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px) scale3d(1.01, 1.01, 1.01)`;
        card.style.transition = 'transform 0.1s ease-out';
    }
    
    function resetCardTilt(e) {
        const card = e.currentTarget;
        card.style.transform = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        card.style.willChange = 'auto';
    }
    
    /* ===================================
       SCROLL REVEAL ANIMATIONS
       =================================== */
    function initScrollReveal() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };
        
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    entry.target.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                    
                    // Add stagger effect for child elements
                    const children = entry.target.querySelectorAll('.project-card, .service-card, .skill-category, .contact-card');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                    
                    revealObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => revealObserver.observe(section));
    }
    
    /* ===================================
       PARALLAX EFFECTS
       =================================== */
    function initParallaxEffects() {
        // Disable parallax on mobile for better performance
        if (window.innerWidth < 768) {
            return;
        }
        
        let ticking = false;
        let scrolled = 0;
        
        window.addEventListener('scroll', () => {
            scrolled = window.pageYOffset;
            
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleParallax(scrolled);
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }
    
    function handleParallax(scrolled) {
        // Parallax for decorative elements
        const circles = document.querySelectorAll('.hero-circle');
        circles.forEach((circle, index) => {
            if (scrolled < window.innerHeight) {
                const speed = 0.2 + (index * 0.08);
                const yPos = -(scrolled * speed);
                circle.style.transform = `translateY(${yPos}px)`;
                circle.style.willChange = 'transform';
            }
        });
        
        // Parallax for section headers (only when in view)
        const sections = document.querySelectorAll('.section-header');
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const speed = 0.15;
                const yPos = (scrolled - section.offsetTop + window.innerHeight) * speed;
                section.style.transform = `translateY(${Math.min(yPos, 50)}px)`;
            }
        });
    }
    
    /* ===================================
       MOUSE TRAIL EFFECT
       =================================== */
    function initMouseTrail() {
        // Only on desktop with good performance
        if (!window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
            return;
        }
        
        let mouseX = 0;
        let mouseY = 0;
        let lastTime = Date.now();
        let particleCount = 0;
        const maxParticles = 20;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });
        
        function animateTrail() {
            const now = Date.now();
            
            // Create trail particles occasionally (throttled)
            if (Math.random() > 0.95 && particleCount < maxParticles && now - lastTime > 100) {
                createTrailParticle(mouseX, mouseY);
                lastTime = now;
            }
            
            requestAnimationFrame(animateTrail);
        }
        
        animateTrail();
        
        function createTrailParticle(x, y) {
            particleCount++;
            
            const particle = document.createElement('div');
            particle.style.cssText = `
                position: fixed;
                width: 5px;
                height: 5px;
                background: linear-gradient(135deg, #7c3aed, #f59e0b);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9998;
                left: ${x}px;
                top: ${y}px;
                opacity: 0.5;
                will-change: transform, opacity;
            `;
            
            document.body.appendChild(particle);
            
            // Animate particle
            let opacity = 0.5;
            let scale = 1;
            let yOffset = 0;
            
            const animate = () => {
                opacity -= 0.025;
                scale -= 0.025;
                yOffset -= 1.5;
                
                particle.style.opacity = opacity;
                particle.style.transform = `translateY(${yOffset}px) scale(${scale})`;
                
                if (opacity > 0) {
                    requestAnimationFrame(animate);
                } else {
                    particle.remove();
                    particleCount--;
                }
            };
            
            animate();
        }
    }
    
    /* ===================================
       SECTION TRANSITIONS
       =================================== */
    function initSectionTransitions() {
        // Add smooth color transitions between sections
        const sections = document.querySelectorAll('section');
        
        const colorObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const sectionId = entry.target.id;
                    document.body.setAttribute('data-active-section', sectionId);
                }
            });
        }, {
            threshold: 0.5
        });
        
        sections.forEach(section => colorObserver.observe(section));
    }
    
    /* ===================================
       BUTTON RIPPLE EFFECT
       =================================== */
    document.addEventListener('click', (e) => {
        const button = e.target.closest('.btn, .filter-btn, .slider-btn');
        if (!button) return;
        
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
    
    // Add ripple animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        body.page-loaded section {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        /* Smooth transitions between sections */
        body[data-active-section="home"] {
            --section-bg-tint: rgba(124, 58, 237, 0.02);
        }
        
        body[data-active-section="projects"] {
            --section-bg-tint: rgba(245, 158, 11, 0.02);
        }
        
        body[data-active-section="skills"] {
            --section-bg-tint: rgba(16, 185, 129, 0.02);
        }
    `;
    document.head.appendChild(style);
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
