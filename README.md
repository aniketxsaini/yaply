# Yaply 💬

> An Apple / iMessage-inspired real-time messaging web application built with **React 19**, **Tailwind CSS v4**, **Node.js**, **Express 5**, **Socket.io**, and **MongoDB**.

![Yaply Banner](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![Node.js](https://img.shields.io/badge/Node.js-22-green?style=for-the-badge&logo=node.js)
![Express.js](https://img.shields.io/badge/Express-5-lightgrey?style=for-the-badge&logo=express)
![Socket.io](https://img.shields.io/badge/Socket.io-4.8-black?style=for-the-badge&logo=socket.dot.io)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=for-the-badge&logo=mongodb)
![Clerk](https://img.shields.io/badge/Clerk-Auth-6C47FF?style=for-the-badge&logo=clerk)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)

---

## 🌟 Overview

**Yaply** brings the fluid, polished aesthetic of macOS and iOS iMessage to the web. Designed with modern web standards, it pairs an Apple-inspired glassmorphism interface with high-performance real-time messaging, instant media sharing, dynamic personalization, and robust authentication.

---

## ✨ Features

- ⚡ **Real-Time Messaging:** Instant bi-directional messaging with **Socket.io** utilizing isolated recipient socket rooms and optimistic state management.
- 🟢 **Live Online Presence:** Real-time online/offline indicator for active users.
- 🖼️ **Media Sharing & CDN Delivery:** Seamless image and video uploads powered by **Multer** and **ImageKit** with automatic format optimization (`AVIF`/`WebP`) and dynamic compression (`q-auto`, `f-auto`).
- 🎨 **Dynamic Customization Engine:**
  - **Backdrop Wallpapers:** Switchable macOS/iOS-style desktop backgrounds with smooth React 19 `useTransition` renders.
  - **Theme Accent Presets:** Customizable HeroUI color swatches to personalize action buttons and highlights.
  - **Dark / Light Mode:** Seamless theme toggling.
- 🔄 **Smart Background Sync:** Auto-syncs missed messages and updates conversation ranking whenever users switch tabs or wake up their device (`visibilitychange` & `focus` listeners).
- 🔒 **Secure Auth & User Sync:** Fast, passwordless authentication with **Clerk**, synchronized to MongoDB via secure signature-verified webhooks.
- 📱 **Responsive Dual-Pane UI:** Adapts effortlessly from a desktop canvas to an edge-to-edge mobile chat layout.
- 🐳 **Docker-Ready:** Multi-stage Dockerfile bundling the frontend client and Express server into a compact, production-ready container.

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 + HeroUI (`@heroui/react`, `@heroui/styles`)
- **State Management:** Zustand (with local persistence for preferences)
- **Routing:** React Router v8
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **Networking:** Axios & Socket.io Client

### Backend
- **Runtime & Framework:** Node.js (ESM) + Express 5
- **Database & ODM:** MongoDB + Mongoose (with aggregation pipelines for conversation sorting)
- **Real-Time Engine:** Socket.io
- **Authentication:** Clerk Express SDK (`@clerk/express`) + Clerk Webhooks
- **Media Storage & CDN:** ImageKit Node SDK + Multer
- **Background Tasks:** Cron (for production keep-alive & maintenance)

---

## 📁 Project Structure

```text
yaply/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Route controllers (Auth, Messages, Users)
│   │   ├── lib/              # Database, Socket.io, ImageKit, Cron utilities
│   │   ├── middleware/       # Clerk auth protection & upload middlewares
│   │   ├── models/           # Mongoose schemas (User, Message)
│   │   ├── routes/           # Express API endpoints
│   │   ├── seeds/            # Database seed data
│   │   ├── webhooks/         # Clerk webhook event listeners
│   │   └── index.js          # Express app entry point & HTTP/Socket server
│   └── package.json
│
├── frontend/
│   ├── public/               # Static assets & wallpapers
│   ├── src/
│   │   ├── components/       # UI components (Chat, Auth, Theme Pickers, Modals)
│   │   ├── context/          # Wallpaper & Theme React contexts
│   │   ├── data/             # Wallpaper catalogs & HeroUI preset palettes
│   │   ├── hooks/            # Custom hooks (useSelectedConversation, etc.)
│   │   ├── lib/              # Axios instance & ImageKit URL helpers
│   │   ├── pages/            # AuthPage & ChatPage
│   │   ├── store/            # Zustand stores (useAuthStore, useChatStore)
│   │   ├── App.jsx           # Root layout & route definitions
│   │   └── main.jsx          # App entry with ClerkProvider & Providers
│   └── package.json
│
├── Dockerfile                # Production multi-stage Docker build
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v20.x or v22.x recommended)
- [npm](https://www.npmjs.com/) or [pnpm](https://pnpm.io/)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas cluster)
- Accounts for [Clerk](https://clerk.com/) and [ImageKit](https://imagekit.io/)

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/yaply.git
cd yaply
```

---

### 2. Configure Environment Variables

#### Backend (`backend/.env`)
Create a `.env` file inside the `backend/` directory:

```env
PORT=3000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/yaply?retryWrites=true&w=majority

# Clerk Auth & Webhooks
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
CLERK_WEBHOOK_SIGNING_SECRET=whsec_...

# ImageKit (Media Uploads)
IMAGEKIT_PUBLIC_KEY=public_...
IMAGEKIT_PRIVATE_KEY=private_...
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id/
```

#### Frontend (`frontend/.env`)
Create a `.env` file inside the `frontend/` directory:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

---

### 3. Install Dependencies & Run

#### Run the Backend
```bash
cd backend
npm install
npm run dev
```
> Backend runs at `http://localhost:3000`

#### Run the Frontend
Open a new terminal window:
```bash
cd frontend
npm install
npm run dev
```
> Frontend runs at `http://localhost:5173`

---

## 🐳 Running with Docker

You can package and run the entire monolith (Frontend SPA + Express API) inside a single container:

```bash
# Build the Docker image
docker build --build-arg VITE_CLERK_PUBLISHABLE_KEY="pk_test_..." -t yaply .

# Run the container
docker run -p 3001:3001 \
  -e PORT=3001 \
  -e MONGODB_URI="your_mongodb_uri" \
  -e CLERK_SECRET_KEY="your_clerk_secret" \
  -e CLERK_WEBHOOK_SIGNING_SECRET="your_webhook_secret" \
  -e IMAGEKIT_PRIVATE_KEY="your_imagekit_key" \
  yaply
```

Access the application at `http://localhost:3001`.

---

## 📡 API & Socket Architecture

### REST API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Server health check endpoint |
| `GET` | `/api/messages/users` | List all available registered users for the sidebar |
| `GET` | `/api/messages/conversations` | Retrieve recent conversations ordered by latest message |
| `GET` | `/api/messages/:id` | Fetch full message history between logged-in user and target user |
| `POST` | `/api/messages/send/:id` | Send a text, image, or video message (supports `multipart/form-data`) |
| `POST` | `/api/webhooks/clerk` | Clerk user lifecycle webhook (`user.created`, `user.updated`, `user.deleted`) |

### Socket.io Events
- **`connection`**: Authenticates user and joins their personal user room.
- **`getOnlineUsers`**: Broadcasts the list of currently connected user IDs.
- **`newMessage`**: Emits new message payloads in real-time directly to the recipient's room.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/your-username/yaply/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **ISC License**. See `LICENSE` for more details.
