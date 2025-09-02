# TechStore - Modern E-commerce Application

A modern, responsive e-commerce application built with React, TypeScript, TailwindCSS, and React Query. This project demonstrates best practices in frontend development including clean architecture, component reusability, and modern state management.

## 🚀 Live Demo

**Deployed Application**: https://tecopos-test-three.vercel.app/

## 📋 Prerequisites

Before running this project locally, make sure you have the following installed:

- **Node.js** (version 18 or higher) - 
- **npm** or **yarn** package manager

## 🛠️ Local Development Setup

### 1. Clone the Repository

```bash
git clone https://github.com/giovanni9906/daily-cart-deal.git
cd techstore
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
```

### 3. Start Development Server

```bash
npm run dev
# or
yarn dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build
# or
yarn build
```

### 5. Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 🚀 Deployment on Vercel

https://tecopos-test-three.vercel.app/

## 📱 Features

- **Product Catalog**: Browse products with images, prices, ratings, and categories
- **Search & Filter**: Search by product name and filter by category
- **Product Details**: Detailed product pages with full descriptions and specifications
- **Shopping Cart**: Add/remove items, update quantities, view cart total
- **Checkout Process**: Complete order flow with order confirmation
- **Responsive Design**: Optimized for mobile, tablet, and desktop devices
- **Loading States**: Smooth loading animations and skeleton screens
- **Error Handling**: Graceful error handling with user-friendly messages

## 🛠️ Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: TailwindCSS with custom design system
- **UI Components**: Shadcn/ui components
- **State Management**: React Context API + React Query
- **Data Fetching**: React Query (TanStack Query)
- **Routing**: React Router DOM
- **API**: Fake Store API (https://fakestoreapi.com)
- **Build Tool**: Vite
- **Code Quality**: ESLint with TypeScript support

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Header, Layout components
│   ├── Products/       # Product-related components
│   └── ui/            # Shadcn/ui components
├── contexts/           # React Context providers
├── hooks/             # Custom React hooks with React Query
├── pages/             # Page components
├── lib/               # Utility functions
└── styles/            # Global styles and design system
```

## 🎨 Design System

The application features a carefully crafted design system with:

- **Color Palette**: Modern blue/indigo theme with semantic color tokens
- **Typography**: Clean, readable font hierarchy
- **Components**: Consistent, reusable UI components
- **Animations**: Smooth transitions and hover effects
- **Responsive Design**: Mobile-first approach with breakpoint optimization

## 🔧 Key Technical Decisions

### State Management
- **React Query**: Professional data fetching and caching solution
- **React Context API**: Global cart state management
- **Local State**: Component-level state for UI interactions

### Data Fetching
- **React Query**: Automatic caching, background updates, and error handling
- **Custom Hooks**: Encapsulated data fetching logic for reusability
- **Error Handling**: Comprehensive error states with retry functionality


## 🔄 Future Enhancements

- User authentication and profiles
- Product reviews and ratings
- Wishlist functionality
- Order history and tracking
- Advanced filtering (price range, ratings)
- Product recommendations
- Multi-currency support
- Accessibility improvements (WCAG compliance)


## 🙏 Acknowledgments

- [Fake Store API](https://fakestoreapi.com) for providing the product data
- [Shadcn/ui](https://ui.shadcn.com) for the beautiful UI components
- [Lucide React](https://lucide.dev) for the icon library
- [TailwindCSS](https://tailwindcss.com) for the utility-first CSS framework
- [React Query](https://tanstack.com/query) for the powerful data fetching solution

---

**Built with ❤️ for the React community**
