# React Users List

A React + TypeScript app built as a coding challenge. Fetches and displays data from the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API with a two-column layout: a user list on the left and a detail panel on the right.

## Features

- **User list** — fetches all users from `/users`, displays name, username, email, and company
- **User detail** — click any user to load their posts from `/posts?userId=:id`
- **Post comments** — each post has a "Show comments" toggle that lazily fetches from `/comments?postId=:id` and caches the result; clicking again hides them
- **Loading states** — spinner shown while any fetch is in progress
- **Error handling** — friendly error notice with a retry button at every level (users, posts, per-post comments)
- **Responsive** — two-column grid on desktop, single column on mobile (≤700px)
- **Cancelled fetches** — in-flight requests are cancelled when the component unmounts or the selected user changes, preventing stale state updates

## Project structure

```
src/
  types/index.ts          — shared TypeScript types (User, Post, Comment, LoadState)
  components/
    Spinner.tsx           — loading indicator
    ErrorNotice.tsx       — error message with optional retry button
    PostCard.tsx          — single post with collapsible comments
  pages/
    UserList.tsx          — left column: selectable list of users
    UserDetail.tsx        — right column: user info card + posts
  App.tsx                 — top-level state, data fetching, layout
  App.css                 — spin keyframe animation + responsive breakpoint
```

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with HMR |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |
