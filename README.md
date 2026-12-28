# Forkful – Food Delivery Web Application

Forkful is a responsive food delivery web application built with React and TypeScript. It provides an interactive food-ordering experience with restaurant discovery, food categories, offers, shopping cart management, and a checkout interface.

## Features

- **Homepage:** Explore food categories, popular restaurants, trending dishes, and special offers.
- **Restaurant Discovery:** Browse restaurants and explore their menus.
- **Food Search:** Navigate food and restaurant discovery pages.
- **Shopping Cart:** Add and remove food items, update quantities, and view order summaries.
- **Checkout Interface:** Select delivery addresses, payment methods, and delivery instructions.
- **User Interface:** Login, registration, and account-related screens.
- **Order Tracking:** Dedicated order-tracking interface.
- **Responsive Design:** Layout designed for different screen sizes.
- **Interactive UI:** Reusable components, notifications, and smooth visual transitions.

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Supabase JS client (dependency included; integration should be verified)

## Project Structure

```text
Forkful/
├── public/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── shared/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── App.tsx
│   ├── cart.tsx
│   ├── router.tsx
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## Screenshots

### Homepage
![Forkful Homepage](screenshots/homepage.png)

### Restaurant Listing
![Restaurant Listing](screenshots/restaurants.png)

### Restaurant Menu
![Restaurant Menu](screenshots/restaurant-menu.png)

### Shopping Cart
![Shopping Cart](screenshots/cart.png)

### Checkout
![Checkout](screenshots/checkout.png)

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/vanshmkj/Forkful.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Forkful
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Build for Production

```bash
npm run build
```

## Current Project Scope

Forkful currently focuses on the frontend experience and client-side interactions. Authentication, payment processing, persistent orders, and production backend functionality are not yet fully implemented.

## Author

**Mayank Jamwal**

- GitHub: https://github.com/vanshmkj
