import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import dotenv from 'dotenv';
import slugify from 'slugify';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { questionBank } from '../src/data/questionBank.js';
import { DATASETS } from '../src/data/decimalData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: '.env.local' });

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';

const voiceSettings = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true }
};

// ---- Static UI narration (Wonder / Story / Simulate / Play / Reflect chrome) ----
const uiPhrases = [
  // Wonder Phase
  { text: "Two friends compare their long jump distances. Mia jumped 3.45 metres and Zoe jumped 3.5 metres. Mia says: 'I jumped further because 45 is bigger than 5!' Is she right?", style: 'question' },
  { text: "Mia is wrong! 3.5 m is the same as 3.50 m, which is MORE than 3.45 m — Zoe jumped further. When comparing decimals, we compare place value by place value, not just the digits after the point. Let's explore how in the story.", style: 'celebration' },

  // Story Phase Slides (paragraph text only, matches on-screen body copy)
  { text: "Mia jumped 3.45 m and Zoe jumped 3.5 m. Mia thinks she jumped further because \"45 is bigger than 5\" — but is she right? Deci says every decimal comparison starts by lining up the decimal points carefully!", style: 'statement' },
  { text: "Every decimal has place values: the whole number, then tenths, hundredths, and thousandths after the decimal point. In 3.452, the 3 is the whole number, 4 is tenths, 5 is hundredths, and 2 is thousandths.", style: 'statement' },
  { text: "To compare 3.45 and 3.50: first compare the whole numbers (3 = 3, a tie!). Since they're tied, compare the tenths next (4 vs 5) — 5 is bigger, so 3.50 wins! We only move to the next place value when there's a tie.", style: 'statement' },
  { text: "The same idea helps us order many decimals at once — like ranking race times from fastest to slowest. Decimals appear everywhere: money, race times, measurements, and weights all use place value to show precision.", style: 'statement' },

  // Simulate Phase Stations
  { text: "Welcome to the Place Value Spinner! Drag to rotate, choose a dataset, and toggle highlights to explore each place value.", style: 'instruction' },
  { text: "In the Decimal Value Reader, let's read the digits. Tap a bar to explore, then use the number pad to fill in the grid.", style: 'instruction' },
  { text: "Let's match the descriptions on the left with the correct place value names on the right.", style: 'instruction' },
  { text: "Welcome to the Comparison Sandbox. Tell me which features each decimal has, then click watch it to see why!", style: 'instruction' },

  // Play Phase praises / feedback
  { text: "Excellent!", style: 'celebration' },
  { text: "Well done!", style: 'celebration' },
  { text: "Brilliant!", style: 'celebration' },
  { text: "You got it!", style: 'celebration' },
  { text: "Super smart!", style: 'celebration' },
  { text: "Great reading!", style: 'celebration' },
  { text: "Oh no! You have run out of hearts. Let's retry this world.", style: 'statement' },

  // Reflect Phase
  { text: "Amazing work! Let's reflect on everything you've learned about comparing decimals.", style: 'celebration' },
];

// ---- Dataset titles spoken when switching datasets in Simulate Phase ----
const datasetTitlePhrases = Object.values(DATASETS).map(d => ({ text: d.title, style: 'statement' }));

// ---- Question Bank narration: question text + both hints (paragraph/question content only) ----
const questionPhrases = questionBank.flatMap(q => ([
  { text: q.questionText, style: 'question' },
  { text: q.hint1, style: 'thinking' },
  { text: q.hint2, style: 'thinking' },
]));

const phrases = [...uiPhrases, ...datasetTitlePhrases, ...questionPhrases];

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const AUDIO_DIR = join(__dirname, '..', 'public', 'assets', 'audio');
const AUDIO_MAP_PATH = join(__dirname, '..', 'src', 'utils', 'audioMap.js');

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateAudio() {
  if (!API_KEY) {
    console.error('Error: VITE_ELEVENLABS_API_KEY not found in .env.local');
    process.exit(1);
  }

  if (!existsSync(AUDIO_DIR)) {
    await mkdir(AUDIO_DIR, { recursive: true });
  }

  const audioMap = {};

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const settings = voiceSettings[style] || voiceSettings.statement;
    const slug = slugify(text.toLowerCase(), { replacement: '_', lower: true, strict: true });
    const filename = `${slug}_${i}.mp3`;
    const filePath = join(AUDIO_DIR, filename);

    try {
      console.log(`Generating ${i + 1}/${phrases.length}: "${text}" (${style})...`);

      const response = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': API_KEY
          },
          body: JSON.stringify({
              text,
              model_id: MODEL_ID,
              voice_settings: settings
            })
        }
      );

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status} ${response.statusText}`);
      }

      const buffer = await response.arrayBuffer();
      await writeFile(filePath, Buffer.from(buffer));
      audioMap[text] = `/assets/audio/${filename}`;
      console.log(`Saved to ${filePath}`);

      await sleep(500);
    } catch (err) {
      console.error(`Error generating "${text}":`, err);
    }
  }

  const audioMapContent = `export const audioMap = ${JSON.stringify(audioMap, null, 2)};`;
  await writeFile(AUDIO_MAP_PATH, audioMapContent);
  console.log('audioMap.js generated successfully!');
  console.log('Done!');
}

generateAudio().catch(console.error);
