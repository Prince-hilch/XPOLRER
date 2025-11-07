# My Next.js App

A modern, production-ready Next.js 14 application bootstrapped with TypeScript, Tailwind CSS, shadcn/ui components, and Framer Motion animations.

## ✨ Features

- **Next.js 14+** with App Router for modern routing and layouts
- **TypeScript** for type-safe code
- **Tailwind CSS v4** for utility-first styling
- **shadcn/ui** for beautifully designed, accessible components
- **Framer Motion** for smooth page and section animations
- **ESLint** with Next.js and TypeScript support
- **Prettier** with Tailwind CSS plugin for code formatting
- **Husky & lint-staged** for pre-commit hooks
- **Well-organized project structure** for scalability

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd <project-name>
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles and CSS variables
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   └── example.tsx       # Example component
├── lib/
│   └── utils.ts          # Utility functions (e.g., cn for classname merging)
├── data/
│   └── constants.ts      # Application constants and static data
└── styles/
    └── animations.ts     # Reusable Framer Motion animation variants
```

## 🛠️ Available Scripts

Run these commands from the project root:

- **`npm run dev`** - Start the development server (hot-reload enabled)
- **`npm run build`** - Build the production bundle
- **`npm start`** - Start the production server
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run lint:fix`** - Run ESLint and automatically fix issues
- **`npm run format`** - Format code with Prettier
- **`npm run format:check`** - Check if code is properly formatted

## 🎨 Styling & Components

### Tailwind CSS

This project uses Tailwind CSS v4 for styling. Design tokens are defined in `src/app/globals.css` and can be customized in the `tailwind.config.ts` file.

**Extending the theme:**
Edit `tailwind.config.ts` to add custom colors, fonts, or other design tokens:

```typescript
theme: {
  extend: {
    colors: {
      // Your custom colors here
    },
    fontSize: {
      // Your custom font sizes here
    },
  },
}
```

### shadcn/ui Components

Add new shadcn/ui components using the CLI:

```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
```

Components are installed in `src/components/ui/` and can be imported throughout your application.

### Framer Motion

Animations are already set up for use. Import animation variants from `src/styles/animations.ts`:

```typescript
import { fadeInVariants, slideInVariants } from '@/styles/animations';
import { motion } from 'framer-motion';

export function MyComponent() {
  return (
    <motion.div variants={fadeInVariants} initial="hidden" animate="visible">
      Your content here
    </motion.div>
  );
}
```

## 🔧 Code Quality

### ESLint

ESLint is configured with Next.js and TypeScript support. Run linting:

```bash
npm run lint
npm run lint:fix
```

### Prettier

Prettier formats your code automatically. Run formatting:

```bash
npm run format
```

### Pre-commit Hooks

Husky and lint-staged are configured to automatically run linting and formatting before commits. This ensures code quality is maintained in the repository.

## 📚 Documentation & Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Framer Motion Documentation](https://www.framer.com/motion/)

## 🚀 Deployment

### Vercel (Recommended)

This project is optimized for deployment on Vercel:

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Vercel will automatically detect Next.js and deploy

Alternatively, deploy with a single command:

```bash
npm install -g vercel
vercel
```

### Other Platforms

- **Netlify**: Follow their [Next.js deployment guide](https://docs.netlify.com/frameworks/next-js/overview/)
- **AWS**: Use [AWS Amplify](https://aws.amazon.com/amplify/)
- **Docker**: Create a Docker image with Node.js

## 📝 Contributing

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Make your changes and run `npm run lint:fix && npm run format`
3. Commit your changes with a clear message
4. Push to your branch and create a pull request

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips & Best Practices

- Keep components small and focused on a single responsibility
- Use TypeScript types to ensure type safety
- Leverage Tailwind CSS utilities instead of custom CSS when possible
- Use the `cn()` utility function from `src/lib/utils.ts` to merge Tailwind classes conditionally
- Store reusable animation variants in `src/styles/animations.ts`
- Keep static data in `src/data/` directory
- Follow the existing file naming conventions (kebab-case for files, PascalCase for components)

---

**Happy coding! 🎉**
