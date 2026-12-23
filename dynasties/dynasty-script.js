/**
 * PREMIUM INTERACTIVE WEBSITE - ADVANCED JAVASCRIPT
 * Best Practices: Intersection Observer, Lazy Loading, Performance Optimization
 */

class PremiumWebsite {
    constructor() {
        this.init();
    }

    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupModalHandlers();
        this.setupImageLazyLoad();
        this.setupSmoothScroll();
        this.setupParallax();
    }

    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.scroll-fade').forEach(el => {
            observer.observe(el);
        });

        document.querySelectorAll('section, .section').forEach(el => {
            el.classList.add('scroll-fade');
            observer.observe(el);
        });
    }

    setupScrollAnimations() {
        const cards = document.querySelectorAll('.card, .kingdom-card, .timeline-item');
        
        window.addEventListener('scroll', () => {
            cards.forEach(card => {
                const rect = card.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible) {
                    const scrollPercent = 1 - (rect.top / window.innerHeight);
                    card.style.opacity = Math.min(1, 0.3 + scrollPercent);
                }
            });
        });
    }

    setupModalHandlers() {
        window.openKingdomModal = (kingdom) => {
            const modalId = kingdom === 'mughal' ? 'mughалModal' : kingdom + 'Modal';
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.classList.add('show');
                document.body.style.overflow = 'hidden';
            }
        };

        window.closeKingdomModal = (event, kingdom) => {
            const modalId = kingdom === 'mughal' ? 'mughалModal' : kingdom + 'Modal';
            const modal = document.getElementById(modalId);
            
            if (event && event.target.classList.contains('modal')) {
                if (modal) {
                    modal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            } else if (!event) {
                if (modal) {
                    modal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            }
        };

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                document.querySelectorAll('.modal.show').forEach(modal => {
                    modal.classList.remove('show');
                });
                document.body.style.overflow = 'auto';
            }
        });

        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('show');
                    document.body.style.overflow = 'auto';
                }
            });
        });
    }

    setupImageLazyLoad() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                        }
                        
                        imageObserver.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupParallax() {
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        if (parallaxElements.length > 0) {
            window.addEventListener('scroll', () => {
                parallaxElements.forEach(element => {
                    const scrollPosition = window.pageYOffset;
                    const elementOffset = element.offsetTop;
                    const distance = scrollPosition - elementOffset;
                    const parallaxValue = distance * 0.5;
                    
                    element.style.transform = `translateY(${parallaxValue}px)`;
                });
            });
        }
    }
}

function toggleExpand(button) {
    const card = button.closest('.dynasty-card');
    const content = card.querySelector('.dynasty-content');
    
    if (content) {
        button.classList.toggle('expanded');
        content.classList.toggle('show');
    }
}

class PageOptimizer {
    static init() {
        document.querySelectorAll('img').forEach(img => {
            img.style.opacity = '0';
            img.addEventListener('load', () => {
                img.style.transition = 'opacity 0.5s ease-in';
                img.style.opacity = '1';
            });
        });

        if (window.innerWidth < 768) {
            document.documentElement.style.setProperty('--animation-duration', '0.5s');
        }
    }
}

class CardAnimations {
    static init() {
        const cards = document.querySelectorAll('.card, .kingdom-card, .timeline-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
                card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
            });
        });
    }
}

class KeyboardNavigation {
    static init() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('keyboard-nav');
            }
        });

        document.addEventListener('mousedown', () => {
            document.body.classList.remove('keyboard-nav');
        });
    }
}

class PerformanceMonitor {
    static init() {
        if (window.performance && window.performance.timing) {
            window.addEventListener('load', () => {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                
                console.log(`%c⚡ Page Load Time: ${pageLoadTime}ms`, 'color: #d4a574; font-weight: bold;');
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const site = new PremiumWebsite();
    PageOptimizer.init();
    CardAnimations.init();
    KeyboardNavigation.init();
    PerformanceMonitor.init();
    
    console.log('%c✨ Premium Website Initialized', 'color: #d4a574; font-size: 16px; font-weight: bold;');
});

window.addEventListener('resize', () => {
    const isMobile = window.innerWidth < 768;
    document.body.classList.toggle('mobile', isMobile);
});

document.body.classList.toggle('mobile', window.innerWidth < 768);
