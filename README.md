# 🎵 Mini Music Distribution Dashboard

A **mock music distribution platform** built with **Next.js** to demonstrate fundamentals like routing, API integration, state management, and UI design.

---

## Features Implemented

- **Login Page** (Mock Authentication)

  - Simple username/password login.
  - Stores session in `localStorage`.
  - Redirects to dashboard after login.

- **Dashboard Page**

  - Displays uploaded tracks in a table.
  - Columns: Title, Artist Name, Release Date, Status.
  - Data served from mock **Next.js API routes**.
  - Tracks link to their details page.

- **Track Upload Page**

  - Form with fields: Track Title, Artist Name, Release Date, Genre.
  - On submit → saves to mock backend → redirects to dashboard.

- **Track Details Page**
  - Dynamic route: `/track/[id]`.
  - Fetches details from mock API and displays track info.

---

## 🛠 Tech Stack

- **Next.js (15.x)**
- **React Hooks (useState, useEffect, useRouter)**
- **API Routes** for mock backend
- **SWR** for data fetching (or `useEffect` alternative)
- **CSS (globals.css)** for styling

---
