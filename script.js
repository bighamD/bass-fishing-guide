// ===================================
// Navigation Toggle
// ===================================
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// ===================================
// FAQ Accordion
// ===================================
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    if (question) {
        question.addEventListener('click', () => {
            // Close other open items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });

            // Toggle current item
            item.classList.toggle('active');
        });
    }
});

// ===================================
// Contact Form
// ===================================
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');
const resetButton = document.getElementById('resetForm');
const messageTextarea = document.getElementById('message');
const charCount = document.getElementById('charCount');

// Character counter
if (messageTextarea && charCount) {
    messageTextarea.addEventListener('input', () => {
        const currentLength = messageTextarea.value.length;
        charCount.textContent = currentLength;

        if (currentLength > 500) {
            charCount.style.color = '#ef4444';
            messageTextarea.value = messageTextarea.value.substring(0, 500);
            charCount.textContent = 500;
        } else {
            charCount.style.color = '';
        }
    });
}

// Form submission
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simulate form submission
        const submitButton = contactForm.querySelector('.submit-button');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<span>发送中...</span><i class="fa-solid fa-spinner"></i>';
        submitButton.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';

            // Reset button state
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
}

// Reset form
if (resetButton) {
    resetButton.addEventListener('click', () => {
        contactForm.reset();
        charCount.textContent = '0';
        formSuccess.style.display = 'none';
        contactForm.style.display = 'block';
    });
}

// ===================================
// Smooth Scroll for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        if (href === '#' || href === '') return;

        const target = document.querySelector(href);

        if (target) {
            e.preventDefault();
            const navHeight = document.querySelector('.nav').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Scroll Animations
// ===================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements with animation
const animatedElements = document.querySelectorAll('.feature-card, .species-card, .method-card, .tip-box');

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ===================================
// Active Navigation Link
// ===================================
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-menu a[href*="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.classList.remove('active');
            });
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// ===================================
// Navbar Background on Scroll
// ===================================
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 16px rgba(10, 22, 40, 0.12)';
    } else {
        nav.style.boxShadow = 'none';
    }
});

// ===================================
// Stats Counter Animation
// ===================================
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);

    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent.trim();
                if (text === '∞') return; // Skip infinity symbol

                const number = parseInt(text);
                if (!isNaN(number)) {
                    animateCounter(stat, number);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ===================================
// Add to Calendar Button (Optional Feature)
// ===================================
const createAddToCalendarButton = () => {
    // This can be used to add fishing trip planning feature
    // Placeholder for future enhancement
};

// ===================================
// Fishing Tip of the Day
// ===================================
const fishingTips = [
    "鲈鱼在晨昏时分最活跃，这是钓鱼的黄金时间！",
    "春季关注浅水区，鲈鱼会到这里产卵。",
    "夏季高温时，寻找深水结构和遮荫处。",
    "秋季是钓获大型鲈鱼的最佳时机。",
    "使用水温计测量水温，根据温度调整钓法。",
    "不要忽视天气变化，低气压时鲈鱼更活跃。",
    "保持耐心，细致工作每个标点。",
    "记录你的钓鱼数据，分析成功的模式。"
];

const displayRandomTip = () => {
    const randomIndex = Math.floor(Math.random() * fishingTips.length);
    console.log('钓鱼小贴士: ' + fishingTips[randomIndex]);
};

// Display tip on page load
displayRandomTip();

// ===================================
// Console Easter Egg
// ===================================
console.log('%c🎣 欢迎来到鲈鱼钓典！', 'font-size: 20px; font-weight: bold; color: #e07a5f;');
console.log('%c探索鲈鱼钓鱼的科学原理与艺术', 'font-size: 14px; color: #2d3f5f;');
console.log('%c祝你钓运亨通！', 'font-size: 12px; color: #6b7c93;');

// ===================================
// Performance Optimization: Lazy Load Images
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// Accessibility: Keyboard Navigation
// ===================================
document.addEventListener('keydown', (e) => {
    // Escape key closes mobile menu
    if (e.key === 'Escape') {
        navMenu.classList.remove('active');
    }

    // Tab trap for FAQ accordion
    if (e.key === 'Tab' && e.target.classList.contains('faq-question')) {
        e.preventDefault();
        const nextItem = e.target.closest('.faq-item').nextElementSibling;
        if (nextItem) {
            nextItem.querySelector('.faq-question').focus();
        }
    }
});

// ===================================
// Dark Mode Toggle (Optional Enhancement)
// ===================================
const checkDarkModePreference = () => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        // User prefers dark mode
        document.body.classList.add('prefers-dark');
    }
};

checkDarkModePreference();

// ===================================
// Print Functionality
// ===================================
const addPrintButton = () => {
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '<i class="fa-solid fa-print"></i> 打印页面';
    printBtn.className = 'print-button';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 12px 24px;
        background: #0a1628;
        color: white;
        border: none;
        border-radius: 8px;
        cursor: pointer;
        box-shadow: 0 4px 16px rgba(10, 22, 40, 0.3);
        z-index: 1000;
        font-family: 'Noto Sans SC', sans-serif;
    `;

    printBtn.addEventListener('click', () => {
        window.print();
    });

    document.body.appendChild(printBtn);
};

// Add print button after a delay
setTimeout(addPrintButton, 1000);

// ===================================
// Share Functionality (Web Share API)
// ===================================
const sharePage = async () => {
    if (navigator.share) {
        try {
            await navigator.share({
                title: '鲈鱼钓典 - 鲈鱼钓鱼知识理论指南',
                text: '探索鲈鱼钓鱼的科学原理、技巧和生态知识',
                url: window.location.href
            });
        } catch (err) {
            console.log('分享被取消');
        }
    }
};

// Expose share function globally for use in HTML
window.sharePage = sharePage;

// ===================================
// Initialize on DOM Ready
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('鲈鱼钓典已加载完成 🐟');

    // Add loading animation class
    document.body.classList.add('loaded');

    // Smooth page transitions
    setTimeout(() => {
        document.body.classList.add('page-transition-ready');
    }, 100);
});

// ===================================
// Before Unload - Warn if form has content
// ===================================
if (contactForm) {
    let formFilled = false;

    contactForm.addEventListener('input', () => {
        formFilled = true;
    });

    window.addEventListener('beforeunload', (e) => {
        if (formFilled) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
}

// ===================================
// Service Worker Registration (Optional PWA)
// ===================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}
