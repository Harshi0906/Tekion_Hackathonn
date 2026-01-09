# Auto CRM Suite - Product Documentation

## 1. Overview
The **Auto CRM Suite** is a multi-role web application designed to streamline the operations of an automotive dealership. It connects customers, sales managers, and internal staff through specialized interfaces, facilitating a seamless car buying and ownership experience.

## 2. User Roles & Entry Points
### Landing Page (`/welcome`)
The application features a modern, animated landing page that serves as the central gateway. It allows users to select their specific role to navigate to the appropriate portal:
- **Customer**: Access to the personal vehicle management portal.
- **Sales Manager**: Access to team and pipeline management tools.
- **Compliance, Finance, Insurance**: (Placeholder entry points for future modules).

---

## 3. Customer Portal
**Route:** `/customer-portal`  
**Target Audience:** Prospective buyers and existing vehicle owners.

A premium, user-centric interface enabling customers to browse vehicles, manage their current cars, and interact with the dealership.

### Features:
- **Customer Home**: A personalized dashboard highlighting active vehicles, news, and quick actions.
- **Car Details**: A rich detailed view for specific vehicles, likely including specs, imagery, and pricing.
- **My Vehicles**: A digital garage for customers to view and manage the cars they currently own (warranty status, service history).
- **Schedule Visit**: An integrated booking system allowing customers to schedule test drives or service appointments.
- **Wishlist**: A "Save for Later" feature allows users to bookmark vehicles they are interested in.
- **Recommendations**: An intelligent suggestion engine offering vehicles based on customer preferences or history.
- **Payments**: A dedicated section for handling financial transactions, likely for service bills or down payments.

---

## 4. Sales Manager Portal
**Route:** `/sales-manager`  
**Target Audience:** Sales Managers and Dealership Leads.

A data-driven command center focused on optimizing sales operations, tracking inventory, and monitoring team performance.

### Features:
- **Manager Dashboard**: A high-level overview of key performance indicators (KPIs) such as total sales, active leads, and revenue.
- **Leads Management**: A dedicated interface for tracking potential customers, assigning them to agents, and monitoring their status in the funnel.
- **Inventory Management**: Tools to track vehicle stock levels, manage car details, and monitor availability.
- **Team Performance**: Analytics dashboard to track the performance of individual sales representatives.

---

## 5. Internal CRM & Sales Admin
**Route:** `/dashboard`, `/sales`, `/customers/:id`  
**Target Audience:** Sales Agents, Support Staff, and Administrators.

The core CRM functionalities used for day-to-day operations and individual customer relationship management.

### Features:
- **Global Dashboard**: The default landing for internal staff, providing a snapshot of daily tasks and metrics.
- **Sales Pipeline (`/sales`)**: A Kanban-style board visualizing deal stages (New Leads, Contacted, Test Drive, Negotiation, Won). It allows for drag-and-drop management of opportunities.
- **Customer Profile 360 (`/customers/:id`)**: A deep-dive view into a specific customer's profile, featuring:
    - **Intent Analysis**: AI-driven probability score of a purchase.
    - **Vehicle Info**: Details on their current vehicle and warranty status.
    - **Interaction History**: A timeline of all touchpoints (calls, visits, emails).
- **Leads Overview**: A general list view of all active leads in the system.
- **Service Overview**: A dashboard for tracking service requests and schedules.

---

## 6. Technical & Security Features
- **Authentication**: Secure Login and Forgot Password flows (`/login`, `/forgot-password`).
- **Role-Based Access Control (RBAC)**: Route protection ensures that only authorized users (e.g., `ROLE_CUSTOMER`, `ROLE_SALES_MANAGER`) can access their respective portals.
- **Chatbot Assistant**: An AI-powered chatbot overlay available throughout the application to assist users.

