// Project Details Database
const projectData = {
    'hr-system': {
        title: 'HR Management System – Ital Auto Sdn. Bhd. (Ferrari)',
        tag: 'Final Year Project',
        summary: 'Designed and developed an HR Management System focused on E-Leave and Travel Warrant management to streamline employee leave applications and workflows.',
        tech: ['HTML/CSS', 'PHP', 'MySQL', 'Java'],
        features: [
            'E-Leave Application & Approval Workflows',
            'Travel Warrant Request Tracking',
            'Administrative Dashboard & Reporting',
            'Database Integration for employee profiles'
        ]
    },
    'machino': {
        title: 'Machino Web & DB System Development',
        tag: 'System Development',
        summary: 'Developed a website and database system featuring rewards management and inventory tracking modules to improve tracking efficiency.',
        tech: ['HTML/CSS', 'PHP', 'MySQL', 'Java'],
        features: [
            'Customer Rewards & Points Management',
            'Product Inventory Monitoring',
            'Relational Database Operations',
            'Admin Control Panel'
        ]
    },
    'velvet-pm': {
        title: 'Velvet Venity: System Planning',
        tag: 'Project Management',
        summary: 'Managed and planned a system development project using Gantt charts and Network diagrams to ensure timely milestones execution.',
        tech: ['MS Project', 'Gantt Chart', 'Timeline Planning'],
        features: [
            'Sprints Scheduling & Milestone Tracking',
            'Critical Path Analysis (Network Diagram)',
            'Task Allocation & Resource Planning',
            'System Requirements Specifications (SRS) documentation'
        ]
    },
    'velvet-inventory': {
        title: 'Velvet Venity: Inventory System',
        tag: 'Inventory Systems',
        summary: 'Built a desktop stock monitoring system supporting updates, database synchronization, and admin reporting functions.',
        tech: ['HTML/CSS', 'PHP', 'MySQL', 'Java'],
        features: [
            'Desktop Stock Monitoring',
            'Automatic Database Synchronization',
            'Low-Stock Alerts & Notifications',
            'Admin Reporting Functions'
        ]
    },
    'travel-analytics': {
        title: 'Traveler Behavior Analysis',
        tag: 'Data Analytics',
        summary: 'Conducted traveler demographic behavior analytics. Performed cleaning and visualization using Power BI to build dashboards.',
        tech: ['Power BI', 'Data Transformation', 'Visualization'],
        features: [
            'Data Transformation & Cleaning',
            'Interactive Dashboards',
            'Behavioral Trends Analysis',
            'Demographic Segmentation Insights'
        ]
    },
    'sunway-go': {
        title: 'SunwayGo Campus Navigation',
        tag: 'UX/UI Prototype',
        summary: 'Designed user flows, wireframes, and interactive mobile application prototypes in Figma to guide campus visitors.',
        tech: ['Figma', 'UX Research', 'Prototyping'],
        features: [
            'UX Research & Persona Mapping',
            'Interactive Mobile App Prototypes',
            'Navigation Flow Design',
            'Usability Testing & Iterations'
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check stored theme or default to light-theme
    const storedTheme = localStorage.getItem('theme') || 'light-theme';
    body.className = storedTheme;

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-theme')) {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        } else {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light-theme');
        }
    });

    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && e.target !== mobileMenuBtn) {
                navMenu.classList.remove('active');
            }
        });
    }

    // Skills Tab Switching Logic
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active class from all buttons and contents
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button and target content
            btn.classList.add('active');
            const targetContent = document.getElementById(tabId);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // Project Filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // CV Modal toggling
    const downloadCvBtn = document.getElementById('download-cv');
    const cvModal = document.getElementById('cv-modal');
    const cvCloseBtn = document.getElementById('cv-close-btn');

    if (downloadCvBtn && cvModal && cvCloseBtn) {
        downloadCvBtn.addEventListener('click', () => {
            cvModal.classList.add('active');
            cvModal.setAttribute('aria-hidden', 'false');
        });
        
        cvCloseBtn.addEventListener('click', () => {
            cvModal.classList.remove('active');
            cvModal.setAttribute('aria-hidden', 'true');
        });
        
        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) {
                cvModal.classList.remove('active');
                cvModal.setAttribute('aria-hidden', 'true');
            }
        });
    }

    // Project Details Modal loading
    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalBodyContent = document.getElementById('modal-body-content');

    if (projectModal && modalCloseBtn && modalBodyContent) {
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('click', () => {
                const projectId = card.getAttribute('data-project-id');
                const data = projectData[projectId];
                
                if (data) {
                    modalBodyContent.innerHTML = `
                        <span class="modal-header-tag">${data.tag}</span>
                        <h3 class="modal-title">${data.title}</h3>
                        <p class="modal-summary-text">${data.summary}</p>
                        
                        <div class="modal-divider"></div>
                        
                        <div class="modal-details-grid">
                            <div class="modal-meta-box">
                                <h4>Technologies Used</h4>
                                <div class="modal-tech-stack">
                                    ${data.tech.map(t => `<span>${t}</span>`).join('')}
                                </div>
                            </div>
                            <div class="modal-meta-box">
                                <h4>Key Deliverables</h4>
                                <ul class="modal-features-list">
                                    ${data.features.map(f => `<li>${f}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    `;
                    projectModal.classList.add('active');
                    projectModal.setAttribute('aria-hidden', 'false');
                }
            });
        });
        
        modalCloseBtn.addEventListener('click', () => {
            projectModal.classList.remove('active');
            projectModal.setAttribute('aria-hidden', 'true');
        });
        
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) {
                projectModal.classList.remove('active');
                projectModal.setAttribute('aria-hidden', 'true');
            }
        });
    }
});
