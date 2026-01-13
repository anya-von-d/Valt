# MedVaultUSA

## Overview

MedVaultUSA is a secure medical records management web application that allows users to store, access, and share their medical records from anywhere. The application emphasizes trust, security, and medical professionalism through a minimalist monochrome design approach inspired by Apple HIG and Stripe's design philosophy.

The platform targets travelers and individuals who need instant access to their health information during emergencies or medical visits abroad.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/`
- Reusable UI components in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`
- Utility functions in `client/src/lib/`

### Backend Architecture
- **Runtime**: Node.js with TypeScript (tsx for development)
- **Framework**: Express.js
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Validation**: Zod with drizzle-zod integration

The server follows a modular structure:
- `server/index.ts`: Application entry point and middleware setup
- `server/routes.ts`: API route registration
- `server/storage.ts`: Data access layer with storage interface pattern
- `server/vite.ts`: Development server with Vite HMR integration
- `server/static.ts`: Production static file serving

### Data Storage
- **Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Schema Location**: `shared/schema.ts` - shared between frontend and backend
- **Migrations**: Generated in `./migrations` directory via Drizzle Kit
- **Current Schema**: Users table with id, username, and password fields

### Design Patterns
- **Storage Interface**: `IStorage` interface allows swapping between in-memory storage (development) and database storage (production)
- **Shared Types**: Schema definitions in `shared/` directory are imported by both client and server
- **Path Aliases**: `@/` for client source, `@shared/` for shared modules

## External Dependencies

### Database
- PostgreSQL database required (provision via Replit Database or external provider)
- Connection via `DATABASE_URL` environment variable

### UI Framework Dependencies
- Radix UI primitives for accessible component foundations
- Embla Carousel for carousel functionality
- React Day Picker for calendar components
- Recharts for chart visualizations
- Vaul for drawer components
- cmdk for command palette functionality

### Build & Development
- Vite for frontend bundling with HMR
- esbuild for server bundling in production
- Drizzle Kit for database migrations (`npm run db:push`)

### Fonts
- DM Sans (primary font via Google Fonts)
- Additional fonts: Architects Daughter, Fira Code, Geist Mono