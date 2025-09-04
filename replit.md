# Project Roadmap

## Overview

This is a full-stack roadmap management application built with React, Express, and PostgreSQL. The application allows users to create, organize, and track initiatives across different quarters, teams, and priorities. It features a modern UI built with shadcn/ui components and provides multiple views for managing roadmap items including timeline, board, and list views.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation
- **Drag & Drop**: React DnD for initiative reordering

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with CRUD operations for initiatives
- **Validation**: Zod schemas shared between client and server
- **Development**: Hot reload with Vite middleware integration

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema**: Single initiatives table with fields for title, description, team, priority, quarter, duration, and position
- **Migrations**: Drizzle Kit for database migrations
- **Development Storage**: In-memory storage class for development with sample data

### Authentication and Authorization
- **Current State**: No authentication implemented
- **Session Management**: Express session setup prepared with connect-pg-simple for PostgreSQL session store

### Project Structure
- **Monorepo Layout**: Client, server, and shared code in separate directories
- **Shared Schema**: TypeScript types and Zod schemas shared between frontend and backend
- **Build Process**: Separate build processes for client (Vite) and server (esbuild)

### Key Features
- **Initiative Management**: Create, read, update, delete initiatives
- **Multiple Views**: Timeline (quarters), board, and list views
- **Filtering**: Filter by team and priority
- **Drag & Drop**: Reorder initiatives within quarters
- **Statistics Dashboard**: Overview stats for total initiatives, high priority items, teams, and average duration
- **Responsive Design**: Mobile-friendly UI with proper breakpoints

### Development Workflow
- **Hot Reload**: Vite dev server with Express middleware integration
- **Type Safety**: Full TypeScript coverage across client, server, and shared code
- **Code Quality**: Consistent imports and path aliases using TypeScript paths

## External Dependencies

### Database
- **PostgreSQL**: Primary database (configured via DATABASE_URL environment variable)
- **Neon Database**: Serverless PostgreSQL driver (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database access and migrations

### UI Framework
- **Radix UI**: Headless UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **shadcn/ui**: Pre-built component library

### Development Tools
- **Vite**: Frontend build tool with React plugin
- **esbuild**: Server-side bundling
- **TypeScript**: Type checking and compilation
- **Replit Integration**: Development environment plugins and error handling

### State Management & Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation and schema parsing

### Additional Libraries
- **date-fns**: Date manipulation and formatting
- **wouter**: Lightweight client-side routing
- **react-dnd**: Drag and drop functionality
- **embla-carousel**: Carousel component functionality
- **class-variance-authority**: Utility for managing component variants