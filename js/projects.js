/* ===================================
   PROJECTS SECTION
   Filter, display, and modal functionality
   =================================== */

(function() {
    'use strict';
    
    // Project data
    const projects = [
        {
            id: 1,
            title: 'Text-to-Handwriting AI',
            category: 'ai',
            description: 'AI-powered application that converts typed text into realistic handwriting with multiple styles.',
            longDescription: 'Advanced machine learning model that generates natural-looking handwriting from digital text. Features include multiple handwriting styles, customizable pen colors, and export to various formats. Built with Python, TensorFlow, and Flask backend with a React frontend.',
            tech: ['Python', 'TensorFlow', 'Flask', 'React', 'AI/ML'],
            image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Full-Stack Developer',
            duration: '3 months'
        },
        {
            id: 2,
            title: 'Uber Cream Clone',
            category: 'mobile',
            description: 'On-demand ice cream delivery app with real-time tracking and payment integration.',
            longDescription: 'Full-featured mobile application for ice cream delivery service. Includes user authentication, real-time order tracking, payment gateway integration, admin dashboard, and delivery partner app. Built with Flutter for cross-platform compatibility.',
            tech: ['Flutter', 'Firebase', 'Google Maps API', 'Stripe'],
            image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Mobile Developer',
            duration: '4 months'
        },
        {
            id: 3,
            title: 'Fiverr-like Marketplace (FYP)',
            category: 'web',
            description: 'Comprehensive freelance marketplace connecting clients with service providers.',
            longDescription: 'Full-stack marketplace platform similar to Fiverr. Features include user profiles, gig posting, search and filtering, messaging system, order management, payment processing, review system, and admin dashboard. Built as my Final Year Project.',
            tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Socket.io'],
            image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Lead Developer',
            duration: '6 months'
        },
        {
            id: 4,
            title: 'Inventory Management System',
            category: 'web',
            description: 'Comprehensive inventory and warehouse management solution for businesses.',
            longDescription: 'Enterprise-level inventory management system with features for stock tracking, order management, supplier management, reporting and analytics, barcode scanning, and multi-warehouse support. Includes role-based access control and detailed audit logs.',
            tech: ['React', 'Node.js', 'PostgreSQL', 'Express', 'Chart.js'],
            image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Full-Stack Developer',
            duration: '5 months'
        },
        {
            id: 5,
            title: 'Torch & Image Hider App',
            category: 'mobile',
            description: 'Flutter app with flashlight functionality and secure image vault.',
            longDescription: 'Multi-purpose mobile application combining a flashlight tool with secure image storage. Features include PIN/biometric protection, encrypted image storage, customizable flashlight modes, and intuitive UI. Perfect for privacy-conscious users.',
            tech: ['Flutter', 'Dart', 'SQLite', 'Biometric Auth'],
            image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Mobile Developer',
            duration: '2 months'
        },
        {
            id: 6,
            title: 'Chrome Image Downloader Extension',
            category: 'web',
            description: 'Browser extension for bulk downloading images from any webpage.',
            longDescription: 'Powerful Chrome extension that allows users to download all images from a webpage with a single click. Features include image filtering by size/type, batch downloading, preview mode, and customizable download settings. Built with vanilla JavaScript and Chrome Extension API.',
            tech: ['JavaScript', 'Chrome API', 'HTML5', 'CSS3'],
            image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Developer',
            duration: '1 month'
        },
        {
            id: 7,
            title: 'Supabase Restaurant App',
            category: 'web',
            description: 'Restaurant management system with online ordering and table reservations.',
            longDescription: 'Modern restaurant management platform built with Supabase backend. Features include menu management, online ordering system, table reservation, real-time order tracking, customer reviews, and admin dashboard for managing operations.',
            tech: ['React', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
            image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Full-Stack Developer',
            duration: '3 months'
        },
        {
            id: 8,
            title: 'Supabase eCommerce Platform',
            category: 'web',
            description: 'Full-featured online store with product catalog and payment processing.',
            longDescription: 'Complete eCommerce solution with product management, shopping cart, checkout process, payment integration, order tracking, customer accounts, and analytics dashboard. Built with Supabase for real-time data synchronization.',
            tech: ['Next.js', 'Supabase', 'Stripe', 'Tailwind CSS'],
            image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Full-Stack Developer',
            duration: '4 months'
        },
        {
            id: 9,
            title: 'Staff Scheduling System',
            category: 'web',
            description: 'Employee scheduling and shift management application.',
            longDescription: 'Comprehensive staff management system for scheduling employees, managing shifts, tracking attendance, handling leave requests, and generating reports. Features drag-and-drop schedule builder, conflict detection, and notifications.',
            tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
            image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'Full-Stack Developer',
            duration: '3 months'
        },
        {
            id: 10,
            title: 'DevOps CI/CD Pipeline',
            category: 'devops',
            description: 'Automated deployment pipeline with Docker and Kubernetes.',
            longDescription: 'Enterprise-grade CI/CD pipeline implementation with automated testing, building, and deployment. Includes Docker containerization, Kubernetes orchestration, monitoring with Prometheus and Grafana, and automated rollback capabilities.',
            tech: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform'],
            image: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=600&fit=crop&q=80',
            github: 'https://github.com/Mwaqarulmulk',
            demo: '#',
            role: 'DevOps Engineer',
            duration: '2 months'
        }
    ];
    
    // Initialize projects
    let currentFilter = 'all';
    
    function init() {
        renderProjects(projects);
        setupFilters();
        setupModal();
    }
    
    /* ===================================
       RENDER PROJECTS
       =================================== */
    function renderProjects(projectsToRender) {
        const grid = document.getElementById('projectsGrid');
        if (!grid) return;
        
        grid.innerHTML = '';
        
        projectsToRender.forEach((project, index) => {
            const card = createProjectCard(project, index);
            grid.appendChild(card);
        });
        
        // Add animation delay
        setTimeout(() => {
            const cards = grid.querySelectorAll('.project-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 100);
            });
        }, 100);
    }
    
    /* ===================================
       CREATE PROJECT CARD
       =================================== */
    function createProjectCard(project, index) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.setAttribute('data-category', project.category);
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.5s ease';
        
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image">
            <div class="project-content">
                <span class="project-category">${getCategoryName(project.category)}</span>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" class="project-link" target="_blank" rel="noopener noreferrer">
                        <i class="fab fa-github"></i> Code
                    </a>
                    <a href="#" class="project-link view-details" data-project-id="${project.id}">
                        <i class="fas fa-eye"></i> Details
                    </a>
                </div>
            </div>
        `;
        
        // Add click event to open modal
        card.querySelector('.view-details').addEventListener('click', (e) => {
            e.preventDefault();
            openModal(project);
        });
        
        return card;
    }
    
    /* ===================================
       FILTERS
       =================================== */
    function setupFilters() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                // Get filter value
                const filter = button.getAttribute('data-filter');
                currentFilter = filter;
                
                // Filter projects
                const filtered = filter === 'all' 
                    ? projects 
                    : projects.filter(p => p.category === filter);
                
                // Animate out
                const cards = document.querySelectorAll('.project-card');
                cards.forEach(card => {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                });
                
                // Render filtered projects
                setTimeout(() => {
                    renderProjects(filtered);
                }, 300);
            });
        });
    }
    
    /* ===================================
       MODAL
       =================================== */
    function setupModal() {
        const modal = document.getElementById('projectModal');
        const overlay = modal.querySelector('.modal-overlay');
        const closeBtn = modal.querySelector('.modal-close');
        
        // Close modal
        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        };
        
        overlay.addEventListener('click', closeModal);
        closeBtn.addEventListener('click', closeModal);
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }
    
    function openModal(project) {
        const modal = document.getElementById('projectModal');
        const modalBody = modal.querySelector('.modal-body');
        
        modalBody.innerHTML = `
            <div class="project-modal-content">
                <img src="${project.image}" alt="${project.title}" 
                     style="width: 100%; height: 400px; object-fit: cover; border-radius: 12px; margin-bottom: 2rem;">
                
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <span class="project-category">${getCategoryName(project.category)}</span>
                        <h2 style="font-family: var(--font-display); font-size: 2rem; margin: 0.5rem 0; color: var(--text-primary);">
                            ${project.title}
                        </h2>
                    </div>
                    <div style="display: flex; gap: 1rem;">
                        <a href="${project.github}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">
                            <i class="fab fa-github"></i> View Code
                        </a>
                        ${project.demo !== '#' ? `
                            <a href="${project.demo}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
                                <i class="fas fa-external-link-alt"></i> Live Demo
                            </a>
                        ` : ''}
                    </div>
                </div>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
                    <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.25rem;">Role</p>
                        <p style="font-weight: 600; color: var(--text-primary);">${project.role}</p>
                    </div>
                    <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.25rem;">Duration</p>
                        <p style="font-weight: 600; color: var(--text-primary);">${project.duration}</p>
                    </div>
                    <div style="padding: 1rem; background: var(--bg-secondary); border-radius: 8px;">
                        <p style="color: var(--text-secondary); font-size: 0.875rem; margin-bottom: 0.25rem;">Category</p>
                        <p style="font-weight: 600; color: var(--text-primary);">${getCategoryName(project.category)}</p>
                    </div>
                </div>
                
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
                    Project Overview
                </h3>
                <p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: 2rem; font-size: 1.0625rem;">
                    ${project.longDescription}
                </p>
                
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 1rem; color: var(--text-primary);">
                    Technologies Used
                </h3>
                <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem;">
                    ${project.tech.map(tech => `
                        <span style="padding: 0.5rem 1rem; background: var(--primary-color); color: white; 
                                     border-radius: 8px; font-weight: 500; font-size: 0.9375rem;">
                            ${tech}
                        </span>
                    `).join('')}
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    /* ===================================
       HELPERS
       =================================== */
    function getCategoryName(category) {
        const names = {
            web: 'Web Development',
            mobile: 'Mobile App',
            ai: 'AI/ML',
            devops: 'DevOps'
        };
        return names[category] || category;
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
