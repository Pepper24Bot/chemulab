# Science Project

A Next.js application with authentication powered by Supabase.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first styling
- **ShadCN UI** - Accessible component library
- **Tanstack Query** - Data fetching and state management
- **React Context** - Global state management (AppProvider)
- **Next Themes** - Dark/Light mode support
- **Supabase** - Authentication and database

## Features

- ✅ User authentication (Sign In/Sign Up)
- ✅ Email verification after signup
- ✅ Protected dashboard
- ✅ User profile management with editable fields
- ✅ Dark/Light mode toggle
- ✅ Type-safe with TypeScript
- ✅ Responsive design
- ✅ Form validation
- ✅ User type roles (Teacher, Student, Admin)

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Database Setup

Create the following tables in your Supabase database:

#### `profiles` table

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id),
  first_name TEXT NOT NULL,
  middle_name TEXT,
  last_name TEXT NOT NULL,
  birthdate DATE NOT NULL,
  email TEXT NOT NULL,
  user_type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to read their own profile
CREATE POLICY "Users can read own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

-- Create policy to allow users to insert their own profile
CREATE POLICY "Users can insert own profile" ON profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Create policy to allow users to update their own profile
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);
```

### Running the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
science-project/
├── app/
│   ├── dashboard/          # Protected dashboard with profile editing
│   ├── signin/             # Sign in page
│   ├── signup/             # Sign up page with email verification
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout with providers
│   └── page.tsx            # Home page
├── components/
│   ├── ui/                 # ShadCN UI components
│   ├── theme-provider.tsx  # Theme provider wrapper
│   └── theme-toggle.tsx    # Dark/Light mode toggle
├── contexts/
│   └── AppProvider.tsx     # App-wide context provider
├── lib/
│   ├── supabase/
│   │   ├── client.ts       # Supabase browser client
│   │   └── server.ts       # Supabase server client
│   └── utils.ts            # Utility functions
└── ...config files
```

## Authentication Flow

### Sign Up
Users can create an account with:
- **Email** (required)
- **Password** (required, min 6 characters)
- **User Type** (required) - Options: Teacher, Student, Admin

After successful signup, users are shown a verification message prompting them to check their email for a verification link.

### Dashboard Profile Management
Once signed in, users can view and update their profile information:
- **First Name**
- **Middle Name**
- **Last Name**
- **Birthdate**
- **User Type** (Teacher, Student, or Admin)

Profile information is stored in Supabase user metadata and can be edited directly from the dashboard.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

ISC
