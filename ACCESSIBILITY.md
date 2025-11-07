# Accessibility Checklist

This document outlines the accessibility features implemented in the Modern App and serves as a checklist for maintaining and improving accessibility.

## ✅ Implemented Features

### Keyboard Navigation

- [x] Skip link to main content (visible on focus)
- [x] All interactive elements are keyboard accessible
- [x] Logical tab order throughout the site
- [x] Visible focus indicators on all focusable elements
- [x] Mobile menu can be opened/closed with keyboard
- [x] No keyboard traps

### Semantic HTML

- [x] Proper heading hierarchy (h1 → h2 → h3)
- [x] `<header>` element for page header
- [x] `<nav>` element with `aria-label="Global"` for navigation
- [x] `<main>` element with `id="main-content"` for main content
- [x] `<footer>` element with `aria-labelledby` for footer
- [x] `<section>` elements for logical page sections

### ARIA Labels

- [x] Navigation has `aria-label="Global"`
- [x] Mobile menu button has `aria-expanded` state
- [x] Menu button has `aria-label="Toggle menu"` / `aria-label="Close menu"`
- [x] Active navigation items have `aria-current="page"`
- [x] Social media links have descriptive text or `aria-label`
- [x] SVG icons have `aria-hidden="true"`
- [x] Footer has `aria-labelledby="footer-heading"`

### Color & Contrast

- [x] Primary text meets WCAG AA (4.5:1 contrast ratio)
- [x] Headings meet WCAG AA standards
- [x] Interactive elements have sufficient contrast
- [x] Information not conveyed by color alone
- [x] Focus indicators are visible and high contrast

### Responsive Design

- [x] Mobile-first approach
- [x] Touch targets minimum 44x44 pixels
- [x] Content reflows properly at all breakpoints
- [x] No horizontal scrolling required
- [x] Text remains readable when zoomed to 200%

### Screen Reader Support

- [x] Skip link for screen reader users
- [x] Descriptive link text (no "click here")
- [x] Alternative text for images (when added)
- [x] Form labels properly associated (when forms added)
- [x] Status messages announced to screen readers

### Focus Management

- [x] Custom focus styles with ring utilities
- [x] Focus trapped in mobile menu when open
- [x] Focus returns to menu button when menu closes
- [x] No elements with negative tab index (except -1 for programmatic focus)

## Target Scores

### Lighthouse Accessibility

**Target**: ≥90

#### How to Test

```bash
# Build the production version
npm run build
npm start

# Run Lighthouse in Chrome DevTools
# 1. Open Chrome DevTools (F12)
# 2. Go to Lighthouse tab
# 3. Select "Accessibility" category
# 4. Run audit
```

### axe DevTools

**Target**: 0 critical/serious issues

#### How to Test

1. Install [axe DevTools browser extension](https://www.deque.com/axe/devtools/)
2. Open the extension while viewing the site
3. Run accessibility scan
4. Fix any critical or serious issues

## Testing Checklist

Use this checklist for manual accessibility testing:

### Keyboard Navigation

- [ ] Tab through all interactive elements
- [ ] Verify focus is visible at all times
- [ ] Test skip link works (Tab, Enter)
- [ ] Navigate menu with keyboard
- [ ] No keyboard traps
- [ ] Logical tab order

### Screen Reader Testing

#### VoiceOver (macOS)

```bash
# Enable VoiceOver
Command + F5

# Navigate
Control + Option + Arrow keys

# Test:
- [ ] Skip link is announced and works
- [ ] Landmarks are announced (header, nav, main, footer)
- [ ] All content is readable
- [ ] Links have descriptive text
- [ ] Buttons have clear labels
```

#### NVDA (Windows)

```bash
# Start NVDA
Control + Alt + N

# Navigate
Arrow keys, H for headings, K for links

# Test same items as VoiceOver
```

### Visual Testing

- [ ] Increase text size to 200% (zoom)
- [ ] Check color contrast in DevTools
- [ ] View with high contrast mode
- [ ] Test with different color blindness filters
- [ ] Verify all interactive states are visible

### Mobile Testing

- [ ] Touch targets are large enough (44x44px minimum)
- [ ] Content works in portrait and landscape
- [ ] Pinch to zoom works
- [ ] No content is cut off
- [ ] Forms are easy to use on mobile

## Common Issues to Avoid

### ❌ Don't Do This

```tsx
// Missing ARIA label
<button onClick={handleClick}>
  <XIcon />
</button>

// Color-only information
<span style={{ color: 'red' }}>Error</span>

// Poor focus indicator
.button:focus {
  outline: none;
}

// Non-semantic markup
<div onClick={handleClick}>Click me</div>

// Redundant ARIA
<button aria-label="Submit button">Submit</button>
```

### ✅ Do This Instead

```tsx
// Proper ARIA label
<button onClick={handleClick} aria-label="Close menu">
  <XIcon aria-hidden="true" />
</button>

// Visual + text information
<span className="text-destructive font-medium" role="alert">
  Error: Please fix the form
</span>

// Visible focus indicator
.button:focus {
  outline: 2px solid var(--ring);
  outline-offset: 2px;
}

// Semantic markup
<button onClick={handleClick}>Click me</button>

// Simple text (ARIA not needed)
<button>Submit</button>
```

## Resources

### Testing Tools

- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Built into Chrome DevTools
- [axe DevTools](https://www.deque.com/axe/devtools/) - Accessibility testing extension
- [WAVE](https://wave.webaim.org/) - Web accessibility evaluation tool
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Documentation

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [A11y Project](https://www.a11yproject.com/)
- [WebAIM Resources](https://webaim.org/resources/)

### Screen Readers

- [VoiceOver](https://www.apple.com/accessibility/voiceover/) - Built into macOS/iOS
- [NVDA](https://www.nvaccess.org/) - Free for Windows
- [JAWS](https://www.freedomscientific.com/products/software/jaws/) - Commercial for Windows
- [ChromeVox](https://chrome.google.com/webstore/detail/chromevox-classic-extensi/kgejglhpjiefppelpmljglcjbhoiplfn) - Chrome extension

## Continuous Improvement

### Regular Audits

- Run Lighthouse audits monthly
- Test with screen readers quarterly
- Review WCAG updates annually
- User testing with disabled users

### Stay Updated

- Follow [@A11yProject](https://twitter.com/A11yProject) on Twitter
- Subscribe to [WebAIM newsletter](https://webaim.org/newsletter/)
- Join [a11y community on Slack](https://web-a11y.slack.com/)
- Read [Inclusive Components](https://inclusive-components.design/)

## Contact

For accessibility concerns or questions:
- Email: accessibility@modernapp.com
- File an issue in the repository
- Contact the development team

---

**Remember**: Accessibility is not a feature—it's a requirement. Building accessible applications ensures everyone can use our products, regardless of their abilities.
