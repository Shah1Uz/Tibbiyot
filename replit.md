# Overview

This is a multi-language medical facility finder application built with React, TypeScript, and Express. The application helps users locate the nearest medical facilities (hospitals, clinics, etc.) in Uzbekistan with support for three languages: Uzbek, Russian, and English. The app uses geolocation services to find nearby facilities and provides navigation assistance through Google Maps integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and theming support
- **State Management**: TanStack Query for server state management and React hooks for local state
- **Routing**: Single-page application with conditional rendering based on app state
- **Internationalization**: Custom context-based translation system supporting Uzbek, Russian, and English

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Structure**: RESTful API with routes for regions and medical facilities
- **Data Layer**: In-memory storage implementation with interface for future database integration
- **Geolocation**: Haversine formula for distance calculations and Uzbekistan boundary validation

### Key Features
- **Multi-language Support**: Complete UI translation system with localStorage persistence
- **Geolocation Integration**: Browser geolocation API with permission handling
- **Proximity Search**: Distance-based facility sorting with metric/imperial formatting
- **Regional Filtering**: Manual region selection as alternative to GPS location
- **External Navigation**: Google Maps integration for turn-by-turn directions
- **Responsive Design**: Mobile-first design with progressive enhancement

### Data Model
- **Medical Facilities**: Comprehensive facility data for all 12 regions with multilingual names, addresses, coordinates, operating hours, and facility types (hospitals, clinics, emergency centers)
- **Regions**: All 12 administrative divisions of Uzbekistan (Tashkent, Andijon, Buxoro, Farg'ona, Jizzax, Xorazm, Namangan, Navoiy, Qashqadaryo, Samarqand, Sirdaryo, Surxondaryo) with localized names and coordinates
- **Distance Calculation**: Real-time distance computation between user location and facilities using Haversine formula

### User Experience Flow
1. Language selection with persistent storage
2. **Streamlined Google authentication** (simplified for better UX)
3. Location permission request with fallback options
4. Automatic nearby facility discovery or manual region selection
5. Facility list display with distance, status, and navigation options
6. External map navigation integration

### Authentication System (Updated January 2025)
- **Google OAuth Integration**: Streamlined login through Replit Auth OpenID Connect
- **Simplified Authentication**: Google-only login for better user experience
- **Session Management**: Secure session storage with PostgreSQL backend
- **Trilingual Auth UI**: Beautiful authentication screen supporting all three languages (Uzbek, Russian, English)
- **User Flow**: Language selection → Google authentication → location permission → medical facilities

## External Dependencies

### Database & ORM
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **Neon Database**: Serverless PostgreSQL database platform via @neondatabase/serverless

### UI & Styling
- **Radix UI**: Comprehensive primitive component library for accessible UI components
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **shadcn/ui**: Pre-built component library following design system patterns
- **Lucide Icons**: Consistent icon system for UI elements

### Development & Build Tools
- **Vite**: Fast build tool and development server with HMR
- **TypeScript**: Type safety across frontend and backend
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind integration

### State Management & Data Fetching
- **TanStack Query**: Server state management with caching and synchronization
- **React Hook Form**: Form handling with validation (@hookform/resolvers)

### Utility Libraries
- **Zod**: Schema validation for API requests and responses
- **date-fns**: Date manipulation and formatting
- **clsx & class-variance-authority**: Conditional CSS class management
- **nanoid**: Unique ID generation

### Development Experience
- **Replit Integration**: Development environment optimizations and error overlays
- **TypeScript Path Mapping**: Clean import aliases for better code organization