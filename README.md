

Examplify is a modern, full-stack online examination portal built with Next.js and Firebase. It provides a seamless experience for both students and administrators, featuring distinct authentication flows and dashboards for each role.

## ✨ Features

*   **Dual-Role System:** Separate login and functionality for **Students** and **Admins**.
*   **Student Authentication:** Students log in using a unique Student ID and password.
*   **Admin Authentication:** Administrators use a traditional email and password combination.
*   **Student Dashboard:** (Inferred) A dedicated space for students to view and take their assigned exams.
*   **Admin Dashboard:** (Inferred) A comprehensive panel for administrators to create, manage, and grade exams, as well as manage student accounts.
*   **Modern UI:** Built with the sleek and accessible **shadcn/ui** component library.
*   **Type-Safe:** Fully written in TypeScript for better code quality and developer experience.
*   **Form Validation:** Robust client-side form validation using Zod and React Hook Form.

## 🛠️ Tech Stack

*   **Framework:** [Next.js](https://nextjs.org/) (App Router)
*   **Language:** [TypeScript](https://www.typescriptlang.org/)
*   **Backend & Database:** [Firebase](https://firebase.google.com/) (Authentication, Firestore)
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
*   **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
*   **Form Management:** [React Hook Form](https://react-hook-form.com/)
*   **Schema Validation:** [Zod](https://zod.dev/)
*   **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

*   [Node.js](https://nodejs.org/en/) (v18.x or later recommended)
*   `npm`, `yarn`, or `pnpm` package manager

### 1. Clone the Repository

```bash
git clone https://github.com/Arijeet-10/Exam-Portal.git
cd examplify
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Set Up Firebase

1.  Go to the Firebase Console and create a new project.
2.  In your project, go to **Authentication** > **Sign-in method** and enable the **Email/Password** provider.
3.  Go to **Firestore Database** and create a new database in **Production mode**.
4.  Navigate to **Project settings** > **Your apps**.
5.  Click on the **Web** icon (`</>`) to create a new web app.
6.  Register your app and copy the `firebaseConfig` object.

### 4. Configure Environment Variables

Create a file named `.env.local` in the root of your project and add your Firebase configuration keys.

```.env.local
NEXT_PUBLIC_FIREBASE_API_KEY="YOUR_API_KEY"
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN="YOUR_AUTH_DOMAIN"
NEXT_PUBLIC_FIREBASE_PROJECT_ID="YOUR_PROJECT_ID"
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET="YOUR_STORAGE_BUCKET"
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID="YOUR_MESSAGING_SENDER_ID"
NEXT_PUBLIC_FIREBASE_APP_ID="YOUR_APP_ID"
```

### 5. Run the Development Server

```bash
npm run dev
```

Open http://localhost:9002 with your browser to see the result.

## 📁 Project Structure

A brief overview of the key directories in this project:

```
/src
├── app/                # Next.js App Router pages and layouts
│   ├── (auth)/         # Authentication-related pages (login, signup)
│   ├── admin/          # Admin-specific routes and components
│   └── student/        # Student-specific routes and components
├── components/         # Reusable UI components
│   └── ui/             # Components from shadcn/ui
├── hooks/              # Custom React hooks (e.g., use-toast)
├── lib/                # Utility functions and library initializations
│   ├── firebase.ts     # Firebase configuration and initialization
│   └── utils.ts        # General utility functions (e.g., cn for classnames)
└── ...
```

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request.

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License. See the `LICENSE` file for details.



