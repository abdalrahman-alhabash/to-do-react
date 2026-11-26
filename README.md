# React + TypeScript To-Do App

A modern, type-safe To-Do web application built with **React**, **TypeScript**, and **Vite**, designed with a clean UI, persistent storage, and responsive layout.

## ✨ Features

- **Add & Delete Tasks:** Quickly create new tasks and remove individual items or clear all tasks at once.
- **Inline Editing:** Edit existing tasks directly in place and save changes via the **Save** button or pressing `Enter`.
- **Completion Toggle & Active Counter:** Mark tasks as completed with visual feedback and track the live count of remaining active tasks.
- **Task Filtering:** Filter tasks by **All**, **Active**, or **Completed**.
- **LocalStorage Persistence:** Tasks and theme preferences automatically persist across page reloads.
- **Light & Dark Theme:** Automatically detects system preference (`prefers-color-scheme`) and saves manual theme selection.
- **Strict TypeScript Typing:** Uses custom `interface` and union types (`FilterType`, `ThemeType`) with `strict` mode enabled.

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript
- **Build Tool:** Vite
- **Styling:** CSS3
- **State & Storage:** React Hooks (`useState`, `useEffect`), `localStorage`

## 📁 Project Structure

```text
src/
├── App.tsx          # Main application state, CRUD/filter handlers, theme & localStorage logic
├── ToDoForm.tsx     # Form component for adding new tasks
├── ToDoItem.tsx     # Task list, inline editing, completion toggle, and filter controls
├── App.css          # Global / app styles
├── ToDoForm.css     # Form component styles
└── ToDoItem.css     # Task item and controls styles
```

## 🚀 Getting Started

git clone [https://github.com/abdalrahman-alhabash/to-do-react.git](https://github.com/abdalrahman-alhabash/to-do-react.git)

npm install

npm run dev

## 👨‍💻 Author

Abdalrahman Alhabash

GitHub: @abdalrahman-alhabash