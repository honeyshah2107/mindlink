# Sense AI – Full Stack AI Career Coach

Sense AI is an intelligent AI-powered career assistant designed to help students and professionals build their careers more effectively. It provides tools to generate resumes, cover letters, and quizzes using advanced AI, making the process fast, efficient, and personalized.

With Sense AI, users can create professional resumes, prepare for interviews, and improve their career readiness in one platform.

---

## Features

* AI Resume Builder
* AI Cover Letter Generator
* AI Quiz Generator for Practice
* Personalized Career Suggestions
* Authentication with Clerk
* Modern UI using Tailwind CSS and Shadcn UI

---

## Tech Stack

* Frontend: Next.js, Tailwind CSS, Shadcn UI
* Backend: Node.js, API Routes
* Database: Neon DB (PostgreSQL)
* ORM: Prisma
* Authentication: Clerk
* AI Integration: Gemini API
* Background Jobs: Inngest

---

## Environment Variables

Create a `.env` file in the root directory and add:

```
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

GEMINI_API_KEY=
```

---

## Installation

```
git clone <your-repo-link>
cd senseai
npm install
npm run dev
```

---

## Usage

* Sign up or log in
* Complete onboarding
* Generate resumes, cover letters, and quizzes
* Improve career preparation using AI tools

---

## Future Improvements

* Resume scoring system
* AI mock interview system
* Multi-language support
* Resume download (PDF)

---

## Author

Hani Shah
Creator of Sense AI

---

## License

This project is open-source and available under the MIT License.
