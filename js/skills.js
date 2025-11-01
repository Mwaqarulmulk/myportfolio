/* ===================================
   SKILLS SECTION
   Display skills with animated progress bars
   =================================== */

(function() {
    'use strict';
    
    // Skills data
    // Compact skills data organized by category
    const skillsData = {
        frontend: [
            { name: 'React', icon: 'fab fa-react' },
            { name: 'Next.js', icon: 'fas fa-arrow-right' },
            { name: 'JavaScript/ES6+', icon: 'fab fa-js' },
            { name: 'TypeScript', icon: 'fas fa-code' },
            { name: 'HTML5', icon: 'fab fa-html5' },
            { name: 'CSS3', icon: 'fab fa-css3-alt' },
            { name: 'Tailwind CSS', icon: 'fas fa-wind' },
            { name: 'GSAP', icon: 'fas fa-magic' },
        ],
        backend: [
            { name: 'Node.js', icon: 'fab fa-node' },
            { name: 'Express', icon: 'fas fa-server' },
            { name: 'Python', icon: 'fab fa-python' },
            { name: 'MongoDB', icon: 'fas fa-leaf' },
            { name: 'PostgreSQL', icon: 'fas fa-database' },
            { name: 'Supabase', icon: 'fas fa-database' },
            { name: 'Firebase', icon: 'fas fa-fire' },
            { name: 'REST APIs', icon: 'fas fa-exchange-alt' },
        ],
        mobile: [
            { name: 'Flutter', icon: 'fas fa-mobile-alt' },
            { name: 'Dart', icon: 'fas fa-code' },
            { name: 'React Native', icon: 'fab fa-react' },
            { name: 'iOS Development', icon: 'fab fa-apple' },
            { name: 'Android Development', icon: 'fab fa-android' },
        ],
        tools: [
            { name: 'Git & GitHub', icon: 'fab fa-git-alt' },
            { name: 'Docker', icon: 'fab fa-docker' },
            { name: 'AWS', icon: 'fab fa-aws' },
            { name: 'VS Code', icon: 'fas fa-code' },
            { name: 'Figma', icon: 'fab fa-figma' },
            { name: 'Google Sheets', icon: 'fas fa-table' },
            { name: 'AI/ML', icon: 'fas fa-brain' },
            { name: 'TensorFlow', icon: 'fas fa-robot' },
        ]
    };
    
    function init() {
        renderCompactSkills();
        setupAnimations();
    }
    
    /* ===================================
       RENDER COMPACT SKILLS
       =================================== */
    function renderCompactSkills() {
        // Render Frontend Skills
        const frontendContainer = document.getElementById('frontendSkills');
        if (frontendContainer) {
            skillsData.frontend.forEach(skill => {
                const badge = createSkillBadge(skill);
                frontendContainer.appendChild(badge);
            });
        }
        
        // Render Backend Skills
        const backendContainer = document.getElementById('backendSkills');
        if (backendContainer) {
            skillsData.backend.forEach(skill => {
                const badge = createSkillBadge(skill);
                backendContainer.appendChild(badge);
            });
        }
        
        // Render Mobile Skills
        const mobileContainer = document.getElementById('mobileSkills');
        if (mobileContainer) {
            skillsData.mobile.forEach(skill => {
                const badge = createSkillBadge(skill);
                mobileContainer.appendChild(badge);
            });
        }
        
        // Render Tools Skills
        const toolsContainer = document.getElementById('toolsSkills');
        if (toolsContainer) {
            skillsData.tools.forEach(skill => {
                const badge = createSkillBadge(skill);
                toolsContainer.appendChild(badge);
            });
        }
    }
    
    /* ===================================
       CREATE SKILL BADGE
       =================================== */
    function createSkillBadge(skill) {
        const badge = document.createElement('div');
        badge.className = 'skill-badge';
        badge.innerHTML = `
            <span>
                <i class="${skill.icon}"></i> ${skill.name}
            </span>
        `;
        return badge;
    }
    
    /* ===================================
       CREATE SKILL CARD
       =================================== */
    function createSkillCard(skill, index) {
        const card = document.createElement('div');
        card.className = 'skill-card';
        
        card.innerHTML = `
            <div class="skill-icon">
                <i class="${skill.icon}"></i>
            </div>
            <h3 class="skill-name">${skill.name}</h3>
            <p class="skill-level">${skill.description}</p>
            <div class="skill-progress">
                <div class="skill-progress-bar" data-width="${skill.level}"></div>
            </div>
            <p style="text-align: center; margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-secondary); font-weight: 600;">
                ${skill.level}%
            </p>
        `;
        
        // Add hover tilt effect
        addTiltEffect(card);
        
        return card;
    }
    
    /* ===================================
       3D TILT EFFECT
       =================================== */
    function addTiltEffect(card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    }
    
    /* ===================================
       SETUP ANIMATIONS
       =================================== */
    function setupAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const category = entry.target;
                    const badges = category.querySelectorAll('.skill-badge');
                    
                    // Animate category first
                    category.style.opacity = '1';
                    category.style.transform = 'translateY(0)';
                    
                    // Then animate badges with stagger
                    badges.forEach((badge, index) => {
                        setTimeout(() => {
                            badge.style.opacity = '1';
                            badge.style.transform = 'translateY(0) scale(1)';
                        }, 200 + (index * 40));
                    });
                    
                    observer.unobserve(category);
                }
            });
        }, observerOptions);
        
        // Observe all skill categories
        const categories = document.querySelectorAll('.skill-category');
        categories.forEach((category, catIndex) => {
            // Set initial state for category
            category.style.opacity = '0';
            category.style.transform = 'translateY(30px)';
            category.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            category.style.transitionDelay = `${catIndex * 0.1}s`;
            
            // Set initial state for badges
            const badges = category.querySelectorAll('.skill-badge');
            badges.forEach(badge => {
                badge.style.opacity = '0';
                badge.style.transform = 'translateY(15px) scale(0.9)';
                badge.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            });
            
            observer.observe(category);
        });
    }
    
    /* ===================================
       ALTERNATIVE: FLIP CARD EFFECT
       You can enable this for a flip card design
       =================================== */
    function createFlipCard(skill, index) {
        const card = document.createElement('div');
        card.className = 'skill-card';
        card.style.perspective = '1000px';
        
        card.innerHTML = `
            <div class="flip-card">
                <div class="flip-card-inner">
                    <div class="flip-card-front" style="background: var(--bg-color); padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                        <div class="skill-icon" style="margin-bottom: 1rem;">
                            <i class="${skill.icon}"></i>
                        </div>
                        <h3 class="skill-name">${skill.name}</h3>
                    </div>
                    <div class="flip-card-back" style="background: linear-gradient(135deg, var(--primary-color), var(--secondary-color)); padding: 2rem; display: flex; flex-direction: column; align-items: center; justify-content: center; color: white;">
                        <p style="font-size: 3rem; font-weight: 700; margin-bottom: 0.5rem;">${skill.level}%</p>
                        <p style="text-align: center; font-size: 0.9375rem;">${skill.description}</p>
                    </div>
                </div>
            </div>
        `;
        
        return card;
    }
    
    /* ===================================
       SKILL HOVER PARTICLES EFFECT
       =================================== */
    function addParticleEffect() {
        const cards = document.querySelectorAll('.skill-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                createParticles(this);
            });
        });
    }
    
    function createParticles(element) {
        const colors = ['#6366f1', '#ec4899', '#14b8a6'];
        const particleCount = 10;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '5px';
            particle.style.height = '5px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '1000';
            
            const rect = element.getBoundingClientRect();
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / particleCount;
            const velocity = 2 + Math.random() * 2;
            
            animateParticle(particle, angle, velocity);
        }
    }
    
    function animateParticle(particle, angle, velocity) {
        let x = 0;
        let y = 0;
        let opacity = 1;
        
        function animate() {
            x += Math.cos(angle) * velocity;
            y += Math.sin(angle) * velocity;
            opacity -= 0.02;
            
            particle.style.transform = `translate(${x}px, ${y}px)`;
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        }
        
        animate();
    }
    
    /* ===================================
       SKILL SEARCH/FILTER (OPTIONAL)
       =================================== */
    function addSkillSearch() {
        const searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search skills...';
        searchInput.style.cssText = `
            width: 100%;
            max-width: 400px;
            padding: 0.875rem 1rem;
            margin: 0 auto 2rem;
            display: block;
            background: var(--bg-color);
            border: 2px solid var(--border-color);
            border-radius: 12px;
            font-size: 1rem;
            color: var(--text-primary);
            transition: border-color 0.3s ease;
        `;
        
        const skillsSection = document.querySelector('.skills-grid');
        if (skillsSection) {
            skillsSection.parentElement.insertBefore(searchInput, skillsSection);
        }
        
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const filteredSkills = skills.filter(skill => 
                skill.name.toLowerCase().includes(searchTerm) ||
                skill.description.toLowerCase().includes(searchTerm)
            );
            
            const grid = document.getElementById('skillsGrid');
            grid.innerHTML = '';
            filteredSkills.forEach((skill, index) => {
                const card = createSkillCard(skill, index);
                grid.appendChild(card);
            });
            
            setupAnimations();
        });
        
        searchInput.addEventListener('focus', () => {
            searchInput.style.borderColor = 'var(--primary-color)';
        });
        
        searchInput.addEventListener('blur', () => {
            searchInput.style.borderColor = 'var(--border-color)';
        });
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
