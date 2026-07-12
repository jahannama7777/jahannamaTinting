# Jahannama Tinting

A streamlined and efficient platform designed to simplify the booking process for car window tinting services. This application aims to provide a seamless experience for both customers seeking tinting services and administrators managing bookings and operations.

## ✨ Features

*   **Effortless Booking System:** Customers can easily browse services, select appointment slots, and book their car tinting appointments in just a few clicks.
*   **Robust Admin Dashboard:** A powerful, user-friendly interface for administrators to manage services, view and schedule appointments, track customer information, and oversee daily operations.
*   **Service Management:** Admins can add, edit, or remove available tinting services, including details like pricing and estimated duration.
*   **Appointment Scheduling:** Intuitive calendar and scheduling tools for admins to manage bookings efficiently, preventing double-bookings and optimizing workflow.
*   **Customer Information:** Secure storage and management of customer details and booking history.
*   **Responsive Design:** A clean, modern, and responsive user interface that ensures a smooth experience across all devices (desktops, tablets, and mobile phones).
*   **Secure Authentication:** Robust user and admin authentication to protect sensitive data and operations.
*   **Database Integration:** Seamless integration with MSSQL database managed via Prisma ORM for reliable data persistence.

## 🚀 Tech Stack

*   **Frontend:** Next.js, React
*   **Backend:** NestJS (Node.js)
*   **Database:** MSSQL, Prisma ORM
*   **Package Manager:** npm
*   **Deployment:** Virtual Private Server (VPS) - `srv3339833680` (accessible via IP `91.234.39.230`)
*   **Version Control:** Git

## 🛠️ Project Overview

Jahannama Tinting was developed to address the need for a more efficient and user-friendly system for booking car window tinting services. The platform allows customers to quickly find and book appointments online, while providing administrators with a comprehensive dashboard to manage services, schedules, and customer data effectively.

The core challenge was to create a system that is both simple for the end-user and powerful for the administrator. We achieved this by leveraging a modern tech stack, including Next.js for a fast and SEO-friendly frontend, NestJS for a scalable and maintainable backend API, and Prisma with MSSQL for robust data management. The development involved setting up secure user authentication, implementing a real-time appointment scheduling mechanism, and ensuring the admin dashboard provided all necessary tools for smooth operation. A significant part of the effort involved ensuring reliable database connectivity and schema management, especially when migrating and synchronizing databases between development and production environments.

## 📸 Screenshots

*(Note: Replace these placeholder links with actual screenshots of your application.)*

| Feature/View             | Screenshot                                                                     | Description                                                                    |
| :----------------------- | :----------------------------------------------------------------------------- | :----------------------------------------------------------------------------- |
| **Customer Booking Page**| ![Customer Booking](https://via.placeholder.com/600x400?text=Booking+Interface)  | Allows customers to select services and book appointments easily.              |
| **Admin Dashboard**      | ![Admin Dashboard](https://via.placeholder.com/600x400?text=Admin+Dashboard)     | Centralized control panel for managing all aspects of the tinting service.     |
| **Appointment Calendar** | ![Appointment Calendar](https://via.placeholder.com/600x400?text=Calendar+View)   | Visual overview of scheduled appointments for efficient management.            |
| **Service Management**   | ![Service Management](https://via.placeholder.com/600x400?text=Service+List)     | Interface for admins to manage available tinting services and their details.   |

*Tip: For best results, host your screenshots on a platform like Imgur or upload them directly to your GitHub repository in an `assets/images` folder and use relative paths like `![Alt text](./assets/images/dashboard.png)`.*

## 🚀 Getting Started

Follow these instructions to set up and run the Jahannama Tinting project on your local machine.

### Prerequisites

Ensure you have the following installed:
*   Node.js (v18.x or higher recommended)
*   npm package manager
*   A running MSSQL Server instance (local or remote)
*   Prisma CLI installed globally (optional but recommended):
```bash
npm install -g prisma

