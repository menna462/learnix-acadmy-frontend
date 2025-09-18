document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded');
    
    // Initialize Language first to ensure content is displayed
    initLanguage();
    
    // Initialize Theme
    initTheme();
    
    // Initialize AOS Animation
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    } else {
        console.warn('AOS library not loaded');
    }
    
    // Theme Toggle Button
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', toggleTheme);
    
    // Language Toggle Button
    const langToggle = document.getElementById('langToggle');
    langToggle.addEventListener('click', toggleLanguage);
    
    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Fixed Navbar on Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
});

/**
 * Initialize theme based on localStorage or system preference
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('themeToggle');
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Check for system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const theme = prefersDark ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateThemeIcon(theme);
    }
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    console.log('Toggle theme clicked');
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    updateThemeIcon(newTheme);
    
    // Log the theme change
    console.log('Theme changed to:', newTheme);
}

/**
 * Update theme icon based on current theme
 */
function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    
    if (theme === 'dark') {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
}

/**
 * Initialize language based on localStorage or default to English
 */
function initLanguage() {
    const savedLang = localStorage.getItem('language') || 'en';
    setLanguage(savedLang);
    
    // Force update all content immediately
    updateAllContent(savedLang);
}

/**
 * Toggle between English and Arabic languages
 */
function toggleLanguage() {
    console.log('Toggle language clicked');
    const currentLang = document.documentElement.getAttribute('lang') || 'en';
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    
    setLanguage(newLang);
    localStorage.setItem('language', newLang);
    
    // Log the language change
    console.log('Language changed to:', newLang);
}

/**
 * Set the language and update all text content
 */
function setLanguage(lang) {
    const langToggle = document.getElementById('langToggle');
    document.documentElement.setAttribute('lang', lang);
    
    // Set text direction
    if (lang === 'ar') {
        document.body.setAttribute('dir', 'rtl');
        if (langToggle) {
            langToggle.textContent = langToggle.getAttribute('data-ar') || 'English';
        }
    } else {
        document.body.setAttribute('dir', 'ltr');
        if (langToggle) {
            langToggle.textContent = langToggle.getAttribute('data-en') || 'العربية';
        }
    }
    
    updateAllContent(lang);
}

/**
 * Update all content based on the selected language
 */
function updateAllContent(lang) {
    // Update all elements with data-en and data-ar attributes
    document.querySelectorAll('[data-en][data-ar]').forEach(element => {
        const content = element.getAttribute(`data-${lang}`);
        if (content) {
            element.textContent = content;
        }
    });
    
    // Update input placeholders
    document.querySelectorAll('[data-en-placeholder][data-ar-placeholder]').forEach(element => {
        const placeholder = element.getAttribute(`data-${lang}-placeholder`);
        if (placeholder) {
            element.setAttribute('placeholder', placeholder);
        }
    });
    
    // Update elements with innerHTML if they have data-en-html and data-ar-html
    document.querySelectorAll('[data-en-html][data-ar-html]').forEach(element => {
        const htmlContent = element.getAttribute(`data-${lang}-html`);
        if (htmlContent) {
            element.innerHTML = htmlContent;
        }
    });
}

/**
 * Handle form submissions
 */
document.addEventListener('DOMContentLoaded', function() {
    // Contact Form
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would normally send the form data to a server
            // For demo purposes, we'll just show an alert
            alert('Message sent successfully!');
            contactForm.reset();
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Here you would normally send the form data to a server
            // For demo purposes, we'll just show an alert
            alert('Subscribed successfully!');
            newsletterForm.reset();
        });
    }
});
