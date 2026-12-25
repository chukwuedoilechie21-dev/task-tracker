# Task Tracker

A task management web app built with React and Firebase. Users sign in with Google and get a personal task list that syncs in real time across devices.

## Features

- **Google sign-in** with Firebase Authentication.
- **Create, view, edit, complete, and delete tasks.** Double-click a task (or press Edit) to rename it.
- **Real-time sync** with Cloud Firestore, so a change on your phone shows up on your laptop without refreshing.
- **Filters** for all, active, and completed tasks, plus a count of what's left.
- **Per-user data.** Firestore security rules (`firestore.rules`) let each signed-in user read and write only their own tasks.

## Tech stack

React 18, Vite, Firebase Authentication, Cloud Firestore, Vitest.

## How it's organized

```
src/App.jsx        sign-in screen, task screen, filters
src/TaskItem.jsx   one task row: checkbox, inline edit, delete
src/useTasks.js    React hook that talks to Firestore (live listener + add/update/delete)
src/tasks.js       pure helper functions (filter, clean titles, count)
src/tasks.test.js  unit tests for the helpers
src/firebase.js    Firebase setup from environment variables
firestore.rules    security rules: users can only access users/{their own uid}/tasks
```

Data model: each task is a document at `users/{uid}/tasks/{taskId}` with `title`, `done`, and `createdAt`.

## Run it locally

1. Create a Firebase project at [console.firebase.google.com](https://console.firebase.google.com).
2. Turn on **Authentication** and enable the **Google** provider.
3. Create a **Firestore Database** (production mode), then paste the contents of `firestore.rules` into its **Rules** tab and publish.
4. Add a **Web app** to the project and copy its config values.
5. In this folder:

```bash
npm install
cp .env.example .env     # then fill in the values from step 4
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

To run the tests: `npm test`. To build for production: `npm run build`.

## Notes

- The Firebase web config is not a secret. Access is controlled by the security rules, which is why the rules file is part of the project. The `.env` file is still git-ignored so each deployment can use its own project.
- When deploying, add your site's domain under **Authentication > Settings > Authorized domains** or Google sign-in will be blocked.
- Tests cover the helper logic. The Firebase calls are not unit tested.
