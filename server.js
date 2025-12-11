const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const textToSpeech = require('@google-cloud/text-to-speech');

const app = express();
const client = new textToSpeech.TextToSpeechClient();

app.use(bodyParser.json());

// Serve static frontend from "public" folder
const publicPath = path.join(__dirname, 'public');
app.use(express.static(publicPath));

// Simple voice map
const voiceMap = {
  athena_en_female: {
    languageCode: 'en-US',
    name: 'en-US-Neural2-F',
  },
  athena_en_male: {
    languageCode: 'en-US',
    name: 'en-US-Neural2-D',
  },
  athena_pt_br: {
    languageCode: 'pt-BR',
    name: 'pt-BR-Wavenet-A',
  },
};

// Simple Athena answer endpoint (MVP logic)
app.post('/api/athena/answer', async (req, res) => {
  const { question } = req.body || {};
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ error: 'Missing question' });
  }

  const answer = `This is Athena speaking from the MVP. You asked: "${question}". In the future, this answer would come from the real Athena AI.`;
  res.json({ answer });
});

// TTS endpoint using Google Cloud Text-to-Speech
app.post('/api/athena/tts', async (req, res) => {
  try {
    const { text, voiceId } = req.body || {};

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing text' });
    }

    if (text.length > 1200) {
      return res.status(400).json({ error: 'Text too long for demo' });
    }

    const voice = voiceMap[voiceId] || voiceMap.athena_en_female;

    const request = {
      input: { text },
      voice,
      audioConfig: {
        audioEncoding: 'MP3',
        speakingRate: 1.0,
        pitch: 0.0,
      },
    };

    const [response] = await client.synthesizeSpeech(request);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.send(response.audioContent);
  } catch (err) {
    console.error('TTS error:', err);
    res.status(500).json({ error: 'TTS failed' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Athena Voice MVP server running on http://localhost:${PORT}`);
  console.log('Remember to set GOOGLE_APPLICATION_CREDENTIALS to your Google Cloud service account key JSON file.');
});