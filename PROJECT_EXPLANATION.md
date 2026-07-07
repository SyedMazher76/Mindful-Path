# MindfulPath — Project Explanation

This document explains the MindfulPath project in simple language that anyone can understand.

## What is MindfulPath?

MindfulPath is a website that helps people take care of their mental health. Think of it like a health app, but instead of tracking your steps or calories, it tracks your feelings and moods. It also has an AI chatbot that you can talk to when you're feeling stressed, anxious, or sad.

## Why Was This Project Built?

Mental health is just as important as physical health, but many people don't have easy access to support. Some people:
- Can't afford therapy
- Feel too shy to talk to someone face-to-face
- Don't know where to start

MindfulPath provides a safe, private space where anyone can:
- Talk to an AI companion about how they feel
- Track their moods over time to spot patterns
- Learn meditation and relaxation techniques
- Find and connect with real therapists when ready

## What Happens When You Use MindfulPath?

### 1. You Create an Account

You sign up with your name, email, and password. You can register as a regular user (someone looking for support) or as a therapist (a mental health professional).

### 2. You Talk to the AI Chatbot

This is the main feature. Here's how it works step by step:

**Step 1: You type a message**
For example: "I've been feeling really anxious lately and can't sleep"

**Step 2: The computer analyzes your words**
The system uses something called "sentiment analysis" — it looks at each word in your message and gives it a score:
- Words like "happy", "wonderful", "great" get positive scores (+1 to +5)
- Words like "anxious", "terrible", "hopeless" get negative scores (-1 to -5)
- Regular words like "the", "and", "today" get zero

It adds up all the scores and divides by the number of words. This gives a number that tells the computer if your message is positive, negative, or neutral.

**Step 3: The bot picks the right technique**
Based on your score, the bot uses a specific technique from Cognitive Behavioral Therapy (CBT). CBT is a real type of therapy used by professionals. Here's what happens:

| How You're Feeling | What the Bot Does | Why It Helps |
|---|---|---|
| Very upset or distressed | Validates your feelings and does a grounding exercise | Makes you feel heard and brings you back to the present moment |
| Somewhat negative | Helps you examine your negative thoughts | Teaches you that thoughts aren't always facts |
| Mildly down | Suggests small positive activities | Even small actions can shift your mood |
| Neutral / okay | Checks in on you, shares helpful information | Keeps the conversation going, educates about mental health |
| Feeling good | Celebrates with you, suggests gratitude exercises | Builds on positive feelings to make them stronger |

**Step 4: Crisis detection**
If the system detects words that suggest someone might be in serious danger (like "suicide" or "end it all"), it immediately shows crisis helpline phone numbers. These are real helplines staffed by trained counselors available 24/7.

### 3. You Track Your Mood

Every day, you can log how you're feeling using a simple 5-point scale:
- 😢 Very Sad (1)
- 😞 Sad (2)
- 😐 Neutral (3)
- 😊 Happy (4)
- 😄 Very Happy (5)

You can also write a journal entry about your day. The system analyzes the text of your journal using the same sentiment analysis as the chatbot.

Over time, MindfulPath shows your mood as a line chart so you can see patterns. For example, you might notice you feel worse on Mondays or better after exercise.

### 4. You Try Guided Meditations

The app has a library of 10 guided meditation scripts organized by category:
- **Stress** — Breathing exercises and progressive muscle relaxation
- **Anxiety** — Grounding techniques and visualization
- **Depression** — Body scan meditation and self-compassion exercises
- **Sleep** — Relaxing bedtime meditation
- **Focus** — Concentration-building meditation
- **Mindfulness** — Gratitude and mindful walking exercises

Each meditation has step-by-step instructions written as text that you read and follow along with.

### 5. You Can Find a Therapist

MindfulPath has a directory of therapists. Each therapist profile shows:
- Their name and qualifications
- What they specialize in (anxiety, depression, stress, etc.)
- How many years of experience they have
- What languages they speak
- How much they charge per session
- Their therapeutic approach (how they help people)

You can book a session with any therapist, choosing:
- The date and time
- How long (30, 45, 60, or 90 minutes)
- The type (video call, audio call, or text chat)

## How Does the Technology Work?

### The Server (Backend)

The backend is built with **Node.js** and **Express.js**. Think of it like the brain of the website — it receives your requests, processes them, and sends back the right information.

When you click a link or submit a form, your browser sends a request to the server. The server:
1. Checks if you're logged in (using a JWT token — like a digital key)
2. Gets the data you need from the database
3. Puts it together into a web page
4. Sends it back to your browser

### The Database (SQLite)

All the information is stored in a SQLite database — a single file on the computer called `mindfulpath.db`. It has 7 tables:

| Table | What It Stores |
|-------|---------------|
| users | Everyone's accounts (name, email, password, role) |
| therapists | Professional details for therapist accounts |
| sessions | Therapy session bookings |
| meditations | The meditation library |
| mood_entries | Your daily mood logs and journal entries |
| chat_sessions | Your conversations with the AI chatbot |
| chat_messages | Each individual message in those conversations |

### The NLP Engine (Sentiment Analysis)

NLP stands for **Natural Language Processing** — it's a branch of AI that helps computers understand human language.

MindfulPath uses a technique called **AFINN-based sentiment analysis**. AFINN is a list of about 2,500 English words, and each word has been rated by humans on a scale from -5 (very negative) to +5 (very positive).

Here's a simplified example:

```
Message: "I feel terrible and hopeless today"

Words and scores:
- "I" → 0 (neutral)
- "feel" → 0 (neutral)
- "terrible" → -3 (negative)
- "and" → 0 (neutral)
- "hopeless" → -2 (negative)
- "today" → 0 (neutral)

Total score: -5
Number of words: 6
Comparative score: -5 ÷ 6 = -0.83 (very negative)
```

The comparative score tells us:
- Greater than 0.1 → Positive
- Between -0.1 and 0.1 → Neutral
- Less than -0.1 → Negative

### The Web Pages (Frontend)

The pages are built using **EJS templates** — these are like fill-in-the-blank HTML pages. The server fills in the blanks with your data (your name, your mood entries, the chatbot's responses) and sends the completed page to your browser.

The pages use **Bootstrap 5** for styling, which is a popular library that makes websites look clean and professional. We use a dark theme with a purple accent color because:
- Dark themes are easier on the eyes
- Purple is associated with mindfulness and wellness
- It creates a calm, comfortable atmosphere

### The Charts (Chart.js)

Chart.js is a library that draws charts in the browser. MindfulPath uses it to show:
- Your mood trend over time (a line chart showing if your mood is going up or down)
- Dashboard statistics for admins

### Authentication (Login System)

When you log in:
1. The server checks your email and password against the database
2. Your password is compared using **bcrypt** — a special algorithm that hashes (scrambles) passwords so even if someone sees the database, they can't read the passwords
3. If your login is correct, the server creates a **JWT token** (JSON Web Token) — think of it as a digital VIP pass
4. This token is stored in a **cookie** on your browser
5. Every time you visit a page, the server checks your token to confirm who you are

### Three User Roles

| Role | What They Can Do |
|------|-----------------|
| **User** | Chat with AI, log moods, browse meditations, book therapy sessions |
| **Therapist** | View patient sessions, manage bookings, professional profile |
| **Admin** | See system-wide statistics (total users, sessions, chat messages, etc.) |

## What is CBT (Cognitive Behavioral Therapy)?

CBT is one of the most researched and effective forms of therapy. The basic idea is:

**Our thoughts affect our feelings, and our feelings affect our behavior.**

For example:
- **Thought:** "I'm going to fail this exam"
- **Feeling:** Anxiety, dread
- **Behavior:** Avoiding studying, which makes failure more likely

CBT teaches people to:
1. **Notice** their negative thoughts
2. **Question** whether those thoughts are accurate
3. **Replace** them with more balanced thinking
4. **Practice** healthier behaviors

MindfulPath's chatbot uses simplified versions of these CBT techniques in its conversations.

## Important Note

MindfulPath is a student project designed for educational purposes. While it uses real CBT principles and NLP techniques:
- It is **not a substitute** for professional mental health treatment
- The crisis detection is basic keyword matching, not a comprehensive clinical assessment
- If you or someone you know is in crisis, please call a helpline or visit a hospital

## Summary

MindfulPath brings together:
1. **NLP (Natural Language Processing)** to understand how users feel from their text
2. **CBT (Cognitive Behavioral Therapy)** principles to provide helpful responses
3. **Mood Tracking** to help users see patterns in their emotional health
4. **Meditation** to provide practical relaxation techniques
5. **Therapist Directory** to connect users with professional help
6. **Modern Web Technology** (Node.js, SQLite, Bootstrap) to make it all work together

It demonstrates how AI and web technology can be used to make mental health support more accessible to everyone.
