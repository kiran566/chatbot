# 🤖 AI Chat Application (Fullstack)

A ChatGPT-like web application built using **JavaScript, Node.js, and Express**, featuring multi-chat sessions, dynamic UI rendering, and real-time AI responses using LLM APIs (Groq).

---

## 🚀 Features

* 💬 Multi-chat session management
* 🧠 Real-time AI responses using LLM APIs (Groq)
* ⚡ Dynamic message rendering (DOM manipulation)
* 🔄 Asynchronous request handling
* 📜 Chat history navigation
* ✨ Typing indicator for better UX
* 🔐 Secure API handling via backend (no key exposure)

---

## 🛠️ Tech Stack

**Frontend:**

* HTML, CSS, JavaScript

**Backend:**

* Node.js
* Express.js

**AI Integration:**

* Groq API (LLM - LLaMA 3.1)

---

## 📁 Project Structure

```
project/
│
|
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── backend/
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone the Repository

```
git clone [https://github.com/kiran566/chatbot.git]
cd chatbot
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
```

Create a `.env` file:

```
GROQ_API_KEY=your_groq_api_key_here
```

Start the server:

```
node server.js
```

Server will run on:

```
http://localhost:5000
```

---

### 🔹 3. Frontend Setup

* Open `index.html` in browser
  OR
* Use Live Server (VS Code extension)

---

## 🔗 API Endpoint

### POST `/chat`

Request:

```json
{
  "message": "Hello"
}
```

Response:

```json
{
  "reply": "Hello! How can I assist you?"
}
```

---

## 🔐 Security Note

* API keys are stored securely in `.env`
* No sensitive data exposed to frontend

---

## 💡 Future Improvements

* 🔹 Integrate with database (MongoDB) for persistent chats
* 🔹 Add authentication system
* 🔹 Deploy on cloud (Render / Vercel)
* 🔹 Integrate with Notes App for AI-powered note generation
* 🔹 Add voice input/output features

---

## 🧠 Learnings

* Implemented fullstack architecture
* Integrated LLM APIs using backend proxy
* Managed application state for multi-chat sessions
* Handled async operations and API responses

---

## 📌 Author

**Kiran**
Aspiring Fullstack & AI Developer

---

## ⭐ Show Your Support

If you like this project, give it a ⭐ on GitHub!
