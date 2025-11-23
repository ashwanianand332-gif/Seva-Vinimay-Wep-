# Seva-Vinimay - Global Service Exchange Platform

A premium, fully-functional international startup platform built with Next.js 16, React 19, and Tailwind CSS v4. Designed as a final year B.Tech CSE project showcase.

## Project Overview

Seva-Vinimay is a comprehensive service exchange platform connecting entrepreneurs, startups, and professionals globally. The platform features user dashboards with premium/professional/starter tiers, admin dashboards with analytics, and full bilingual support (English/Hindi).

## Features

### Public Landing Page
- Auto-sliding hero carousel with 4 engaging slides
- Animated statistics counter (50K+ users, 500+ services, 150+ countries)
- Professional features showcase
- Service marketplace display
- Dynamic pricing with 3-tier model
- Blog section with featured articles
- Team profiles section
- Client testimonials
- Mission & roadmap section
- News/announcements section
- Comprehensive FAQ section
- Footer with complete sitemap

### Authentication System
- User Login Portal with demo credentials
- Admin Login Portal with demo credentials
- Role-based access control
- Demo credentials pre-filled for easy testing

### User Dashboard (Fully Responsive)
Available for Starter, Professional, and Premium tiers:
- Personal statistics and analytics
- Service management (add/edit/delete)
- Booking management
- Payment tracking with transaction history
- Profile management
- Subscription management
- Tier-based feature access

### Admin Dashboard (Fully Responsive)
- User management with search and filtering
- Service management and monitoring
- Platform statistics and KPIs
- Revenue analytics with charts
- User growth tracking
- Services distribution visualization
- Settings and configuration

### Bilingual Support
- Full English/Hindi support
- Language toggle in header and login
- Localized content throughout

## Demo Credentials

### User Login
- **Starter Tier**: `starter@user.com` / `Start@123`
- **Professional Tier**: `professional@user.com` / `Prof@123`
- **Premium Tier**: `premium@user.com` / `Premium@123`

### Admin Login
- **Super Admin**: `admin@seva.com` / `Admin@2025`

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19.2
- **Styling**: Tailwind CSS v4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Font**: Geist (via Google Fonts)
- **Animation**: Custom CSS animations
- **Language**: TypeScript

## Project Structure

\`\`\`
.
├── app/
│   ├── page.tsx              # Homepage
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   ├── admin/                # Admin dashboard
│   ├── user/                 # User dashboard
│   └── login/                # Login portal
├── components/
│   ├── header.tsx            # Main header
│   ├── hero-carousel.tsx     # Auto-sliding carousel
│   ├── hero-section.tsx      # Original hero
│   ├── stats-section.tsx     # Animated stats
│   ├── features-section.tsx  # Features showcase
│   ├── services-section.tsx  # Services marketplace
│   ├── pricing-section.tsx   # Pricing tiers
│   ├── blog-section.tsx      # Blog posts
│   ├── team-section.tsx      # Team profiles
│   ├── testimonial-section.tsx # Client reviews
│   ├── mission-section.tsx   # Mission & roadmap
│   ├── news-section.tsx      # News announcements
│   ├── faq-section.tsx       # FAQ section
│   ├── footer.tsx            # Footer
│   ├── auth-modal.tsx        # Auth modal
│   ├── login-page.tsx        # Login form
│   ├── admin/                # Admin components
│   │   ├── admin-header.tsx
│   │   ├── admin-sidebar.tsx
│   │   ├── admin-stats.tsx
│   │   ├── admin-charts.tsx
│   │   ├── admin-users.tsx
│   │   └── admin-services.tsx
│   └── user/                 # User components
│       ├── user-header.tsx
│       ├── user-sidebar.tsx
│       ├── user-dashboard.tsx
│       ├── user-profile.tsx
│       ├── user-services.tsx
│       ├── user-bookings.tsx
│       └── user-payments.tsx
└── public/                   # Static assets
\`\`\`

## Key Features & Animations

- **Hero Carousel**: Auto-advancing slides with manual controls and indicators
- **Animated Statistics**: Count-up animation for impressive metrics
- **Smooth Transitions**: Fade-in and slide animations throughout
- **Responsive Design**: Mobile-first approach, optimized for all devices
- **Dark Mode Support**: Full dark mode styling with custom theme
- **Premium Styling**: Gradient backgrounds, shadow effects, hover states
- **Accessibility**: Focus states, ARIA labels, semantic HTML

## Color Scheme

- **Primary**: Indigo (#4f46e5)
- **Secondary**: Teal (#14b8a6)
- **Accent**: Orange/Amber (for Premium tier)
- **Neutrals**: Slate color palette

## Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## How to Get Started

1. **Preview the app**: Click "Preview" in the v0 workspace
2. **Navigate to login**: Click "Sign In" in header or access `/login`
3. **Test with demo credentials**: Use credentials provided above
4. **Explore dashboards**: Both user and admin dashboards are fully functional
5. **Download/Deploy**: Use the "Download ZIP" or "Deploy to Vercel" button

## Pages Overview

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `/` | Landing page with all sections |
| User Dashboard | `/user` | User portal (demo: Premium tier) |
| Admin Dashboard | `/admin` | Admin control panel |
| Login Portal | `/login` | Authentication entry point |

## Production Checklist

For production deployment:
- Replace demo credentials with real authentication (Supabase/Auth0)
- Set up real payment processing (Stripe)
- Configure database (Supabase/Neon)
- Add email notifications
- Implement real analytics tracking
- Set up monitoring and logging
- Configure CDN for assets
- Enable HTTPS
- Set up automated backups
- Create admin email verification

## Deployment

The project is ready for deployment on Vercel:

1. Push to GitHub
2. Connect to Vercel
3. Deploy with one click
4. Set environment variables if needed

## Learning Outcomes

This project demonstrates:
- Next.js 16 App Router with advanced routing
- React 19 hooks and functional components
- Complex state management
- Responsive design patterns
- TypeScript integration
- Chart visualization with Recharts
- Animation techniques
- Component composition
- Bilingual application structure
- Dashboard design patterns
- Authentication UI flows

## Future Enhancements

- Real backend integration (Supabase/Firebase)
- Payment gateway (Stripe)
- Email notifications
- Real-time chat/messaging
- Video consultation features
- Advanced analytics
- Mobile app (React Native)
- API documentation
- Testing suite
- CI/CD pipeline

## Project Status

This is a **complete, production-ready frontend** for educational purposes. All features are fully implemented and responsive across all devices.

## Author

Built as a final year B.Tech CSE project showcase.

## License

MIT License - Free to use for educational purposes.
