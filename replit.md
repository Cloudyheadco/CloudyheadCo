# CyberCode Portfolio Application

## Overview

CyberCode is a cyberpunk-themed portfolio website for a coding services company. The application is a full-stack web platform built with a modern React frontend and Express backend, featuring a futuristic design aesthetic with neon colors, custom animations, and a professional service showcase. The site includes sections for services, portfolio projects, and client booking inquiries with form submission capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The frontend is built using **React with TypeScript** and follows a component-based architecture:

- **UI Framework**: Uses shadcn/ui component library with Radix UI primitives for accessible, customizable components
- **Styling**: Tailwind CSS with custom cyberpunk theme variables and CSS custom properties for consistent theming
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management and API caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build System**: Vite for fast development and optimized production builds

The frontend follows a page-based structure with reusable UI components, custom hooks, and a centralized styling system using CSS variables for the cyberpunk theme.

### Backend Architecture

The backend uses **Express.js with TypeScript** in a RESTful API pattern:

- **Server Framework**: Express.js with custom middleware for request logging and error handling
- **Storage Pattern**: Abstract storage interface with in-memory implementation for development
- **API Design**: RESTful endpoints with proper HTTP status codes and JSON responses
- **Validation**: Zod schemas shared between frontend and backend for consistent data validation
- **Development**: Hot reload support with Vite integration for seamless full-stack development

### Data Storage Solutions

The application uses **Drizzle ORM** with PostgreSQL for production data persistence:

- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Database**: PostgreSQL with Neon serverless database integration
- **Schema**: Shared TypeScript schema definitions between client and server
- **Migrations**: Drizzle Kit for database schema migrations and management
- **Development Storage**: In-memory storage implementation for local development and testing

The database schema includes tables for users and booking inquiries with proper relationships and constraints.

### Authentication and Authorization

Currently implements a basic user schema with username/password structure:

- **User Management**: Basic user table with unique username constraints
- **Session Handling**: Uses connect-pg-simple for PostgreSQL session storage
- **Security**: Prepared for session-based authentication implementation

### External Dependencies

**Database Services**:
- Neon Database for serverless PostgreSQL hosting
- Connect-pg-simple for PostgreSQL session management

**UI and Styling**:
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling
- Custom Google Fonts (Orbitron, Inter) for cyberpunk typography
- React Icons for iconography

**Development Tools**:
- Vite with React plugin for fast development builds
- ESBuild for production server bundling
- TypeScript for type safety across the stack
- Replit-specific plugins for development environment integration

**Frontend Libraries**:
- React Query for server state management and caching
- React Hook Form with Zod resolvers for form handling
- Wouter for lightweight client-side routing
- Date-fns for date manipulation utilities

The application is structured as a monorepo with shared TypeScript types and schemas, enabling type safety across the full stack while maintaining clean separation between frontend and backend concerns.