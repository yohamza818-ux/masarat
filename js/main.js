// ===== مسارات الديرة - JavaScript الرئيسي المحسّن =====

// ===== Page Transition Handler - SMOOTH TRANSITIONS =====
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.partner-item, .branch-card, .feature-item, .benefit-item, .register-option');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.03)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
        });
    });
});
document.addEventListener('DOMContentLoaded', function() {
    // إضافة تأثير fade-in عند تحميل الصفحة
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 50);
    
    // معالجة الانتقال بين الصفحات
    const links = document.querySelectorAll('a[href$=".html"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // تجاهل الروابط الخارجية والنوافذ الجديدة
            if (this.target === '_blank' || !href || href.startsWith('http')) {
                return;
            }
            
            e.preventDefault();
            
            // تأثير fade-out
            document.body.style.opacity = '0';
            
            // الانتقال بعد اكتمال التأثير
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });
    });
});

// ===== Dark/Light Mode Toggle =====
document.addEventListener('DOMContentLoaded', function() {
    
    // إنشاء زر التبديل
    const themeToggle = document.createElement('button');
    themeToggle.className = 'theme-toggle';
    themeToggle.setAttribute('aria-label', 'تبديل الوضع الليلي/النهاري');
    themeToggle.innerHTML = `
        <i class="fas fa-sun theme-toggle-icon sun"></i>
        <i class="fas fa-moon theme-toggle-icon moon"></i>
    `;
    document.body.appendChild(themeToggle);
    
    // الحصول على الثيم المحفوظ
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    // وظيفة تبديل الثيم
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        // تأثير صوتي (اختياري - يمكن إزالته)
        playThemeSound(newTheme);
    }
    
    // إضافة مستمع الحدث
    themeToggle.addEventListener('click', toggleTheme);
    
    // تأثير صوتي بسيط (اختياري)
    function playThemeSound(theme) {
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = theme === 'dark' ? 300 : 500;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (e) {
            // تجاهل الأخطاء في المتصفحات القديمة
        }
    }
});

// ===== Hero Particles Animation =====
document.addEventListener('DOMContentLoaded', function() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    // إنشاء حاوية الجزيئات
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'hero-particles';
    hero.insertBefore(particlesContainer, hero.firstChild);
    
    // إنشاء الجزيئات
    function createParticles() {
        const particleCount = 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // موضع عشوائي
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 15 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            
            particlesContainer.appendChild(particle);
        }
    }
    
    createParticles();
});

// ===== Parallax Effect on Hero =====
document.addEventListener('DOMContentLoaded', function() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroContent = hero.querySelector('.hero-content');
        const heroImage = hero.querySelector('.hero-image');
        
        if (heroContent && scrolled < 600) {
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroContent.style.opacity = 1 - (scrolled / 600);
        }
        
        if (heroImage && scrolled < 600) {
            heroImage.style.transform = `translateY(${scrolled * 0.5}px) scale(${1 - scrolled / 2000})`;
        }
    });
});

// ===== Initialize AOS (Animate On Scroll) =====
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة AOS إذا كان متاحاً
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            easing: 'ease-out-cubic',
            once: true,
            offset: 100,
            delay: 100
        });
    } else {
        // Fallback: استخدام Intersection Observer
        initScrollAnimations();
    }
});

// ===== Fallback Scroll Animations (إذا لم يكن AOS متاحاً) =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    // مراقبة العناصر
    const animatedElements = document.querySelectorAll(
        '.section, .stat-item, .branch-card, .partner-item, .feature-item, ' +
        '.benefit-item, .about-intro-content, .orders-stats'
    );
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(element);
    });
}

// ===== التعامل مع شريط التنقل =====
document.addEventListener('DOMContentLoaded', function() {
    
    // عناصر التنقل
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    
    // تبديل القائمة في الموبايل
    if (navbarToggle) {
        navbarToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
            
            // تأثير على الأيقونة
            const spans = this.querySelectorAll('span');
            spans[0].style.transform = navbarMenu.classList.contains('active') 
                ? 'rotate(45deg) translate(5px, 5px)' 
                : 'none';
            spans[1].style.opacity = navbarMenu.classList.contains('active') ? '0' : '1';
            spans[2].style.transform = navbarMenu.classList.contains('active') 
                ? 'rotate(-45deg) translate(7px, -6px)' 
                : 'none';
        });
    }
    
    // إغلاق القائمة عند النقر على رابط
    const navLinks = document.querySelectorAll('.navbar-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navbarMenu.classList.remove('active');
                
                // إعادة الأيقونة لحالتها الطبيعية
                if (navbarToggle) {
                    const spans = navbarToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (!event.target.closest('.navbar') && navbarMenu && navbarMenu.classList.contains('active')) {
            navbarMenu.classList.remove('active');
            
            if (navbarToggle) {
                const spans = navbarToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    });
    
    // تأثير التمرير على شريط التنقل
    let lastScroll = 0;
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const currentScroll = window.pageYOffset;
        
        // تغيير الظل بناءً على التمرير
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        } else {
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }
        
        // إخفاء/إظهار Navbar عند التمرير (اختياري)
        if (currentScroll > lastScroll && currentScroll > 100) {
            // التمرير للأسفل
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // التمرير للأعلى
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
    });
});

// ===== Modal التسجيل =====
document.addEventListener('DOMContentLoaded', function() {
    const registerModal = document.getElementById('registerModal');
    const registerBtns = document.querySelectorAll('#registerBtn, #heroRegisterBtn, #joinRegisterBtn, #ctaRegisterBtn');
    const modalClose = document.getElementById('modalClose');
    
    function openModal() {
        registerModal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // تأثير blur على الخلفية
        document.querySelector('.navbar')?.style.setProperty('filter', 'blur(5px)');
        document.querySelector('main')?.style.setProperty('filter', 'blur(5px)');
        document.querySelector('footer')?.style.setProperty('filter', 'blur(5px)');
    }
    
    function closeModal() {
        registerModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // إزالة تأثير blur
        document.querySelector('.navbar')?.style.removeProperty('filter');
        document.querySelector('main')?.style.removeProperty('filter');
        document.querySelector('footer')?.style.removeProperty('filter');
    }
    
    registerBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', openModal);
        }
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (registerModal) {
        registerModal.addEventListener('click', function(event) {
            if (event.target === registerModal) {
                closeModal();
            }
        });
    }
    
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && registerModal?.classList.contains('active')) {
            closeModal();
        }
    });
});
// ===== Smooth Scroll =====
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navbarHeight = document.querySelector('.navbar')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===== زر الانتقال إلى الأعلى =====
document.addEventListener('DOMContentLoaded', function() {
    
    // إنشاء الزر
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'الانتقال إلى الأعلى');
    document.body.appendChild(scrollTopBtn);
    
    // إضافة الأنماط
    const style = document.createElement('style');
    style.textContent = `
        .scroll-top-btn {
            position: fixed;
            bottom: 30px;
            left: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #1e3a8a, #2563eb);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            box-shadow: 0 4px 12px rgba(30, 58, 138, 0.3);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 998;
        }
        
        .scroll-top-btn.show {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-top-btn:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 20px rgba(30, 58, 138, 0.4);
        }
        
        [data-theme="dark"] .scroll-top-btn {
            background: linear-gradient(135deg, #3b82f6, #60a5fa);
        }
        
        @media (max-width: 768px) {
            .scroll-top-btn {
                width: 45px;
                height: 45px;
                bottom: 20px;
                left: 20px;
                font-size: 1rem;
            }
        }
    `;
    document.head.appendChild(style);
    
    // إظهار/إخفاء الزر
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
    
    // التمرير إلى الأعلى
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});

// ===== عداد الإحصائيات المتحرك =====
document.addEventListener('DOMContentLoaded', function() {
    
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        let current = start;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
    
    // مراقبة قسم الإحصائيات
    const statsSection = document.querySelector('.orders-stats');
    if (statsSection) {
        let hasAnimated = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasAnimated) {
                    hasAnimated = true;
                    // يمكن إضافة تحريك الأرقام هنا إذا أردت
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }
});

// ===== تحميل الصفحة =====
window.addEventListener('load', function() {
    // إخفاء شاشة التحميل إذا كانت موجودة
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }
    
    // تفعيل التأثيرات
    document.body.classList.add('loaded');
});

// ===== Performance: تحميل الصور بشكل Lazy =====
document.addEventListener('DOMContentLoaded', function() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});

// ===== تأثيرات الماوس على البطاقات =====
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.partner-item, .branch-card, .feature-item, .benefit-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function(e) {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
    });
});

console.log('✅ مسارات الديرة - الموقع المحسّن جاهز!');