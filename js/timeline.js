/* ===================================
   TIMELINE SECTION
   Career milestones and education
   =================================== */

(function() {
    'use strict';
    
    // Timeline data
    const timelineData = [
        {
            date: '2022 - 2026',
            title: 'Bachelor of Software Engineering',
            organization: 'COMSATS University Lahore',
            description: 'Graduated with a degree in Software Engineering. Focused on full-stack development, algorithms, data structures, and software architecture. Completed capstone project: Fiverr-like Marketplace platform.',
            icon: 'fa-graduation-cap'
        },
        {

            date: '2025 - present',
            title: 'Business Development / Admin / Project Manager',
            organization: 'Mavericks United',
            description: 'Managed business development operations including data entry, performance tracking, and team coordination via Google Sheets. Handled BD profile management, maintained detailed records, and streamlined operational workflows. Improved team data accessibility and reporting systems.',
            icon: 'fa-users-cog'
           
        },
        {
             date: 'May 2025 - July 2025',
            title: 'Business Development Executive',
            organization: 'Cubic Solutions Inc., Lahore',
            description: 'Analyzed business data to identify trends, patterns, and actionable insights. Supported strategic decision-making processes. Assisted in reporting, client communication, and project coordination in a hybrid work environment.',
            icon: 'fa-briefcase'
        },
        {
            date: '2024 - 2025',
            title: 'Truck Dispatching Coordinator',
            organization: 'Logistics Operations',
            description: 'Managed logistics and scheduling tasks for truck dispatching operations. Gained valuable experience in operational planning, coordination, and real-time problem-solving in a fast-paced environment.',
            icon: 'fa-truck'
        },
     
        {
            date: '2022 - Present',
            title: 'Freelance Full-Stack Developer',
            organization: 'Self-Employed',
            description: 'Working as a freelance developer, creating web and mobile applications for various clients. Specializing in React, Flutter, Node.js, and AI integration. Successfully delivered 25+ projects across different domains including e-commerce, marketplaces, and AI applications.',
            icon: 'fa-laptop-code'
        },
        {
            date: '2023 - Present',
            title: 'Open Source Contributor',
            organization: 'GitHub Community',
            description: 'Actively contributing to open-source projects on GitHub. Sharing knowledge through code examples, tutorials, and collaborative development. Building a strong developer community presence.',
            icon: 'fa-code-branch'
        }
    ];
    
    function init() {
        renderTimeline();
        setupAnimations();
    }
    
    /* ===================================
       RENDER TIMELINE
       =================================== */
    function renderTimeline() {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;
        
        timeline.innerHTML = '';
        
        timelineData.forEach((item, index) => {
            const timelineItem = createTimelineItem(item, index);
            timeline.appendChild(timelineItem);
        });
    }
    
    /* ===================================
       CREATE TIMELINE ITEM
       =================================== */
    function createTimelineItem(item, index) {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.style.opacity = '0';
        div.style.transform = 'translateX(-30px)';
        div.style.transition = 'all 0.6s ease';
        
        div.innerHTML = `
            <div class="timeline-icon">
                <i class="fas ${item.icon}"></i>
            </div>
            <span class="timeline-date">${item.date}</span>
            <h4 class="timeline-title-text">${item.title}</h4>
            <p style="color: var(--primary-color); font-weight: 600; margin-bottom: 0.5rem; font-size: 0.9375rem;">
                ${item.organization}
            </p>
            <p class="timeline-description">${item.description}</p>
        `;
        
        return div;
    }
    
    /* ===================================
       SETUP ANIMATIONS
       =================================== */
    function setupAnimations() {
        const observerOptions = {
            threshold: 0.2,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    const items = document.querySelectorAll('.timeline-item');
                    const itemIndex = Array.from(items).indexOf(entry.target);
                    
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, itemIndex * 150);
                    
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe all timeline items
        const items = document.querySelectorAll('.timeline-item');
        items.forEach(item => observer.observe(item));
    }
    
    /* ===================================
       ALTERNATIVE: INTERACTIVE TIMELINE
       Click to expand/collapse
       =================================== */
    function makeTimelineInteractive() {
        const items = document.querySelectorAll('.timeline-item');
        
        items.forEach(item => {
            const description = item.querySelector('.timeline-description');
            if (description) {
                description.style.maxHeight = '0';
                description.style.overflow = 'hidden';
                description.style.transition = 'max-height 0.3s ease';
                
                item.style.cursor = 'pointer';
                
                item.addEventListener('click', () => {
                    const isExpanded = description.style.maxHeight !== '0px';
                    
                    if (isExpanded) {
                        description.style.maxHeight = '0';
                    } else {
                        description.style.maxHeight = description.scrollHeight + 'px';
                    }
                });
            }
        });
    }
    
    /* ===================================
       ANIMATED TIMELINE LINE
       =================================== */
    function animateTimelineLine() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;
        
        const line = timeline.querySelector('::before');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Animate the line growing
                    timeline.style.setProperty('--line-height', '100%');
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(timeline);
    }
    
    /* ===================================
       TIMELINE HOVER EFFECTS
       =================================== */
    function addHoverEffects() {
        const items = document.querySelectorAll('.timeline-item');
        
        items.forEach(item => {
            item.addEventListener('mouseenter', function() {
                this.style.transform = 'translateX(10px)';
                this.style.background = 'var(--bg-secondary)';
                this.style.padding = '1rem';
                this.style.borderRadius = '8px';
                this.style.marginLeft = '-1rem';
            });
            
            item.addEventListener('mouseleave', function() {
                this.style.transform = 'translateX(0)';
                this.style.background = 'transparent';
                this.style.padding = '0';
                this.style.marginLeft = '0';
            });
        });
    }
    
    /* ===================================
       TIMELINE PROGRESS INDICATOR
       =================================== */
    function addProgressIndicator() {
        const timeline = document.querySelector('.timeline');
        if (!timeline) return;
        
        const progressLine = document.createElement('div');
        progressLine.style.cssText = `
            position: absolute;
            left: 0;
            top: 0;
            width: 2px;
            height: 0%;
            background: linear-gradient(180deg, var(--primary-color), var(--secondary-color));
            transition: height 0.3s ease;
            z-index: 1;
        `;
        
        timeline.appendChild(progressLine);
        
        const updateProgress = () => {
            const rect = timeline.getBoundingClientRect();
            const scrollTop = window.scrollY;
            const windowHeight = window.innerHeight;
            
            const timelineTop = rect.top + scrollTop;
            const timelineHeight = rect.height;
            
            const scrolled = scrollTop + windowHeight - timelineTop;
            const progress = Math.min(Math.max(scrolled / timelineHeight, 0), 1);
            
            progressLine.style.height = (progress * 100) + '%';
        };
        
        window.addEventListener('scroll', updateProgress);
        updateProgress();
    }
    
    /* ===================================
       EXPORT TIMELINE DATA
       For resume generation or PDF export
       =================================== */
    function exportTimelineData() {
        const data = timelineData.map(item => ({
            period: item.date,
            position: item.title,
            organization: item.organization,
            description: item.description
        }));
        
        console.log('Timeline Data:', JSON.stringify(data, null, 2));
        return data;
    }
    
    // Make export function available globally
    window.exportTimeline = exportTimelineData;
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
