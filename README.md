Mythos AI: Mythological Story Generator

Mythos AI is a full-stack web application that leverages generative AI to create original, short stories based on Hindu mythology. Users can input a simple theme (e.g., "A story where Lord Ganesha uses a computer"), and the AI generates a unique narrative, a profound moral, and a custom, AI-generated image to accompany the tale.

This project was built to demonstrate the integration of multiple AI APIs (for both text and image generation) into a modern, responsive, and user-friendly web application.

✨ Demo
<img width="1419" height="833" alt="image" src="https://github.com/user-attachments/assets/33027414-ea64-45e6-9a28-2540e153292d" />



🚀 Features

Dynamic Story Generation: Provide any theme and receive a unique, multi-paragraph story in seconds.

Multi-Modal AI: Uses the Google Gemini API for narrative text generation and the Replicate API (Stable Diffusion 3) for image generation.

Structured AI Output: The backend API instructs the Gemini model to return a guaranteed JSON object, which is then parsed and validated.

Beautiful Frontend: A custom-styled React frontend (using plain CSS) with a "mythological AI" theme, including loading animations and a responsive layout.

Scalable Backend: Built with FastAPI, a high-performance Python framework.

🛠️ Tech Stack

Area

Technology

Backend

🐍 Python, ⚡ FastAPI, ✨ Google Gemini API

Image Generation

🎨 Replicate API (Stable Diffusion 3)

Frontend

⚛️ React.js (Vite), 🌐 Axios, 🎨 CSS (Custom Properties)

Deployment

☁️ (Add where you plan to deploy, e.g., Vercel, Netlify, Render)

⚙️ How to Run Locally

This project is a "monorepo" containing two separate applications: the backend (FastAPI) and the mythology-ui (React). You will need to run both at the same time in two separate terminal windows.

Prerequisites

Python 3.9+

Node.js 18+

Git

1. Clone the Repository

git clone [https://github.com/YourUsername/your-repo-name.git](https://github.com/YourUsername/your-repo-name.git)
cd your-repo-name


2. Set Up the Backend (Terminal 1)

Navigate to the backend:

cd backend


Create and activate a virtual environment:

# For macOS/Linux
python3 -m venv venv
source venv/bin/activate

# For Windows
python -m venv venv
.\venv\Scripts\activate


Install Python dependencies:

pip install -r requirements.txt


Create your environment file:
Create a file named .env inside the backend folder and add your secret keys:

GOOGLE_API_KEY=your_google_gemini_api_key
REPLICATE_API_TOKEN=your_replicate_api_key


Run the backend server:

uvicorn main:app --reload


The backend will now be running at http://127.0.0.1:8000.

3. Set Up the Frontend (Terminal 2)

Navigate to the frontend:

cd mythology-ui


Install Node.js dependencies:

npm install


Run the frontend app:

npm run dev


The frontend will now be running at http://localhost:5173. You can open this URL in your browser to use the app.

📄 API Endpoint

The backend exposes the following endpoint, which the frontend consumes.

POST /generate-story

Request Body:

{
  "theme": "A story about Lord Shiva in the Himalayas"
}


Success Response (200 OK):

{
  "story": "In the vast, snow-capped peaks of the Himalayas, Lord Shiva sat in deep meditation...",
  "moral": "The moral of the story is that true peace is found within oneself, regardless of external chaos.",
  "image_prompts": [
    "A cinematic shot of Lord Shiva meditating on a snowy Himalayan peak, a serene expression on his face.",
    "An mystical, detailed painting of Lord Shiva with the crescent moon on his head and the Ganga flowing from his hair.",
    "A wide-angle view of the Himalayas at twilight, with a lone figure meditating under a starry sky."
  ],
  "image_url": "[https://replicate.delivery/pbxt/](https://replicate.delivery/pbxt/)..."
}
