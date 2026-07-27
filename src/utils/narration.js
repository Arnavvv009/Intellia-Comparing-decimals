import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio.js';

export function wonderNarration() {
  return [
    ask("Two friends compare their long jump distances. Mia jumped 3.45 metres and Zoe jumped 3.5 metres. Mia says: 'I jumped further because 45 is bigger than 5!' Is she right?")
  ];
}

export function storySlideNarration(slideIndex) {
  const texts = [
    "Mia jumped 3.45 m and Zoe jumped 3.5 m. Mia thinks she jumped further because \"45 is bigger than 5\" — but is she right? Deci says every decimal comparison starts by lining up the decimal points carefully!",
    "Every decimal has place values: the whole number, then tenths, hundredths, and thousandths after the decimal point. In 3.452, the 3 is the whole number, 4 is tenths, 5 is hundredths, and 2 is thousandths.",
    "To compare 3.45 and 3.50: first compare the whole numbers (3 = 3, a tie!). Since they're tied, compare the tenths next (4 vs 5) — 5 is bigger, so 3.50 wins! We only move to the next place value when there's a tie.",
    "The same idea helps us order many decimals at once — like ranking race times from fastest to slowest. Decimals appear everywhere: money, race times, measurements, and weights all use place value to show precision."
  ];
  return [say(texts[slideIndex] || "")];
}

export function simulateStationNarration(stationIndex) {
  const texts = [
    "Welcome to the Place Value Spinner! Drag to rotate, choose a dataset, and toggle highlights to explore each place value.",
    "In the Decimal Value Reader, let's read the digits. Tap a bar to explore, then use the number pad to fill in the grid.",
    "Let's match the descriptions on the left with the correct place value names on the right.",
    "Welcome to the Comparison Sandbox. Tell me which features each decimal has, then click watch it to see why!"
  ];
  return [instruct(texts[stationIndex] || "")];
}

export function praiseNarration() {
  const phrases = ["Excellent!", "Well done!", "Brilliant!", "You got it!", "Super smart!", "Great reading!"];
  const random = phrases[Math.floor(Math.random() * phrases.length)];
  return [celebrate(random)];
}

export function reflectPromptNarration(promptText) {
  return [say("Time to reflect."), ask(promptText)];
}
