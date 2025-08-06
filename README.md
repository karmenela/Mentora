# Mentora - Your College Journey, Simplified

Mentora is an AI-powered college counselor application that connects high school students with experienced college mentors. The platform provides personalized guidance for college applications, essay writing, and academic planning through both human mentorship and AI assistance.

## 🚀 Features

### For Students
- **Browse Mentors**: Search and filter mentors by specialty, college, rating, and price
- **Book Sessions**: Schedule one-on-one sessions with experienced mentors
- **AI Chatbot**: Get instant answers to college application questions
- **Profile Management**: Manage your profile and booking history

### For Mentors
- **Profile Setup**: Create detailed profiles with specialties and experience
- **Availability Management**: Set your available hours for student bookings
- **Earnings Tracking**: Monitor your earnings and session history
- **Student Interaction**: Connect with students and provide guidance

### Core Features
- **Dual Authentication**: Separate signup flows for students and mentors
- **Payment Processing**: Secure payment handling with Stripe integration
- **Rating System**: 5-star rating system for mentor quality assurance
- **Responsive Design**: Modern, mobile-friendly interface
- **AI Integration**: OpenAI-powered chatbot for instant guidance

## 🛠️ Tech Stack

- **Frontend**: React 18, Next.js 14, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **AI**: OpenAI API
- **Payments**: Stripe
- **Deployment**: Vercel (recommended)

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18+ 
- npm or yarn
- Git

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd mentora_new
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory and add the following environment variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key

# Stripe Configuration
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
STRIPE_SECRET_KEY=your_stripe_secret_key
STRIPE_WEBHOOK_SECRET=your_stripe_webhook_secret

# Cal.com Configuration (for booking system)
CALCOM_API_KEY=your_calcom_api_key
CALCOM_WEBHOOK_SECRET=your_calcom_webhook_secret

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Set up the database schema (see Database Schema section below)
3. Configure Row Level Security (RLS) policies
4. Set up authentication providers

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🗄️ Database Schema

The application uses the following main tables:

- `users` - Core user authentication and role information
- `students` - Student-specific profile data
- `mentors` - Mentor-specific profile data including rates and specialties
- `bookings` - Meeting sessions between students and mentors
- `payments` - Payment transaction records
- `ratings` - Mentor ratings and reviews
- `conversation_sessions` - AI chat conversation management
- `chat_messages` - Individual chat messages

See the full schema in `mentora_all_documentation.md`.

## 🎨 Design System

Mentora uses a custom design system with:

- **Primary Colors**: Calming blue palette (#2C5282, #6A99C9, #E0F2F7)
- **Typography**: Inter font family with consistent sizing
- **Components**: Reusable UI components with Tailwind CSS
- **Responsive**: Mobile-first design approach

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (dashboard)/       # Protected dashboard pages
│   ├── (public)/          # Public pages
│   └── api/               # API routes
├── components/            # Reusable React components
│   ├── common/           # Generic UI components
│   ├── mentors/          # Mentor-specific components
│   └── ai/               # AI chatbot components
├── lib/                  # Utility functions and configurations
├── types/                # TypeScript type definitions
└── data/                 # Mock data for development
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on push

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🔐 Security Features

- **Authentication**: Secure user authentication with Supabase Auth
- **Authorization**: Role-based access control (Student/Mentor)
- **Data Protection**: Row Level Security (RLS) policies
- **Payment Security**: Stripe integration for secure payments
- **Input Validation**: Comprehensive form validation
- **XSS Protection**: Sanitized user inputs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Email: support@mentora.com
- Documentation: [docs.mentora.com](https://docs.mentora.com)
- Issues: [GitHub Issues](https://github.com/your-repo/issues)

## 🗺️ Roadmap

### Phase 1 (MVP) - ✅ Complete
- [x] User authentication (Students & Mentors)
- [x] Mentor browsing and filtering
- [x] Basic booking system
- [x] AI chatbot integration
- [x] Payment processing
- [x] Rating system

### Phase 2 - 🚧 In Progress
- [ ] Advanced booking calendar
- [ ] Video conferencing integration
- [ ] Mentor verification system
- [ ] Advanced analytics
- [ ] Mobile app

### Phase 3 - 📋 Planned
- [ ] Group sessions
- [ ] Course marketplace
- [ ] International expansion
- [ ] Advanced AI features
- [ ] Community features

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Supabase](https://supabase.com/) for backend services
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [OpenAI](https://openai.com/) for AI capabilities
- [Stripe](https://stripe.com/) for payment processing

---

Built with ❤️ for students navigating their college journey.
