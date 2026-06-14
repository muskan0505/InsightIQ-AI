# 🤖 InsightIQ AI - AI Powered Data Analytics Platform

InsightIQ AI is an intelligent data analytics platform that transforms raw Excel/CSV datasets into meaningful dashboards, AI insights, and interactive conversations.

Upload your spreadsheet and let AI analyze trends, performance, risks, and recommendations instantly.

---

## ✨ Features

### 📂 Smart File Upload
- Upload Excel / CSV datasets
- Dynamic column detection
- Works with multiple data formats

### 📊 Auto Generated Dashboard
- KPI cards generation
- Dynamic charts
- Automatic numeric & category detection
- Data preview tables

### 🤖 Chat With Your Data
Ask questions like:

```
Which product performed best?
```

```
Find risks in this dataset
```

```
Give executive summary
```

AI understands uploaded data and responds like a data analyst.

### 🧠 AI Insights

Powered by Gemini AI:
- Business summaries
- Trend analysis
- Recommendations
- Risk detection


---

# 🏗 Architecture


```
             Excel / CSV
                 |
                 |
             React UI
                 |
                 |
              FastAPI
                 |
                 |
             Gemini AI
```

---

# 🛠 Tech Stack


## Frontend

- React.js
- JavaScript
- Tailwind CSS
- Recharts
- Axios
- Vite


## Backend

- Python
- FastAPI
- Pandas
- Gemini API


## Tools

- Git & GitHub
- Postman
- VS Code


---

# 📸 Screenshots


## Dashboard

<img width="900" alt="Dashboard" src="screenshots/dashboard.png">


## AI Chat

<img width="900" alt="AI Chat" src="screenshots/chat.png">


---

# 🚀 Installation


Clone repository

```bash
git clone https://github.com/YOUR_USERNAME/InsightIQ-AI.git
```

---

## Frontend Setup


```bash
cd insightiq-frontend

npm install

npm run dev
```

Runs on:

```
http://localhost:5173
```


---

## Backend Setup


```bash
cd insightiq-backend

python3 -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```


Runs on:

```
http://127.0.0.1:8000
```


---

# 🔐 Environment Variables


Create `.env`

```
GEMINI_API_KEY=your_api_key_here
```


---

# 🔥 Future Improvements


- Multiple AI generated charts
- PDF report generation
- Authentication
- Database history
- Voice based analytics


---

# 👩‍💻 Developer

Built with ❤️ by Muskan

Full Stack Developer | GenAI Enthusiast

---

⭐ If you like this project, give it a star!
