# ChatRoom - Two Person Real-Time Chat

A WhatsApp-style private chat app built with React, Vite, Redux Toolkit, Tailwind CSS, Express, JWT, and Socket.io.

When the app opens, it first shows the app logo splash screen. After that, it shows a room login page. Two people can join the same room using the same room ID and password, then chat in real time.

## Features

- WhatsApp-style splash screen
- Room ID and password login
- Shareable room link
- Maximum two people per room
- Real-time messages using Socket.io
- Online user count
- Typing indicator
- Emoji picker
- Message timestamps
- In-memory backend for demo use

## Requirements

Install these first:

- Node.js
- npm

Check versions:

```bash
node --version
npm.cmd --version
```

On Windows PowerShell, use `npm.cmd` instead of `npm` if PowerShell blocks `npm.ps1`.

## Install

Open terminal in this project folder:

```bash
cd "C:\Users\HP\OneDrive\Desktop\mordern chat app"
```

Install packages:

```bash
npm.cmd install
```

## Start App

Run frontend and backend together:

```bash
npm.cmd run dev
```

Open:

```text
http://localhost:5173
```

The backend runs on:

```text
http://localhost:4000
```

## How To Chat With One Person

Use two browser sessions.

1. Open `http://localhost:5173` in Chrome.
2. Wait for the logo splash screen to finish.
3. Enter your name.
4. Enter a room ID, for example `ROOM123`.
5. Enter a room password, for example `12345`.
6. Click `Start chat`.
7. Copy the room link from the chat header.
8. Open another browser or Incognito window.
9. Open the copied room link.
10. Enter a different name.
11. Enter the same room password.
12. Click `Start chat`.
13. Start messaging.

Only two unique people can join the same room. If a third person tries to join, the backend returns:

```text
This room already has two people
```

## Important Room Rules

- First person creates the room automatically.
- The room password is set by the first person.
- Second person must enter the same room ID and same password.
- A room allows only two participants.
- Messages reset when the server restarts because this is an in-memory demo backend.

## Build

Create production build:

```bash
npm.cmd run build
```

Preview production build:

```bash
npm.cmd run preview
```

## Common Problems

### PowerShell npm error

If PowerShell says `npm.ps1 cannot be loaded`, use:

```bash
npm.cmd install
npm.cmd run dev
``` 

### Vite access denied error in OneDrive

If you see:

```text
Cannot read directory "../../..": Access is denied.
```

Move the project outside OneDrive:

```bash
mkdir C:\dev
xcopy "C:\Users\HP\OneDrive\Desktop\mordern chat app" "C:\dev\modern-chat-app" /E /I /H
cd C:\dev\modern-chat-app
npm.cmd install
npm.cmd run dev
```

Then open:

```text
http://localhost:5173
```

## Notes

- This app is ready for academic/demo/portfolio presentation.
- For real deployment, add MongoDB persistence, secure environment variables, production hosting, and file upload storage.
