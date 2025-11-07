# Modern App - Global Layout Design System

A modern Next.js application with a comprehensive design system, accessible layout components, and beautiful UI primitives built with Tailwind CSS and shadcn/ui.

## Features

### Design System

The application features a carefully crafted design system with:

#### Color Palette
- **Deep Indigo** (#3730a3) - Primary brand color
- **Charcoal Gray** (#374151) - Secondary/text color
- **Electric Blue** (#3b82f6) - Accent color for interactive elements
- **Coral** (#fb7185) - Highlight/destructive actions

#### Typography
- **Headings**: Space Grotesk - Bold geometric font for impactful headings
- **Body**: Inter - Modern sans-serif for excellent readability
- Custom `.font-heading` utility class for headings
- Custom `.font-sans` utility class for body text

### Layout Components

#### Header
- **Sticky positioning** for always-accessible navigation
- **Responsive design** with mobile hamburger menu
- **Keyboard accessible** with proper focus management
- **Active state styling** for current page indication
- CTA buttons for "Log in" and "Get Started"
- Logo placeholder using brand typography

#### Footer
- **Structured link sections**:
  - Solutions (Analytics, Marketing, Commerce, Insights)
  - Company (About, Blog, Careers, Press)
  - Resources (Documentation, Help Center, Community, Contact)
- **Social media icons** (Twitter, GitHub, LinkedIn)
- **Contact information** placeholders
- Copyright notice with dynamic year

### Accessibility Features

The application includes comprehensive accessibility features:

- **Skip links** - Allow keyboard users to skip to main content
- **Semantic HTML** - Proper use of header, nav, main, footer elements
- **ARIA labels** - Screen reader support throughout
- **Keyboard navigation** - Full keyboard access to all interactive elements
- **Focus management** - Visible focus indicators with ring utilities
- **Responsive spacing** - Proper touch targets for mobile devices

Target: **Lighthouse Accessibility Score ≥90**

### UI Primitives

Built with shadcn/ui components that adhere to the design theme:

- **Button** - Primary, secondary, outline, and ghost variants
- **Badge** - For labels and tags
- **Card** - Content containers with header, title, description
- **Icon Wrapper** - Consistent icon presentation with size and variant options

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Build

```bash
npm run build
```

### Lint

```bash
npm run lint
```

## Project Structure

```
/app
  /layout.tsx          # Root layout with Header, Footer, and skip links
  /page.tsx            # Home page with hero and feature sections
  /globals.css         # Design system tokens and Tailwind configuration
  /about              # About page
  /resources          # Resources page
  /solutions          # Solutions page

/components
  /layout
    /header.tsx        # Sticky header with navigation
    /footer.tsx        # Footer with links and social icons
  /ui
    /button.tsx        # Button component (shadcn/ui)
    /badge.tsx         # Badge component (shadcn/ui)
    /card.tsx          # Card component (shadcn/ui)
    /icon-wrapper.tsx  # Icon wrapper utility component

/lib
  /utils.ts           # Utility functions (cn for classnames)
```

## Design Tokens

All design tokens are defined as CSS variables in `app/globals.css`:

```css
:root {
  /* Brand Colors */
  --deep-indigo: #3730a3;
  --charcoal-gray: #374151;
  --electric-blue: #3b82f6;
  --coral: #fb7185;
  
  /* Semantic Tokens */
  --primary: oklch(0.38 0.14 264);     /* Deep Indigo */
  --secondary: oklch(0.46 0.01 250);   /* Charcoal Gray */
  --accent: oklch(0.59 0.21 262);      /* Electric Blue */
  --destructive: oklch(0.68 0.19 5);   /* Coral */
  
  /* Typography */
  --font-heading: var(--font-space-grotesk);
  --font-sans: var(--font-inter);
}
```

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Fonts**: Google Fonts (Inter, Space Grotesk)
- **Build Tool**: Turbopack

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers

## Contributing

When contributing to this project:

1. Follow the existing design system tokens
2. Ensure all new components are keyboard accessible
3. Add proper ARIA labels and semantic HTML
4. Test with screen readers when possible
5. Maintain responsive design across all breakpoints

## License

This project is licensed under the MIT License.
