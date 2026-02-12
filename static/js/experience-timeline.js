// static/js/experience-timeline.js
class ExperienceTimeline {
    constructor() {
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.init();
    }
    
    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.loadExperienceData();
    }
    
    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                    
                    // Add sequential animation for timeline items
                    if (entry.target.classList.contains('timeline-item')) {
                        const index = Array.from(this.timelineItems).indexOf(entry.target);
                        entry.target.style.transitionDelay = `${index * 0.2}s`;
                    }
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe all timeline items
        this.timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'all 0.8s ease';
            observer.observe(item);
        });
    }
    
    setupHoverEffects() {
        this.timelineItems.forEach(item => {
            const marker = item.querySelector('.timeline-marker');
            const content = item.querySelector('.timeline-content');
            
            if (marker && content) {
                marker.addEventListener('mouseenter', () => {
                    this.animateMarker(marker, true);
                    content.style.boxShadow = '0 15px 35px rgba(0, 217, 255, 0.2)';
                });
                
                marker.addEventListener('mouseleave', () => {
                    this.animateMarker(marker, false);
                    content.style.boxShadow = '';
                });
            }
        });
    }
    
    animateMarker(marker, isHovering) {
        if (isHovering) {
            marker.style.transform = 'scale(1.2) rotate(10deg)';
            marker.style.boxShadow = '0 0 30px currentColor';
        } else {
            marker.style.transform = 'scale(1) rotate(0)';
            marker.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.3)';
        }
    }
    
    async loadExperienceData() {
        try {
            const response = await fetch('/api/experience');
            const data = await response.json();
            
            if (data && data.experience) {
                this.renderTimeline(data.experience);
            }
        } catch (error) {
            console.error('Error loading experience data:', error);
            this.renderFallbackTimeline();
        }
    }
    
    renderTimeline(experience) {
        const timelineContainer = document.querySelector('.timeline');
        if (!timelineContainer) return;
        
        timelineContainer.innerHTML = experience.map(exp => `
            <div class="timeline-item fade-in">
                <div class="timeline-marker" style="background-color: ${exp.color};">
                    <i class="${exp.icon}"></i>
                </div>
                <div class="timeline-content glass-card">
                    <div class="timeline-header">
                        <h3>${exp.position}</h3>
                        <h4>${exp.company}</h4>
                        <div class="timeline-duration">
                            <i class="fas fa-calendar"></i> ${exp.duration}
                            <span class="timeline-location">
                                <i class="fas fa-map-marker-alt"></i> ${exp.location}
                            </span>
                        </div>
                    </div>
                    
                    <p class="timeline-description">${exp.description}</p>
                    
                    <div class="responsibilities">
                        <h5>Key Responsibilities:</h5>
                        <ul>
                            ${exp.responsibilities.map(resp => `<li>${resp}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="skills-used">
                        ${exp.skills.map(skill => `<span class="skill-badge">${skill}</span>`).join('')}
                    </div>
                </div>
            </div>
        `).join('');
        
        // Reinitialize animations after rendering
        this.timelineItems = document.querySelectorAll('.timeline-item');
        this.setupScrollAnimations();
        this.setupHoverEffects();
    }
    
    renderFallbackTimeline() {
        console.log('Using fallback timeline data');
        // Fallback data if API fails
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ExperienceTimeline();
});