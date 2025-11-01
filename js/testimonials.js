/* ===================================
   TESTIMONIALS SECTION
   Client reviews slider
   =================================== */

(function() {
    'use strict';
    
    // Testimonials data
    const testimonials = [
        {
            id: 1,
            name: 'Sarah Johnson',
            role: 'CEO, TechStart Inc.',
            avatar: 'SJ',
            text: 'Muhammad delivered an exceptional marketplace platform that exceeded our expectations. His technical expertise combined with business understanding made the project a huge success. Highly recommended!',
            rating: 5
        },
        {
            id: 2,
            name: 'Ahmed Hassan',
            role: 'Founder, Digital Solutions',
            avatar: 'AH',
            text: 'Working with Muhammad was a pleasure. He developed our mobile app with Flutter and the results were outstanding. Professional, timely, and always available for support.',
            rating: 5
        },
        {
            id: 3,
            name: 'Emily Chen',
            role: 'Product Manager, InnovateLab',
            avatar: 'EC',
            text: 'Muhammad\'s full-stack development skills are top-notch. He built our entire web application from scratch, including AI integration. The attention to detail was impressive.',
            rating: 5
        },
        {
            id: 4,
            name: 'Michael Roberts',
            role: 'CTO, CloudServe',
            avatar: 'MR',
            text: 'Excellent developer with great communication skills. Muhammad not only coded our project perfectly but also provided valuable business insights that improved our product strategy.',
            rating: 5
        },
        {
            id: 5,
            name: 'Fatima Malik',
            role: 'Director, E-Commerce Hub',
            avatar: 'FM',
            text: 'Muhammad\'s work on our e-commerce platform was exceptional. His expertise in React and Node.js, combined with his understanding of business operations, delivered exactly what we needed.',
            rating: 5
        }
    ];
    
    let currentIndex = 0;
    let autoplayInterval;
    
    function init() {
        renderTestimonials();
        setupControls();
        startAutoplay();
    }
    
    /* ===================================
       RENDER TESTIMONIALS
       =================================== */
    function renderTestimonials() {
        const slider = document.getElementById('testimonialsSlider');
        const dotsContainer = document.getElementById('sliderDots');
        
        if (!slider || !dotsContainer) return;
        
        slider.innerHTML = '';
        dotsContainer.innerHTML = '';
        
        testimonials.forEach((testimonial, index) => {
            // Create card
            const card = createTestimonialCard(testimonial, index);
            slider.appendChild(card);
            
            // Create dot
            const dot = document.createElement('div');
            dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }
    
    /* ===================================
       CREATE TESTIMONIAL CARD
       =================================== */
    function createTestimonialCard(testimonial, index) {
        const card = document.createElement('div');
        card.className = `testimonial-card ${index === 0 ? 'active' : ''}`;
        
        const stars = '★'.repeat(testimonial.rating) + '☆'.repeat(5 - testimonial.rating);
        
        card.innerHTML = `
            <div class="testimonial-avatar">${testimonial.avatar}</div>
            <div class="testimonial-stars">${stars}</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <h4 class="testimonial-author">${testimonial.name}</h4>
            <p class="testimonial-role">${testimonial.role}</p>
        `;
        
        return card;
    }
    
    /* ===================================
       SETUP CONTROLS
       =================================== */
    function setupControls() {
        const prevBtn = document.getElementById('prevTestimonial');
        const nextBtn = document.getElementById('nextTestimonial');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                stopAutoplay();
                previousSlide();
                startAutoplay();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                stopAutoplay();
                nextSlide();
                startAutoplay();
            });
        }
    }
    
    /* ===================================
       SLIDE NAVIGATION
       =================================== */
    function nextSlide() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        updateSlider();
    }
    
    function previousSlide() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        updateSlider();
    }
    
    function goToSlide(index) {
        stopAutoplay();
        currentIndex = index;
        updateSlider();
        startAutoplay();
    }
    
    function updateSlider() {
        const cards = document.querySelectorAll('.testimonial-card');
        const dots = document.querySelectorAll('.slider-dot');
        
        cards.forEach((card, index) => {
            card.classList.remove('active');
            if (index === currentIndex) {
                // Small delay to trigger animation
                setTimeout(() => {
                    card.classList.add('active');
                }, 50);
            }
        });
        
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }
    
    /* ===================================
       AUTOPLAY
       =================================== */
    function startAutoplay() {
        autoplayInterval = setInterval(() => {
            nextSlide();
        }, 5000); // Change slide every 5 seconds
    }
    
    function stopAutoplay() {
        if (autoplayInterval) {
            clearInterval(autoplayInterval);
        }
    }
    
    // Pause autoplay when user hovers over slider
    const slider = document.getElementById('testimonialsSlider');
    if (slider) {
        slider.addEventListener('mouseenter', stopAutoplay);
        slider.addEventListener('mouseleave', startAutoplay);
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
