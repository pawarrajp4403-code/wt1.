# Web Tech Solutions - Premium Digital Agency Website

A world-class, ultra-premium digital agency website for **Web Tech Solutions** - a creative technology startup based in Kagal, Kolhapur, Maharashtra, India.

## 🌟 Features

- **Premium Dark Aesthetic** - Custom color palette with electric blue, neon blue, and violet accents
- **Glassmorphism Design** - Modern glass-morphism cards with animated gradients
- **Interactive Animations** - Framer Motion + GSAP powered animations throughout
- **3D Floating Elements** - Animated orbs, particles, and geometric shapes
- **Fully Responsive** - Mobile-first design for all device sizes
- **Accessible** - WCAG compliant with reduced motion support
- **SEO Optimized** - Complete meta tags, Open Graph, structured data
- **Performance Focused** - Optimized builds, code splitting, lazy loading

## 🚀 Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite 5
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11 + GSAP 3
- **Icons**: Lucide React
- **Forms**: EmailJS integration ready
- **Deployment**: Vercel/Netlify ready

## 📁 Project Structure

```
web-tech-solutions/
├── public/
│   ├── images/
│   │   ├── founders/
│   │   │   ├── suprit.svg (placeholder)
│   │   │   ├── raj.svg (placeholder)
│   │   │   └── gurudas.svg (placeholder)
│   │   └── portfolio/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Textarea.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Badge.tsx
│   │   ├── layout/       # Layout components
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   └── sections/     # Page sections
│   │       ├── Hero.tsx
│   │       ├── About.tsx
│   │       ├── Services.tsx
│   │       ├── Team.tsx
│   │       ├── Portfolio.tsx
│   │       ├── Process.tsx
│   │       ├── Features.tsx
│   │       └── Contact.tsx
│   ├── data/
│   │   └── siteConfig.ts # All site content & configuration
│   ├── hooks/
│   │   └── useScroll.ts  # Custom scroll/intersection hooks
│   ├── utils/
│   │   └── helpers.ts    # Utility functions
│   ├── styles/
│   │   └── globals.css   # Global styles + Tailwind
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
└── postcss.config.js
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Install Dependencies
```bash
cd web-tech-solutions
npm install
```

### Development Server
```bash
npm run dev
```
Opens at `http://localhost:5173`

### Production Build
```bash
npm run build
```
Outputs to `dist/` folder

### Preview Production Build
```bash
npm run preview
```

## ⚙️ Configuration

### Site Configuration
Edit `src/data/siteConfig.ts` to customize:
- Company name, tagline, description
- Contact information (phone, email, WhatsApp)
- Founder details
- Services offered
- Portfolio projects
- Process steps
- Features
- SEO metadata
- Social media links

### Founder Photos
Replace placeholder images in `public/images/founders/`:
- `suprit.jpg` - Suprit Jirage photo
- `raj.jpg` - Raj Pawar photo
- `gurudas.jpg` - Gurudas Lohar photo

**Recommended**: 400x400px, JPG/WebP format

### Portfolio Images
Add project images to `public/images/portfolio/`:
- `project-1.jpg` through `project-6.jpg`
- **Recommended**: 800x600px, 4:3 aspect ratio

### EmailJS Setup (Contact Form)
1. Create account at [EmailJS](https://www.emailjs.com/)
2. Create email service and template
3. Update `src/components/sections/Contact.tsx`:
   ```typescript
   import emailjs from '@emailjs/browser'
   
   // In handleSubmit:
   await emailjs.send(
     'YOUR_SERVICE_ID',
     'YOUR_TEMPLATE_ID',
     formData,
     'YOUR_PUBLIC_KEY'
   )
   ```

### Google Maps Embed
Update the map placeholder in `src/components/sections/Contact.tsx`:
```html
<iframe
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3...Kagal,Kolhapur,Maharashtra..."
  width="100%"
  height="100%"
  style={{ border: 0 }}
  allowFullScreen
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>
```

## 🎨 Design System

### Color Palette
```css
--primary: #050816        /* Main background */
--primary-light: #0B1020  /* Secondary background */
--accent-blue: #2563EB    /* Electric blue */
--accent-neon: #38BDF8    /* Neon blue */
--accent-violet: #8B5CF6  /* Violet */
--text-white: #FFFFFF     /* Primary text */
--text-muted: #94A3B8     /* Muted text */
```

### Typography
- **Display**: Space Grotesk (headlines, numbers)
- **UI**: Sora (buttons, labels, UI text)
- **Body**: Inter (paragraphs, long-form text)

### Animations
- **Entrance**: Fade + slide up (staggered)
- **Hover**: Scale, glow, border transitions
- **Scroll**: IntersectionObserver reveals
- **Background**: Floating orbs, particle systems
- **Reduced Motion**: Fully respected

## 📱 Responsive Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px - 1280px
- **Large**: > 1280px

## ♿ Accessibility Features
- Semantic HTML5 elements
- ARIA labels and roles
- Keyboard navigation support
- Focus visible states
- Color contrast compliance
- Reduced motion support
- Alt text for all images
- Form validation with error announcements

## 🔍 SEO Features
- Dynamic meta tags per section
- Open Graph & Twitter cards
- JSON-LD structured data (WebSite, LocalBusiness)
- Sitemap.xml & robots.txt
- Semantic heading hierarchy
- Canonical URLs
- Local SEO metadata (geo tags)

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel --prod
```

### Netlify
```bash
npm run build
# Drag dist/ folder to Netlify dashboard
# Or connect Git repository for auto-deploy
```

### Environment Variables
Create `.env` file for production:
```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_GOOGLE_MAPS_API_KEY=your_maps_key
```

## 📝 Content Checklist Before Launch

- [ ] Replace all founder placeholder photos with real images
- [ ] Add real portfolio project images
- [ ] Update contact email to official business email
- [ ] Verify all phone numbers are correct
- [ ] Add real social media links
- [ ] Configure EmailJS for contact form
- [ ] Add Google Maps embed with actual location
- [ ] Update OG image (`/public/og-image.jpg`)
- [ ] Add Apple touch icon (`/public/apple-touch-icon.png`)
- [ ] Test contact form submission
- [ ] Verify WhatsApp links work
- [ ] Check all internal anchor links
- [ ] Test on mobile devices
- [ ] Validate HTML with W3C validator
- [ ] Run Lighthouse audit

## 🔧 Customization Guide

### Adding New Sections
1. Create component in `src/components/sections/`
2. Add data to `src/data/siteConfig.ts`
3. Import and add to `src/App.tsx`
4. Add navigation link in `src/data/siteConfig.ts`

### Modifying Animations
- Edit `tailwind.config.ts` for keyframes
- Modify Framer Motion variants in components
- Adjust GSAP timelines in `useScroll.ts` hooks

### Changing Color Scheme
Update `tailwind.config.ts` color palette and CSS variables in `globals.css`

## 📄 License

MIT License - Feel free to use for your own projects.

## 🤝 Support

For questions or customization help, contact:
- **Email**: info@webtechsolutions.in
- **WhatsApp**: +91 92700 24547
- **Location**: Kagal, Kolhapur, Maharashtra, India

---

**Built with passion by Web Tech Solutions** ✨