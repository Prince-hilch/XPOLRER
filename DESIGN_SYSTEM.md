# Design System Documentation

## Overview

This design system establishes a consistent visual language across the Modern App platform, built on the principles of accessibility, consistency, and beautiful user experiences.

## Color Palette

### Primary Colors

#### Deep Indigo (`--deep-indigo`)
- **Hex**: `#3730a3`
- **Usage**: Primary brand color, main CTAs, active states
- **Accessibility**: Use with white text for sufficient contrast
- **Example**: Primary buttons, logo, active navigation items

#### Charcoal Gray (`--charcoal-gray`)
- **Hex**: `#374151`
- **Usage**: Secondary elements, body text, borders
- **Accessibility**: Meets WCAG AA for text on white backgrounds
- **Example**: Body text, secondary buttons, navigation text

#### Electric Blue (`--electric-blue`)
- **Hex**: `#3b82f6`
- **Usage**: Interactive elements, links, hover states
- **Accessibility**: Use for interactive elements with proper contrast
- **Example**: Links, hover states, badges, accent elements

#### Coral (`--coral`)
- **Hex**: `#fb7185`
- **Usage**: Highlights, destructive actions, important notices
- **Accessibility**: Use sparingly for visual emphasis
- **Example**: Destructive buttons, error states, badges

### Semantic Color Tokens

The design system uses semantic tokens that map to the palette colors:

```css
--primary: Deep Indigo
--secondary: Charcoal Gray
--accent: Electric Blue
--destructive: Coral
```

### Usage Guidelines

1. **Primary Actions**: Use `--primary` (Deep Indigo) for main CTAs
2. **Text Content**: Use `--foreground` (based on Charcoal Gray) for readable text
3. **Interactive Elements**: Use `--accent` (Electric Blue) for hover/focus states
4. **Warnings/Errors**: Use `--destructive` (Coral) for critical actions

## Typography

### Font Families

#### Headings - Space Grotesk
- **Weight**: 700 (Bold)
- **Character**: Geometric, modern, impactful
- **Usage**: All headings (h1-h6), logo, important labels
- **Class**: `.font-heading`

```tsx
<h1 className="font-heading text-4xl font-bold">
  Your Heading Here
</h1>
```

#### Body - Inter
- **Weight**: 400 (Regular), 500 (Medium), 600 (Semibold)
- **Character**: Clean, readable, professional
- **Usage**: Body text, buttons, navigation, forms
- **Class**: `.font-sans` (default)

```tsx
<p className="text-base text-muted-foreground">
  Your paragraph text here
</p>
```

### Type Scale

| Element | Class | Size | Line Height | Usage |
|---------|-------|------|-------------|-------|
| Display | `text-6xl` | 3.75rem | 1 | Hero sections |
| H1 | `text-4xl` | 2.25rem | 2.5rem | Page titles |
| H2 | `text-3xl` | 1.875rem | 2.25rem | Section headers |
| H3 | `text-2xl` | 1.5rem | 2rem | Subsection headers |
| H4 | `text-xl` | 1.25rem | 1.75rem | Card titles |
| Body Large | `text-lg` | 1.125rem | 1.75rem | Lead paragraphs |
| Body | `text-base` | 1rem | 1.5rem | Default text |
| Body Small | `text-sm` | 0.875rem | 1.25rem | Captions, labels |
| Caption | `text-xs` | 0.75rem | 1rem | Footnotes |

## Spacing System

The design system uses a consistent 4px base unit:

```
4px   → space-1
8px   → space-2
12px  → space-3
16px  → space-4
24px  → space-6
32px  → space-8
48px  → space-12
64px  → space-16
96px  → space-24
128px → space-32
```

### Common Patterns

- **Component padding**: `p-4` or `p-6`
- **Section padding**: `py-24` or `py-32`
- **Stack spacing**: `space-y-4` or `space-y-6`
- **Inline spacing**: `space-x-4` or `gap-4`

## Components

### Button Variants

#### Primary
```tsx
<Button>Primary Action</Button>
```
- Background: Deep Indigo
- Text: White
- Use for: Main CTAs, primary actions

#### Secondary
```tsx
<Button variant="secondary">Secondary Action</Button>
```
- Background: Charcoal Gray
- Text: White
- Use for: Secondary actions, alternative paths

#### Outline
```tsx
<Button variant="outline">Outline Action</Button>
```
- Border: Border color
- Text: Foreground
- Use for: Tertiary actions, less emphasis

#### Ghost
```tsx
<Button variant="ghost">Ghost Action</Button>
```
- Background: Transparent
- Text: Foreground
- Use for: Subtle actions, navigation

### Badge Variants

```tsx
<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Important</Badge>
```

### Card Component

```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Content */}
  </CardContent>
</Card>
```

### Icon Wrapper

```tsx
<IconWrapper size="md" variant="primary">
  <svg>...</svg>
</IconWrapper>
```

Sizes: `sm`, `md`, `lg`
Variants: `default`, `primary`, `secondary`, `accent`

## Layout Guidelines

### Container Widths

```tsx
<div className="mx-auto max-w-7xl px-6 lg:px-8">
  {/* Content */}
</div>
```

- **max-w-7xl**: Main content container (1280px)
- **max-w-5xl**: Narrower content (1024px)
- **max-w-2xl**: Text content (672px)

### Responsive Breakpoints

```
sm:  640px   → Tablet portrait
md:  768px   → Tablet landscape
lg:  1024px  → Desktop
xl:  1280px  → Large desktop
```

### Grid Patterns

```tsx
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {/* Grid items */}
</div>
```

## Accessibility Guidelines

### Focus Management

All interactive elements must have visible focus indicators:

```tsx
className="focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
```

### Skip Links

Every page includes a skip link to main content:

```tsx
<a href="#main-content" className="sr-only focus:not-sr-only">
  Skip to main content
</a>
```

### Semantic HTML

Use semantic elements:
- `<header>` for page/section headers
- `<nav>` for navigation
- `<main>` for main content
- `<footer>` for footers
- `<article>` for article content
- `<section>` for logical sections

### ARIA Labels

Add ARIA labels for screen readers:

```tsx
<button aria-label="Close menu">
  <XIcon />
</button>

<nav aria-label="Global">
  {/* Navigation items */}
</nav>
```

### Color Contrast

All text must meet WCAG AA standards:
- Normal text: 4.5:1 contrast ratio
- Large text (18px+): 3:1 contrast ratio
- Interactive elements: 3:1 contrast ratio

## Best Practices

### Do's ✅

- Use semantic color tokens (`--primary`) over raw colors
- Apply consistent spacing from the spacing scale
- Use `font-heading` for all headings
- Include ARIA labels on all interactive elements
- Ensure keyboard navigation works everywhere
- Test with screen readers
- Maintain responsive design across all breakpoints

### Don'ts ❌

- Don't use arbitrary colors outside the palette
- Don't use custom spacing values
- Don't mix font families inappropriately
- Don't create interactive elements without focus states
- Don't use color alone to convey information
- Don't forget to test on mobile devices

## Examples

### Hero Section

```tsx
<section className="bg-gradient-to-br from-background via-muted/20 to-accent/10 py-20 sm:py-32">
  <div className="mx-auto max-w-7xl px-6 lg:px-8">
    <div className="mx-auto max-w-2xl text-center">
      <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-6xl">
        Your Hero Title
      </h1>
      <p className="mt-6 text-lg leading-8 text-muted-foreground">
        Your compelling subtitle or description
      </p>
      <div className="mt-10 flex items-center justify-center gap-x-6">
        <Button size="lg">Get Started</Button>
        <Button variant="outline" size="lg">Learn More</Button>
      </div>
    </div>
  </div>
</section>
```

### Feature Grid

```tsx
<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
  {features.map((feature) => (
    <Card key={feature.id}>
      <CardHeader>
        <CardTitle>{feature.title}</CardTitle>
        <CardDescription>{feature.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          {feature.content}
        </p>
      </CardContent>
    </Card>
  ))}
</div>
```

## Maintenance

When extending the design system:

1. **Document new patterns** in this file
2. **Add examples** showing proper usage
3. **Update color tokens** in `globals.css`
4. **Test accessibility** with keyboard and screen readers
5. **Verify responsive behavior** across breakpoints
6. **Get design review** before merging

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [WCAG Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)
