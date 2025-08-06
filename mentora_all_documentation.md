# Mentora

## Project Description
I want to build a college counselor ai  app called Mentora. this will have two sign ups as mentors and students. mentors will be able to sign in as mentors and open available hours for meeting and students will sign in as studemts and can book meeting with mentors for a a few dolars. mentors will have ratings out of 5 stars and their profiles, their resumes, the college they graduated or they are studying in. the target audience of this app is high schoolers who are struggling in the college selection and building up a cv for their common applicaitons. another feature will be a ai chatbot that is specialized on colleges and application routes around the world. ı will implement an open ai api, a booking api like cal.com and a payment api like stripe later. 

## Product Requirements Document
1.  **Introduction**
    *   **Project Name:** Mentora
    *   **Document Type:** Product Requirements Document (PRD)
    *   **Version:** 1.0
    *   **Date:** [Current Date]
    *   **Purpose:** This document outlines the requirements, goals, features, and specifications for Mentora, an AI-powered college counselor application. It serves as a guiding resource for the development team, ensuring alignment with project objectives and user needs.
    *   **Executive Summary:** Mentora is an innovative application designed to connect high school students with experienced college mentors. It facilitates personalized guidance on college selection and application processes, including CV building, through a secure and accessible platform. The app features a dual sign-up system for students and mentors, an AI chatbot specialized in college admissions, a booking system for paid sessions, and a comprehensive mentor rating and profile display. The primary goal is to provide affordable, convenient, and expert college guidance to high schoolers globally.

2.  **Project Goals & Objectives**
    *   **Primary Goal:** To provide high schoolers with quick, easy, and affordable access to mentorship and tailored suggestions for their college journey from experienced individuals.
    *   **Key Objectives:**
        *   Develop an accessible platform for desktop use, minimizing reliance on specific network conditions.
        *   Establish a marketplace where mentors can offer their services and students can book sessions seamlessly.
        *   Integrate an intelligent AI chatbot to provide general and personalized college application guidance.
        *   Ensure a cost-effective solution for students compared to traditional counseling services.
        *   Create a positive and calming user experience for a potentially stressful user demographic.

3.  **Target Audience**
    *   **Primary Audience:** High school students who are struggling with: 
        *   College selection processes.
        *   Building effective CVs for common applications.
        *   Navigating global college application routes.
    *   **Secondary Audience:** Individuals (college graduates or current students) willing to share their college application experiences and academic insights as mentors.

4.  **User Roles & Personas**
    *   **Student:**
        *   **Description:** A high school student seeking guidance for college applications, general advice, or specific help with essays/CVs. They are looking for affordable and accessible mentorship.
        *   **Needs:** Easy navigation, clear mentor profiles, simple booking process, relevant AI assistance, secure payment, ability to track meetings.
    *   **Mentor:**
        *   **Description:** A college graduate or current student with experience in college applications and academic life. They want to offer their expertise and earn income through flexible scheduling.
        *   **Needs:** Easy profile setup, clear availability management, reliable payment processing, performance tracking, secure platform to interact with students.

5.  **User Journeys & Workflows**
    *   **Student User Journey:**
        1.  **Account Creation/Login:** Student signs up for a new account or logs into an existing one.
        2.  **Dashboard Access:** Student lands on their personalized dashboard post-login.
        3.  **Mentor Discovery:** Student browses available mentors, utilizing search and filter functionalities (e.g., by college, specialty, rating).
        4.  **Mentor Profile View:** Student selects a mentor to view their detailed profile, including bio, resume, academic background, ratings, specialties, and available meeting times.
        5.  **Session Booking:** Student selects a suitable time slot from the mentor's calendar. The fixed price for the session is clearly displayed.
        6.  **Payment & Confirmation:** Student proceeds with payment via Stripe. Upon successful payment, the meeting is booked, and confirmations are sent to both student and mentor.
        7.  **Meeting Management:** Student can view upcoming and past meetings on their "Bookings" page.
        8.  **AI Chatbot Interaction:** Student navigates to the AI chatbot page to ask questions about colleges, application routes, or seek general guidance.
    *   **Mentor User Journey:**
        1.  **Account Creation/Login:** Mentor signs up for a new account (specifying "Mentor" role) or logs into an existing one.
        2.  **Profile Setup & Customization:** Mentor fills in their profile information, including:
            *   Name, Bio, Profile Picture.
            *   Colleges graduated from or currently studying in.
            *   Resume upload.
            *   Areas of specialization (e.g., specific colleges, essay review, STEM applications, arts applications).
            *   Hourly rate (within platform-defined range: $5-$25/hour).
        3.  **Availability Management:** Mentor sets and manages their available hours for meetings.
        4.  **Dashboard Access:** Mentor accesses their personalized dashboard to view upcoming meetings, past sessions, earnings, and payout history.
        5.  **Session Delivery:** Mentor conducts booked sessions.
        6.  **Payouts:** Mentor receives payouts on a weekly or biweekly basis via selected method (bank transfer/PayPal), provided the minimum payout threshold ($20) is met.

6.  **Feature Requirements (MVP)**
    *   **6.1. Core Platform Features:**
        *   **Landing Page:** Informative and inviting page introducing Mentora's value proposition.
        *   **Sign-Up/Login Pages:**
            *   Separate registration flows for "Student" and "Mentor" roles.
            *   Secure user authentication (Supabase Auth).
            *   Password reset functionality.
        *   **Personal Dashboard:**
            *   Customized view for Students (upcoming meetings, browsing mentors, AI chatbot access).
            *   Customized view for Mentors (upcoming meetings, earnings overview, profile management, availability management).
        *   **Bookings Page:** Centralized view for both students and mentors to see:
            *   Upcoming meetings (date, time, mentor/student name).
            *   Past meetings (date, time, mentor/student name, feedback/rating option for students).
    *   **6.2. Mentor-Specific Features:**
        *   **Mentor Browse Page:**
            *   Display of available mentors with their profile picture, name, primary college/university, and average rating.
            *   Ability to filter mentors by placeholder categories (e.g., "Engineering," "Liberal Arts," "Ivy League").
            *   Placeholder "fake personas" for initial MVP population.
        *   **Mentor Profile Page:**
            *   Dedicated page for each mentor, accessible from the browse page.
            *   Detailed "About Me" section (bio, specialties).
            *   Display of uploaded Resume (e.g., PDF viewer or linked download).
            *   List of colleges graduated from or currently attending.
            *   Overall rating (out of 5 stars) and potentially a summary of reviews.
            *   Interactive calendar displaying available meeting times for booking.
        *   **Profile Customization:** Mentors can edit their public profile details, including bio, profile picture, academic history, and set their hourly rate within the platform's specified range.
        *   **Availability Management:** Mentors can open/close specific time slots for meetings, synchronized with the booking system.
    *   **6.3. Student-Specific Features:**
        *   **Meeting Booking:** Students can select a mentor's available time slot and proceed to book a session. The price will be clearly displayed before confirmation.
    *   **6.4. AI Chatbot:**
        *   Dedicated page for the AI chatbot.
        *   Powered by OpenAI API.
        *   **Intelligence Scope:** Specialized knowledge base covering colleges and application routes worldwide.
        *   **Tone & Personalization:** Designed to be motivational and supportive. Capable of providing personalized comments and guidance based on chat context (though full personalization may evolve beyond MVP).
    *   **6.5. Monetization & Payments:**
        *   **Pricing:** Mentors define their hourly rates within a platform range ($5-$25/hour).
        *   **Commission:** Platform automatically deducts a commission (10-20%) from each successful booking.
        *   **Payment Gateway:** Integration with Stripe API for secure processing of student payments.
        *   **Payouts:** Mentors receive weekly or biweekly payouts via bank transfer or PayPal, subject to a minimum payout threshold ($20).
        *   **Earnings Dashboard:** Mentors have a dashboard to track their earnings, completed sessions, and payout history.

7.  **Data Management, Security, and Privacy**
    *   **Compliance:** Adherence to data protection regulations including GDPR, CCPA. Consideration for COPPA compliance if users under 13 are permitted (currently focused on high schoolers).
    *   **Data Minimization:** Only essential data will be collected and stored.
    *   **Encryption:**
        *   Strong encryption for user authentication credentials.
        *   Secure storage of Personally Identifiable Information (PII) for both students and mentors.
        *   Encryption of data at rest and in transit.
    *   **Access Control:** Strict access controls to sensitive user data, ensuring only authorized personnel and systems can access it.
    *   **Anticipated Data Types:**
        *   **User Profiles:** Name, email, role (student/mentor), school/university affiliation, profile picture, bio.
        *   **Mentor Specific:** Resume, areas of specialization, hourly rate, rating data.
        *   **Booking Details:** Meeting time, date, duration, participants (student and mentor IDs), session status.
        *   **Payment Information:** Transaction IDs, amount, commission details (no raw credit card data stored on Mentora's servers).
        *   **Chat Logs:** Conversation history with the AI chatbot, stored with explicit user consent for potential AI personalization and improvement.
    *   **Data Retention Policies:** Clear policies on data retention periods, regularly reviewed.
    *   **User Rights:** Users will have the ability to opt-in to data processing where required and to request deletion of their data.

8.  **Technical Specifications**
    *   **8.1. Technology Stack:**
        *   **Frontend:** React, Tailwind CSS
        *   **Backend:** Next.js
        *   **Deployment:** Vercel
        *   **Authentication & Database:** Supabase
    *   **8.2. API Integrations:**
        *   **AI Chatbot:** OpenAI API
        *   **Booking System:** Integration with a Cal.com-like API (or custom build to mimic functionality).
        *   **Payment Processing:** Stripe API
    *   **8.3. Performance & Scalability (MVP Focus):**
        *   **Initial Capacity:** Designed to support 5-10 concurrent students and 2-3 active mentors efficiently.
        *   **Scalability Consideration:** While MVP focuses on a small user base, the chosen tech stack (Next.js, Vercel, Supabase) inherently supports future scalability for a larger user base without significant architectural changes.

9.  **User Interface (UI) & User Experience (UX) Guidelines**
    *   **Aesthetic:** Modern, professional, clean.
    *   **Usability:** Intuitive and easy-to-navigate interface, minimizing cognitive load for high school students.
    *   **Color Palette:** Predominantly calming blue tones to foster a sense of ease and trust. Complementary colors will be used sparingly to highlight key actions or information.
    *   **Branding:** Consistent application of Mentora branding elements (logo, typography) across the platform.
    *   **Responsiveness:** UI will be designed to be responsive across various device sizes (desktop-first approach for MVP).

10. **Timeline, Budget & Project Priorities (MVP)**
    *   **Priorities:** The immediate focus is solely on delivering the Minimum Viable Product (MVP) as outlined in this document. There are no competing priorities for this initial phase.
    *   **Timeline:** No fixed launch date for the MVP at this time.
    *   **Budget:** No specific budget allocated for the MVP at this time.

11. **Open Questions & Future Considerations (Out of Scope for MVP)**
    *   Detailed categorization and tagging system for mentors beyond initial broad categories.
    *   Comprehensive review/feedback system for students to rate mentors post-session.
    *   Mentor verification process (e.g., background checks, credential verification).
    *   Group sessions or workshops functionality.
    *   Mobile application development.
    *   Enhanced personalization features for the AI chatbot based on user's specific profile/goals.
    *   Reporting and analytics for platform administrators.
    *   Referral programs or affiliate marketing.
    *   Multi-language support.

## Technology Stack
TECHSTACK

The following technologies and tools are recommended for the development and operation of Mentora, aligning with project goals, technical preferences, and scalability needs.

1.  Frontend Development
    *   **Framework:** React
        *   **Justification:** Chosen due to explicit user preference, React is a leading JavaScript library for building dynamic and interactive user interfaces. Its component-based architecture promotes reusability, maintainability, and efficient development, crucial for crafting Mentora's varied dashboards, mentor profiles, and booking interfaces. The extensive ecosystem and community support ensure access to robust tooling and resources.
    *   **Framework (with SSR/SSG):** Next.js
        *   **Justification:** Aligned with user preference, Next.js extends React's capabilities by providing server-side rendering (SSR), static site generation (SSG), and API routes. This unified framework simplifies development by allowing both frontend and backend logic within a single codebase, improving initial load performance and developer experience. Its file-system based routing will streamline page creation for student dashboards, mentor profiles, and the AI chatbot.
    *   **Styling:** Tailwind CSS
        *   **Justification:** As preferred by the user, Tailwind CSS is a utility-first CSS framework that facilitates rapid UI development. It enables the creation of a "modern, professional, clean, and calming" aesthetic without writing custom CSS, ensuring a consistent and pleasant user experience that eases the mind of high school students. Its direct integration with React and Next.js ensures a smooth styling workflow.

2.  Backend Development
    *   **Framework:** Next.js (API Routes)
        *   **Justification:** Leveraging Next.js API Routes is a core preference, allowing the backend to reside within the same codebase as the frontend. This simplifies deployment (especially on Vercel) and development, offering a serverless function-like environment ideal for handling API calls for user authentication, data retrieval (mentors, bookings), and integrations with external services like OpenAI and Stripe.
    *   **Runtime:** Node.js
        *   **Justification:** As the underlying runtime for Next.js API Routes, Node.js offers a performant, scalable, and non-blocking I/O model. Its JavaScript-centric nature ensures a consistent language across the entire stack, simplifying development and reducing context switching for developers.

3.  Database
    *   **Technology:** Supabase (PostgreSQL)
        *   **Justification:** Explicitly chosen by the user, Supabase provides a powerful and reliable PostgreSQL database. PostgreSQL is a robust relational database well-suited for managing structured data such as user profiles, mentor availability, booking details, ratings, and chat logs. Its capabilities ensure data integrity, especially critical for sensitive personal information and financial transaction records. Supabase's managed service simplifies database operations, scaling, and backups.

4.  Authentication & Authorization
    *   **Technology:** Supabase Auth
        *   **Justification:** A direct preference, Supabase Auth integrates seamlessly with the Supabase database. It offers secure, pre-built user management functionalities including sign-up, login (for both students and mentors), password recovery, and email verification. This minimizes development effort for critical security features, ensuring strong encryption for authentication and robust access control mechanisms for distinct user roles.

5.  Deployment & Hosting
    *   **Platform:** Vercel
        *   **Justification:** The preferred deployment platform, Vercel is highly optimized for Next.js applications. It offers seamless Git integration for continuous deployment, automatic scaling, a global CDN for fast content delivery, and serverless functions for API routes. This simplifies infrastructure management, allowing the team to focus on feature development rather than DevOps, aligning with the project's "no budget" and "no launch date" MVP focus.

6.  APIs & Integrations
    *   **AI Chatbot:** OpenAI API
        *   **Justification:** Essential for powering Mentora's specialized AI chatbot. This API will provide access to advanced large language models, enabling the chatbot to answer questions on colleges and application routes worldwide, offer personalized guidance, and maintain a motivational and supportive tone.
    *   **Payment Processing:** Stripe API
        *   **Justification:** As the chosen payment gateway, the Stripe API will handle all financial transactions. It will facilitate secure student payments, automatic deduction of platform commissions, and streamlined payouts to mentors (via bank transfer or PayPal), providing a robust and trusted payment infrastructure.
    *   **Booking Management:** Cal.com API (or equivalent)
        *   **Justification:** While core booking logic will be custom, integrating with an API like Cal.com's can enhance scheduling functionalities, handle complex time zone conversions, and provide calendar synchronization capabilities, streamlining the process of students booking meetings and mentors managing their availability.

7.  Data Management, Security & Compliance
    *   **Principles & Practices:**
        *   **Encryption:** Data will be encrypted both at rest (leveraging Supabase's inherent database encryption and PostgreSQL features) and in transit (via HTTPS/TLS for all communication, handled by Vercel).
        *   **Access Control:** Robust role-based access control will be implemented, utilizing Supabase's Row Level Security (RLS) to ensure that users (students/mentors) can only access data relevant to their roles and permissions. This is crucial for safeguarding sensitive PII.
        *   **Compliance:** Adherence to data privacy regulations such as GDPR, CCPA, and potentially COPPA (if users under 13 are permitted) will be a top priority. This includes implementing clear data retention policies, obtaining explicit user consent for data collection and storage (especially chat logs for AI personalization), and providing mechanisms for users to delete their data.
        *   **Data Minimization:** Only necessary data will be collected and stored, reducing the attack surface and enhancing privacy.
        *   **Secure Coding Practices:** Adherence to best practices for secure development, including input validation, protection against common web vulnerabilities (XSS, SQL injection - mitigated by ORM/Supabase APIs), and secure handling of API keys via environment variables.

8.  Version Control
    *   **Technology:** Git
        *   **Justification:** Git is the industry standard for distributed version control, essential for collaborative development, tracking code changes, managing different feature branches, and facilitating code reviews.
    *   **Platform:** GitHub (Recommended)
        *   **Justification:** GitHub provides cloud-hosted Git repositories with robust features like pull requests, issue tracking, and project management tools. Its seamless integration with Vercel simplifies the continuous deployment pipeline.

9.  Monitoring & Logging
    *   **Tools:** Vercel Analytics & Supabase Logs
        *   **Justification:** For an MVP, the built-in monitoring solutions provided by Vercel (for application performance and serverless function execution) and Supabase (for database queries and authentication events) will be sufficient. These tools provide valuable insights into application health, performance bottlenecks, and potential issues.

## Project Structure
PROJECT STRUCTURE

This document outlines the file and folder organization for the Mentora application, providing a detailed overview of the project's architecture. The structure is designed to promote modularity, maintainability, and scalability, leveraging Next.js's App Router convention for clear separation of concerns.

```
.
├── public/
│   ├── images/                 # Static images (logos, avatars, backgrounds)
│   │   ├── logo.png
│   │   ├── mentor-placeholder.jpg
│   │   └── hero-background.jpg
│   ├── icons/                  # SVG icons or icon sets
│   │   └── user.svg
│   └── favicon.ico             # Website favicon
├── src/
│   ├── app/                    # Next.js App Router root
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx          # Login page for students and mentors
│   │   │   ├── signup/page.tsx         # Signup page for students and mentors
│   │   │   ├── forgot-password/page.tsx # Password recovery page
│   │   │   └── layout.tsx              # Shared layout for authentication pages
│   │   ├── (dashboard)/
│   │   │   ├── student/                # Student-specific dashboard pages
│   │   │   │   ├── page.tsx            # Student dashboard overview
│   │   │   │   ├── mentors/            # Mentor browsing section
│   │   │   │   │   ├── page.tsx        # Browse all mentors with filters
│   │   │   │   │   └── [mentorId]/page.tsx # Individual mentor profile page
│   │   │   │   ├── bookings/page.tsx   # Student's upcoming and past bookings
│   │   │   │   └── profile/page.tsx    # Student's personal profile settings
│   │   │   ├── mentor/                 # Mentor-specific dashboard pages
│   │   │   │   ├── page.tsx            # Mentor dashboard overview
│   │   │   │   ├── availability/page.tsx # Mentor's meeting hour settings
│   │   │   │   ├── bookings/page.tsx   # Mentor's upcoming and past bookings
│   │   │   │   └── profile/page.tsx    # Mentor's personal profile settings (bio, resume, college)
│   │   │   └── layout.tsx              # Shared layout for authenticated dashboard pages
│   │   ├── (public)/
│   │   │   ├── page.tsx                # Landing page of the application
│   │   │   ├── about/page.tsx          # "About Us" page
│   │   │   ├── contact/page.tsx        # "Contact Us" page
│   │   │   ├── ai-chatbot/page.tsx     # Dedicated page for the AI chatbot
│   │   │   └── layout.tsx              # Shared layout for public-facing pages
│   │   ├── api/                    # Next.js API Routes for backend logic
│   │   │   ├── auth/
│   │   │   │   ├── signup/route.ts     # Handles user registration (Supabase auth)
│   │   │   │   ├── login/route.ts      # Handles user login
│   │   │   │   └── logout/route.ts     # Handles user logout
│   │   │   ├── users/
│   │   │   │   ├── [userId]/route.ts   # GET/PUT/DELETE specific user data
│   │   │   │   └── route.ts            # (e.g., PUT for current user's own profile)
│   │   │   ├── mentors/
│   │   │   │   ├── route.ts            # GET all mentors, POST new mentor profile
│   │   │   │   └── [mentorId]/
│   │   │   │       ├── route.ts        # GET/PUT/DELETE specific mentor profile
│   │   │   │       ├── availability/route.ts # GET/PUT mentor's available slots
│   │   │   │       └── ratings/route.ts # GET mentor ratings
│   │   │   ├── bookings/
│   │   │   │   ├── route.ts            # GET all bookings, POST new booking
│   │   │   │   └── [bookingId]/route.ts # GET/PUT/DELETE specific booking
│   │   │   ├── payments/
│   │   │   │   ├── create-checkout-session/route.ts # Stripe checkout session creation
│   │   │   │   └── webhook/route.ts    # Stripe webhook endpoint for payment confirmation
│   │   │   ├── ai/
│   │   │   │   └── chat/route.ts       # Endpoint for OpenAI API interaction (chatbot)
│   │   │   └── webhooks/
│   │   │       └── calcom/route.ts     # Webhook listener for Cal.com booking events (if applicable)
│   │   ├── layout.tsx              # Root layout for the entire application
│   │   ├── global-error.tsx        # Custom error page for all routes
│   │   ├── loading.tsx             # Global loading component
│   │   └── not-found.tsx           # Custom 404 not found page
│   ├── components/                 # Reusable React components
│   │   ├── common/                 # Generic, cross-cutting UI components
│   │   │   ├── Button.tsx          # Styled button component
│   │   │   ├── Input.tsx           # Styled input field component
│   │   │   ├── Modal.tsx           # Generic modal component
│   │   │   ├── Spinner.tsx         # Loading spinner component
│   │   │   ├── Navbar.tsx          # Top navigation bar
│   │   │   ├── Footer.tsx          # Application footer
│   │   │   ├── RatingStars.tsx     # Star rating display component
│   │   │   └── LoadingOverlay.tsx  # Full-screen loading overlay
│   │   ├── auth/                   # Components specific to authentication
│   │   │   └── AuthForm.tsx        # Reusable login/signup form structure
│   │   ├── mentors/                # Components for mentor display and interaction
│   │   │   ├── MentorCard.tsx      # Component for displaying a mentor's summary (on browse page)
│   │   │   ├── MentorProfileDetails.tsx # Detailed mentor profile display
│   │   │   ├── MentorAvailabilityCalendar.tsx # Calendar for booking sessions
│   │   │   └── MentorFilter.tsx    # Component for filtering mentor list
│   │   ├── bookings/               # Components for managing bookings
│   │   │   ├── BookingCard.tsx     # Component to display individual booking details
│   │   │   └── BookingConfirmationModal.tsx # Modal for confirming a booking
│   │   ├── dashboard/              # Components used within student/mentor dashboards
│   │   │   └── SidebarNav.tsx      # Sidebar navigation for dashboards
│   │   └── ai/                     # Chatbot specific UI components
│   │       ├── ChatbotInterface.tsx # Main chatbot UI component
│   │       └── ChatMessage.tsx     # Component for displaying individual chat messages
│   ├── hooks/                      # Custom React hooks for shared logic
│   │   ├── useAuth.ts              # Hook for authentication state and actions
│   │   ├── useBookings.ts          # Hook for fetching and managing bookings
│   │   ├── useMentors.ts           # Hook for fetching and filtering mentors
│   │   ├── useChat.ts              # Hook for chatbot interaction logic
│   │   └── usePayment.ts           # Hook for handling payment related actions
│   ├── lib/                        # Utility functions, helpers, external service integrations
│   │   ├── supabase.ts             # Supabase client initialization and helper functions
│   │   ├── openai.ts               # OpenAI API client initialization and integration helpers
│   │   ├── stripe.ts               # Stripe API client initialization and payment processing helpers
│   │   ├── calcom.ts               # Cal.com API integration for scheduling
│   │   ├── utils.ts                # General utility functions (date, string, validation)
│   │   ├── constants.ts            # Application-wide constants (e.g., pricing ranges, commission rates)
│   │   └── auth-helpers.ts         # Server-side and client-side authentication helpers
│   ├── styles/                     # Global styles and Tailwind CSS configuration
│   │   └── globals.css             # Main CSS file, imports Tailwind directives
│   ├── types/                      # TypeScript type definitions for data structures
│   │   ├── auth.ts                 # Types related to authentication data
│   │   ├── user.ts                 # Base user types
│   │   ├── mentor.ts               # Types for mentor profiles and data
│   │   ├── booking.ts              # Types for booking details
│   │   ├── chat.ts                 # Types for chatbot messages and state
│   │   └── index.d.ts              # General or global type declarations
│   └── data/                       # Mock data or static application data for MVP/development
│       ├── mentors.ts              # Placeholder/fake mentor data for browsing
│       └── colleges.ts             # Static list of colleges (e.g., for AI context or filters)
├── .env.local                  # Environment variables for local development (not committed)
├── .env.example                # Example environment variables (for deployment setup)
├── next.config.js              # Next.js configuration file
├── tailwind.config.ts          # Tailwind CSS configuration file
├── postcss.config.js           # PostCSS configuration for Tailwind CSS processing
├── tsconfig.json               # TypeScript configuration file
├── package.json                # Project dependencies and scripts
├── pnpm-lock.yaml              # pnpm lock file (or yarn.lock/package-lock.json if different package manager)
├── README.md                   # Project README file (overview, setup, usage)
└── .gitignore                  # Specifies files and directories to be ignored by Git
```

**Directory and File Explanations:**

*   **`public/`**: Contains static assets served directly by Next.js. This includes images, icons, and the favicon. Images are categorized for better organization.

*   **`src/`**: The root directory for all source code.
    *   **`app/`**: Follows Next.js 13+ App Router conventions. Pages are organized into route groups (`(auth)`, `(dashboard)`, `(public)`) for logical grouping without affecting URL paths. API routes are co-located within `app/api`.
        *   **`(auth)/`**: Contains pages related to user authentication (login, signup, password recovery). `layout.tsx` here provides a consistent UI for these pages.
        *   **`(dashboard)/`**: Houses all pages accessible after a user logs in. It's further divided into `student/` and `mentor/` to separate role-specific interfaces. Each role has its dashboard overview, mentor browsing/management, booking history, and profile settings. `layout.tsx` applies a consistent dashboard layout (e.g., with a sidebar).
        *   **`(public)/`**: Contains pages accessible to all visitors (landing page, about, contact, and the AI chatbot page). `layout.tsx` applies a consistent public layout.
        *   **`api/`**: Next.js API Routes. These endpoints handle backend logic, interact with Supabase, and integrate with third-party APIs (OpenAI, Stripe, Cal.com). Routes are organized by resource (auth, users, mentors, bookings, payments, AI, webhooks) for clarity.
        *   **`layout.tsx`**: The root layout for the entire application, defining common elements like `<html>` and `<body>` tags.
        *   **`global-error.tsx`**, **`loading.tsx`**, **`not-found.tsx`**: Next.js built-in files for handling global errors, loading states, and 404 pages respectively.

    *   **`components/`**: Houses all reusable React components. Components are categorized by their functionality or scope to enhance discoverability and reusability.
        *   **`common/`**: General-purpose UI components used across the application.
        *   **`auth/`**: Components specifically designed for authentication forms/flows.
        *   **`mentors/`**: Components related to displaying and interacting with mentor profiles and lists.
        *   **`bookings/`**: Components for displaying and managing meeting bookings.
        *   **`dashboard/`**: Components frequently used within the student and mentor dashboards.
        *   **`ai/`**: Components specific to the AI chatbot interface.

    *   **`hooks/`**: Contains custom React hooks. These hooks encapsulate stateful logic and side effects, making component logic cleaner and more reusable across different parts of the application.

    *   **`lib/`**: A collection of utility functions, API clients, and helper modules for integrating with external services (Supabase, OpenAI, Stripe, Cal.com). Also includes general utility functions and application-wide constants.

    *   **`styles/`**: Contains global stylesheets, primarily `globals.css` which imports Tailwind CSS directives and any custom global styles. Styling is heavily reliant on Tailwind CSS for utility-first development.

    *   **`types/`**: Dedicated directory for TypeScript type definitions. This helps maintain strong typing throughout the application, ensuring data consistency and improving developer experience.

    *   **`data/`**: Stores static data or mock data primarily used for development, MVP stages, or for populating initial dropdowns/lists (e.g., placeholder mentor data, list of colleges).

*   **`.env.local`**: Stores sensitive environment variables for local development. This file is excluded from version control for security.

*   **`.env.example`**: Provides an example of required environment variables for deployment, without containing actual sensitive values.

*   **`next.config.js`**: Next.js specific configurations, such as image optimization, internationalization settings, or custom webpack configurations.

*   **`tailwind.config.ts`**: Configuration file for Tailwind CSS, where custom themes, colors, fonts, and plugins are defined.

*   **`postcss.config.js`**: PostCSS configuration, typically used for processing CSS with plugins like Autoprefixer and Tailwind CSS.

*   **`tsconfig.json`**: TypeScript compiler configuration, defining how TypeScript files are compiled.

*   **`package.json`**: Lists project metadata, scripts, and all dependencies (both production and development).

*   **`pnpm-lock.yaml`**: A lock file generated by pnpm (or `yarn.lock`/`package-lock.json` if using Yarn/npm), ensuring consistent dependency installations across environments.

*   **`README.md`**: Provides a general overview of the project, setup instructions, and deployment details.

*   **`.gitignore`**: Specifies files and directories that Git should ignore, preventing sensitive information or build artifacts from being committed to the repository.
```

## Database Schema Design
SCHEMADESIGN

This section outlines the database schema design for the Mentora application, detailing the entities, their attributes, and the relationships between them. The design aims to support core functionalities such as user authentication (students and mentors), mentor profiles, meeting scheduling, payments, ratings, and the AI chatbot. Supabase (PostgreSQL) is the chosen database, so data types and conventions are aligned with PostgreSQL.

DATABASE SCHEMA OVERVIEW

The database is structured around key entities: Users (Students, Mentors), Meetings (Bookings), Financial Transactions (Payments, Payouts), Mentor Specifics (Availability, Specialties, Ratings), and AI Chat Interactions.

I. ENTITIES AND TABLES

1.  
**Table: users**
*Purpose:* Stores core user authentication and role information, serving as a central identity for both students and mentors.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the user.
    *   `email` (VARCHAR(255), UNIQUE, NOT NULL): User's email address, used for login.
    *   `password_hash` (VARCHAR(255), NOT NULL): Hashed password for security.
    *   `role` (ENUM('student', 'mentor', 'admin'), NOT NULL): Specifies the user's role in the application.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the user record was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the user record.

2.  
**Table: students**
*Purpose:* Stores specific profile information for users with the 'student' role.
*Columns:*
    *   `user_id` (UUID, Primary Key, Foreign Key to `users.id`): Links to the corresponding user in the `users` table.
    *   `first_name` (VARCHAR(100), NOT NULL): Student's first name.
    *   `last_name` (VARCHAR(100), NOT NULL): Student's last name.
    *   `profile_picture_url` (TEXT, NULLABLE): URL to the student's profile picture.
    *   `bio` (TEXT, NULLABLE): Short description or personal statement from the student.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the student profile was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the student profile.

3.  
**Table: mentors**
*Purpose:* Stores specific profile information for users with the 'mentor' role.
*Columns:*
    *   `user_id` (UUID, Primary Key, Foreign Key to `users.id`): Links to the corresponding user in the `users` table.
    *   `first_name` (VARCHAR(100), NOT NULL): Mentor's first name.
    *   `last_name` (VARCHAR(100), NOT NULL): Mentor's last name.
    *   `profile_picture_url` (TEXT, NULLABLE): URL to the mentor's profile picture.
    *   `bio` (TEXT, NULLABLE): Mentor's professional biography or introduction.
    *   `resume_url` (TEXT, NULLABLE): URL to the mentor's resume document.
    *   `college_graduated` (VARCHAR(255), NULLABLE): Name of the college/university the mentor graduated from.
    *   `college_studying` (VARCHAR(255), NULLABLE): Name of the college/university the mentor is currently studying at.
    *   `hourly_rate_usd_cents` (INTEGER, NOT NULL): Mentor's hourly rate in USD cents (e.g., 500 for $5.00).
    *   `average_rating` (NUMERIC(2,1), NULLABLE): Denormalized average rating out of 5 stars, cached for quick access.
    *   `is_active` (BOOLEAN, DEFAULT TRUE): Indicates if the mentor's profile is publicly visible and bookable.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the mentor profile was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the mentor profile.

4.  
**Table: specialties**
*Purpose:* Defines categories of expertise that mentors can specialize in.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the specialty.
    *   `name` (VARCHAR(100), UNIQUE, NOT NULL): Name of the specialty (e.g., "Common App", "STEM Essay", "Interview Prep").
    *   `description` (TEXT, NULLABLE): A brief description of the specialty.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the specialty was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the specialty.

5.  
**Table: mentor_specialties**
*Purpose:* Junction table to establish a many-to-many relationship between mentors and specialties.
*Columns:*
    *   `mentor_id` (UUID, Primary Key, Foreign Key to `mentors.user_id`): ID of the mentor.
    *   `specialty_id` (UUID, Primary Key, Foreign Key to `specialties.id`): ID of the specialty.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the association was created.

6.  
**Table: mentor_availability**
*Purpose:* Stores time slots when mentors are available for meetings.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the availability slot.
    *   `mentor_id` (UUID, Foreign Key to `mentors.user_id`, NOT NULL): The mentor offering the slot.
    *   `start_time` (TIMESTAMPTZ, NOT NULL): The start time of the available slot.
    *   `end_time` (TIMESTAMPTZ, NOT NULL): The end time of the available slot.
    *   `is_booked` (BOOLEAN, DEFAULT FALSE, NOT NULL): Flag indicating if the slot has been booked.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the slot was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the slot.

7.  
**Table: bookings**
*Purpose:* Records confirmed meeting sessions between students and mentors.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the booking.
    *   `student_id` (UUID, Foreign Key to `students.user_id`, NOT NULL): The student who booked the meeting.
    *   `mentor_id` (UUID, Foreign Key to `mentors.user_id`, NOT NULL): The mentor for the meeting.
    *   `availability_slot_id` (UUID, Foreign Key to `mentor_availability.id`, UNIQUE, NULLABLE): The specific availability slot booked. Can be null if Cal.com handles slot creation dynamically.
    *   `start_time` (TIMESTAMPTZ, NOT NULL): The actual start time of the meeting.
    *   `end_time` (TIMESTAMPTZ, NOT NULL): The actual end time of the meeting.
    *   `duration_minutes` (INTEGER, NOT NULL): Calculated duration of the meeting in minutes.
    *   `price_usd_cents` (INTEGER, NOT NULL): The total price charged for this specific session.
    *   `status` (ENUM('pending', 'confirmed', 'completed', 'canceled', 'refunded'), NOT NULL): Current status of the booking.
    *   `payment_id` (UUID, Foreign Key to `payments.id`, UNIQUE, NULLABLE): Link to the associated payment transaction.
    *   `meeting_link` (TEXT, NULLABLE): URL for the virtual meeting (e.g., Zoom, Google Meet link from Cal.com).
    *   `student_notes` (TEXT, NULLABLE): Notes from the student regarding the meeting.
    *   `mentor_notes` (TEXT, NULLABLE): Notes from the mentor regarding the meeting.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the booking was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the booking.

8.  
**Table: payments**
*Purpose:* Records all payment transactions processed through the platform (e.g., Stripe).
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the payment record.
    *   `booking_id` (UUID, Foreign Key to `bookings.id`, UNIQUE, NOT NULL): The booking associated with this payment.
    *   `stripe_charge_id` (VARCHAR(255), UNIQUE, NOT NULL): Unique ID from Stripe for the charge.
    *   `amount_usd_cents` (INTEGER, NOT NULL): The total amount charged to the student in USD cents.
    *   `platform_commission_usd_cents` (INTEGER, NOT NULL): The commission taken by Mentora in USD cents.
    *   `mentor_payout_usd_cents` (INTEGER, NOT NULL): The amount to be paid out to the mentor for this session.
    *   `status` (ENUM('initiated', 'succeeded', 'failed', 'refunded'), NOT NULL): Current status of the payment.
    *   `processed_at` (TIMESTAMPTZ, NULLABLE): Timestamp when the payment was successfully processed.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the payment record was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the payment record.

9.  
**Table: mentor_payouts**
*Purpose:* Tracks individual amounts owed and paid to mentors from specific sessions, part of a larger payout batch.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the individual payout record.
    *   `mentor_id` (UUID, Foreign Key to `mentors.user_id`, NOT NULL): The mentor receiving the payout.
    *   `payment_id` (UUID, Foreign Key to `payments.id`, UNIQUE, NOT NULL): The payment record contributing to this payout.
    *   `amount_usd_cents` (INTEGER, NOT NULL): The specific amount from this payment going to the mentor.
    *   `payout_batch_id` (UUID, Foreign Key to `payout_batches.id`, NULLABLE): Links to the batch payout if consolidated.
    *   `status` (ENUM('pending', 'processed', 'failed'), NOT NULL): Status of this individual payout item.
    *   `processed_at` (TIMESTAMPTZ, NULLABLE): Timestamp when this specific payout amount was processed.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the payout record was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the payout record.

10. 
**Table: payout_batches**
*Purpose:* Groups multiple `mentor_payouts` into single, consolidated payments to mentors (e.g., weekly or bi-weekly).
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the payout batch.
    *   `mentor_id` (UUID, Foreign Key to `mentors.user_id`, NOT NULL): The mentor receiving this batch payout.
    *   `total_amount_usd_cents` (INTEGER, NOT NULL): Sum of all `amount_usd_cents` for this mentor in this batch.
    *   `payout_method` (VARCHAR(50), NULLABLE): The method used for the payout (e.g., 'bank_transfer', 'paypal').
    *   `status` (ENUM('pending', 'sent', 'failed'), NOT NULL): Status of the entire payout batch.
    *   `start_date` (DATE, NOT NULL): Start date of the period covered by this batch.
    *   `end_date` (DATE, NOT NULL): End date of the period covered by this batch.
    *   `processed_at` (TIMESTAMPTZ, NULLABLE): Timestamp when the batch payout was sent.
    *   `transaction_id` (VARCHAR(255), NULLABLE): External transaction ID for the payout (e.g., from Stripe Connect/PayPal).
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the batch record was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the batch record.

11. 
**Table: ratings**
*Purpose:* Stores the 5-star ratings and comments provided by students for mentors.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the rating.
    *   `booking_id` (UUID, Foreign Key to `bookings.id`, UNIQUE, NOT NULL): The specific booking for which the rating was given.
    *   `student_id` (UUID, Foreign Key to `students.user_id`, NOT NULL): The student who gave the rating.
    *   `mentor_id` (UUID, Foreign Key to `mentors.user_id`, NOT NULL): The mentor who received the rating.
    *   `score` (INTEGER, NOT NULL, CHECK (score >= 1 AND score <= 5)): The star rating (1 to 5).
    *   `comment` (TEXT, NULLABLE): Optional textual feedback from the student.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the rating was submitted.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the rating.

12. 
**Table: conversation_sessions**
*Purpose:* Manages and groups chat messages for the AI chatbot into distinct conversation threads.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the conversation session.
    *   `user_id` (UUID, Foreign Key to `users.id`, NOT NULL): The user who initiated/participated in the session.
    *   `title` (VARCHAR(255), NULLABLE): A user-friendly title for the conversation (e.g., "College Application Q&A").
    *   `last_activity_at` (TIMESTAMPTZ, DEFAULT NOW(), NOT NULL): Timestamp of the last message in the conversation.
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the conversation session was created.
    *   `updated_at` (TIMESTAMPTZ, DEFAULT NOW()): Last update timestamp for the session.

13. 
**Table: chat_messages**
*Purpose:* Stores individual messages within AI chatbot conversations.
*Columns:*
    *   `id` (UUID, Primary Key): Unique identifier for the chat message.
    *   `conversation_id` (UUID, Foreign Key to `conversation_sessions.id`, NOT NULL): The conversation session this message belongs to.
    *   `user_id` (UUID, Foreign Key to `users.id`, NULLABLE): The user who sent the message (null for AI responses if a system user isn't desired).
    *   `message_content` (TEXT, NOT NULL): The content of the message.
    *   `is_user_message` (BOOLEAN, NOT NULL): True if the message was sent by a human user, False if by the AI.
    *   `timestamp` (TIMESTAMPTZ, DEFAULT NOW(), NOT NULL): Timestamp when the message was sent/received.
    *   `ai_model_used` (VARCHAR(100), NULLABLE): Name of the AI model that generated the response (e.g., "gpt-3.5-turbo").
    *   `token_usage` (INTEGER, NULLABLE): Number of tokens consumed by the AI response (for cost tracking).
    *   `created_at` (TIMESTAMPTZ, DEFAULT NOW()): Timestamp when the message record was created.

II. RELATIONSHIPS

*   `users` 1--1 `students` (via `user_id`)
    *   A user can be a student.
*   `users` 1--1 `mentors` (via `user_id`)
    *   A user can be a mentor.
*   `mentors` 1--M `mentor_availability` (via `mentor_id`)
    *   A mentor can have many available time slots.
*   `mentors` M--M `specialties` (via `mentor_specialties` junction table)
    *   A mentor can have multiple specialties, and a specialty can be covered by multiple mentors.
*   `students` 1--M `bookings` (via `student_id`)
    *   A student can make many bookings.
*   `mentors` 1--M `bookings` (via `mentor_id`)
    *   A mentor can have many bookings.
*   `mentor_availability` 1--1 `bookings` (via `availability_slot_id`)
    *   A specific available slot can only be booked once.
*   `bookings` 1--1 `payments` (via `payment_id`)
    *   Each booking has exactly one associated payment transaction.
*   `bookings` 1--1 `ratings` (via `booking_id`)
    *   Each completed booking can receive one rating.
*   `mentors` 1--M `mentor_payouts` (via `mentor_id`)
    *   A mentor can have many individual payout items.
*   `payments` 1--1 `mentor_payouts` (via `payment_id`)
    *   Each successful payment contributes to one mentor payout item.
*   `payout_batches` 1--M `mentor_payouts` (via `payout_batch_id`)
    *   A payout batch can contain many individual payout items for a mentor.
*   `users` 1--M `conversation_sessions` (via `user_id`)
    *   A user can have many chat conversation sessions.
*   `conversation_sessions` 1--M `chat_messages` (via `conversation_id`)
    *   A conversation session consists of many chat messages.

III. KEY CONSIDERATIONS AND NOTES

*   **Authentication:** Supabase Auth will manage `users` table, password hashing, and user sessions. Row-Level Security (RLS) will be crucial to control data access based on user roles (student, mentor, admin).
*   **Timezones:** All timestamp columns (TIMESTAMPTZ) should store data with timezone information to handle users from different geographical locations accurately. All times for meetings and availability should ideally be stored in UTC and converted for display in the user's local timezone.
*   **Financial Data:** Storing monetary values in cents (`INTEGER`) avoids floating-point precision issues inherent in decimal/float types. This is critical for reliable payment processing and accounting.
*   **External APIs Integration:**
    *   **Cal.com:** While `mentor_availability` and `bookings` tables are defined, tight integration with Cal.com may lead to `meeting_link` being generated and managed externally. A sync strategy (webhooks) might be needed to keep internal `bookings` status consistent with Cal.com events. The `availability_slot_id` could represent a Cal.com event ID if we want to track back to Cal.com's system.
    *   **Stripe:** The `payments` table captures the core transaction details and links to `stripe_charge_id`. Stripe webhooks will be essential to update `payments.status` and trigger `mentor_payouts` upon successful charges.
*   **Mentor Ratings:** `average_rating` in the `mentors` table is a denormalized field for performance. It should be updated periodically (e.g., via database triggers or background jobs) whenever a new `rating` is submitted for that mentor.
*   **Scalability:** UUIDs for primary keys distribute writes better than sequential integers in distributed systems. Indices will be applied to foreign key columns and frequently queried columns (e.g., `mentor_availability.mentor_id`, `bookings.start_time`, `users.email`).
*   **Data Privacy & Security:**
    *   Personally Identifiable Information (PII) like names and emails are separated from sensitive data like `resume_url`.
    *   `resume_url` should point to securely stored (e.g., Supabase Storage) files with appropriate access controls.
    *   Chat logs (`chat_messages`, `conversation_sessions`) store user interactions with the AI. Consent for storage and clear retention policies are essential for compliance (GDPR, CCPA).
    *   RLS will enforce that students can only see their own bookings and chat logs, mentors can only see their own bookings, availability, and earnings, etc.
*   **MVP Scope:** For the MVP, some fields could be simplified (e.g., `mentor_specialties` could just be a `TEXT` array column on the `mentors` table, rather than a separate junction table, and then normalized later). However, the current schema is robust enough to accommodate MVP features and future growth without major refactoring.

## User Flow
USERFLOW

This document outlines the core user journeys and interaction patterns for Mentora, detailing the steps users take to achieve their goals, accompanied by descriptions of the screens and elements they will encounter.

**User Flow 1: Student - Onboarding & Initial Access**

*   **Goal**: A new student registers, logs in, and lands on their personal dashboard.
*   **Actors**: Student
*   **Preconditions**: User has not yet created an account.
*   **Postconditions**: Student has an active account and is logged into their dashboard.
*   **Flow Steps**:
    1.  **Landing Page (Initial Entry Point)**
        *   *Description*: A welcoming and professional page featuring the "Mentora" logo, a hero section with a compelling tagline (e.g., "Your College Journey, Simplified."), key value propositions, and Call-to-Action (CTA) buttons like "Sign Up Now" and "Login". Visuals are clean, modern, and utilize a calming blue palette.
        *   *Interaction*: User clicks "Sign Up Now".
    2.  **Account Type Selection / Signup Page**
        *   *Description*: A single page where users choose between "Sign up as a Student" or "Sign up as a Mentor". Below the role selection, there are input fields for "Email", "Password", and "Confirm Password". A checkbox for "I agree to the Terms & Privacy Policy" is present. A "Login" link for existing users is also available.
        *   *Interaction*: User selects "Sign up as a Student", fills in email and password, checks the terms checkbox, and clicks "Sign Up".
    3.  **Account Creation & Redirection**
        *   *Description*: A brief loading state or success message confirms account creation. The system then automatically redirects the user to the Login page.
        *   *Interaction*: (Automatic redirection)
    4.  **Login Page**
        *   *Description*: A clean form with input fields for "Email" and "Password". A "Forgot Password?" link is included. A "Sign Up" link is also available for new users.
        *   *Interaction*: User enters their newly created email and password, then clicks "Login".
    5.  **Student Dashboard**
        *   *Description*: The student's personalized homepage. It features a greeting (e.g., "Welcome, [Student Name]!"), quick links to core features: "Find a Mentor", "My Bookings" (with a summary of upcoming meetings), and "Chat with AI Counselor". A consistent navigation bar (Home, Find Mentors, My Bookings, AI Chat, Profile, Logout) is prominently displayed. The UI is clean, intuitive, and uses a calming color scheme.
        *   *Interaction*: User can explore options, click on links to navigate.

**User Flow 2: Student - Finding & Booking a Mentor**

*   **Goal**: A student browses available mentors, reviews a mentor's profile, and books a session.
*   **Actors**: Student
*   **Preconditions**: Student is logged in and on their Dashboard.
*   **Postconditions**: Student has successfully booked and paid for a session with a mentor.
*   **Flow Steps**:
    1.  **Student Dashboard**
        *   *Interaction*: User clicks "Find a Mentor" button/link.
    2.  **Browse Mentors Page**
        *   *Description*: Displays a grid or list of "Mentor Cards". Each card includes the mentor's profile picture, name, primary college/university (or "Currently Studying At"), their overall rating (e.g., "4.8/5.0"), and a concise specialization tag. Above the mentor list, there's a search bar and filtering options (e.g., "Specialty", "College/University", "Price Range", "Availability").
        *   *Interaction*: User can scroll, use search/filters, or click on a mentor card to view their full profile.
    3.  **Mentor Profile Page**
        *   *Description*: A dedicated page providing comprehensive information about the selected mentor.
            *   **Header**: Large profile picture, mentor's name, their average rating (e.g., "4.9 Stars"), and a prominent "Book Session" button.
            *   **About Me**: A section with the mentor's self-introduction and bio.
            *   **Education**: A list of colleges/universities they attended or are currently attending, along with degrees/programs.
            *   **Specialties**: Tags or descriptions of their areas of expertise (e.g., "Common App Essays", "IVY League Applications", "SAT Prep").
            *   **Resume**: A link to view their resume (MVP might have a placeholder).
            *   **Availability**: An interactive calendar view displaying the mentor's open time slots. Each slot clearly shows the duration and local time.
            *   **Rates**: The mentor's hourly rate (e.g., "$15/hour") is clearly displayed.
        *   *Interaction*: User reviews the mentor's details, then selects an available time slot on the calendar. After selecting a slot, the "Book Session" button becomes active and is clicked.
    4.  **Booking Summary & Payment Page**
        *   *Description*: A confirmation screen summarizing the booking details: Mentor's Name, Date, Time, Duration, and Total Price. Below this summary, there are input fields for payment information (credit card details, integrated via Stripe placeholder). "Confirm and Pay" and "Cancel" buttons are present.
        *   *Interaction*: User reviews details, enters payment information, and clicks "Confirm and Pay".
    5.  **Payment Processing & Confirmation**
        *   *Description*: A brief loading state as payment is processed. Upon success, a "Booking Confirmed!" message is displayed. This page provides a summary of the confirmed booking, an "Add to Calendar" option, and a link to "View My Bookings".
        *   *Interaction*: User can add the session to their personal calendar or navigate to their bookings page.

**User Flow 3: Student - Managing Bookings**

*   **Goal**: A student views their upcoming and past scheduled meetings.
*   **Actors**: Student
*   **Preconditions**: Student has at least one booked session.
*   **Postconditions**: Student has reviewed their meeting schedule.
*   **Flow Steps**:
    1.  **Student Dashboard**
        *   *Interaction*: User clicks "My Bookings" link/section.
    2.  **My Bookings Page**
        *   *Description*: This page is divided into two clear sections: "Upcoming Meetings" and "Past Meetings".
            *   **Upcoming Meetings**: A list of sessions not yet occurred. Each entry shows the Mentor's Name, Date, Time, and Status (e.g., "Confirmed"). A "Join Meeting" button (linking to the video conferencing platform - MVP placeholder) and options to "Reschedule" or "Cancel" the session are provided.
            *   **Past Meetings**: A list of completed sessions, showing Mentor's Name, Date, Time, and Status (e.g., "Completed").
        *   *Interaction*: User can view details, join upcoming meetings, or manage their schedule (reschedule/cancel).

**User Flow 4: Student - Using AI Chatbot**

*   **Goal**: A student interacts with the specialized AI counselor for college and application guidance.
*   **Actors**: Student
*   **Preconditions**: Student is logged in.
*   **Postconditions**: Student has received an AI-generated response.
*   **Flow Steps**:
    1.  **Student Dashboard**
        *   *Interaction*: User clicks "Chat with AI Counselor" button/link.
    2.  **AI Chatbot Page**
        *   *Description*: A dedicated page featuring a chat interface. It includes a scrollable chat history area displaying past interactions, a text input field at the bottom for typing questions, and a "Send" button. Initial prompts or suggestions (e.g., "Ask me about Harvard admissions", "How to write a compelling essay?") might be displayed. The AI's persona is designed to be motivational and supportive.
        *   *Interaction*: User types their question into the input field and clicks "Send" (or presses Enter). The AI processes the request and displays its response within the chat history.

**User Flow 5: Mentor - Onboarding & Profile Setup**

*   **Goal**: A new mentor registers, logs in, and completes their initial profile setup.
*   **Actors**: Mentor
*   **Preconditions**: User has not yet created an account.
*   **Postconditions**: Mentor has an active account, completed their initial profile, and is logged into their dashboard.
*   **Flow Steps**:
    1.  **Landing Page (Initial Entry Point)**
        *   *Interaction*: User clicks "Sign Up Now".
    2.  **Account Type Selection / Signup Page**
        *   *Interaction*: User selects "Sign up as a Mentor", fills in email and password, checks the terms checkbox, and clicks "Sign Up".
    3.  **Account Creation & Redirection**
        *   *Interaction*: (Automatic redirection)
    4.  **Login Page**
        *   *Interaction*: User enters their newly created email and password, then clicks "Login".
    5.  **Mentor Onboarding Wizard / Profile Setup**
        *   *Description*: A multi-step form guiding the mentor through essential profile completion.
            *   **Step 1: Basic Information**: Fields for "Full Name", "Upload Profile Picture".
            *   **Step 2: Bio & Expertise**: A text area for "Short Bio/Introduction", and multi-select fields for "Specialties" (e.g., "Essay Review", "Interview Prep").
            *   **Step 3: Education & Experience**: Fields to add "College/University", "Degree/Program", "Graduation Year". Option to "Upload Resume" (MVP may be placeholder).
            *   **Step 4: Rates & Payouts**: Input field for "Hourly Rate" (with clear indication of platform-defined range). Section to "Connect Payment Account" (Stripe integration placeholder).
            *   Each step has "Save & Continue" and "Back" buttons.
        *   *Interaction*: User fills out information, uploads files, saves each step.
    6.  **Mentor Dashboard**
        *   *Description*: The mentor's personalized homepage. It features a greeting (e.g., "Welcome, [Mentor Name]!"). Quick links to key actions: "Set Your Availability", "My Bookings" (with a summary of upcoming meetings), "Profile Settings", and "Earnings/Payouts" (MVP placeholder for summary). A consistent navigation bar (Home, My Availability, My Bookings, Profile, Earnings, Logout) is prominently displayed.
        *   *Interaction*: User can explore options, click on links to navigate.

**User Flow 6: Mentor - Managing Profile & Availability**

*   **Goal**: A mentor updates their profile information and sets their available hours for student bookings.
*   **Actors**: Mentor
*   **Preconditions**: Mentor is logged in and has completed initial profile setup.
*   **Postconditions**: Mentor's profile and availability are updated.
*   **Flow Steps**:
    1.  **Mentor Dashboard**
        *   *Interaction*: User clicks "Set Your Availability" or "Profile Settings" from the dashboard or navigation.
    2.  **Mentor Profile Edit Page**
        *   *Description*: An editable version of the mentor's profile (Bio, Education, Specialties, Hourly Rate, Profile Picture). All fields are pre-populated with existing data, allowing for easy modifications. A "Save Changes" button is at the bottom.
        *   *Interaction*: User makes desired changes to their profile information and clicks "Save Changes".
    3.  **Set Availability Page**
        *   *Description*: An interactive calendar interface where mentors can define their available time slots. It shows days of the week, with the ability to click and drag to create new availability blocks (e.g., 9:00 AM - 12:00 PM). Options to set recurring availability (e.g., "Every Monday and Wednesday") and manage time zones are present. Integration with a booking API (Cal.com placeholder) ensures real-time slot management.
        *   *Interaction*: User selects dates and times on the calendar, marks them as available, and saves their changes.

**User Flow 7: Mentor - Managing Bookings & Viewing Earnings (MVP)**

*   **Goal**: A mentor views their upcoming and past meetings, and tracks their earnings.
*   **Actors**: Mentor
*   **Preconditions**: Mentor is logged in and has received at least one booking.
*   **Postconditions**: Mentor has reviewed their schedule and financial overview.
*   **Flow Steps**:
    1.  **Mentor Dashboard**
        *   *Interaction*: User clicks "My Bookings" or "Earnings/Payouts" link/section.
    2.  **My Bookings Page (Mentor View)**
        *   *Description*: Similar to the student's booking page, but tailored for the mentor. It's divided into "Upcoming Meetings" and "Past Meetings".
            *   **Upcoming Meetings**: Shows Student's Name, Date, Time, and Status. Includes a "Join Meeting" button for active sessions and options to manage (reschedule/cancel).
            *   **Past Meetings**: Lists completed sessions with Student's Name, Date, and Time.
        *   *Interaction*: User reviews their schedule, joins sessions when applicable.
    3.  **Earnings & Payouts Page (MVP)**
        *   *Description*: A concise overview of the mentor's financial activity on the platform. Displays "Total Earnings to Date", "Pending Payout Amount", and a list of "Past Payouts". There will be a placeholder for connecting bank accounts for payouts (Stripe integration).
        *   *Interaction*: User reviews their earnings summary. Full payout management features will be integrated in later phases.

---
**General Interaction Patterns & UI Considerations Across Flows:**

*   **Consistent Navigation**: A clear, always-visible navigation bar or sidebar will be present across most pages, allowing users to quickly jump between main sections (e.g., Dashboard, Mentors/Availability, Bookings, AI Chat, Profile, Logout).
*   **Form Design**: All forms will feature clear labels, input validation with immediate feedback, and consistent styling. Required fields will be clearly indicated.
*   **Call-to-Action (CTA) Buttons**: Buttons will have clear, actionable text and consistent visual hierarchy, differentiating primary actions from secondary ones.
*   **Loading & Feedback**: Users will receive clear feedback for actions, including loading indicators, success messages (e.g., "Booking Confirmed!"), and informative error messages.
*   **Responsive Design**: The UI will be designed to adapt seamlessly to different screen sizes, prioritizing a clean and easy-to-use experience on desktop for the MVP.
*   **Aesthetic**: The overall aesthetic will be modern, professional, and calming. A palette predominantly featuring blue tones will be used to create a soothing and trustworthy environment, easing the mind of students navigating crucial college decisions.

## Styling Guidelines
STYLING GUIDELINES: MENTORA

1. Design System Overview
Mentora's design system is crafted to provide a modern, professional, and calming user experience. Our primary goal is to create a clean and intuitive interface that eases the mind of high school students navigating the often stressful college application process. The design principles emphasize clarity, consistency, and a supportive aesthetic, ensuring that every interaction feels encouraging and straightforward. We aim for a cohesive visual language across all platform elements, from core components like buttons and forms to complex layouts such as mentor profiles and the AI chatbot interface. The use of Tailwind CSS will support a utility-first approach, ensuring consistency and rapid development while adhering to these guidelines.

2. Color Palette
The Mentora color palette is predominantly composed of calming blue tones, complemented by a selection of neutrals and subtle accent colors to maintain a professional yet approachable feel.

*   **Primary Colors (Blues - Calming & Trustworthy):**
    *   **Primary Blue (Dominant):** #2C5282 (A deep, calming blue, evoking trust and stability. Used for primary calls to action, prominent headers, and key branding elements.)
    *   **Accent Blue (Supportive):** #6A99C9 (A lighter, more accessible blue. Used for secondary buttons, interactive elements, and illustrations.)
    *   **Light Blue (Background/Highlight):** #E0F2F7 (A very light, airy blue. Ideal for subtle background tints, selected states, and areas needing a soft lift.)

*   **Neutral Colors (Foundation & Readability):**
    *   **Dark Gray (Text/Headers):** #333333 (For primary text, ensuring excellent readability against light backgrounds.)
    *   **Medium Gray (Secondary Text/Icons):** #666666 (For secondary information, labels, and iconography.)
    *   **Light Gray (Borders/Dividers):** #CCCCCC (For borders, dividers, and subtle inactive states.)
    *   **Off-White (Backgrounds):** #F8F8F8 (A soft background color to provide warmth and reduce harshness compared to pure white.)
    *   **Pure White:** #FFFFFF (For cards, modal backgrounds, and pristine content areas.)

*   **Semantic Colors (Feedback & Status):**
    *   **Success Green:** #4CAF50 (For successful operations, confirmations, and positive feedback.)
    *   **Warning Orange:** #FFC107 (For warnings and cautionary alerts.)
    *   **Error Red:** #D32F2F (For errors, destructive actions, and critical alerts.)
    *   **Info Teal:** #00BCD4 (For informational messages and general notifications.)

3. Typography
Mentora utilizes a clean, modern, sans-serif typeface to ensure optimal readability and a professional appearance, aligning with our goal of easing the student's mind through clear communication.

*   **Font Family:** 'Inter' (or a similar clean, geometric sans-serif like 'Open Sans' or 'Lato' if Inter is unavailable/unlicensed). Inter is chosen for its excellent readability across various screen sizes and its contemporary, professional feel.

*   **Font Weights:**
    *   **Regular (400):** Standard body text, paragraph content.
    *   **Medium (500):** Labels, input placeholders, secondary calls-to-action.
    *   **Semi-Bold (600):** Subheadings, important labels, button text.
    *   **Bold (700):** Main headings, strong emphasis.

*   **Font Sizing (Desktop Base - Scale proportionally for mobile using Tailwind's responsive utilities):**
    *   **H1 (Page Titles):** 36px (Bold)
    *   **H2 (Section Titles):** 28px (Semi-Bold)
    *   **H3 (Card Titles/Sub-sections):** 22px (Semi-Bold)
    *   **H4 (Minor Headings/Strong Emphasis):** 18px (Semi-Bold)
    *   **Body Text (Paragraphs):** 16px (Regular)
    *   **Small Text (Captions/Meta Info):** 14px (Regular)
    *   **Button Text:** 16px (Semi-Bold)
    *   **Input Labels:** 14px (Medium)

*   **Line Height & Letter Spacing:**
    *   **Line Height:** Aim for 1.5 for body text to enhance readability. Headings can be slightly tighter (e.g., 1.2-1.3).
    *   **Letter Spacing:** Maintain default or slightly negative (e.g., -0.01em) for headings to improve visual appeal, while body text should have normal letter spacing.

4. UI/UX Principles
Our UI/UX design is guided by principles that prioritize clarity, ease of use, and a supportive experience for our target audience.

*   **Clarity & Simplicity:**
    *   **Minimalist Design:** Focus on essential information and actions, reducing clutter.
    *   **Clear Call-to-Actions (CTAs):** Buttons and links should be easily identifiable and clearly indicate their purpose.
    *   **Intuitive Navigation:** Simple, predictable navigation structures (e.g., persistent top bar, clear dashboard links) to ensure users can find what they need without effort.

*   **Consistency:**
    *   **Uniformity in Elements:** Consistent use of colors, typography, icons, and component styles (buttons, forms, cards) across the entire application. Tailwind CSS will facilitate this by encouraging re-use of utility classes and component abstraction.
    *   **Predictable Interactions:** Similar actions should have similar outcomes and visual feedback, fostering a sense of familiarity and ease.
    *   **Standardized Layouts:** Consistent grid systems and spacing to create harmonious and balanced pages.

*   **Accessibility:**
    *   **High Contrast:** Ensure sufficient color contrast for text and interactive elements to meet WCAG AA standards, benefiting users with visual impairments.
    *   **Scalable Text:** Allow text to be resized without loss of functionality or content.
    *   **Keyboard Navigation:** All interactive elements should be reachable and operable via keyboard.
    *   **Descriptive Labels:** Use clear and descriptive labels for forms and interactive elements to aid screen readers.

*   **Feedback & Responsiveness:**
    *   **Instant Feedback:** Provide immediate visual or textual feedback for user actions (e.g., loading states, success messages, error alerts).
    *   **Responsive Design:** The interface must adapt seamlessly to various screen sizes (desktop, tablet, mobile), ensuring a consistent and optimal experience regardless of device. Tailwind CSS's mobile-first approach will be key here.
    *   **Micro-interactions:** Subtle animations and transitions to enhance engagement and provide delightful feedback without being distracting.

*   **Empathy & Support:**
    *   **Calming Aesthetic:** Leverage the blue-centric color palette and clean design to create a reassuring environment.
    *   **Encouraging Tone:** UI copy and AI chatbot interactions should be motivational, supportive, and understanding of the student's journey.
    *   **User Control:** Empower users with control over their data, settings, and interactions (e.g., ability to manage bookings, edit profiles).

*   **Information Hierarchy:**
    *   **Visual Prioritization:** Use size, color, and placement to guide the user's eye to the most important information first.
    *   **Structured Content:** Break down complex information into digestible chunks using headings, bullet points, and clear paragraphs.
    *   **Clear Grouping:** Related elements should be visually grouped together to reduce cognitive load.
