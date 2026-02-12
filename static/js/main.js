// static/js/main.js
// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    initScrollAnimations();
    initTypewriter();
    initSkillOrbits();
    initProjectCards();
    
    // Load data from backend
    loadPortfolioData();
    
    // Initialize stats counter
    initStatsCounter();
});

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all elements with animation classes
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        observer.observe(el);
    });
}

// Typewriter effect for hero text
function initTypewriter() {
    const heroText = document.querySelector('.hero-description');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        heroText.classList.add('typewriter');
        
        setTimeout(() => {
            heroText.textContent = text;
        }, 1000);
    }
}

// Initialize skill planets in orbit
function initSkillOrbits() {
    const skillsOrbit = document.querySelector('.skills-orbit');
    if (!skillsOrbit) return;

    const skills = [
        { icon: 'fas fa-user-secret', name: 'Red Teaming' },
        { icon: 'fas fa-shield-alt', name: 'Security Ops' },
        { icon: 'fas fa-network-wired', name: 'Networking' },
        { icon: 'fas fa-tools', name: 'Tools & Tech' },
        { icon: 'fas fa-code', name: 'Programming' }
    ];

    skills.forEach((skill, index) => {
        const angle = (index / skills.length) * 2 * Math.PI;
        const radius = 200;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const planet = document.createElement('div');
        planet.className = 'skill-planet';
        planet.style.left = `calc(50% + ${x}px)`;
        planet.style.top = `calc(50% + ${y}px)`;
        planet.innerHTML = `<i class="${skill.icon} skill-icon"></i>`;
        
        planet.addEventListener('click', () => {
            showSkillDetails(skill.name);
        });

        skillsOrbit.appendChild(planet);
    });
}

function showSkillDetails(skillName) {
    const skillDetails = {
        'Red Teaming': ['Enumeration', 'Privilege Escalation', 'Exploitation', 'Payload Crafting'],
        'Security Ops': ['SIEM Monitoring', 'Alert Triage', 'Log Analysis', 'Threat Hunting'],
        'Networking': ['TCP/IP', 'DNS', 'OSI Model', 'Packet Analysis'],
        'Tools & Tech': ['Wireshark', 'Nmap', 'Burp Suite', 'Metasploit'],
        'Programming': ['Python', 'Bash', 'JavaScript', 'SQL']
    };

    const detailsDiv = document.querySelector('.skill-details');
    if (detailsDiv) {
        const skills = skillDetails[skillName] || [];
        detailsDiv.innerHTML = `
            <h3>${skillName}</h3>
            <div class="skill-list">
                ${skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
            </div>
        `;
    }
}

// Project card interactions
function initProjectCards() {
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Load data from backend
async function loadPortfolioData() {
    try {
        // Load projects
        const projectsResponse = await fetch('/api/projects');
        const projects = await projectsResponse.json();
        
        if (projects && projects.length > 0) {
            updateProjectsGrid(projects);
        }
        
        // Load stats
        const statsResponse = await fetch('/api/stats');
        const stats = await statsResponse.json();
        
        if (stats) {
            updateStats(stats);
        }
    } catch (error) {
        console.error('Error loading portfolio data:', error);
    }
}

function updateProjectsGrid(projects) {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;

    grid.innerHTML = projects.map(project => `
        <div class="project-card fade-in">
            <div class="project-image">
                <i class="fas fa-code"></i>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <div class="project-links">
                    ${project.github ? `<a href="${project.github}" class="cyber-btn" target="_blank">GitHub</a>` : ''}
                    ${project.live ? `<a href="${project.live}" class="cyber-btn" target="_blank">Live Demo</a>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

// Animated stats counter
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = Math.floor(current);
        }, 20);
    });
}

function updateStats(stats) {
    // Update counter animation
    document.querySelectorAll('.stat-number').forEach((stat, index) => {
        const values = [stats.projects, stats.certifications, stats.achievements];
        if (values[index]) {
            stat.textContent = values[index];
        }
    });
}

// Mobile menu toggle
function initMobileMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Theme toggle (dark/light)
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const icon = themeToggle.querySelector('i');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
        
        // Save preference to localStorage
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        const icon = themeToggle.querySelector('i');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }
}

// Initialize everything
initMobileMenu();
initThemeToggle();