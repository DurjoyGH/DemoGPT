# DemoGPT - AI Chat Interface with Emotion Detection

A modern, interactive chat interface built with Next.js that simulates an AI chatbot experience with real-time emotion detection and analysis. This project demonstrates advanced React patterns, TypeScript implementation, and modern UI/UX design principles.

![Chat Interface Preview](./public/bot-avatar.svg)

## 🌟 Features

- **Interactive Chat Interface**: Real-time messaging with smooth animations
- **Emotion Detection**: AI-powered emotion analysis for both user and assistant messages
- **Dark/Light Mode**: Complete theme switching with system preference detection
- **Knowledge Base Integration**: Smart response system with predefined knowledge base
- **Modern UI Components**: Built with Shadcn/UI and Radix UI primitives
- **Responsive Design**: Fully responsive across all device sizes
- **TypeScript**: Full type safety throughout the application
- **Accessibility**: WCAG compliant components and keyboard navigation

## 🚀 Technology Stack

### Frontend Framework
- **Next.js 15.5.0** - React framework with App Router
- **React 19.1.0** - Latest React with concurrent features
- **TypeScript 5** - Type safety and enhanced developer experience

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **ShadCN/UI** - High-quality, accessible React components built on Radix UI
- **Radix UI** - Unstyled, accessible UI primitives
- **Lucide React** - Beautiful, customizable icons
- **Class Variance Authority** - Component variant management
- **Radix UI** - Low-level UI primitives providing the foundation for ShadCN components
- **Lucide React** - Beautiful, customizable icons
- **Class Variance Authority** - Component variant management

### Key Dependencies
- **React Markdown** - Markdown rendering with syntax highlighting
- **Prism.js & Shiki** - Code syntax highlighting
- **Remark & Rehype** - Markdown processing plugins
- **use-stick-to-bottom** - Auto-scroll behavior for chat
- **Marked** - Fast markdown parser

### Development Tools
- **ESLint 9** - Code linting and quality
- **PostCSS & Autoprefixer** - CSS processing
- **Turbopack** - Fast bundler for development

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (version 18.0 or higher)
- **npm** or **yarn** or **pnpm** package manager
- **Git** for version control

## 🛠️ Installation

Follow these step-by-step instructions to set up the project locally:

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd task
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Using yarn:
```bash
yarn install
```

Using pnpm:
```bash
pnpm install
```

### 3. Install Shadcn/UI Components (if needed)

### The project uses several ShadCN/UI components. If you need to add more:

```bash
npx shadcn@latest add badge separator button card input
```

**Architecture:** ShadCN UI components are built on top of Radix UI primitives and styled with Tailwind CSS.

## 🏃‍♂️ Running the Project

### Development Mode

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Production Build

Create an optimized production build:

```bash
npm run build
```

### Start Production Server

After building, start the production server:

```bash
npm start
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## 📁 Project Structure

```
├── public/                 # Static assets
│   ├── bot-avatar.svg     # Bot avatar icon
│   ├── user-avatar.svg    # User avatar icon
│   └── ...                # Other static files
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout component
│   │   └── page.tsx       # Home page
│   ├── components/        # React components
│   │   ├── ui/           # Shadcn/UI components
│   │   ├── chat-interface.tsx
│   │   ├── emotion-display.tsx
│   │   ├── message-list.tsx
│   │   └── ...
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility functions
│   │   ├── knowledge-base.ts  # AI knowledge base
│   │   └── utils.ts      # Common utilities
│   └── types/            # TypeScript type definitions
│       └── index.ts      # Shared types
├── components.json        # Shadcn/UI configuration
├── tailwind.config.ts     # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
└── next.config.ts        # Next.js configuration
```

## 🎯 Key Components

### Chat Interface
- **MessageList**: Displays conversation history with auto-scroll
- **PromptInput**: Input field for user messages
- **EmotionDisplay**: Shows emotion analysis with confidence scores
- **Avatar**: User and bot avatar components

### Emotion Detection
The application simulates emotion detection by analyzing message content and assigning emotions with confidence scores:
- **Confusion/Frustration** - For help-seeking messages
- **Curiosity/Eagerness** - For learning-oriented questions
- **Satisfaction/Excitement** - For positive interactions

### Knowledge Base
Smart response system that matches user queries to predefined responses covering:
- React state management
- Form handling techniques
- General programming help

## 🎨 Customization

### Themes
The application supports light and dark themes. Customize colors in:
- `src/app/globals.css` - CSS custom properties
- `tailwind.config.ts` - Tailwind theme extension

### Adding New Components
Use the official ShadCN CLI to add new components:
```bash
npx shadcn@latest add component-name
```

### Component Architecture
```
Tailwind CSS (styling) 
    ↓
Radix UI (unstyled primitives)
    ↓  
ShadCN UI (pre-styled components)
```

All ShadCN components inherit full accessibility features from Radix UI primitives.

### Knowledge Base Expansion
Extend the AI responses by modifying `src/lib/knowledge-base.ts`:
```typescript
export const knowledgeBase: Message[] = [
  // Add new predefined conversations
]
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with each push

### Other Platforms
The application can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- AWS Amplify
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ShadCN/UI](https://ui.shadcn.com/) for the beautiful component system
- [Radix UI](https://radix-ui.com/) for accessible, unstyled primitives
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the icon set
- [Class Variance Authority](https://cva.style/) for component variant management

## 📞 Support

If you have any questions or need help with setup:

1. Check the [Issues](../../issues) page for common problems
2. Create a new issue if you encounter bugs
3. Read the [Next.js documentation](https://nextjs.org/docs) for framework-specific questions

---

**Happy coding!** 🎉