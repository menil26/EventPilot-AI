# 🎉 EventPilot AI - Multi-Agent Intelligent Event Management System

## 📌 Overview

EventPilot AI is a smart event management platform that uses Artificial Intelligence to automate and simplify event planning and management.

The system helps organizers manage events, budgets, volunteers, registrations, QR-based check-ins, and AI-powered event planning from a single platform.

---

## ✨ Features

### 👤 Authentication
- User Registration
- User Login
- Secure Authentication

### 📅 Event Management
- Create Event
- Update Event
- Delete Event
- View Events

### 💰 Budget Management
- Create Budget
- Track Expenses
- Budget Analytics

### 🙋 Volunteer Management
- Add Volunteers
- Assign Roles
- Manage Volunteer Details

### 📝 Participant Registration
- Register Participants
- Store Registration Details
- Generate Registration ID

### 📱 QR Code Registration
- Generate QR Code for each participant
- Store QR code information
- QR-based participant verification

### 🤖 AI Event Coordinator
- AI-assisted event planning
- Smart suggestions for organizing events
- Event recommendations using Generative AI

### 📚 RAG (Retrieval-Augmented Generation)
- Upload event guideline documents
- Semantic search using embeddings
- AI answers based on uploaded documents

### ⭐ Feedback Analytics
- Collect participant feedback
- Calculate average ratings
- Feedback summary and analytics

---

# 🛠️ Tech Stack

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- FastAPI
- Python

## Database
- MongoDB

## AI Technologies
- Google Gemini API
- RAG
- Sentence Transformers
- FAISS

## Other Libraries
- QRCode
- Pydantic
- Uvicorn

---

# 📂 Project Structure

```
EventAI
│
├── Frontend1
│   ├── HTML
│   ├── CSS
│   └── JavaScript
│
├── backend
│   ├── app
│   │   ├── routes
│   │   ├── services
│   │   ├── models
│   │   ├── schemas
│   │   ├── utils
│   │   └── rag
│   │
│   └── requirements.txt
│
└── README.md
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/menil26/EventPilot-AI.git
```

## Move into Project

```bash
cd EventPilot-AI
```

## Create Virtual Environment

```bash
python -m venv venv
```

## Activate Environment

### Windows

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r backend/requirements.txt
```

## Run Backend

```bash
cd backend

uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

---

# 📸 Screenshots

Add screenshots of:

- Dashboard
- Event Management
- Budget Module
- Volunteer Module
- Registration
- QR Code Generation
- AI Planner
- RAG Chat
- Feedback Analytics

---

# 🔮 Future Enhancements

- Email Notifications
- AI Chatbot Support
- Certificate Generation
- Face Recognition Check-in
- AI Risk Prediction
- Event Analytics Dashboard
- Mobile Application

---

# 👨‍💻 Developed By

**Menil Sri**

Computer Science Engineering Student

Anna University

---

# 📄 License

This project is developed for educational and internship purposes.