// ==================== DOM READY FUNCTION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS Animation Library AFTER DOM is loaded
    AOS.init({
        duration: 1000,
        easing: 'ease-in-out',
        once: false, // Animations will trigger every time you scroll
        offset: 100,
        anchorPlacement: 'top-bottom',
        disable: false // Enable on all devices
    });
    
    console.log('AOS Initialized! 🎨');
    
    // Refresh AOS after page load to ensure animations work
    setTimeout(() => {
        AOS.refresh();
        console.log('AOS Refreshed! ✅');
    }, 500);
    
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // ==================== NAVBAR FUNCTIONALITY ====================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky navbar on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section[id]');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // ==================== MENU TABS FUNCTIONALITY ====================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all tabs
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked tab
            btn.classList.add('active');
            
            // Get category
            const category = btn.getAttribute('data-category');
            
            // Filter menu items
            filterMenuItems(category);
        });
    });

    // Show starters by default
    filterMenuItems('starters');
    
    // Refresh AOS when filtering menu items
    function filterMenuItems(category) {
        menuItems.forEach(item => {
            const itemCategory = item.getAttribute('data-category');
                
            if (itemCategory === category) {
                item.classList.add('active');
                // Trigger AOS refresh for newly visible items
                setTimeout(() => {
                    item.style.display = 'block';
                    AOS.refresh();
                }, 100);
            } else {
                item.classList.remove('active');
                item.style.display = 'none';
            }
        });
            
        // Force AOS to recalculate positions after filter
        setTimeout(() => {
            AOS.refresh();
        }, 200);
    }

    // ==================== ADD TO CART ANIMATION ====================
    const addToCartBtns = document.querySelectorAll('.btn-add-cart');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Create success animation
            const originalContent = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i>';
            this.style.background = 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)';
            
            setTimeout(() => {
                this.innerHTML = originalContent;
                this.style.background = 'linear-gradient(135deg, #ff6b35, #ff4757)';
            }, 1500);
            
            // You can add actual cart functionality here
            console.log('Item added to cart!');
        });
    });

    // ==================== PARALLAX EFFECT FOR HERO SECTION ====================
    const heroContent = document.querySelector('.hero-content');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero');
        
        if (scrolled < heroSection.offsetHeight) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - (scrolled / heroSection.offsetHeight);
        }
    });

    // ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Animate counter for stats
                if (entry.target.classList.contains('stat-item')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe stat items
    document.querySelectorAll('.stat-item').forEach(stat => {
        observer.observe(stat);
    });

    // Counter animation function
    function animateCounter(statItem) {
        const numberElement = statItem.querySelector('.stat-number');
        const finalNumber = numberElement.textContent;
        const hasPlus = finalNumber.includes('+');
        const hasK = finalNumber.includes('K+');
        
        let numericValue = parseInt(finalNumber.replace(/[^0-9]/g, ''));
        
        if (hasK) {
            numericValue = numericValue * 1000;
        }
        
        let currentValue = 0;
        const increment = numericValue / 50;
        const duration = 2000;
        const stepTime = duration / 50;
        
        const counter = setInterval(() => {
            currentValue += increment;
            
            if (currentValue < numericValue) {
                let displayValue = Math.floor(currentValue);
                
                if (hasK) {
                    displayValue = (displayValue / 1000).toFixed(1) + 'K+';
                } else if (hasPlus) {
                    displayValue += '+';
                }
                
                numberElement.textContent = displayValue;
            } else {
                numberElement.textContent = finalNumber;
                clearInterval(counter);
            }
        }, stepTime);
    }

    // ==================== BUTTON HOVER EFFECTS ====================
    const buttons = document.querySelectorAll('.btn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            button.style.setProperty('--mouse-x', `${x}px`);
            button.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ==================== SCROLL INDICATOR CLICK ====================
    const scrollIndicator = document.querySelector('.scroll-indicator');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            const menuSection = document.getElementById('menu');
            
            if (menuSection) {
                const offsetTop = menuSection.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }

    // ==================== PERFORMANCE OPTIMIZATION ====================
    // Debounce function for scroll events
    function debounce(func, wait) {
        let timeout;
        
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Optimize scroll event listener
    const optimizedScrollHandler = debounce(() => {
        highlightNavLink();
        // Refresh AOS on scroll for better performance
        AOS.refresh();
    }, 10);

    window.addEventListener('scroll', optimizedScrollHandler);

    // ==================== TOUCH DEVICE SUPPORT ====================
    let touchStartY = 0;
    let touchEndY = 0;

    document.addEventListener('touchstart', e => {
        touchStartY = e.changedTouches[0].screenY;
    });

    document.addEventListener('touchend', e => {
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartY - touchEndY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe up - close mobile menu if open
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        }
    }

    console.log('Spice Villa Restaurant Website Loaded Successfully! 🍽️');
    console.log('Contact: +91 82172 04054');
});
