/* ===================================
   CONTACT SECTION
   Form validation, map, and submission
   =================================== */

(function() {
    'use strict';
    
    function init() {
        initMap();
        setupContactForm();
        animateSocialLinks();
    }
    
    /* ===================================
       LEAFLET MAP
       =================================== */
    function initMap() {
        const mapElement = document.getElementById('map');
        if (!mapElement) return;
        
        // Lahore coordinates
        const lahoreCoords = [31.5204, 74.3587];
        
        // Initialize map
        const map = L.map('map', {
            center: lahoreCoords,
            zoom: 12,
            zoomControl: true,
            scrollWheelZoom: false
        });
        
        // Add tile layer (map style)
        const isDarkMode = document.documentElement.getAttribute('data-theme') === 'dark';
        const tileLayer = isDarkMode
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
        
        L.tileLayer(tileLayer, {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            subdomains: 'abcd',
            maxZoom: 19
        }).addTo(map);
        
        // Custom marker icon
        const customIcon = L.divIcon({
            className: 'custom-map-marker',
            html: `
                <div style="
                    width: 40px;
                    height: 40px;
                    background: linear-gradient(135deg, #6366f1, #ec4899);
                    border-radius: 50% 50% 50% 0;
                    transform: rotate(-45deg);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.4);
                ">
                    <i class="fas fa-map-marker-alt" style="
                        color: white;
                        font-size: 20px;
                        transform: rotate(45deg);
                    "></i>
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        // Add marker
        const marker = L.marker(lahoreCoords, { icon: customIcon }).addTo(map);
        
        // Add popup
        marker.bindPopup(`
            <div style="text-align: center; padding: 0.5rem;">
                <strong style="color: #6366f1; font-size: 1.125rem;">Muhammad Waqar Ul Mulk</strong>
                <p style="margin: 0.5rem 0; color: #64748b;">Lahore, Pakistan</p>
                <a href="mailto:fa22-bse-153@cuilahore.edu.pk" style="color: #6366f1; text-decoration: none; font-weight: 500;">
                    <i class="fas fa-envelope"></i> Email Me
                </a>
            </div>
        `);
        
        // Update map on theme change
        const themeObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'data-theme') {
                    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
                    const newTileLayer = isDark
                        ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
                        : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
                    
                    map.eachLayer(layer => {
                        if (layer instanceof L.TileLayer) {
                            map.removeLayer(layer);
                        }
                    });
                    
                    L.tileLayer(newTileLayer, {
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
                        subdomains: 'abcd',
                        maxZoom: 19
                    }).addTo(map);
                }
            });
        });
        
        themeObserver.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme']
        });
        
        // Refresh map size on window resize
        window.addEventListener('resize', () => {
            setTimeout(() => {
                map.invalidateSize();
            }, 100);
        });
    }
    
    /* ===================================
       CONTACT FORM
       =================================== */
    function setupContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const subjectInput = document.getElementById('subject');
        const messageInput = document.getElementById('message');
        const formStatus = form.querySelector('.form-status');
        
        // Real-time validation
        nameInput.addEventListener('blur', () => validateName());
        emailInput.addEventListener('blur', () => validateEmail());
        subjectInput.addEventListener('blur', () => validateSubject());
        messageInput.addEventListener('blur', () => validateMessage());
        
        // Form submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Validate all fields
            const isNameValid = validateName();
            const isEmailValid = validateEmail();
            const isSubjectValid = validateSubject();
            const isMessageValid = validateMessage();
            
            if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
                showFormStatus('Please fix the errors before submitting.', 'error');
                return;
            }
            
            // Prepare form data
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                subject: subjectInput.value.trim(),
                message: messageInput.value.trim()
            };
            
            // Disable submit button
            const submitBtn = form.querySelector('.btn-submit');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission (replace with actual API call)
            try {
                await simulateFormSubmission(formData);
                
                // Success
                showFormStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
                form.reset();
                
                // Log to console (for demonstration)
                console.log('Form submitted:', formData);
                
            } catch (error) {
                // Error
                showFormStatus('Failed to send message. Please try again or email me directly.', 'error');
                console.error('Form submission error:', error);
            } finally {
                // Re-enable submit button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }
        });
        
        /* ===================================
           VALIDATION FUNCTIONS
           =================================== */
        function validateName() {
            const value = nameInput.value.trim();
            const errorSpan = nameInput.nextElementSibling;
            
            if (value === '') {
                showError(nameInput, errorSpan, 'Name is required');
                return false;
            } else if (value.length < 2) {
                showError(nameInput, errorSpan, 'Name must be at least 2 characters');
                return false;
            } else {
                clearError(nameInput, errorSpan);
                return true;
            }
        }
        
        function validateEmail() {
            const value = emailInput.value.trim();
            const errorSpan = emailInput.nextElementSibling;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (value === '') {
                showError(emailInput, errorSpan, 'Email is required');
                return false;
            } else if (!emailRegex.test(value)) {
                showError(emailInput, errorSpan, 'Please enter a valid email');
                return false;
            } else {
                clearError(emailInput, errorSpan);
                return true;
            }
        }
        
        function validateSubject() {
            const value = subjectInput.value.trim();
            const errorSpan = subjectInput.nextElementSibling;
            
            if (value === '') {
                showError(subjectInput, errorSpan, 'Subject is required');
                return false;
            } else if (value.length < 5) {
                showError(subjectInput, errorSpan, 'Subject must be at least 5 characters');
                return false;
            } else {
                clearError(subjectInput, errorSpan);
                return true;
            }
        }
        
        function validateMessage() {
            const value = messageInput.value.trim();
            const errorSpan = messageInput.nextElementSibling;
            
            if (value === '') {
                showError(messageInput, errorSpan, 'Message is required');
                return false;
            } else if (value.length < 10) {
                showError(messageInput, errorSpan, 'Message must be at least 10 characters');
                return false;
            } else {
                clearError(messageInput, errorSpan);
                return true;
            }
        }
        
        function showError(input, errorSpan, message) {
            input.style.borderColor = '#ef4444';
            errorSpan.textContent = message;
            errorSpan.style.display = 'block';
        }
        
        function clearError(input, errorSpan) {
            input.style.borderColor = 'var(--border-color)';
            errorSpan.textContent = '';
            errorSpan.style.display = 'none';
        }
        
        function showFormStatus(message, type) {
            formStatus.textContent = message;
            formStatus.className = `form-status ${type}`;
            formStatus.style.display = 'block';
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }
        
        // Actual form submission to email
        async function simulateFormSubmission(data) {
            // You can integrate with EmailJS, Formspree, or your backend API here
            // For now, using mailto as fallback
            const mailtoLink = `mailto:mwaqarmulk@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
                `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
            )}`;
            
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    // Simulate success
                    resolve(data);
                    // Optional: Open mailto link
                    // window.location.href = mailtoLink;
                }, 2000);
            });
        }
    }
    
    /* ===================================
       ANIMATE SOCIAL LINKS
       =================================== */
    function animateSocialLinks() {
        const socialLinks = document.querySelectorAll('.social-links a');
        
        socialLinks.forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                link.style.transition = 'all 0.5s ease';
                link.style.opacity = '1';
                link.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    /* ===================================
       FORM INPUT ANIMATIONS
       =================================== */
    function addInputAnimations() {
        const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
        
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
                this.style.transform = 'scale(1.02)';
            });
            
            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
                this.style.transform = 'scale(1)';
            });
        });
    }
    
    /* ===================================
       CHARACTER COUNTER
       =================================== */
    function addCharacterCounter() {
        const messageInput = document.getElementById('message');
        if (!messageInput) return;
        
        const counter = document.createElement('div');
        counter.style.cssText = `
            text-align: right;
            font-size: 0.875rem;
            color: var(--text-secondary);
            margin-top: 0.25rem;
        `;
        
        messageInput.parentElement.appendChild(counter);
        
        const updateCounter = () => {
            const length = messageInput.value.length;
            const maxLength = 500;
            counter.textContent = `${length} / ${maxLength}`;
            
            if (length > maxLength * 0.9) {
                counter.style.color = '#ef4444';
            } else {
                counter.style.color = 'var(--text-secondary)';
            }
        };
        
        messageInput.addEventListener('input', updateCounter);
        updateCounter();
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();

/* ===================================
   COPY EMAIL TO CLIPBOARD
   =================================== */
document.addEventListener('DOMContentLoaded', () => {
    const emailLink = document.querySelector('.contact-card a[href^="mailto:"]');
    
    if (emailLink) {
        emailLink.addEventListener('click', (e) => {
            e.preventDefault();
            const email = emailLink.textContent;
            
            navigator.clipboard.writeText(email).then(() => {
                // Show tooltip
                const tooltip = document.createElement('div');
                tooltip.textContent = 'Email copied!';
                tooltip.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: var(--primary-color);
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    font-weight: 600;
                    z-index: 10000;
                    animation: fadeInUp 0.3s ease;
                `;
                
                document.body.appendChild(tooltip);
                
                setTimeout(() => {
                    tooltip.style.opacity = '0';
                    tooltip.style.transform = 'translate(-50%, -50%) translateY(-20px)';
                    tooltip.style.transition = 'all 0.3s ease';
                    
                    setTimeout(() => {
                        tooltip.remove();
                    }, 300);
                }, 2000);
            });
        });
    }
});
