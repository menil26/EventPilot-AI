from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.database import db

# Import Routers
from app.routes.auth import router as auth_router
from app.routes.event import router as event_router
from app.routes.budget import router as budget_router
from app.routes.volunteer import router as volunteer_router
from app.routes.registration import router as registration_router
from app.routes.ai_coordinator import router as ai_router
from app.routes.feedback import router as feedback_router
from app.routes import rag

# RAG
from app.rag.rag_init import initialize_rag


# =========================
# Create FastAPI App
# =========================

app = FastAPI(
    title="EventPilot AI API",
    version="1.0.0"
)



# =========================
# CORS
# =========================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5500",
        "http://127.0.0.1:5500"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)



# =========================
# QR CODE FOLDER
# =========================

os.makedirs("qr_codes", exist_ok=True)


app.mount(
    "/qr_codes",
    StaticFiles(directory="qr_codes"),
    name="qr_codes"
)



# =========================
# STARTUP
# =========================

@app.on_event("startup")
def startup():

    print("🚀 EventPilot AI Backend Started")


    try:

        initialize_rag()

        print("✅ RAG Loaded")


    except Exception as e:

        print("⚠️ RAG Error:", e)




# =========================
# ROUTERS
# =========================

app.include_router(auth_router)

app.include_router(event_router)

app.include_router(budget_router)

app.include_router(volunteer_router)

app.include_router(registration_router)

app.include_router(ai_router)

app.include_router(feedback_router)

app.include_router(rag.router)




# =========================
# HOME
# =========================

@app.get("/")
def home():

    return {

        "message": "EventPilot AI Backend Running",

        "status": "OK"

    }



# =========================
# HEALTH CHECK
# =========================

@app.get("/health")
def health():

    try:

        db.list_collection_names()


        return {

            "status": "Running",

            "database": "Connected"

        }


    except Exception as e:


        return {

            "status": "Running",

            "database": "Disconnected",

            "error": str(e)

        }