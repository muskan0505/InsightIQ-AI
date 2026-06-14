from fastapi import APIRouter
from pydantic import BaseModel

from app.services.gemini_service import analyze_data


router = APIRouter()


class ChatRequest(BaseModel):

    question: str

    data: list



@router.post("/chat")

def chat(request: ChatRequest):


    try:

        answer = analyze_data(
            request.question,
            request.data
        )


        return {
            "answer": answer
        }


    except Exception as e:


        return {

            "error": str(e)

        }