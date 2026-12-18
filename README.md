# SocialHub

A social media web app built with React. Users can sign up, log in, create posts (with an image), browse a feed and open a post's details.

## Tech stack
React 19 · Vite · Tailwind CSS 4 · React Router · Formik + Yup · Axios · React Toastify · Font Awesome

## Getting started
```bash
npm install
cp .env.example .env   # then edit if needed
npm run dev
```

## Scripts
| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project structure
```
src/
  components/   auth/ layout/ posts/ profile/ routes/ ui/
  context/      AuthContext + AuthProvider (token, login, logout)
  hooks/        useAuth, useLogin, useSignup, usePosts, usePost, useUserPosts, usePostActions
  pages/        Home, LogIn, SignUp, PostDetails, Profile, Notifications, NotFound
  services/     api.js (axios instance), authService, postService, commentService, userService
  utils/        getErrorMessage
```

## Roadmap
- [x] Sign up / log in / logout
- [x] Protected routes + auto logout on 401
- [x] Feed with pagination ("Load more")
- [x] Create post with image
- [x] Profile page (user info + my posts)
- [x] Like post, add / edit / delete comments, edit / delete post
- [x] Change profile photo
- [x] Notifications (bell badge, list, mark as read)
- [ ] Like comments / replies
- [ ] Deploy
