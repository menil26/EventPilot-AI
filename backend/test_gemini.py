from google import genai
from dotenv import load_dotenv
import os

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")

print("Key:", API_KEY[:10], "...")

client = genai.Client(api_key=API_KEY)

response = client.models.generate_content(
    model="gemini-3.1-flash-lite",
    contents="Give me a simple event planning idea"
)

print(response.text)