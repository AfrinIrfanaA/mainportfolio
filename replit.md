# Portfolio Web Application

## Overview

This is a full-stack web application featuring a personal portfolio for an AI & Data Science Engineer. The application is built using modern web technologies with a focus on creating an interactive, responsive, and visually appealing portfolio website.

## System Architecture

The application follows a client-server architecture with the following key components:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **Routing**: Wouter for client-side routing
- **State Management**: React Query for server state management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Development**: Hot reload with Vite middleware integration
- **Storage**: In-memory storage with interface for future database integration

### Database Strategy
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Database**: Neon Database (serverless PostgreSQL)
- **Current Implementation**: In-memory storage for development
- **Migration**: Drizzle Kit for schema management

## Key Components

### Portfolio Features
1. **Hero Section**: Interactive introduction with floating animations
2. **About Section**: Personal information and education details
3. **Skills Section**: Categorized technical skills with visual grouping
4. **Projects Section**: Showcase of completed projects with technology stacks
5. **Certifications Section**: Professional certifications and achievements
6. **Contact Section**: Contact form and information
7. **Theme System**: Dark/light mode toggle with local storage persistence

### UI/UX Features
- Responsive design optimized for mobile and desktop
- Custom animations and transitions
- Interactive elements with hover effects
- Gradient backgrounds and modern visual design
- Accessibility features with proper ARIA labels

### Technical Infrastructure
- Type-safe development with TypeScript
- Component-based architecture
- Reusable UI components
- Path aliases for clean imports
- Environment-based configuration

## Data Flow

1. **Client Rendering**: React application renders the portfolio components
2. **Theme Management**: Context-based theme switching with persistence
3. **Form Handling**: Contact form with validation (placeholder implementation)
4. **API Ready**: Backend infrastructure prepared for future API endpoints
5. **Database Integration**: Drizzle ORM ready for PostgreSQL connection

## External Dependencies

### Core Dependencies
- **React Ecosystem**: React, React DOM, React Query
- **UI Framework**: Radix UI components, Tailwind CSS
- **Backend**: Express.js, TypeScript
- **Database**: Drizzle ORM, Neon Database driver
- **Development**: Vite, ESBuild

### UI Components
- Complete shadcn/ui component library
- Icons from Lucide React
- Form handling with React Hook Form
- Date utilities with date-fns

## Deployment Strategy

### Development
- Vite development server with hot reload
- TypeScript compilation checking
- Express server with middleware integration

### Production Build
- Vite builds optimized client bundle
- ESBuild bundles server code
- Static assets served by Express
- Environment variable configuration

### Database Setup
- Drizzle migrations for schema management
- PostgreSQL connection via DATABASE_URL
- Session storage with connect-pg-simple

## Changelog
- July 06, 2025. Initial setup

## User Preferences

Preferred communication style: Simple, everyday language.