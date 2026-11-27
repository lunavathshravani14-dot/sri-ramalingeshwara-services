# Sri Ramalingeshwara Plumbing & Electric Services Inc

Official corporate business website for **Sri Ramalingeshwara Plumbing & Electric Services Inc** (Nagaram, Hyderabad, Telangana, India).

- **Contact Person:** Krishna
- **Phone:** `9912959409`
- **WhatsApp:** `919912959409`
- **Address:** Ravindra Nagar Colony, Nagaram, Hyderabad, Telangana, India - 500083

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** (fast production bundling & code splitting)
- **Tailwind CSS v4**
- **Framer Motion** (smooth scroll & trade transition animations)
- **Lucide React** (clean iconography)
- **React Router** (`BrowserRouter` with SPA Netlify redirects)

---

## Project Structure

```text
├── netlify.toml                  # Netlify build & SPA redirect configuration
├── public/
│   ├── favicon.svg               # SR brand emblem favicon
│   ├── robots.txt                # Search engine crawler directives
│   └── sitemap.xml               # Local SEO sitemap
├── src/
│   ├── assets/                   # Local optimized photography
│   ├── components/
│   │   ├── BookingForm.tsx       # Validated WhatsApp click-to-chat booking form
│   │   ├── FloatingContact.tsx   # Desktop floating buttons & mobile bottom bar
│   │   ├── Footer.tsx            # Corporate footer with address & quick links
│   │   ├── HowItWorks.tsx        # 4-step animated service booking timeline
│   │   ├── Navbar.tsx            # Sticky responsive navbar & mobile drawer
│   │   ├── SEOHead.tsx           # Per-route document title, meta & canonical tags
│   │   ├── SRLogo.tsx            # Custom SVG SR emblem (tap, drop, plug, bolt)
│   │   ├── TestimonialsSection.tsx # Clearly labeled placeholder reviews section
│   │   └── WhyChooseUs.tsx       # 6 core service quality cards
│   ├── data/
│   │   ├── business.ts           # Business contact, address & WhatsApp helpers
│   │   ├── electricalServices.ts # Editable 10 electrical service categories
│   │   ├── plumbingServices.ts   # All 22 plumbing services with categories
│   │   ├── projects.ts           # Our Work showcase (ready for real photos)
│   │   └── testimonials.ts       # Demo review placeholders
│   └── pages/
│       ├── HomePage.tsx
│       ├── AboutPage.tsx
│       ├── PlumbingServicesPage.tsx
│       ├── ElectricalServicesPage.tsx
│       ├── OurWorkPage.tsx
│       ├── BookServicePage.tsx
│       └── ContactPage.tsx
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Updating Content

- **Add more Electrical Services:** Edit `src/data/electricalServices.ts` and append a new item to `ELECTRICAL_SERVICES`.
- **Add real Project Photos:** Save photos into `public/images/projects/`, then update `src/data/projects.ts` with `isActualProjectPhoto: true` and `imageSrc: '/images/projects/your-photo.jpg'`.
- **Update Canonical / Sitemap URL:** Once your Netlify URL or custom domain is live, replace `https://sriramalingeshwaraservices.netlify.app` in `index.html`, `src/data/business.ts`, `public/robots.txt`, and `public/sitemap.xml`.

---

## GitHub & Free Netlify Deployment Guide

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial production release for Sri Ramalingeshwara Plumbing & Electric Services Inc"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/<YOUR_REPO_NAME>.git
git push -u origin main
```

### 2. Deploy on Netlify (Free Plan)
1. Sign in at [https://app.netlify.com](https://app.netlify.com) using your **GitHub** account (Free Starter Plan).
2. Click **Add new site** → **Import an existing project** → **Deploy with GitHub**.
3. Authorize Netlify to access your repository and select `<YOUR_REPO_NAME>`.
4. Netlify automatically detects `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
5. Click **Deploy site**.
6. Netlify provisions free HTTPS/SSL automatically and auto-deploys every time you push to `main`.
7. *(Optional)* Under **Domain management**, you can connect a custom domain for free with automatic SSL.
