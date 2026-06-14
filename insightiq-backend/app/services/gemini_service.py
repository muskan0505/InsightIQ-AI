import os
from pathlib import Path

from dotenv import load_dotenv
import google.generativeai as genai


env_path = Path(__file__).resolve().parents[2] / ".env"

load_dotenv(dotenv_path=env_path)


api_key = os.getenv("GEMINI_API_KEY")


print("GEMINI KEY FOUND:", bool(api_key))


genai.configure(api_key=api_key)


model = genai.GenerativeModel(
    "gemini-2.5-flash-lite"
)



def analyze_data(question, data):

    try:

        prompt = f"""

        You are InsightIQ AI 🤖
        Act as a senior data analyst.

        Dataset:
        {data}

        User Question:
        {question}

        Give:
        - Direct answer
        - Key numbers
        - Recommendation

        """

        response = model.generate_content(prompt)

        return response.text


    except Exception as e:

        print("GEMINI ERROR:", e)

        return f"Gemini Error: {e}"