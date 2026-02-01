# SmartMatch Landing Page - Project Requirements

## Project Overview
Build a professional, conversion-focused landing page for SmartMatch - a healthcare app that bridges health gaps for sustainable healthcare access by connecting patients with medical specialists, clinical trials, and lab services based on their medical profile.

**Inspiration Reference**: https://embarkapp.netlify.app/

## Core Value Proposition
SmartMatch uses puzzle piece branding (pink & blue) to symbolize connecting patients with the right healthcare solutions. The tagline "Bridging Health Gaps for Sustainable Healthcare Access" should be prominently featured.

## Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Authentication**: Clerk (for future expansion)
- **Backend**: Supabase (for waitlist/contact forms)
- **Deployment**: Vercel

## Design System

### Brand Colors
```css
/* Primary Brand Colors */
--puzzle-pink: #E91E63
--puzzle-blue: #2196F3
--smart-black: #000000
--smart-white: #FFFFFF
--healthcare-light-blue: #B3E5FC
--neutral-gray: #E0E0E0
--dark-navy: #1A237E
```

### Typography
- **Headings**: Bold, modern sans-serif (e.g., "Space Grotesk", "Outfit", or "Plus Jakarta Sans")
- **Body**: Clean, readable (e.g., "Inter", "DM Sans")
- **Accent**: Consider a distinctive font for the logo/hero that conveys trust and innovation

### Visual Style
- Modern, clean, and trustworthy healthcare aesthetic
- Puzzle piece motifs integrated subtly throughout
- Light blue (#B3E5FC) as primary background with strategic use of white cards
- Professional medical imagery with stethoscope, healthcare providers
- Mobile-first responsive design

## Page Sections

### 1. Navigation Bar
**Requirements:**
- Sticky header with blur effect on scroll
- SmartMatch logo (SM with puzzle pieces) on the left
- Navigation links: Home, About Us, Contact, Pricing
- "Download Now" CTA button (primary action)
- "Get Started" secondary button
- Mobile hamburger menu with smooth slide-in animation
- Smooth scroll to sections

**Components to create:**
- `components/navigation/navbar.tsx`
- `components/navigation/mobile-menu.tsx`

### 2. Hero Section
**Requirements:**
- Large, bold headline: "SmartMatch"
- Subheading: "Bridging Health Gaps for Sustainable Healthcare Access"
- Two primary CTAs:
  - "Get Started" (dark button)
  - "Download Now" (light blue button)
- Hero image: iPhone mockup showing the SmartMatch app interface
- Background: Medical professional with stethoscope (blurred/overlay)
- Puzzle piece logo prominently displayed
- Animated elements:
  - Fade-in text with staggered timing
  - Floating/pulse animation on phone mockup
  - Subtle background parallax effect

**Components to create:**
- `components/sections/hero-section.tsx`

### 3. Features Section
**Title:** "How SmartMatch Works"

**Three Core Features:**
1. **Match with Specialists**
   - Icon: Handshake or connection symbol
   - Description: Connect with healthcare specialists in your area based on your medical profile
   - Visual: Grid of specialist cards (as shown in app screenshots)

2. **Access Clinical Trials**
   - Icon: Medical research/lab beaker
   - Description: Find and match with clinical trials that fit your medical profile
   - Visual: Trial categories listing

3. **Request Lab Tests**
   - Icon: Blood drop or test tube
   - Description: Easily request and track lab tests from your profile
   - Visual: Lab test interface

**Requirements:**
- Card-based layout with hover effects
- Icons with accent colors (pink/blue puzzle pieces)
- Subtle entrance animations on scroll
- "Learn More" links for each feature

**Components to create:**
- `components/sections/features-section.tsx`
- `components/ui/feature-card.tsx`

### 4. App Showcase Section
**Title:** "Your Health Journey, Simplified"

**Requirements:**
- Display actual app screenshots in iPhone frames
- Showcase key screens:
  - Welcome/Login screen
  - Profile with medical information
  - Specialist connection grid
  - Clinical trials matching
  - Lab request interface
- Interactive carousel or static grid layout
- Screen descriptions with key features highlighted
- Download badges (App Store, Google Play)

**Components to create:**
- `components/sections/app-showcase.tsx`
- `components/ui/phone-mockup.tsx`
- `components/ui/screenshot-carousel.tsx`

### 5. Benefits Section
**Title:** "Why Choose SmartMatch?"

**Benefits:**
- **Personalized Matching**: AI-powered matching based on blood type, genotype, and phenotype
- **Comprehensive Access**: Connect with specialists, trials, and labs in one platform
- **Sustainable Healthcare**: Bridging gaps in healthcare access for underserved communities
- **Secure & Private**: Your medical information is encrypted and protected
- **Easy to Use**: Simple interface designed for all age groups

**Requirements:**
- Alternating left-right layout with icons and descriptions
- Animated counters for statistics (if available):
  - "X+ Specialists Connected"
  - "X+ Clinical Trials Available"
  - "X+ Lab Tests Requested"
- Subtle reveal animations on scroll

**Components to create:**
- `components/sections/benefits-section.tsx`
- `components/ui/benefit-item.tsx`
- `components/ui/stat-counter.tsx`

### 6. Pricing Section
**Title:** "Choose Your Plan"

**Pricing Tiers:**
1. **Free**
   - Price: $0.00
   - Basic profile access
   - Limited specialist matches
   - View clinical trials
   - Basic lab requests

2. **Premium**
   - Price: $4.99/month
   - Unlimited specialist matches
   - Priority trial matching
   - Advanced lab analytics
   - Priority support

3. **Family Plan**
   - Price: 10% off per family member
   - All Premium features
   - Up to 5 family members
   - Shared medical history (optional)
   - Family health dashboard

**Requirements:**
- Card-based pricing table
- Highlight recommended plan (Premium)
- Payment options displayed: Card, Healthcare Integration, Insurance
- "Get Started" CTA on each plan
- Toggle between monthly/annual billing (optional)
- Animated hover effects on cards

**Components to create:**
- `components/sections/pricing-section.tsx`
- `components/ui/pricing-card.tsx`

### 7. Testimonials Section (Optional)
**Title:** "What Our Users Say"

**Requirements:**
- Carousel of user testimonials
- User avatar (placeholder or icon)
- Rating stars
- Quote and name
- Auto-rotating carousel with manual controls

**Components to create:**
- `components/sections/testimonials-section.tsx`
- `components/ui/testimonial-card.tsx`

### 8. CTA Section
**Title:** "Ready to Bridge Your Health Gaps?"

**Requirements:**
- Bold, final call-to-action
- Large "Download Now" button
- App store badges (iOS/Android)
- Alternative: "Create Account" button
- Contrasting background (dark navy or gradient)
- Animated entrance

**Components to create:**
- `components/sections/cta-section.tsx`

### 9. Footer
**Requirements:**
- SmartMatch logo and tagline
- Navigation links:
  - Product: Features, Pricing, Download
  - Company: About Us, Contact, Blog
  - Legal: Privacy Policy, Terms of Service
  - Support: Help Center, FAQ
- Social media icons (if applicable)
- Email subscription form for updates
- Copyright notice
- Contact information

**Components to create:**
- `components/footer/footer.tsx`
- `components/footer/newsletter-form.tsx`

## Additional Features

### Waitlist/Contact Form
**Requirements:**
- Modal or dedicated section
- Form fields:
  - Full Name
  - Email
  - Phone (optional)
  - Message/Reason for interest
- Submit to Supabase database
- Success/error notifications
- Form validation
- GDPR-compliant privacy notice

**Components to create:**
- `components/forms/waitlist-form.tsx`
- `components/ui/form-modal.tsx`

### Animations & Interactions
**Requirements:**
- Smooth scroll behavior
- Fade-in animations on scroll using Framer Motion
- Staggered element reveals
- Hover effects on buttons and cards
- Parallax effects on hero section
- Loading states for forms
- Micro-interactions (button ripples, icon bounces)

**Utilities to create:**
- `lib/animations.ts` (Framer Motion variants)
- `hooks/use-scroll-animation.tsx`

### SEO & Metadata
**Requirements:**
- Dynamic metadata in layout.tsx
- Open Graph tags for social sharing
- Twitter Card tags
- Structured data (JSON-LD) for organization
- Sitemap generation
- robots.txt

**Files to update:**
- `app/layout.tsx`
- `app/metadata.ts`
- `public/sitemap.xml`
- `public/robots.txt`

## File Structure

```
smartmatch/
├── .next/                          # Next.js build output (auto-generated)
├── app/
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx                    # Main landing page
│   ├── metadata.ts                 # SEO metadata config
│   └── api/
│       └── waitlist/
│           └── route.ts            # API route for waitlist form
├── components/
│   ├── navigation/
│   │   ├── navbar.tsx
│   │   └── mobile-menu.tsx
│   ├── sections/
│   │   ├── hero-section.tsx
│   │   ├── features-section.tsx
│   │   ├── app-showcase.tsx
│   │   ├── benefits-section.tsx
│   │   ├── pricing-section.tsx
│   │   ├── testimonials-section.tsx
│   │   └── cta-section.tsx
│   ├── footer/
│   │   ├── footer.tsx
│   │   └── newsletter-form.tsx
│   ├── forms/
│   │   └── waitlist-form.tsx
│   └── ui/                         # Existing Shadcn components
│       ├── button.tsx              # ✓ Already exists
│       ├── card.tsx                # ✓ Already exists
│       ├── input.tsx               # ✓ Already exists
│       ├── feature-card.tsx        # New component
│       ├── pricing-card.tsx        # New component
│       ├── testimonial-card.tsx    # New component
│       ├── phone-mockup.tsx        # New component
│       ├── screenshot-carousel.tsx # New component
│       ├── benefit-item.tsx        # New component
│       ├── stat-counter.tsx        # New component
│       └── form-modal.tsx          # New component
├── Figma_prototype/                # ✓ Existing - Your design files
│   └── (design reference files)
├── lib/
│   ├── animations.ts               # Framer Motion variants
│   ├── utils.ts                    # Utility functions
│   └── supabase.ts                 # Supabase client config
├── hooks/
│   ├── use-scroll-animation.tsx    # Custom scroll animation hook
│   └── use-intersection-observer.tsx
├── node_modules/                   # ✓ Already exists
├── public/
│   ├── images/
│   │   ├── logo.svg                # SmartMatch logo
│   │   ├── hero-bg.jpg             # Hero background image
│   │   ├── app-screenshots/        # Screenshots from your Figma files
│   │   │   ├── welcome-screen.png
│   │   │   ├── profile-screen.png
│   │   │   ├── connect-screen.png
│   │   │   ├── trials-screen.png
│   │   │   ├── labs-screen.png
│   │   │   └── pricing-screen.png
│   │   └── mockups/
│   │       └── iphone-frame.png
│   ├── sitemap.xml
│   └── robots.txt
├── styles/
│   └── animations.css              # Custom CSS animations
├── types/
│   └── index.ts                    # TypeScript type definitions
├── .gitignore                      # ✓ Already exists
├── components.json                 # ✓ Already exists - Shadcn config
├── eslint.config.mjs               # ✓ Already exists
├── frontend_instructions.md        # ✓ Already exists (reference doc)
├── next-env.d.ts                   # ✓ Already exists
├── next.config.ts                  # ✓ Already exists
├── package-lock.json               # ✓ Already exists
├── package.json                    # ✓ Already exists
├── postcss.config.mjs              # ✓ Already exists
├── README.md                       # ✓ Already exists
└── tsconfig.json                   # ✓ Already exists
```

### New Files to Create

Based on your existing structure, you'll need to create:

**Component Files:**
```
components/
├── navigation/
│   ├── navbar.tsx
│   └── mobile-menu.tsx
├── sections/
│   ├── hero-section.tsx
│   ├── features-section.tsx
│   ├── app-showcase.tsx
│   ├── benefits-section.tsx
│   ├── pricing-section.tsx
│   ├── testimonials-section.tsx
│   └── cta-section.tsx
├── footer/
│   ├── footer.tsx
│   └── newsletter-form.tsx
├── forms/
│   └── waitlist-form.tsx
└── ui/ (add to existing)
    ├── feature-card.tsx
    ├── pricing-card.tsx
    ├── testimonial-card.tsx
    ├── phone-mockup.tsx
    ├── screenshot-carousel.tsx
    ├── benefit-item.tsx
    ├── stat-counter.tsx
    └── form-modal.tsx
```

**Library Files:**
```
lib/
├── animations.ts
├── utils.ts (may already exist)
└── supabase.ts
```

**Hook Files:**
```
hooks/
├── use-scroll-animation.tsx
└── use-intersection-observer.tsx
```

**App Files:**
```
app/
├── metadata.ts
└── api/
    └── waitlist/
        └── route.ts
```

**Public Assets:**
```
public/
├── images/
│   ├── logo.svg
│   ├── hero-bg.jpg
│   ├── app-screenshots/ (copy from Figma_prototype)
│   └── mockups/
└── sitemap.xml
```

**Style Files:**
```
styles/
└── animations.css
```

**Type Definitions:**
```
types/
└── index.ts
```

## Design & Development Rules

### Component Guidelines
1. **All new components** should go in appropriate subdirectories under `/components`
2. **Naming convention**: Use kebab-case for files (e.g., `hero-section.tsx`)
3. **Component structure**: Use functional components with TypeScript
4. **Props**: Always define TypeScript interfaces for component props
5. **Exports**: Use named exports for utilities, default exports for components

### Page Guidelines
1. **All pages** go in `/app` following Next.js 14 App Router conventions
2. **Server components** by default, use 'use client' only when needed
3. **Metadata**: Define metadata export in each page

### Styling Rules
1. **Tailwind-first**: Use Tailwind utility classes for all styling
2. **Custom CSS**: Only for complex animations or gradients
3. **Responsive**: Mobile-first approach with sm:, md:, lg:, xl: breakpoints
4. **Dark mode**: Consider implementing dark mode toggle (optional)
5. **CSS Variables**: Use for theme colors in `globals.css`

### Animation Rules
1. **Performance**: Use transform and opacity for animations
2. **Timing**: Keep animations under 500ms for UI interactions
3. **Scroll animations**: Use Intersection Observer API
4. **Framer Motion**: For complex, orchestrated animations
5. **Accessibility**: Respect `prefers-reduced-motion`

### Code Quality
1. **TypeScript**: Strict mode enabled, no `any` types
2. **ESLint**: Follow Next.js recommended rules
3. **Accessibility**: WCAG 2.1 AA compliance
   - Semantic HTML
   - ARIA labels where needed
   - Keyboard navigation
   - Color contrast ratios
4. **Performance**:
   - Lazy load images with Next.js Image component
   - Code splitting with dynamic imports
   - Minimize bundle size
5. **SEO**: 
   - Semantic heading hierarchy (h1 → h2 → h3)
   - Descriptive alt text for images
   - Meta descriptions under 160 characters

### Image Optimization
1. **Format**: Use WebP with PNG fallback
2. **Component**: Always use Next.js `<Image />` component
3. **Sizing**: Define width and height to prevent layout shift
4. **Lazy loading**: Enable by default
5. **Screenshots**: Store in `/public/images/screenshots/`

## Content Guidelines

### Tone of Voice
- **Professional** yet approachable
- **Empowering** and health-positive
- **Clear** and jargon-free
- **Trustworthy** and evidence-based
- **Inclusive** and accessible language

### Key Messaging
1. **Primary message**: SmartMatch makes healthcare accessible
2. **Secondary messages**:
   - Personalized matching based on medical profile
   - Connect with specialists, trials, and labs
   - Sustainable healthcare for all
3. **Call-to-action**: Download the app or create an account

## Success Metrics
Track these conversion points:
- "Download Now" button clicks
- "Get Started" button clicks
- Waitlist form submissions
- Pricing plan selection clicks
- Time on page and scroll depth
- Newsletter subscriptions

## Browser Support
- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

## Accessibility Requirements
- WCAG 2.1 Level AA compliance
- Screen reader compatibility
- Keyboard navigation throughout
- Focus indicators on interactive elements
- Sufficient color contrast (4.5:1 for text)
- Alt text for all images
- Skip to main content link
- Form labels and error messages

## Performance Targets
- Lighthouse Score: 90+ for all categories
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Total Blocking Time: < 200ms
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.5s

## Future Enhancements (Phase 2)
- Multi-language support (i18n)
- Blog integration for health articles
- Interactive health assessment quiz
- Live chat support
- User dashboard preview
- Video testimonials
- Integration with health insurance APIs
- Advanced analytics dashboard

---

## Getting Started

### Using Your Existing Project

You already have a Next.js project set up! Here's how to integrate the landing page:

**Step 1: Copy App Screenshots**
```bash
# Copy your Figma prototype screenshots to public folder
mkdir -p public/images/app-screenshots
# Copy the uploaded iPhone mockups:
# - iPhone_14___15_Pro_Max_-_2.png (Welcome/Login)
# - iPhone_14___15_Pro_Max_-_4.png (Pricing)
# - iPhone_14___15_Pro_Max_-_17.png (Profile)
# - iPhone_14___15_Pro_Max_-_19.png (Connect)
# - iPhone_14___15_Pro_Max_-_20.png (Profile with Medical Info)
# - iPhone_14___15_Pro_Max_-_22.png (Clinical Trials)
# - iPhone_14___15_Pro_Max_-_23.png (Labs)
# - iPhone_14___15_Pro_Max_-_24.png (Subscription)
# - Frame_2.png (Hero/Landing)
# - Rectangle_4059.png (Hero Background)
```

**Step 2: Install Additional Dependencies**
```bash
# Install Framer Motion for animations
npm install framer-motion

# Install Lucide React (if not already installed)
npm install lucide-react

# If using Supabase for forms
npm install @supabase/supabase-js

# If using Clerk for auth (optional)
npm install @clerk/nextjs
```

**Step 3: Install Additional Shadcn Components**
```bash
# Install components you'll need
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add form
npx shadcn-ui@latest add select
npx shadcn-ui@latest add separator
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add carousel
```

### Installation Steps
```bash
# Clone the repository
git clone [repository-url]

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local

# Add your Supabase credentials
# Add your Clerk credentials (if using auth)

# Run development server
npm run dev
```

### Environment Variables
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

### Development Workflow
1. **Update `app/page.tsx`** - Replace with landing page structure
2. **Build navigation** - Create navbar and mobile menu components
3. **Build hero section** - Use Frame_2.png and Rectangle_4059.png from your uploads
4. **Create reusable UI components** in `/components/ui`
5. **Build section components** in `/components/sections`
6. **Add app screenshots** - Use your iPhone mockup images
7. **Implement animations** with Framer Motion
8. **Add form functionality** with Supabase (if needed)
9. **Test responsiveness** across devices
10. **Optimize images** with Next.js Image component
11. **SEO optimization** and metadata
12. **Accessibility audit**
13. **Deploy to Vercel**

### Quick Start Command Reference
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Add new Shadcn component
npx shadcn-ui@latest add [component-name]
```

### Image Asset Mapping

Your uploaded images map to these landing page sections:

| Your File | Landing Page Usage |
|-----------|-------------------|
| `Frame_2.png` | Hero section - Main landing visual with logo and CTAs |
| `Rectangle_4059.png` | Hero background - Medical professional image |
| `iPhone_14___15_Pro_Max_-_2.png` | App Showcase - Welcome/Login screen |
| `iPhone_14___15_Pro_Max_-_4.png` | Pricing Section - Payment screen example |
| `iPhone_14___15_Pro_Max_-_17.png` | App Showcase - Profile screen |
| `iPhone_14___15_Pro_Max_-_19.png` | Features Section - Connect with specialists |
| `iPhone_14___15_Pro_Max_-_20.png` | App Showcase - Profile with medical info |
| `iPhone_14___15_Pro_Max_-_22.png` | Features Section - Clinical trials matching |
| `iPhone_14___15_Pro_Max_-_23.png` | Features Section - Lab requests |
| `iPhone_14___15_Pro_Max_-_24.png` | Pricing Section - Subscription plans |

---

## Notes
- Reference app screenshots provided to accurately represent the mobile app
- Ensure brand consistency with puzzle piece motif throughout
- Prioritize conversion optimization with clear CTAs
- Keep medical terminology accessible to general audience
- Maintain HIPAA compliance considerations in messaging
- Consider adding trust badges (certifications, partnerships)