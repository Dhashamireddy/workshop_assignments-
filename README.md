# AI & Robotics Summer Workshop Landing Page

A responsive React + TypeScript landing page for Kidrove's **AI & Robotics Summer Workshop** with an Express API for registration enquiries.

## Features

- React component-based landing page
- Tailwind CSS responsive styling
- Workshop hero, details, learning outcomes, FAQ, and registration form
- Client-side form validation
- Loading and success/error states
- Express endpoint: `POST /api/enquiry`
- Required-field validation on the API

## Run Locally

```bash
npm install
npm run dev
```

The React app runs through Vite and proxies `/api` requests to the Express server.

## API

`POST /api/enquiry`

```json
{
  "name": "Parent Name",
  "email": "parent@example.com",
  "phone": "+971501234567"
}
```

Success response:

```json
{
  "success": true,
  "message": "Registration enquiry received successfully."
}
```

## Submission Note

I built the project as a focused React and TypeScript landing page that matches Kidrove’s child-friendly workshop positioning with bright colors, rounded sections, clear details, and a simple registration journey. The UI is split into reusable sections for the hero, details, outcomes, FAQ, and form, while Tailwind CSS keeps the page responsive across mobile and desktop. The registration form includes client-side validation, loading feedback, and a success/error message after submitting to the Express API. On the backend, `POST /api/enquiry` validates required fields and returns a structured response. With more time, I would add MongoDB persistence, admin enquiry viewing, email notifications, richer accessibility testing, and deploy the frontend and API to production.
