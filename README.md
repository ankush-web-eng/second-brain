# 🌟 Wellness Dashboard

A beautiful, luxurious productivity and wellness dashboard built with Next.js 15, TypeScript, and Tailwind CSS. Track your tasks, habits, dopamine reset progress, and scheduled content all in one elegant interface.

![Dashboard Preview](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=600&fit=crop&crop=entropy&auto=format&q=80)

## ✨ Features

### 🎯 **Task Management**
- Create and organize tasks with priorities and categories
- Set due dates and times with reminders
- Tag system for better organization
- Recurring task support
- Real-time completion tracking

### 📅 **Content Scheduling**
- Schedule meetings, presentations, and events
- Multiple content types with custom icons
- Attendee management system
- Meeting links and location support
- Reminder notifications

### 🔥 **Habit Tracking**
- Track daily, weekly, and monthly habits
- Visual streak counters with flame icons
- Multiple habit categories (Health, Mindfulness, Productivity, etc.)
- Weekly progress grid visualization
- Best streak tracking and statistics

### ⚡ **Dopamine Reset Challenge**
- 30-day dopamine detox tracking
- Progress visualization with completion percentage
- Daily milestone tracking
- Motivational progress indicators

### 🎨 **Design Features**
- **Luxurious UI** with gradient backgrounds and glass-morphism effects
- **Dark/Light mode** with seamless transitions
- **Framer Motion animations** with staggered reveals and smooth transitions
- **Responsive design** that works perfectly on all devices
- **Clean typography** with proper spacing and hierarchy
- **Interactive elements** with hover states and micro-interactions

## 🚀 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Database:** Prisma ORM (PostgreSQL ready)
- **Theme:** next-themes for dark/light mode

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn or pnpm

### Quick Start

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/ankush-web-eng/second-brain.git
   cd second-brain
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Add your database URL:
   \`\`\`env
   DATABASE_URL="postgresql://ankush:ankush@localhost:5432/secondbrain"
   \`\`\`

4. **Set up the database**
   \`\`\`bash
   npx prisma generate
   npx prisma db push
   \`\`\`

5. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   \`\`\`

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

\`\`\`
wellness-dashboard/
├── app/
│   ├── layout.tsx               # Root layout with theme provider
│   ├── page.tsx                 # Main dashboard page
│   ├── tasks/
│   │   └── new/
│   │       └── page.tsx         # Create new task page
│   ├── content/
│   │   └── schedule/
│   │       └── page.tsx         # Schedule content page
│   └── habits/
│       └── track/
│           └── page.tsx         # Track habits page
├── components/
│   ├── ui/                      # shadcn/ui components
│   ├── theme-provider.tsx       # Theme context provider
│   └── theme-toggle.tsx         # Dark/light mode toggle
├── lib/
│   └── utils.ts                 # Utility functions
├── prisma/
│   └── schema.prisma            # Database schema
├── public/
│   └── images/                  # Static assets
└── package.json
\`\`\`

## 🎨 Customization

### Colors and Themes
The dashboard uses CSS custom properties for theming. You can customize colors in `app/globals.css`:

\`\`\`css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.205 0 0);
  /* ... more color variables */
}
\`\`\`

### Adding New Features
1. **New Pages:** Create new pages in the `app/` directory following the existing structure
2. **Components:** Add reusable components in `components/`
3. **Database Models:** Update `prisma/schema.prisma` and run migrations
4. **Styling:** Use Tailwind classes and follow the existing design patterns

### Animation Customization
Framer Motion animations can be customized in each component:

\`\`\`tsx
const customVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
}
\`\`\`

## 🔧 Available Scripts

\`\`\`bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npx prisma generate  # Generate Prisma client
npx prisma db push   # Push schema to database
npx prisma studio    # Open Prisma Studio
npx prisma migrate   # Run database migrations
\`\`\`

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:
- **Mobile:** < 768px
- **Tablet:** 768px - 1024px  
- **Desktop:** > 1024px

Key responsive features:
- Collapsible navigation on mobile
- Stacked cards on smaller screens
- Touch-friendly interactive elements
- Optimized typography scaling

## 🌙 Dark Mode

Dark mode is implemented using `next-themes` with:
- System preference detection
- Manual toggle capability
- Persistent user preference
- Smooth transitions between modes
- Custom dark mode color palette

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms
The app can be deployed on any platform that supports Next.js:
- Netlify
- Railway
- Heroku
- AWS Amplify
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and patterns
- Add TypeScript types for all new code
- Include responsive design considerations
- Test on both light and dark modes
- Add appropriate animations for new components

## 🙏 Acknowledgments

- **shadcn/ui** for the beautiful component library
- **Framer Motion** for smooth animations
- **Tailwind CSS** for utility-first styling
- **Lucide React** for consistent iconography
- **Prisma** for type-safe database access

## 📞 Support

If you have any questions or need help:
- Open an issue on GitHub
- Check the [documentation](https://github.com/ankush-web-eng/second-brain)

---

**Built with ❤️ for productivity and wellness enthusiasts**

*Transform your daily routine into a beautiful, trackable journey towards better habits and increased productivity.*
