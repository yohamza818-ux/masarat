# 📝 Customer Feedback Section - Complete Guide

## 🎯 Overview

This guide explains how to **add, edit, or remove** customer testimonials from your website's feedback carousel section.

---

## 📍 What You Got

A beautiful **infinite scrolling testimonials carousel** inspired by Laracasts.com, featuring:

✅ **Automatic horizontal scrolling** in two rows (left and right directions)  
✅ **Pause on hover** - animation stops when you hover over any testimonial  
✅ **Fully responsive** - works perfectly on mobile, tablet, and desktop  
✅ **Dark mode support** - automatically adapts to your site's theme  
✅ **RTL support** - designed for Arabic and right-to-left languages  
✅ **Easy customization** - add/edit/remove testimonials with simple code

---

## 📂 Files You Need to Know

### 1. **HTML File** (where the section appears)
- **File**: `index.html`
- **Location**: Lines 330-345 (before footer)
- Contains the testimonials section structure

### 2. **CSS File** (how it looks)
- **File**: `css/testimonials.css`
- Contains all styling and animations

### 3. **JavaScript File** (the data and logic)
- **File**: `js/testimonials.js`
- **THIS IS THE MAIN FILE YOU'LL EDIT**
- Contains all testimonial data and carousel functionality

---

## 🔧 How to Add, Edit, or Remove Testimonials

### Step 1: Open the JavaScript File

Navigate to: **`js/testimonials.js`**

### Step 2: Find the Data Array

Look for this section (around line 37):

```javascript
// ===== TESTIMONIALS DATA - EDIT HERE =====
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة! توصيل احترافي وفريق متعاون. أنصح بالتعامل معهم بشدة.",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "",
        rating: 5
    },
    // ... more testimonials
];
```

---

## ✏️ TO ADD A NEW TESTIMONIAL

Copy this template and paste it inside the `testimonialsData` array:

```javascript
{
    text: "Your customer's feedback text goes here",
    name: "Customer Name",
    role: "Customer's Job Title or Role",
    avatar: "", // Leave empty for auto-generated initials, OR add image URL
    rating: 5  // Number from 1 to 5 stars
},
```

### Example - Adding a new testimonial:

```javascript
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة!",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "",
        rating: 5
    },
    // ⬇️ NEW TESTIMONIAL ADDED HERE
    {
        text: "أفضل شركة توصيل في الرياض، دائماً موثوقين!",
        name: "منى السالم",
        role: "صاحبة مشروع ناشئ",
        avatar: "",
        rating: 5
    },
    // Continue with other testimonials...
];
```

**Important**: Don't forget the **comma** after each testimonial object!

---

## 🗑️ TO REMOVE A TESTIMONIAL

Simply **delete the entire object** including its curly braces `{ }` and the comma after it.

### Example - Removing a testimonial:

**BEFORE:**
```javascript
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة!",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "",
        rating: 5
    },
    {  // ⬅️ THIS ONE WILL BE REMOVED
        text: "شركة موثوقة جداً",
        name: "فاطمة السلمان",
        role: "مديرة مطعم",
        avatar: "",
        rating: 5
    },
    {
        text: "مناديب محترفين",
        name: "خالد الدوسري",
        role: "صاحب محل تجاري",
        avatar: "",
        rating: 5
    }
];
```

**AFTER:**
```javascript
const testimonialsData = [
    {
        text: "خدمة ممتازة وسريعة!",
        name: "أحمد العتيبي",
        role: "صاحب متجر إلكتروني",
        avatar: "",
        rating: 5
    },
    // ✅ Testimonial removed!
    {
        text: "مناديب محترفين",
        name: "خالد الدوسري",
        role: "صاحب محل تجاري",
        avatar: "",
        rating: 5
    }
];
```

---

## ✏️ TO EDIT A TESTIMONIAL

Find the testimonial you want to edit and change its values:

### Example - Changing customer name and feedback:

**BEFORE:**
```javascript
{
    text: "خدمة ممتازة وسريعة!",
    name: "أحمد العتيبي",
    role: "صاحب متجر إلكتروني",
    avatar: "",
    rating: 5
}
```

**AFTER:**
```javascript
{
    text: "توصيل سريع جداً، شكراً لكم!",  // ✅ Changed text
    name: "محمد الأحمد",  // ✅ Changed name
    role: "مدير مبيعات",  // ✅ Changed role
    avatar: "",
    rating: 5
}
```

---

## 🖼️ Adding Customer Photos (Avatars)

By default, testimonials show **initials** (first letters of customer names) as avatars.

### To add a real photo:

1. **Upload the customer's photo** to your `images` folder
2. **Set the avatar path** in the testimonial data:

```javascript
{
    text: "خدمة ممتازة!",
    name: "سارة القحطاني",
    role: "صاحبة مشروع",
    avatar: "images/customers/sarah.jpg",  // ✅ Add photo path here
    rating: 5
}
```

**OR use an external URL:**

```javascript
avatar: "https://example.com/customer-photo.jpg"
```

---

## ⭐ Changing Star Ratings

The `rating` field accepts numbers from **1 to 5**:

```javascript
rating: 5  // ⭐⭐⭐⭐⭐ (5 stars)
rating: 4  // ⭐⭐⭐⭐☆ (4 stars)
rating: 3  // ⭐⭐⭐☆☆ (3 stars)
```

---

## 💡 Best Practices

### ✅ DO:
- Keep testimonials **short and concise** (2-4 sentences)
- Use **real customer feedback** for authenticity
- Add **at least 6-8 testimonials** for a good visual effect
- Mix **different types of customers** (business owners, individuals, etc.)

### ❌ DON'T:
- Don't forget the **commas** between testimonial objects
- Don't use **very long text** (it breaks the card layout)
- Don't leave the array **completely empty**
- Don't forget to **save the file** after editing

---

## 🎨 Customization Options

### Change Scrolling Speed

In `css/testimonials.css`, find these lines:

```css
.testimonials-marquee-row {
    animation: scroll-left 40s linear infinite;  /* ⬅️ Change 40s to adjust speed */
}

.testimonials-marquee-row:nth-child(even) {
    animation: scroll-right 45s linear infinite;  /* ⬅️ Change 45s */
}
```

- **Higher number** = slower scrolling
- **Lower number** = faster scrolling

### Change Card Colors

In `css/testimonials.css`:

```css
.testimonial-card {
    background: var(--card-bg);  /* Change card background */
    border-radius: 20px;  /* Change corner roundness */
}
```

---

## 🔍 Testing Your Changes

1. **Save the file** after editing
2. **Refresh your website** in the browser
3. **Check that:**
   - All testimonials appear correctly
   - Scrolling works smoothly
   - Hover effect pauses the animation
   - Cards look good on mobile

---

## 🐛 Troubleshooting

### Problem: Testimonials don't appear

**Solution**: Check your browser's console for errors:
- Press `F12` (Windows) or `Cmd+Option+I` (Mac)
- Look for JavaScript errors
- Common issue: Missing comma between testimonials

### Problem: Scrolling doesn't work

**Solution**: 
- Make sure `js/testimonials.js` is loaded in your HTML
- Check that you have at least 6 testimonials

### Problem: Layout looks broken

**Solution**:
- Check that `css/testimonials.css` is loaded
- Clear your browser cache (`Ctrl+F5` or `Cmd+Shift+R`)

---

## 📋 Quick Reference Example

Here's a complete, working testimonial entry:

```javascript
{
    text: "شركة رائعة، التوصيل دائماً في الوقت المحدد والكباتن محترمين جداً. أنصح بشدة!",
    name: "عبدالله السعيد",
    role: "مدير مطعم",
    avatar: "",  // Leave empty for initials, or add "images/customer.jpg"
    rating: 5  // 1-5 stars
},
```

---

## 📞 Need Help?

If you encounter any issues:
1. Check this guide first
2. Verify your code syntax (commas, brackets, quotes)
3. Test in different browsers
4. Clear browser cache and try again

---

## ✅ Checklist Before Going Live

- [ ] All testimonials have correct customer names
- [ ] Text is grammatically correct
- [ ] No JavaScript errors in console
- [ ] Carousel scrolls smoothly
- [ ] Hover effect works properly
- [ ] Mobile view looks good
- [ ] Dark mode works correctly

---

**🎉 That's it! You now know how to fully manage the customer feedback section.**

**Good luck with your website! 🚀**
