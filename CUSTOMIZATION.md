# 🎨 Customization Guide

## Complete Guide to Personalizing Your Portfolio

---

## 🔧 Basic Customization

### 1. Personal Information

**Location**: `index.html`

```html
<!-- Hero Section -->
<h1 class="hero-name">Your Full Name</h1>
<p class="hero-description">
    Your Title | Your Skills | Your Expertise
</p>

<!-- Contact Section -->
<a href="mailto:your-email@example.com">your-email@example.com</a>
```

### 2. Social Media Links

**Location**: `index.html` - Contact Section

```html
<a href="https://github.com/yourusername" target="_blank">
    <i class="fab fa-github"></i>
</a>
<a href="https://linkedin.com/in/yourusername" target="_blank">
    <i class="fab fa-linkedin"></i>
</a>
<!-- Add more social links -->
```

### 3. Stats Counters

**Location**: `index.html` - Hero Section

```html
<span class="stat-number" data-target="25">0</span>
<span class="stat-label">Projects Completed</span>
<!-- Change data-target to your actual numbers -->
```

---

## 🎨 Visual Customization

### Color Scheme

**Location**: `css/main.css`

```css
:root {
    /* Primary Brand Color */
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --primary-light: #818cf8;
    
    /* Secondary Accent Color */
    --secondary-color: #ec4899;
    
    /* Additional Accent */
    --accent-color: #14b8a6;
}
```

**Color Palette Examples:**

```css
/* Blue Professional */
--primary-color: #2563eb;
--secondary-color: #7c3aed;
--accent-color: #06b6d4;

/* Green Tech */
--primary-color: #10b981;
--secondary-color: #8b5cf6;
--accent-color: #f59e0b;

/* Red Creative */
--primary-color: #ef4444;
--secondary-color: #ec4899;
--accent-color: #f97316;

/* Purple Modern */
--primary-color: #8b5cf6;
--secondary-color: #ec4899;
--accent-color: #06b6d4;
```

### Typography

**Location**: `index.html` (Google Fonts) and `css/main.css`

```html
<!-- Add in <head> -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700&family=Montserrat:wght@400;600;700&display=swap" rel="stylesheet">
```

```css
/* Update in CSS */
:root {
    --font-primary: 'Poppins', sans-serif;
    --font-display: 'Montserrat', sans-serif;
}
```

**Font Recommendations:**
- **Modern**: Inter + Space Grotesk (current)
- **Professional**: Roboto + Montserrat
- **Creative**: Poppins + Playfair Display
- **Tech**: IBM Plex Sans + JetBrains Mono
- **Elegant**: Lato + Merriweather

### Border Radius

**Location**: `css/main.css`

```css
:root {
    --radius-sm: 8px;   /* Small elements */
    --radius-md: 12px;  /* Medium elements */
    --radius-lg: 16px;  /* Large cards */
    --radius-xl: 24px;  /* Extra large */
}

/* For sharper look, reduce values */
/* For softer look, increase values */
```

---

## 📱 Content Customization

### Projects

**Location**: `js/projects.js`

```javascript
const projects = [
    {
        id: 1,
        title: 'Project Name',
        category: 'web', // 'web', 'mobile', 'ai', 'devops'
        description: 'One-line description for card',
        longDescription: 'Detailed description for modal (2-3 sentences)',
        tech: ['React', 'Node.js', 'MongoDB', 'AWS'],
        image: 'https://images.unsplash.com/photo-xxx',
        github: 'https://github.com/user/repo',
        demo: 'https://demo-url.com', // or '#' if no demo
        role: 'Full-Stack Developer',
        duration: '3 months'
    }
];
```

**Image Sources:**
- Unsplash (free): `https://images.unsplash.com/photo-ID?w=800&h=600&fit=crop`
- Your own images: Upload and use relative paths
- Placeholder: `https://via.placeholder.com/800x600`

**Adding New Category:**

1. Add category button in `index.html`:
```html
<button class="filter-btn" data-filter="newcategory">New Category</button>
```

2. Add projects with `category: 'newcategory'`

3. Update category name function in `js/projects.js`:
```javascript
function getCategoryName(category) {
    const names = {
        web: 'Web Development',
        mobile: 'Mobile App',
        ai: 'AI/ML',
        devops: 'DevOps',
        newcategory: 'Your New Category'
    };
    return names[category] || category;
}
```

### Skills

**Location**: `js/skills.js`

```javascript
const skills = [
    {
        name: 'Skill Name',
        icon: 'fab fa-icon-name', // Font Awesome class
        level: 85, // 0-100
        description: 'Brief description or use case'
    }
];
```

**Font Awesome Icons:**
- Find icons at: https://fontawesome.com/icons
- Free icons: Use `fab` (brands) or `fas` (solid)
- Examples:
  - `fab fa-react` - React
  - `fab fa-python` - Python
  - `fas fa-database` - Database
  - `fas fa-brain` - AI/ML
  - `fas fa-mobile-alt` - Mobile

**Skill Levels Guide:**
- 90-100: Expert/Mastery
- 75-89: Advanced
- 60-74: Intermediate
- 40-59: Basic
- 0-39: Beginner

### Timeline

**Location**: `js/timeline.js`

```javascript
const timelineData = [
    {
        date: '2023 - Present',
        title: 'Position Title',
        organization: 'Company/Institution Name',
        description: 'Brief description of role and achievements',
        icon: 'fa-briefcase' // Font Awesome icon (without fab/fas)
    }
];
```

**Timeline Icons:**
- `fa-graduation-cap` - Education
- `fa-briefcase` - Work experience
- `fa-code-branch` - Open source
- `fa-laptop-code` - Freelance
- `fa-chalkboard-teacher` - Teaching
- `fa-store` - Business
- `fa-certificate` - Certification

---

## ⚙️ Advanced Customization

### Hero Particles

**Location**: `js/hero.js`

```javascript
// Adjust particle count
const particlesCount = 1000; // Default 1000, reduce for performance

// Change particle color
const particleColor = 0x6366f1; // Hex color without #

// Particle size
const particlesMaterial = new THREE.PointsMaterial({
    size: 0.02, // Adjust size (0.01 - 0.05)
    opacity: 0.8 // Adjust opacity (0.0 - 1.0)
});
```

### 3D Objects

**Location**: `js/hero.js`

```javascript
// Change number of floating objects
const geometries = [
    new THREE.TorusGeometry(0.3, 0.1, 16, 100),
    new THREE.OctahedronGeometry(0.3),
    // Add or remove geometries
    new THREE.SphereGeometry(0.3, 32, 32), // Add sphere
    new THREE.DodecahedronGeometry(0.3) // Add dodecahedron
];

// Adjust rotation speed
mesh.userData = {
    rotationSpeed: (Math.random() - 0.5) * 0.02 // Adjust multiplier
};
```

### Typing Effect

**Location**: `js/main.js`

```javascript
const phrases = [
    'amazing web apps',
    'mobile applications',
    'AI solutions',
    // Add your own phrases
    'custom phrase here'
];
```

### Animation Speed

**Location**: `css/animations.css`

```css
/* Adjust animation duration */
@keyframes fadeInUp {
    /* ... */
}

/* Change in element usage */
.slide-in-up {
    animation: slideInUp 0.8s ease forwards; /* Change 0.8s */
}
```

### Loading Screen

**Location**: `js/main.js`

```javascript
function initLoader() {
    const loader = document.querySelector('.loader-wrapper');
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 2000); // Change delay (milliseconds)
}
```

### Custom Cursor

**Location**: `css/main.css`

```css
.custom-cursor {
    width: 40px; /* Adjust size */
    height: 40px;
    border: 2px solid var(--primary-color);
    /* Customize style */
}
```

Disable custom cursor:
```css
.custom-cursor,
.custom-cursor-dot {
    display: none !important;
}
```

### Map Customization

**Location**: `js/contact.js`

```javascript
// Change location
const yourCoords = [latitude, longitude];
// Example: [40.7128, -74.0060] for New York

// Change zoom level
const map = L.map('map', {
    zoom: 12 // Adjust zoom (1-18)
});

// Change map style
const tileLayer = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'; // Standard
// or
const tileLayer = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'; // Dark
```

---

## 🎭 Layout Customization

### Section Spacing

**Location**: `css/main.css`

```css
:root {
    --section-padding: 100px; /* Adjust vertical spacing */
}

/* For tighter layout */
--section-padding: 60px;

/* For more spacious layout */
--section-padding: 150px;
```

### Container Width

**Location**: `css/main.css`

```css
:root {
    --container-width: 1200px; /* Max content width */
}

/* Narrower layout */
--container-width: 1000px;

/* Wider layout */
--container-width: 1400px;
```

### Grid Layout

**Location**: `css/main.css`

```css
/* Projects grid */
.projects-grid {
    grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
    /* Change 350px for wider/narrower cards */
}

/* Skills grid */
.skills-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    /* Change 280px for different card sizes */
}
```

---

## 🎨 Theme Variations

### Create Custom Theme

**Location**: `css/main.css`

```css
/* Add custom theme */
[data-theme="custom"] {
    --bg-color: #your-bg;
    --text-primary: #your-text;
    --primary-color: #your-primary;
    /* ... all variables */
}
```

Add theme toggle option:
```javascript
// In js/main.js
const themes = ['light', 'dark', 'custom'];
let currentIndex = 0;

themeToggle.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % themes.length;
    html.setAttribute('data-theme', themes[currentIndex]);
});
```

---

## 📐 Responsive Breakpoints

**Location**: `css/main.css`

```css
/* Current breakpoints */
@media (max-width: 968px) { /* Tablet */ }
@media (max-width: 640px) { /* Mobile */ }

/* Add custom breakpoint */
@media (max-width: 1200px) { /* Large tablet */ }
```

---

## 🔧 Performance Tuning

### Reduce Animations

**Location**: `css/animations.css`

```css
/* Disable specific animations */
.fade-in,
.slide-in-up {
    animation: none;
    opacity: 1;
    transform: none;
}
```

### Optimize Particles

**Location**: `js/hero.js`

```javascript
// Reduce for better performance
const particlesCount = 500; // Instead of 1000
```

### Lazy Load Images

Already implemented for project images!

---

## 🎯 Call-to-Action Customization

**Location**: `index.html`

```html
<!-- Modify button text and links -->
<a href="#projects" class="btn btn-primary">
    <span>Your Custom Text</span>
    <i class="fas fa-your-icon"></i>
</a>
```

---

## 📝 Form Customization

**Location**: `index.html` & `js/contact.js`

Add fields:
```html
<div class="form-group">
    <label for="phone">Phone Number</label>
    <input type="tel" id="phone" name="phone">
    <span class="form-error"></span>
</div>
```

Add validation:
```javascript
function validatePhone() {
    const value = phoneInput.value.trim();
    const phoneRegex = /^\+?[\d\s-()]+$/;
    // Add validation logic
}
```

---

## 🌟 Additional Features

### Add Blog Section

1. Create `blog.html`
2. Add navigation link
3. Style in CSS
4. Add blog posts data

### Add Testimonials

```html
<section id="testimonials" class="testimonials-section">
    <!-- Add testimonial cards -->
</section>
```

### Add Certificates

```javascript
// Create certificates.js
const certificates = [
    {
        name: 'Certificate Name',
        issuer: 'Issuing Organization',
        date: '2023',
        image: 'cert-image-url',
        link: 'verify-link'
    }
];
```

---

## 🎬 Animation Customization

### Create Custom Animation

**Location**: `css/animations.css`

```css
@keyframes yourAnimation {
    0% {
        /* Starting state */
    }
    100% {
        /* Ending state */
    }
}

.your-element {
    animation: yourAnimation 1s ease forwards;
}
```

---

## 💡 Pro Tips

1. **Test Changes**: Test after each major change
2. **Backup**: Keep original files as backup
3. **Version Control**: Use Git to track changes
4. **Browser DevTools**: Use F12 to test CSS changes live
5. **Mobile First**: Always test on mobile devices
6. **Performance**: Use Lighthouse to check performance
7. **Accessibility**: Test with screen readers
8. **SEO**: Update meta tags for each change

---

## 🔍 Resources

- [Font Awesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com/)
- [Unsplash Images](https://unsplash.com/)
- [CSS Gradient Generator](https://cssgradient.io/)
- [Color Palette Generator](https://coolors.co/)
- [Three.js Documentation](https://threejs.org/docs/)

---

**Happy Customizing! 🎨**
