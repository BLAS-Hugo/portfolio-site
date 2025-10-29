# Hugo Blas - Flutter Developer Portfolio

A professional, responsive portfolio website for Hugo Blas, a Flutter mobile developer specializing in cross-platform application development.

## 🌟 Features

- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- **Modern UI**: Clean, professional design with accessible color palette
- **Performance Optimized**: Under 1MB bundle size with optimized loading
- **Accessibility**: WCAG 2.1 AA compliant with keyboard navigation support
- **SEO Ready**: Semantic HTML5 markup with proper meta tags
- **Contact Form**: Client-side validation with backend integration ready

## 🚀 Quick Start

### Prerequisites

- A modern web browser
- A web server (for development, can use Python, Node.js, or any local server)

### Local Development

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd portfolio-site
   ```

2. **Serve the files locally**

   **Option A: Using Python 3**
   ```bash
   python -m http.server 8000
   ```

   **Option B: Using Node.js (if you have live-server installed)**
   ```bash
   npx live-server
   ```

   **Option C: Using VS Code Live Server extension**
   - Install the "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

3. **Open in browser**
   Navigate to `http://localhost:8000` (or the port shown in your terminal)

## 📁 Project Structure

```
portfolio-site/
├── index.html              # Main HTML file
├── css/
│   └── style.css           # All styles (mobile-first responsive)
├── js/
│   └── main.js             # Interactive functionality
├── images/
│   └── .gitkeep           # Placeholder for images
├── README.md              # This file
├── .gitignore             # Git ignore rules
├── RESUME.md              # Source content (ignored by git)
├── PROMPT.md              # Project specifications (ignored by git)
└── SPECIFICATIONS.md      # Detailed requirements (ignored by git)
```

## 🎨 Customization

### Colors

The color palette is defined in CSS custom properties in `css/style.css`:

```css
:root {
  --bg-light: #F4F4F4;        /* Light gray background */
  --primary-dark: #2E2E2E;    /* Charcoal - main text */
  --accent-blue: #4A90E2;     /* Muted blue - links and CTAs */
  --highlight-gold: #BFA181;  /* Muted gold - highlights */
  --white: #FFFFFF;           /* Pure white for cards */
  --text-secondary: #666666;  /* Secondary text */
  --border-color: #E0E0E0;    /* Borders and dividers */
}
```

### Content Updates

1. **Personal Information**: Update contact details in the HTML:
   - Email address
   - Phone number
   - LinkedIn profile URL
   - Location

2. **Professional Photo**: Add your photo to the `images/` folder and update the hero section:
   ```html
   <div class="hero__photo">
       <img src="images/your-photo.jpg" alt="Hugo Blas professional photo">
   </div>
   ```

3. **Projects**: When you have projects to showcase, replace the "coming soon" section with:
   ```html
   <div class="projects__grid">
       <!-- Add project cards here -->
   </div>
   ```

### Adding Projects

When ready to add projects, use this template for each project card:

```html
<div class="project-card">
    <div class="project-card__image">
        <img src="images/project-screenshot.jpg" alt="Project name screenshot">
    </div>
    <div class="project-card__content">
        <h3 class="project-card__title">Project Name</h3>
        <p class="project-card__description">Brief description focusing on business value</p>
        <div class="project-card__tech">Flutter • Firebase • REST API</div>
        <div class="project-card__links">
            <a href="#" class="btn btn--primary">View Details</a>
            <a href="#" class="btn btn--secondary">GitHub</a>
        </div>
    </div>
</div>
```

## 📧 Contact Form Setup

The contact form includes client-side validation but requires a backend service for actual email delivery. Here are recommended options:

### Option 1: Formspree (Recommended)

1. Sign up at [formspree.io](https://formspree.io/)
2. Create a new form and get your form endpoint
3. Update the form action in `index.html`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" class="contact__form">
   ```

### Option 2: Netlify Forms

1. Deploy to Netlify
2. Add `netlify` attribute to your form:
   ```html
   <form netlify class="contact__form">
   ```

### Option 3: EmailJS

1. Sign up at [emailjs.com](https://www.emailjs.com/)
2. Follow their JavaScript integration guide
3. Update the form submission handler in `js/main.js`

### Option 4: Custom Backend

Create a backend API endpoint to handle form submissions and integrate it with your preferred email service.

## 🌐 Deployment

### OVH Hosting

1. **Prepare files**
   ```bash
   # Create a deployment folder with only necessary files
   mkdir deploy
   cp index.html deploy/
   cp -r css deploy/
   cp -r js deploy/
   cp -r images deploy/
   ```

2. **Upload via FTP/SFTP**
   - Use an FTP client like FileZilla
   - Connect to your OVH hosting account
   - Upload all files to the `www` or `public_html` directory

3. **Verify deployment**
   - Visit your domain
   - Test all functionality including mobile responsiveness
   - Check contact form (if backend is configured)

### GitHub Pages

1. **Create GitHub repository**
2. **Push your code**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/portfolio.git
   git push -u origin main
   ```
3. **Enable GitHub Pages** in repository settings
4. **Access via** `https://yourusername.github.io/portfolio`

### Netlify

1. **Connect your Git repository**
2. **Build settings**: Leave empty (static site)
3. **Publish directory**: `/` (root)
4. **Deploy**: Automatic deployment on git push

## 📱 Browser Support

- **Modern browsers**: Chrome, Firefox, Safari, Edge (latest 2 versions)
- **Mobile browsers**: iOS Safari, Chrome Mobile, Samsung Internet
- **Accessibility**: Screen readers, keyboard navigation
- **Progressive enhancement**: Core functionality works without JavaScript

## 🔧 Technical Specifications

- **HTML5**: Semantic markup with proper accessibility attributes
- **CSS3**: Custom properties, Grid, Flexbox, mobile-first responsive design
- **JavaScript**: Vanilla JS with progressive enhancement
- **Performance**: Optimized for fast loading and smooth interactions
- **SEO**: Structured data ready, semantic HTML, proper meta tags

## 📋 Maintenance

### Regular Updates

- **Content**: Update projects, skills, and experience as they grow
- **Dependencies**: Keep any external libraries updated (currently none)
- **Performance**: Monitor loading times and optimize images
- **Security**: Ensure contact form backend is secure

### Content Management

- Update project showcases regularly
- Add new skills and technologies as you learn them
- Keep the "Currently Learning" section fresh
- Update contact information as needed

## 🐛 Troubleshooting

### Common Issues

1. **Form not submitting**
   - Check if backend service is configured
   - Verify form action URL
   - Check browser console for JavaScript errors

2. **Images not loading**
   - Verify image file paths
   - Check file permissions on server
   - Ensure images are properly optimized

3. **Mobile menu not working**
   - Check JavaScript console for errors
   - Verify CSS classes are applied correctly

4. **Styling issues**
   - Clear browser cache
   - Check CSS file is loading correctly
   - Verify CSS custom properties support

### Performance Optimization

- Optimize images (WebP format recommended)
- Minify CSS and JavaScript for production
- Enable gzip compression on server
- Use CDN for better global performance

## 📄 License

This portfolio template is created for Hugo Blas. Feel free to use it as inspiration for your own portfolio, but please create your own unique design and content.

## 🤝 Support

For technical issues or questions about customization, refer to:
- [MDN Web Docs](https://developer.mozilla.org/) for HTML, CSS, JavaScript reference
- [Can I Use](https://caniuse.com/) for browser compatibility
- [WAVE](https://wave.webaim.org/) for accessibility testing

---

**Built with Flutter passion 💙**
