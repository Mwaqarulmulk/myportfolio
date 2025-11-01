/* ===================================
   PERFORMANCE OPTIMIZATIONS
   Lazy loading, debouncing, and optimization utilities
   =================================== */

(function() {
    'use strict';
    
    // Initialize performance optimizations
    function init() {
        setupLazyLoading();
        optimizeAnimations();
        setupIntersectionObserver();
        reduceMotionCheck();
    }
    
    /* ===================================
       LAZY LOADING IMAGES
       =================================== */
    function setupLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px'
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
    
    /* ===================================
       OPTIMIZE ANIMATIONS
       =================================== */
    function optimizeAnimations() {
        // Reduce animations on lower-end devices
        const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
        
        if (isLowEnd) {
            document.documentElement.classList.add('low-performance');
        }
        
        // Pause animations when tab is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                document.body.classList.add('page-hidden');
            } else {
                document.body.classList.remove('page-hidden');
            }
        });
    }
    
    /* ===================================
       INTERSECTION OBSERVER UTILITIES
       =================================== */
    function setupIntersectionObserver() {
        // Observe elements for performance-friendly animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -10% 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                } else {
                    // Optional: remove class when out of view
                    // entry.target.classList.remove('in-view');
                }
            });
        }, observerOptions);
        
        // Observe all animatable elements
        const elements = document.querySelectorAll('[data-animate]');
        elements.forEach(el => observer.observe(el));
    }
    
    /* ===================================
       REDUCE MOTION CHECK
       =================================== */
    function reduceMotionCheck() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.documentElement.classList.add('reduce-motion');
        }
        
        // Listen for changes
        prefersReducedMotion.addEventListener('change', () => {
            if (prefersReducedMotion.matches) {
                document.documentElement.classList.add('reduce-motion');
            } else {
                document.documentElement.classList.remove('reduce-motion');
            }
        });
    }
    
    /* ===================================
       DEBOUNCE UTILITY
       =================================== */
    window.debounce = function(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    };
    
    /* ===================================
       THROTTLE UTILITY
       =================================== */
    window.throttle = function(func, limit) {
        let inThrottle;
        return function(...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    };
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
