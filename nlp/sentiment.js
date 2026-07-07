const Sentiment = require('sentiment');
const sentiment = new Sentiment();

const CRISIS_KEYWORDS = [
  'suicide', 'suicidal', 'kill myself', 'end it all', 'ending it all',
  'end my life', 'want to die', 'wanna die', 'no point in living',
  'better off dead', 'self harm', 'self-harm', 'cut myself',
  'hurt myself', 'hopeless', 'no reason to live', 'don\'t want to live'
];

function analyzeSentiment(text) {
  const result = sentiment.analyze(text);
  let label = 'neutral';
  if (result.comparative > 0.1) label = 'positive';
  else if (result.comparative < -0.1) label = 'negative';

  const lowerText = text.toLowerCase();
  const isCrisis = CRISIS_KEYWORDS.some(kw => lowerText.includes(kw));

  return {
    score: result.score,
    comparative: result.comparative,
    label,
    positive_words: result.positive,
    negative_words: result.negative,
    isCrisis
  };
}

module.exports = { analyzeSentiment };
