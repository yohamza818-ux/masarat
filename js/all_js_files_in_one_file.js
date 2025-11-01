// ===== صفحة من نحن - JavaScript =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== عداد الإحصائيات المتحرك =====
    function animateCounter(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16); // 60 FPS
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString('en-US');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString('en-US');
            }
        }, 16);
    }
    
    // مراقبة قسم الإحصائيات
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasAnimated = false;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                
                // بدء العداد لكل رقم
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    animateCounter(stat, target);
                });
            }
        });
    }, observerOptions);
    
    if (statsSection) {
        observer.observe(statsSection);
    }
    
    // ===== تأثيرات بطاقات الفريق =====
    const teamCards = document.querySelectorAll('.team-card');
    
    teamCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // ===== تأثيرات بطاقات الرؤية والرسالة =====
    const vmCards = document.querySelectorAll('.vm-card');
    
    const vmObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });
    
    vmCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        vmObserver.observe(card);
    });
    
    // ===== تأثيرات بطاقات "لماذا نحن" =====
    const whyCards = document.querySelectorAll('.why-card');
    
    const whyObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }, index * 80);
            }
        });
    }, { threshold: 0.2 });
    
    whyCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        card.style.transition = 'all 0.5s ease';
        whyObserver.observe(card);
    });
    
    // ===== تأثير التمرير على بطاقات الإحصائيات =====
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(-10px) scale(1)';
        });
    });
});
// ===== صفحة تواصل معنا - JavaScript with EMAIL FUNCTIONALITY =====

// ===== EMAIL CONFIGURATION =====
// To change the email address that receives form submissions:
// 1. Open this file (contact.js)
// 2. Find the line below that says: const RECIPIENT_EMAIL = 'yohamza818@gmail.com';
// 3. Replace 'yohamza818@gmail.com' with your desired email
// 4. Save the file
// 5. Upload to your server
// Example: const RECIPIENT_EMAIL = 'newemail@example.com';

const RECIPIENT_EMAIL = 'yohamza818@gmail.com'; // ← CHANGE THIS EMAIL ADDRESS HERE

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== نموذج الاتصال مع إرسال البريد الإلكتروني =====
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع البيانات
            const formData = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // إظهار رسالة انتظار
            const submitBtn = contactForm.querySelector('.btn-submit');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
            submitBtn.disabled = true;
            
            // إرسال البريد الإلكتروني باستخدام FormSubmit
            sendEmail(formData, submitBtn, originalBtnText);
        });
    }
    
    // ===== وظيفة إرسال البريد الإلكتروني =====
    function sendEmail(formData, submitBtn, originalBtnText) {
        // تجهيز البيانات للإرسال
        const emailData = new FormData();
        emailData.append('_to', RECIPIENT_EMAIL);
        emailData.append('_subject', `رسالة جديدة من موقع مسارات الديرة - ${formData.subject}`);
        emailData.append('_template', 'table'); // تنسيق جميل للبريد
        emailData.append('_captcha', 'false'); // تعطيل الكابتشا
        emailData.append('الاسم', formData.name);
        emailData.append('رقم_الجوال', formData.phone);
        emailData.append('البريد_الإلكتروني', formData.email);
        emailData.append('الموضوع', formData.subject);
        emailData.append('الرسالة', formData.message);
        emailData.append('التاريخ', new Date().toLocaleString('ar-SA'));
        
        // إرسال البيانات إلى FormSubmit
        fetch('https://formsubmit.co/ajax/' + RECIPIENT_EMAIL, {
            method: 'POST',
            body: emailData
        })
        .then(response => response.json())
        .then(data => {
            // نجح الإرسال
            console.log('تم إرسال النموذج بنجاح:', data);
            
            // إخفاء النموذج وإظهار رسالة النجاح
            contactForm.style.display = 'none';
            formSuccess.classList.add('show');
            
            // إعادة تعيين النموذج بعد 5 ثواني
            setTimeout(() => {
                formSuccess.classList.remove('show');
                contactForm.style.display = 'flex';
                contactForm.reset();
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }, 5000);
        })
        .catch(error => {
            // فشل الإرسال
            console.error('خطأ في إرسال النموذج:', error);
            alert('حدث خطأ في إرسال الرسالة. يرجى المحاولة مرة أخرى.');
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
        });
    }
    
    // ===== التحقق من الحقول =====
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            // السماح بالأرقام فقط
            this.value = this.value.replace(/[^0-9]/g, '');
            
            // التحقق من صيغة رقم الجوال السعودي
            if (this.value.length > 0) {
                if (!this.value.startsWith('05') && !this.value.startsWith('5')) {
                    this.setCustomValidity('يجب أن يبدأ رقم الجوال بـ 05');
                } else if (this.value.length > 10) {
                    this.value = this.value.slice(0, 10);
                } else {
                    this.setCustomValidity('');
                }
            }
        });
    }
    
    // ===== الأسئلة الشائعة (FAQ) =====
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            // إغلاق جميع الأسئلة الأخرى
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // تبديل السؤال الحالي
            item.classList.toggle('active');
        });
    });
    
    // ===== تأثيرات التحميل =====
    const quickInfoCards = document.querySelectorAll('.quick-info-card');
    
    quickInfoCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // ===== تأثيرات بطاقات معلومات الاتصال =====
    const contactDetailItems = document.querySelectorAll('.contact-detail-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 100);
            }
        });
    }, { threshold: 0.2 });
    
    contactDetailItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(30px)';
        item.style.transition = 'all 0.6s ease';
        observer.observe(item);
    });
    
    // ===== تأثيرات FAQ =====
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
        }, index * 80);
    });
    
    // ===== تحسين تجربة الخريطة =====
    const mapWrapper = document.querySelector('.map-wrapper');
    
    if (mapWrapper) {
        const mapObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'scale(1)';
                }
            });
        }, { threshold: 0.2 });
        
        mapWrapper.style.opacity = '0';
        mapWrapper.style.transform = 'scale(0.95)';
        mapWrapper.style.transition = 'all 0.8s ease';
        mapObserver.observe(mapWrapper);
    }
    
    // ===== تفعيل تلميحات النموذج =====
    const formInputs = contactForm.querySelectorAll('input, select, textarea');
    
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
});
// ===== معرض الصور - JavaScript with Fixed Lightbox =====

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== Gallery Filter System =====
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active state from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active state to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter gallery items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    item.style.display = 'block';
                    item.classList.remove('hidden');
                    // Add animation
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                        item.classList.add('hidden');
                    }, 300);
                }
            });
        });
    });
    
    // ===== Lightbox Functionality - FIXED =====
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxClose = document.getElementById('lightboxClose');
    const viewButtons = document.querySelectorAll('.view-btn');
    
    // Open lightbox when view button is clicked
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const imageUrl = this.getAttribute('data-image');
            
            if (imageUrl) {
                // Set image source
                lightboxImage.src = imageUrl;
                
                // Show lightbox
                lightbox.classList.add('active');
                
                // Prevent body scroll
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    // Close lightbox when close button is clicked
    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
    }
    
    // Close lightbox when clicking outside image
    if (lightbox) {
        lightbox.addEventListener('click', function(e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
    
    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
    
    // Function to close lightbox
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Clear image after animation
        setTimeout(() => {
            lightboxImage.src = '';
        }, 300);
    }
    
    // ===== Lazy Loading for Images =====
    const observerOptions = {
        root: null,
        rootMargin: '50px',
        threshold: 0.1
    };
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    }, observerOptions);
    
    // Observe all gallery images
    const galleryImages = document.querySelectorAll('.gallery-item img');
    galleryImages.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ===== Hover Effects for Gallery Items =====
    galleryItems.forEach(item => {
        const overlay = item.querySelector('.gallery-overlay');
        
        item.addEventListener('mouseenter', function() {
            overlay.style.opacity = '1';
        });
        
        item.addEventListener('mouseleave', function() {
            overlay.style.opacity = '0';
        });
    });
    
});
// ===== Customer Feedback / Testimonials Script =====

/**
 * ╔═══════════════════════════════════════════════════════════════════════════╗
 * ║                    HOW TO EDIT TESTIMONIALS DATA                          ║
 * ╠═══════════════════════════════════════════════════════════════════════════╣
 * ║                                                                           ║
 * ║  The testimonials are stored in the 'testimonialsData' array below.      ║
 * ║  Each testimonial is an object with the following properties:            ║
 * ║                                                                           ║
 * ║  {                                                                        ║
 * ║    text: "Customer feedback text here",                                  ║
 * ║    name: "Customer Name",                                                ║
 * ║    role: "Customer Role/Position",                                       ║
 * ║    avatar: "https://example.com/avatar.jpg", // OR leave empty for initials ║
 * ║    rating: 5  // Number from 1 to 5                                      ║
 * ║  }                                                                        ║
 * ║                                                                           ║
 * ║  📝 TO ADD A NEW TESTIMONIAL:                                            ║
 * ║     Copy any existing testimonial object and paste it in the array.      ║
 * ║     Change the values to match your new customer feedback.               ║
 * ║                                                                           ║
 * ║  ✏️ TO EDIT AN EXISTING TESTIMONIAL:                                     ║
 * ║     Find the testimonial in the array and change its values.             ║
 * ║                                                                           ║
 * ║  🗑️ TO REMOVE A TESTIMONIAL:                                             ║
 * ║     Delete the entire object (including the commas) from the array.      ║
 * ║                                                                           ║
 * ║  💡 TIPS:                                                                 ║
 * ║     - Keep testimonials concise (2-4 sentences work best)                ║
 * ║     - If avatar is empty "", initials will be auto-generated             ║
 * ║     - The carousel automatically duplicates content for seamless scroll  ║
 * ║     - You can have as many testimonials as you want (minimum 6)          ║
 * ║                                                                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 */

// ===== TESTIMONIALS DATA - EDIT HERE =====
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة! توصيل احترافي وفريق متعاون. أنصح بالتعامل معهم بشدة.",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "", // Leave empty for auto-generated initials
        rating: 5
    },
    {
        text: "شركة موثوقة جداً، تعاملت معهم لأكثر من سنتين ولم أواجه أي مشكلة. الأسعار مناسبة والخدمة ممتازة.",
        name: "فاطمة السلمان",
        role: "مديرة مطعم",
        avatar: "",
        rating: 5
        
    },
    {
        text: "مناديب محترفين ومواعيد دقيقة. التطبيق سهل الاستخدام ومتابعة الطلبات واضحة.",
        name: "خالد الدوسري",
        role: "صاحب محل تجاري",
        avatar: "",
        rating: 5
    },
    {
        text: "أفضل شركة توصيل تعاملت معها في المملكة. الكباتن ملتزمون والخدمة ممتازة.",
        name: "سارة القحطاني",
        role: "صاحبة مشروع صغير",
        avatar: "",
        rating: 5
    },
    {
        text: "سرعة في التوصيل وأمانة في التعامل. أوصي الجميع بالتعامل مع مسارات الديرة.",
        name: "محمد الشهري",
        role: "رجل أعمال",
        avatar: "",
        rating: 5
    },
    {
        text: "خدمة عملاء رائعة ودعم فني متواصل. يحلون أي مشكلة بسرعة واحترافية.",
        name: "نورة الزهراني",
        role: "مديرة مبيعات",
        avatar: "",
        rating: 5
    },
    {
        text: "تغطية ممتازة في جميع المناطق، والأسعار تنافسية جداً مقارنة بالشركات الأخرى.",
        name: "عبدالله المطيري",
        role: "مدير لوجستيات",
        avatar: "",
        rating: 5
    },
    {
        text: "تطبيق سهل وبسيط، التوصيل دائماً في الوقت المحدد. شكراً لفريق العمل المميز.",
        name: "هند العمري",
        role: "صاحبة مخبز",
        avatar: "",
        rating: 5
    },
    {
        text: "كفاءة عالية في التوصيل والتعامل مع الطلبات. أنا عميل دائم منذ 3 سنوات.",
        name: "سعد الغامدي",
        role: "صاحب سوبر ماركت",
        avatar: "",
        rating: 5
    },
    {
        text: "الكباتن محترمين ومحترفين، والتوصيل دائماً آمن ودقيق. ممتاز!",
        name: "ريم الحربي",
        role: "صاحبة صالون",
        avatar: "",
        rating: 4
    },
    {
        text: "خدمة ممتازة بأسعار معقولة. الدعم الفني متوفر دائماً ويساعد بسرعة.",
        name: "يوسف البقمي",
        role: "مدير مشتريات",
        avatar: "",
        rating: 5
    },
    {
        text: "أحسن قرار اتخذته هو التعاقد مع مسارات الديرة. خدمة احترافية ومرنة.",
        name: "لطيفة النمري",
        role: "صاحبة مشروع ناشئ",
        avatar: "",
        rating: 5
    }
];

// ===== GENERATE TESTIMONIALS HTML =====
function generateTestimonialCard(testimonial) {
    // Generate avatar initials if no image provided
    const avatarContent = testimonial.avatar 
        ? `<img src="${testimonial.avatar}" alt="${testimonial.name}">`
        : testimonial.name.split(' ').map(n => n[0]).join('').substring(0, 2);
    
    // Generate star rating
    const starsHTML = Array.from({length: 5}, (_, i) => 
        `<i class="fas fa-star${i < testimonial.rating ? '' : '-o'}"></i>`
    ).join('');
    
    return `
        <div class="testimonial-card">
            <div class="testimonial-quote">
                <i class="fas fa-quote-right"></i>
            </div>
            <div class="testimonial-rating">
                ${starsHTML}
            </div>
            <p class="testimonial-text">${testimonial.text}</p>
            <div class="testimonial-customer">
                <div class="customer-avatar">
                    ${avatarContent}
                </div>
                <div class="customer-details">
                    <div class="customer-name">${testimonial.name}</div>
                    <div class="customer-role">${testimonial.role}</div>
                </div>
            </div>
        </div>
    `;
}

// ===== INITIALIZE TESTIMONIALS =====
document.addEventListener('DOMContentLoaded', function() {
    const wrapper = document.querySelector('.testimonials-marquee-wrapper');
    
    if (!wrapper || testimonialsData.length === 0) return;
    
    // Split testimonials into two rows for better visual effect
    const half = Math.ceil(testimonialsData.length / 2);
    const row1Data = testimonialsData.slice(0, half);
    const row2Data = testimonialsData.slice(half);
    
    // Create first row (scroll left)
    const row1 = document.createElement('div');
    row1.className = 'testimonials-marquee-row';
    
    // Duplicate content for seamless loop
    const row1Content = row1Data.map(generateTestimonialCard).join('');
    row1.innerHTML = row1Content + row1Content;
    
    // Create second row (scroll right)
    // const row2 = document.createElement('div');
    // row2.className = 'testimonials-marquee-row';
    
    // // Duplicate content for seamless loop
    // const row2Content = row2Data.map(generateTestimonialCard).join('');
    // row2.innerHTML = row2Content + row2Content;
    
    // Append rows to wrapper
    wrapper.appendChild(row1);
    // wrapper.appendChild(row2);
});

// ===== PAUSE ON HOVER FOR ENTIRE CONTAINER =====
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.testimonials-marquee-container');
    const rows = document.querySelectorAll('.testimonials-marquee-row');
    
    if (!container || rows.length === 0) return;
    
    container.addEventListener('mouseenter', function() {
        rows.forEach(row => {
            row.style.animationPlayState = 'paused';
        });
    });
    
    container.addEventListener('mouseleave', function() {
        rows.forEach(row => {
            row.style.animationPlayState = 'running';
        });
    });
});

console.log('✅ Testimonials carousel initialized successfully!');

