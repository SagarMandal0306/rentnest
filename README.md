# 🍎 RentNest: B2B Rental Management Platform

RentNest is a comprehensive B2B marketplace and rental management system. It enables businesses to discover, rent, and manage inventory units (like hardware or devices) while providing a robust back-office for maintenance, KYC verification, and automated payment tracking.

---

## 🚀 Technology Stack

RentNest is built with a modern **Monolith** architecture. There is no separate API layer or frontend repository; instead, everything resides within a single Laravel application for maximum developer productivity and seamless data consistency.

-   **Backend**: [Laravel 11](https://laravel.com) (PHP 8.3)
-   **Frontend**: [React](https://reactjs.org) with [Tailwind CSS](https://tailwindcss.com)
-   **Bridge**: [Inertia.js](https://inertiajs.com) (The glue between Laravel and React)
-   **Database**: MySQL / PostgreSQL
-   **Build Tool**: [Vite](https://vitejs.dev)
-   **Payment Gateway**: [Cashfree](https://www.cashfree.com)

---

## 🧠 What is Inertia.js? (And How Does This App Work?)

If you're new to the project, you might wonder: *"Where are the API routes? How does React get data?"*

RentNest uses **Inertia.js**, which allows us to build a single-page app (SPA) experience using classic server-side routing and controllers.

### 1. The Controller → View Flow
In a traditional app, you return a Blade view. In RentNest, we return an **Inertia Response**:

```php
// app/Http/Controllers/User/MaintenanceTicketController.php
public function show(MaintenanceTicket $ticket)
{
    return Inertia::render('Profile/Maintenance/Show', [
        'ticket' => $ticket->load('media'),
    ]);
}
```

### 2. The React Page
The data passed in the array above becomes **Props** in the React component located at `resources/js/Pages/Profile/Maintenance/Show.jsx`:

```jsx
export default function Show({ ticket }) {
    return <h1>Ticket #{ticket.ticket_no}</h1>;
}
```

### 3. Benefits of this Architecture
-   **Zero API Maintenance**: No need to write Axios/Fetch calls or manage token-based auth for internal requests.
-   **Full SEO Support**: Pages handle server-side rendering concerns naturally through Laravel.
-   **Faster Development**: You get the power of React's UI components with the simplicity of Laravel's Eloquent and Routing.

---

## 🛠 Core Modules

### 1. 🏗 Inventory & Rentals
Managed through `RentalProduct`, `RentalProductVariant`, and `InventoryUnit`. 
-   **Inventory Units**: Unique items (e.g., specific laptops or devices) identified by serial numbers.
-   **Packages**: Flexible rental terms (Monthly, Quarterly, etc.).

### 2. 🎫 Maintenance System
A secure ticket-based system for reporting issues with rental units.
-   **Private Storage**: Photos and documents are stored in `storage/app/private/maintenance_tickets` for security.
-   **Direct Serving**: To bypass public symlink issues in production, media is served through a dedicated controller route (`/profile/maintenance-media/{id}`).

### 3. 🆔 KYC (Know Your Customer)
A dedicated module for verifying user identity before approving high-value rentals.
-   **Documents**: Multi-document upload support.
-   **Verification Flow**: Admins can review, approve, or reject KYC submissions with reasons.

### 4. 💳 Payments & Charges
Integrated with **Cashfree** to handle automated payments and extra charges (e.g., late fees or security deposits).

---

## ⚙️ Getting Started

### Prerequisites
-   PHP 8.3+
-   Node.js 20+
-   Composer
-   MySQL

### Installation

1.  **Clone and Install PHP dependencies**
    ```bash
    composer install
    ```

2.  **Install Node dependencies**
    ```bash
    npm install
    ```

3.  **Environment Setup**
    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

4.  **Database setup**
    ```bash
    php artisan migrate --seed
    ```

### Development
You need to run **three** processes for a full experience:
1.  **Vite Dev Server**: `npm run dev` (Handles HMR for React)
2.  **PHP Server**: `php artisan serve`
3.  **Queue Worker**: `php artisan queue:listen` (For emails/payouts)

---

## 📁 Directory Structure

-   `app/Http/Controllers`: Backend logic (User/Admin namespaces).
-   `app/Models`: Your Eloquent models.
-   `resources/js/Pages`: Your React Page components (The "Views").
-   `resources/js/Components`: Shared UI elements (Buttons, Layouts, etc.).
-   `routes/web.php`: User routes.
-   `routes/admin.php`: Admin-specific protected routes.
-   `storage/app/private`: Sensitive files (KYC/Maintenance Photos).

---

## 🔒 Security Notes
-   **Rate Limiting**: Applied to login and sensitive checkout routes in `AppServiceProvider.php`.
-   **File Storage**: Always use the `private` disk for user-uploaded documents to prevent unauthorized direct URL access.
