from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from app.routes.chat import router


app = FastAPI(
    title="InsightIQ AI Backend"
)



app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_methods=["*"],

    allow_headers=["*"]

)



app.include_router(router)



@app.get("/")

def home():

    return {

        "message":
        "InsightIQ AI Backend Running 🚀"

    }