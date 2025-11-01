// ===== Customer Feedback / Testimonials Script =====
// Seamless Infinite Horizontal Scroll Implementation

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
 * ║    avatar: "https://example.com/avatar.jpg", // OR leave empty           ║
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
 * ║     - Minimum 6 testimonials recommended for best visual effect          ║
 * ║                                                                           ║
 * ╚═══════════════════════════════════════════════════════════════════════════╝
 */

// ===== TESTIMONIALS DATA - EDIT HERE =====
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة! توصيل احترافي وفريق متعاون. أنصح بالتعامل معهم بشدة.",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "",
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

// ===== GENERATE TESTIMONIAL CARD HTML =====
function generateTestimonialCard(testimonial) {
    // Generate avatar initials if no image provided
    const avatarContent = testimonial.avatar 
        ? `<img src="${testimonial.avatar}" alt="${testimonial.name}">`
        : testimonial.name.split(' ').map(n => n[0]).join('').substring(0, 2);
    
    // Generate star rating (filled and empty stars)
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

// ===== INITIALIZE SEAMLESS INFINITE SCROLL =====
document.addEventListener('DOMContentLoaded', function() {
    const wrapper = document.querySelector('.testimonials-marquee-wrapper');
    
    if (!wrapper || testimonialsData.length === 0) {
        console.warn('⚠️ Testimonials wrapper not found or no testimonials data');
        return;
    }
    
    // Create the single scrolling row
    const row = document.createElement('div');
    row.className = 'testimonials-marquee-row';
    
    // Generate HTML for all testimonials
    const allTestimonialsHTML = testimonialsData.map(generateTestimonialCard).join('');
    
    /**
     * THE KEY TO SEAMLESS SCROLLING:
     * We duplicate the entire content so we have TWO identical sets
     * When the animation moves -50%, it looks exactly like the start (0%)
     * This creates a perfect seamless loop with no visible restart
     */
    row.innerHTML = allTestimonialsHTML + allTestimonialsHTML;
    
    // Append to wrapper
    wrapper.appendChild(row);
    
    console.log('✅ Seamless infinite testimonials carousel initialized!');
});

// ===== PAUSE ON HOVER =====
// No additional JavaScript needed - CSS handles this with :hover on container
// But we keep this for better browser compatibility

document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.testimonials-marquee-container');
    const rows = document.querySelectorAll('.testimonials-marquee-row');
    
    if (!container || rows.length === 0) return;
    
    // Pause animation when hovering anywhere in the container
    container.addEventListener('mouseenter', function() {
        rows.forEach(row => {
            row.style.animationPlayState = 'paused';
        });
    });
    
    // Resume animation when mouse leaves
    container.addEventListener('mouseleave', function() {
        rows.forEach(row => {
            row.style.animationPlayState = 'running';
        });
    });
});

console.log('✅ Testimonials script loaded successfully!');
