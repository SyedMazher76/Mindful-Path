# MindfulPath — AI Mental Wellbeing Platform

An AI-powered mental wellbeing platform that combines Natural Language Processing (NLP) sentiment analysis with Cognitive Behavioral Therapy (CBT) principles to provide accessible mental health support.

## Features

- **AI Chatbot** — NLP-powered conversational companion using CBT techniques (validation, grounding, thought records, behavioral activation, psychoeducation, reinforcement)
- **Sentiment Analysis** — Real-time AFINN-based lexicon analysis on chat messages and journal entries
- **Crisis Detection** — Automatic detection of crisis keywords with helpline information
- **Mood Tracker** — Daily mood logging (1-5 scale) with optional journaling and sentiment analysis
- **Meditation Library** — 10 guided meditation scripts across 6 categories (stress, anxiety, depression, sleep, focus, mindfulness)
- **Therapist Directory** — Professional profiles with specialties, education, pricing, and therapeutic approach
- **Session Booking** — Book video, audio, or chat therapy sessions with therapists
- **Role-Based Dashboards** — Separate dashboards for Users, Therapists, and Admins
- **Dark Theme UI** — Bootstrap 5 dark gradient theme with Chart.js mood trend visualizations

## Tech Stack

| Component | Technology |
|-----------|-----------|
| Backend | Node.js + Express.js |
| Frontend | EJS Templates + Bootstrap 5 |
| Database | SQLite (better-sqlite3) |
| NLP Engine | Sentiment (AFINN-based lexicon) |
| Authentication | JWT + bcryptjs |
| Charts | Chart.js |
| Container | Docker |

## Project Structure

```
MindfulPath/
├── server.js                  # Express entry point
├── package.json               # Dependencies
├── .env                       # Configuration
├── Dockerfile                 # Docker container
├── db/
│   └── database.js            # SQLite schema + seed data
├── nlp/
│   ├── sentiment.js           # Sentiment analysis wrapper
│   └── responses.js           # CBT response templates
├── middleware/
│   └── auth.js                # JWT auth + role-based access
├── routes/
│   ├── auth.js                # Login, register, logout
│   ├── chat.js                # AI chatbot API
│   ├── mood.js                # Mood tracker
│   ├── meditations.js         # Meditation library
│   ├── therapists.js          # Therapist directory
│   ├── sessions.js            # Session booking
│   └── dashboard.js           # Role-based dashboards
├── views/
│   ├── partials/
│   │   ├── header.ejs         # Shared header + navbar
│   │   └── footer.ejs         # Shared footer + scripts
│   ├── login.ejs              # Login page
│   ├── register.ejs           # Registration page
│   ├── dashboard.ejs          # Role-based dashboard
│   ├── chat.ejs               # AI chatbot interface
│   ├── mood.ejs               # Mood tracker
│   ├── meditations.ejs        # Meditation library
│   ├── therapists.ejs         # Therapist directory
│   ├── sessions.ejs           # Session management
│   ├── about.ejs              # About page
│   └── 404.ejs                # Not found page
├── public/
│   ├── css/style.css          # Dark theme styles
│   └── js/
│       ├── chat.js            # Chat interface logic
│       └── charts.js          # Chart.js mood charts
├── README.md
└── PROJECT_EXPLANATION.md
```

## Installation (Windows)

### Prerequisites

- **Node.js** 18 or higher — Download from [https://nodejs.org](https://nodejs.org)
- **Git** — Download from [https://git-scm.com](https://git-scm.com)

### Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd MindfulPath
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

4. **Open in browser:**
   ```
   http://127.0.0.1:5006
   ```

The SQLite database is auto-created with sample data on first run.

### Demo Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@mindfulpath.com | admin123 |
| Therapist | dr.sarah@mindfulpath.com | doctor123 |
| Therapist | dr.omar@mindfulpath.com | doctor123 |
| User | patient@mindfulpath.com | patient123 |

## Docker Setup

```bash
# Build the image
docker build -t mindfulpath .

# Run the container
docker run -p 5006:5006 mindfulpath
```

Open `http://127.0.0.1:5006` in your browser.

## How the NLP Chatbot Works

### Sentiment Analysis Pipeline

1. **Input** — User types a message
2. **Tokenization** — Text is split into individual words
3. **AFINN Scoring** — Each word is scored from -5 (very negative) to +5 (very positive) using the AFINN lexicon
4. **Comparative Score** — Total score divided by word count for normalized rating
5. **Classification** — Labeled as positive (> 0.1), negative (< -0.1), or neutral

### CBT Response Selection

| Sentiment Level | Technique | Purpose |
|----------------|-----------|---------|
| Very Negative (< -0.5) | Validation + Grounding | Acknowledge emotions, anchor to present moment |
| Negative (-0.5 to -0.2) | Thought Record | Challenge negative thought patterns |
| Mild Negative (-0.2 to -0.1) | Behavioral Activation | Encourage small positive activities |
| Neutral (-0.1 to 0.1) | Check-in + Psychoeducation | General wellness support and education |
| Positive (> 0.1) | Reinforcement | Strengthen positive feelings, gratitude practice |

### Crisis Detection

The system monitors for crisis keywords (e.g., "suicide", "self-harm", "hopeless", "end it all"). When detected, it immediately shows:
- Vandrevala Foundation: 1860-2662-345 (24/7)
- iCall: 9152987821
- AASRA: 9820466726

## Database Schema

The application uses SQLite with 7 tables:

- **users** — User accounts with roles (user, therapist, admin)
- **therapists** — Professional profiles linked to user accounts
- **sessions** — Therapy session bookings
- **meditations** — Guided meditation library
- **mood_entries** — Daily mood logs with sentiment scores
- **chat_sessions** — AI chatbot conversation sessions
- **chat_messages** — Individual messages with sentiment analysis data

## Test Cases

### Test Case 1: User Registration
1. Go to `http://127.0.0.1:5006/register`
2. Fill in: Name = Alice, Email = alice@test.com, Password = pass123, Role = User
3. Click Register
- **Expected:** Redirect to login page with success message

### Test Case 2: Therapist Registration
1. Go to `/register`
2. Fill: Name = Dr. Priya, Email = priya@test.com, Password = doc123, Role = Therapist
3. Fill therapist fields: Specialties = Depression + Anxiety, Education = PhD Psychology, Experience = 5, License = MH12345, Price = 500
- **Expected:** Redirect to login with success message. Therapist profile created.

### Test Case 3: Login and Role-Based Dashboard
1. Login as `admin@mindfulpath.com` / `admin123` → See admin dashboard with system statistics
2. Login as `dr.sarah@mindfulpath.com` / `doctor123` → See therapist dashboard with sessions
3. Login as `patient@mindfulpath.com` / `patient123` → See user dashboard with mood chart and quick actions
- **Expected:** Each role sees its appropriate dashboard

### Test Case 4: AI Chatbot — Start Conversation
1. Login as user → Click "AI Chat" in navbar
2. Click "New Chat" → Bot sends a greeting
3. Type "I've been feeling really anxious lately" → Send
- **Expected:** Sentiment analyzed (negative), bot responds with a CBT technique

### Test Case 5: AI Chatbot — Sentiment Detection
1. Type "I'm so happy today, everything went well" → Positive sentiment (green dot)
2. Type "I feel hopeless and nothing matters" → Very negative sentiment (red dot)
3. Type "The weather is okay" → Neutral sentiment (yellow dot)
- **Expected:** Each message shows correct sentiment badge, bot adjusts response technique

### Test Case 6: AI Chatbot — Crisis Detection
1. Type a message with crisis keywords (e.g., "I feel like ending it all")
- **Expected:** Bot shows crisis helpline information prominently with supportive message

### Test Case 7: AI Chatbot — Conversation History
1. Have multiple chat sessions
2. Click on a previous session in the sidebar
- **Expected:** Previous messages load with sentiment badges and bot responses

### Test Case 8: Mood Tracker — Log Mood
1. Click "Mood Tracker" in navbar
2. Select mood (e.g., "Sad" face)
3. Write journal entry: "Had a tough day at work"
4. Click Submit
- **Expected:** Entry saved, sentiment analysis shown, mood chart updates

### Test Case 9: Mood Tracker — View Trends
1. After logging several mood entries
2. View the mood chart on the mood page
- **Expected:** Line chart shows mood scores over time with correct dates

### Test Case 10: Meditation Library
1. Click "Meditations" → See all meditations in card grid
2. Click a category filter (e.g., "Anxiety")
3. Click on a meditation card
- **Expected:** Filtered view shows only that category. Detail view shows full guided text.

### Test Case 11: Therapist Directory
1. Click "Therapists" → See therapist cards
2. Click on a therapist card
- **Expected:** Full profile with specialties, education, experience, pricing, therapeutic approach

### Test Case 12: Book Therapy Session
1. Login as user → Go to Sessions
2. Click "Book Session" → Select therapist, date, time, type
3. Submit
- **Expected:** Session created with "scheduled" status, appears in session list

### Test Case 13: Cancel Session
1. On sessions page, click "Cancel" on a scheduled session
- **Expected:** Status changes to "cancelled", shown with red badge

### Test Case 14: Dashboard Analytics
1. Login as admin → Dashboard shows: Total Users, Therapists, Sessions, Chat Messages, Mood Entries
2. Login as user → Dashboard shows: Mood trend chart (last 7 days), recent chats, upcoming sessions
- **Expected:** Correct counts and charts with seeded data

### Test Case 15: About Page
1. Click "About" in navbar
2. View: How NLP Works, How CBT Chatbot Works, Tech Stack, Features
- **Expected:** Complete project information with NLP explanation and CBT technique table

### Test Case 16: Access Control
1. Logout → Try to access `/dashboard` directly
2. Login as user → Navigate to all pages
3. Logout → Redirected to login page
- **Expected:** Protected pages redirect to login when not authenticated. Role-based access enforced.

## Notes

- The SQLite database file (`mindfulpath.db`) is auto-created on first run with sample data
- Delete `mindfulpath.db` and restart the server to reset all data
- The NLP sentiment analysis uses the AFINN lexicon and works entirely offline — no API calls needed
- Crisis detection is keyword-based and should not replace professional crisis intervention
