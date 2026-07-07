const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');
const { protect } = require('../middleware/auth');
const { analyzeSentiment } = require('../nlp/sentiment');
const { getGreeting, getResponse } = require('../nlp/responses');

// Chat page
router.get('/', protect, (req, res) => {
  const sessions = db.prepare('SELECT id, started_at, message_count, avg_sentiment FROM chat_sessions WHERE user_id = ? ORDER BY started_at DESC').all(req.user.id);
  res.render('chat', { title: 'AI Chat', page: 'chat', chatSessions: sessions });
});

// Start new chat session
router.post('/new', protect, (req, res) => {
  const sessionId = uuidv4();
  db.prepare('INSERT INTO chat_sessions (id, user_id) VALUES (?, ?)').run(sessionId, req.user.id);

  const greeting = getGreeting();
  db.prepare('INSERT INTO chat_messages (chat_session_id, user_id, role, message, therapy_technique) VALUES (?, ?, ?, ?, ?)').run(sessionId, req.user.id, 'bot', greeting, 'greeting');
  db.prepare('UPDATE chat_sessions SET message_count = 1 WHERE id = ?').run(sessionId);

  res.json({ sessionId, messages: [{ role: 'bot', message: greeting, technique: 'greeting', created_at: new Date().toISOString() }] });
});

// Send message
router.post('/send', protect, (req, res) => {
  const { sessionId, message } = req.body;
  if (!sessionId || !message) return res.status(400).json({ error: 'Missing sessionId or message' });

  const session = db.prepare('SELECT * FROM chat_sessions WHERE id = ? AND user_id = ?').get(sessionId, req.user.id);
  if (!session) return res.status(404).json({ error: 'Chat session not found' });

  // Analyze user message
  const sentiment = analyzeSentiment(message);

  // Save user message
  db.prepare('INSERT INTO chat_messages (chat_session_id, user_id, role, message, sentiment_score, sentiment_label) VALUES (?, ?, ?, ?, ?, ?)').run(sessionId, req.user.id, 'user', message, sentiment.comparative, sentiment.label);

  // Generate bot response
  const messageCount = session.message_count || 0;
  const botResponse = getResponse(sentiment, messageCount);

  // Save bot message
  db.prepare('INSERT INTO chat_messages (chat_session_id, user_id, role, message, therapy_technique) VALUES (?, ?, ?, ?, ?)').run(sessionId, req.user.id, 'bot', botResponse.text, botResponse.technique);

  // Update session stats
  const allSentiments = db.prepare("SELECT sentiment_score FROM chat_messages WHERE chat_session_id = ? AND role = 'user' AND sentiment_score IS NOT NULL").all(sessionId);
  const avgSentiment = allSentiments.length > 0 ? allSentiments.reduce((sum, m) => sum + m.sentiment_score, 0) / allSentiments.length : 0;
  db.prepare('UPDATE chat_sessions SET message_count = message_count + 2, avg_sentiment = ? WHERE id = ?').run(avgSentiment, sessionId);

  res.json({
    userMessage: { role: 'user', message, sentiment_score: sentiment.comparative, sentiment_label: sentiment.label, created_at: new Date().toISOString() },
    botMessage: { role: 'bot', message: botResponse.text, technique: botResponse.technique, created_at: new Date().toISOString() }
  });
});

// Get chat history for a session
router.get('/history/:sessionId', protect, (req, res) => {
  const session = db.prepare('SELECT * FROM chat_sessions WHERE id = ? AND user_id = ?').get(req.params.sessionId, req.user.id);
  if (!session) return res.status(404).json({ error: 'Chat session not found' });

  const messages = db.prepare('SELECT role, message, sentiment_score, sentiment_label, therapy_technique as technique, created_at FROM chat_messages WHERE chat_session_id = ? ORDER BY created_at ASC').all(req.params.sessionId);
  res.json({ sessionId: session.id, messages });
});

module.exports = router;
