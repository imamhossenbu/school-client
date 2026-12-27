<div align="center">

<img src="docs/images/cover.webp" width="100%" alt="School Management cover with a sample of its code">

# School Management

**One app in Bangla and English for admins, teachers, students and guardians**

<img src="https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js">
<img src="https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React">
<img src="https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion">

<a href="https://github.com/imamhossenbu/school-server"><b>school-server</b></a>

</div>

---

A modern, responsive, and internationalized School Management System web application built with **Next.js 15 (App Router)**, **React 19**, and **Tailwind CSS**. It provides an intuitive interface for School Administrators, Teachers, Students, and Guardians.

## 📑 Table of Contents
- [✨ Key Features](#-key-features)
- [📊 Current Development Status (এখন কতটুকু করা হয়েছে)](#-current-development-status-এখন-কতটুকু-করা-হয়েছে)
- [🛠️ Tech Stack](#️-tech-stack)
- [📁 Folder Structure](#-folder-structure)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation & Setup](#installation--setup)
- [🔮 Future Roadmap & Development Plan (সামনে কি কি করা যায়)](#-future-roadmap--development-plan-সামনে-কি-কি-করা-যায়)
- [🤝 Contributing & License](#-contributing--license)

---

## ✨ Key Features

- 🌐 **Multi-Language Support (English & Bengali)**: Seamless localization with dynamic `[lang]` routing.
- 🔐 **Robust Authentication**: Token-based authentication using JWT, protected routes, and role-based redirects.
- 🎨 **Modern Aesthetics**: Built with Framer Motion animations, Lucide React icons, and SweetAlert2 interactive alerts.
- 🌓 **Dark & Light Mode**: Theme context with smooth UI state persistence.
- 📱 **Fully Responsive Layout**: Optimized for mobile, tablet, and desktop screens with custom slide-over sidebars and accessible headers.
- 📊 **Role-Based Portals**: Specialized navigation layouts for **Admin**, **Teacher**, **Student**, and **Guardian**.

---

## 📊 Current Development Status (এখন কতটুকু করা হয়েছে)

### ✅ Completed Modules:

| Module / Component | Status | Details |
| :--- | :---: | :--- |
| **Authentication Flow** | ✅ 100% | Login, Register, Forgot Password, Reset Password forms connected to API. |
| **State Management** | ✅ 100% | `AuthContext` (token, user info, auto-fetch), `ThemeContext` (dark/light mode). |
| **Localization (i18n)** | ✅ 100% | Bilingual support (`en` and `bn`) across dashboard pages and navigation. |
| **Public Layout** | ✅ 100% | Responsive Header/Navbar, Language Switcher, Theme Switcher, and Footer. |
| **Admin Overview Dashboard** | ✅ 100% | Animated metric cards: Total Students, Total Teachers, Total Classes, and Monthly Revenue (BDT). |
| **Admin User Management** | ✅ 100% | Real-time user list, search filter, Add User modal, Edit User modal, SweetAlert2 delete confirmation. |
| **Admin Class Management** | ✅ 100% | Class listing, search by class name, Add Class modal, Edit Class modal, delete actions. |
| **Admin Subject Management**| ✅ 100% | Subject listing, filter by class, teacher assignment, Add/Edit modals, delete action. |
| **Role Navigation Sidebars**| ✅ 100% | AdminSidebar, TeacherSidebar, StudentSidebar, and GuardianSidebar components created. |

### ⏳ In Progress & Pending UI Pages:
- ⏳ Teacher Dashboard pages (Attendance submission, Result entry, My Classes).
- ⏳ Student Dashboard pages (My Profile, Attendance record, Exam Result cards, Routine).
- ⏳ Guardian Dashboard pages (Children overview, Attendance tracking, Fee payment invoice).
- ⏳ Admin remaining sections (Fee structures & payment list, Salary distribution, Timetable manager, Notice board & Events manager).

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15.5](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Alerts & Toasts**: [SweetAlert2](https://sweetalert2.github.io/), [react-hot-toast](https://react-hot-toast.zensite.be/)
- **HTTP Client**: [Axios](https://axios-http.com/) with interceptors

---

## 📁 Folder Structure

```
client/
├── app/
│   ├── [lang]/                 # Localized dynamic route segment
│   │   ├── (dashboard)/        # Grouped route for role-based dashboards
│   │   │   └── admin/          # Admin pages (overview, users, classes, subjects)
│   │   ├── forgot-password/    # Password recovery request page
│   │   ├── login/              # User sign-in page
│   │   ├── register/           # User sign-up page
│   │   ├── reset-password/     # Password reset token verification page
│   │   ├── layout.jsx          # Language layout with conditional public navbar/footer
│   │   └── page.jsx            # Landing / Dashboard redirection
│   ├── globals.css             # Tailwind base and global style utilities
│   └── layout.js               # Root HTML and metadata layout
├── components/
│   ├── dashboard/              # Modals, sidebars, and dashboard headers
│   │   ├── AddClassModal.jsx
│   │   ├── AddSubjectModal.jsx
│   │   ├── AddUserModal.jsx
│   │   ├── AdminSidebar.jsx
│   │   ├── DashboardHeader.jsx
│   │   ├── EditClassModal.jsx
│   │   ├── EditSubjectModal.jsx
│   │   ├── EditUserModal.jsx
│   │   ├── GuardianSidebar.jsx
│   │   ├── StudentSidebar.jsx
│   │   └── TeacherSidebar.jsx
│   ├── Navbar.jsx              # Responsive navigation bar
│   └── Footer.jsx              # Footer component
├── context/
│   ├── AuthContext.jsx         # Authentication, user state & token storage
│   ├── DashboardContext.jsx    # Dashboard navigation state
│   └── ThemeContext.jsx        # Dark/Light theme provider
├── lib/
│   └── api.js                  # Axios instance configured with base URL & auth headers
├── public/                     # Static media and assets
├── .env.example                # Sample environment configuration
├── next.config.mjs             # Next.js configuration
├── package.json                # Project dependencies and scripts
└── tailwind.config.js          # Tailwind CSS settings
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js: **v18.x or higher** (v20+ recommended)
- npm, yarn, or pnpm
- Running backend server ([School Management Server](https://github.com/imamhossenbu/school-server))

### Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/imamhossenbu/school-client.git
   cd school-client
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   Ensure your backend API URL is configured:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```

5. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

---

## 🔮 Future Roadmap & Development Plan (সামনে কি কি করা যায়)

### 📌 Phase 1: Portal Completion (Teacher, Student & Guardian)
- [ ] **Teacher Portal**:
  - Class-wise daily attendance marking grid with instant save.
  - Exam marks entry sheet with auto grade/GPA calculation.
  - Weekly class routine / schedule viewer.
- [ ] **Student Portal**:
  - Academic result cards & downloadable grade sheet.
  - Monthly attendance percentage breakdown.
  - Class routine, homework, and assignment notice boards.
- [ ] **Guardian Portal**:
  - Linked children profile switcher.
  - Real-time absence and grade notifications.
  - Fee invoice tracking with online payment button.

### 📌 Phase 2: Administrative Modules Completion
- [ ] **Fee Management UI**: Fee category creation, invoice generation, payment history, and receipt printing.
- [ ] **Salary & Payroll UI**: Staff monthly salary slips, payment disbursement status, and expense logs.
- [ ] **Routine & Timetable Builder**: Drag-and-drop or grid schedule creator for classes, rooms, and teachers.
- [ ] **Notice & Event Calendar**: Interactive calendar view for holidays, exam schedules, and extracurricular activities.

### 📌 Phase 3: Analytics, Reporting & Exports
- [ ] Visual charts (Recharts / Chart.js) for revenue vs expenses and student admission trends.
- [ ] PDF export for student report cards, ID cards, and payment receipts (using `@react-pdf/renderer` or `jspdf`).
- [ ] Excel / CSV export for attendance and student lists.

### 📌 Phase 4: Online Payments & Communication
- [ ] Online payment gateway integration (**bKash**, **Nagad**, **SSLCommerz**, or **Stripe**).
- [ ] Push notification service & instant teacher-guardian chat.

---

## 🤝 Contributing & License

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/imamhossenbu/school-client/issues).

Distributed under the **MIT License**.
