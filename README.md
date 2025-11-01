# 🚚 Masarat Aldira Website - Complete Project

## 📦 What's Included

This is a complete, production-ready website for **Masarat Aldira** delivery and logistics company, featuring a beautiful **Customer Testimonials Carousel Section**.

---

## ✨ New Feature: Customer Testimonials

### What You Got

A professional, **infinite-scrolling testimonials carousel** inspired by Laracasts.com:

- ✅ **Automatic horizontal scrolling** in two rows (opposite directions)
- ✅ **Pause on hover** - stops scrolling when mouse hovers over any testimonial
- ✅ **Fully responsive** - works on mobile, tablet, and desktop
- ✅ **Dark mode support** - adapts to light/dark themes
- ✅ **RTL support** - perfect for Arabic content
- ✅ **Easy to customize** - simple JavaScript array for all testimonials

### Location on Website

The testimonials section appears on the **home page (index.html)**, positioned just **before the footer**.

---

## 📂 Project Structure

```
masarat-aldira/
│
├── index.html                    # Main homepage (WITH TESTIMONIALS)
├── about.html                    # About us page
├── contact.html                  # Contact page
├── gallery.html                  # Gallery page
│
├── css/
│   ├── style.css                 # Main styles
│   ├── testimonials.css          # ⭐ NEW: Testimonials styles
│   ├── about.css                 # About page styles
│   ├── contact.css               # Contact page styles
│   ├── gallery.css               # Gallery page styles
│   ├── hero-animations.css       # Hero animations
│   └── language-switcher.css     # Language switcher
│
├── js/
│   ├── main.js                   # Main JavaScript
│   ├── testimonials.js           # ⭐ NEW: Testimonials logic & data
│   ├── translations-enhanced.js  # Language translations
│   ├── about.js                  # About page scripts
│   ├── contact.js                # Contact page scripts
│   └── gallery.js                # Gallery page scripts
│
├── images/                       # Image assets folder
│
├── TESTIMONIALS_GUIDE.md         # ⭐ English guide for testimonials
├── دليل_آراء_العملاء.md          # ⭐ Arabic guide for testimonials
└── README.md                     # This file
```

---

## 🚀 Quick Start

### 1. Upload Files to Your Server

Upload all files and folders to your web hosting server while **maintaining the folder structure**.

### 2. Open in Browser

Navigate to: `https://your-domain.com/index.html`

### 3. Customize Testimonials

Open `js/testimonials.js` and edit the `testimonialsData` array.

---

## 📝 How to Edit Testimonials

### Quick Steps:

1. Open: `js/testimonials.js`
2. Find: `const testimonialsData = [...]`
3. Edit/Add/Remove testimonial objects
4. Save and refresh your website

### Example - Adding a New Testimonial:

```javascript
{
    text: "خدمة ممتازة، أنصح بها!",
    name: "سارة أحمد",
    role: "صاحبة مشروع",
    avatar: "",  // Leave empty for initials
    rating: 5    // 1-5 stars
},
```

**📖 For detailed instructions, read:**
- **English**: `TESTIMONIALS_GUIDE.md`
- **Arabic**: `دليل_آراء_العملاء.md`

---

## 🎨 Customization

### Change Scrolling Speed

Edit `css/testimonials.css`:

```css
.testimonials-marquee-row {
    animation: scroll-left 40s linear infinite; /* Change 40s */
}
```

### Change Colors

All colors use CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #1e3a8a;
    --secondary-color: #10b981;
    --accent-color: #f59e0b;
}
```

---

## 📱 Features

### Main Website Features:
- ✅ Fully responsive design
- ✅ Dark/Light mode toggle
- ✅ Arabic/English language switcher
- ✅ Smooth page transitions
- ✅ Animated sections (AOS)
- ✅ Registration modal
- ✅ Contact form with email functionality
- ✅ Image gallery with lightbox
- ✅ Partner logos section
- ✅ Branch locations
- ✅ Statistics counters

### New Testimonials Features:
- ✅ Infinite horizontal scrolling
- ✅ Pause on hover
- ✅ Auto-generated initials for avatars
- ✅ Star ratings (1-5)
- ✅ Two-row layout with opposite scrolling directions
- ✅ Fade edges effect
- ✅ Dark mode support
- ✅ Fully responsive

---

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📦 Dependencies

All dependencies are loaded via CDN (no installation required):

- **Font Awesome** 6.4.0 - Icons
- **AOS** 2.3.1 - Scroll animations
- **Google Fonts** - Cairo font (Arabic support)

---

## 🎯 Key Files for Testimonials

| File | Purpose | Edit? |
|------|---------|-------|
| `js/testimonials.js` | Contains all testimonial data | ✅ **YES - Main file to edit** |
| `css/testimonials.css` | Styles and animations | ⚠️ Optional (for customization) |
| `index.html` | Contains testimonials section | ❌ No need to edit |

---

## 💡 Tips

### Best Practices for Testimonials:
1. Keep feedback text **concise** (2-4 sentences)
2. Use **real customer names** for authenticity
3. Add **6-12 testimonials** for best visual effect
4. Mix different **customer types** (businesses, individuals)
5. Use **5-star ratings** for most testimonials

### Performance Tips:
- Optimize images (use WebP format when possible)
- Enable GZIP compression on your server
- Use browser caching
- Minify CSS/JS files for production

---

## 🐛 Troubleshooting

### Testimonials not showing?
- Check browser console for errors (F12)
- Verify `js/testimonials.js` is loaded
- Check for syntax errors (missing commas)

### Scrolling not working?
- Ensure you have at least 6 testimonials
- Clear browser cache (Ctrl+F5)

### Layout broken on mobile?
- Check that `css/testimonials.css` is loaded
- Test in Chrome mobile emulator (F12 → Device toolbar)

---

## 📞 Support

For questions or issues:
1. Check the detailed guides:
   - `TESTIMONIALS_GUIDE.md` (English)
   - `دليل_آراء_العملاء.md` (Arabic)
2. Review browser console for errors
3. Test in different browsers

---

## 📄 License

This is a custom-built website for Masarat Aldira company.

---

## 🎉 Credits

- **Design & Development**: Custom built
- **Inspiration**: Laracasts.com testimonials section
- **Icons**: Font Awesome
- **Animations**: AOS (Animate On Scroll)

---

## 🚀 Deployment Checklist

Before going live:

- [ ] Edit testimonials in `js/testimonials.js`
- [ ] Replace placeholder images in `images/` folder
- [ ] Update contact information (phone, email, address)
- [ ] Test on mobile devices
- [ ] Test in different browsers
- [ ] Check dark mode works correctly
- [ ] Verify contact form email functionality
- [ ] Test language switcher (Arabic/English)
- [ ] Check all links work
- [ ] Optimize images for web
- [ ] Enable HTTPS on your domain

---

**✨ Your website is ready to go live! ✨**

**Good luck! 🚀**
