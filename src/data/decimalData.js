// Core "anatomy" of a decimal number's place values — parallel structure to
// fractionData.js / graphData.js. Comparing decimals is fundamentally about
// comparing place value, digit by digit, starting from the highest place —
// so these 4 parts ARE the 4 place-value columns.

export const DECIMAL_PARTS = {
  wholeNumber: {
    id: 'wholeNumber',
    name: 'Whole Number Part',
    emoji: '🔵',
    color: '#4A90D9',
    shortDesc: 'The digit(s) BEFORE the decimal point — how many whole ones',
    countLabel: 'Whole Number',
    realWorldExamples: ['the "3" in 3.452 metres', 'the "12" in $12.50', 'the "9" in 9.58 seconds'],
    funFact: 'Always compare the whole number part FIRST — a bigger whole number always wins, no matter what comes after the decimal point!',
    propertyDescription: 'is compared first, before any digit after the decimal point',
  },
  tenths: {
    id: 'tenths',
    name: 'Tenths Place',
    emoji: '🟠',
    color: '#FF8A50',
    shortDesc: 'The FIRST digit after the decimal point — tenths (1/10s)',
    countLabel: 'Tenths',
    realWorldExamples: ['the "4" in 3.452 metres', 'the "5" in $12.50', 'the "5" in 9.58 seconds'],
    funFact: 'If the whole numbers are equal, compare the tenths next — 3.5 beats 3.45 because 5 tenths is more than 4 tenths!',
    propertyDescription: 'is compared second, only once the whole numbers match',
  },
  hundredths: {
    id: 'hundredths',
    name: 'Hundredths Place',
    emoji: '🟣',
    color: '#A78BFA',
    shortDesc: 'The SECOND digit after the decimal point — hundredths (1/100s)',
    countLabel: 'Hundredths',
    realWorldExamples: ['the "5" in 3.452 metres', 'the "0" in $12.50', 'the "8" in 9.58 seconds'],
    funFact: 'Hundredths only matter for comparing once both the whole number AND tenths are tied!',
    propertyDescription: 'is compared third, only once whole numbers and tenths both match',
  },
  thousandths: {
    id: 'thousandths',
    name: 'Thousandths Place',
    emoji: '🟢',
    color: '#34D399',
    shortDesc: 'The THIRD digit after the decimal point — thousandths (1/1000s)',
    countLabel: 'Thousandths',
    realWorldExamples: ['the "2" in 3.452 metres', 'a photo-finish race time', 'precise scientific measurements'],
    funFact: 'Thousandths are the smallest place value we compare here — used for super-precise measurements!',
    propertyDescription: 'is compared last, the final tie-breaker when everything else matches',
  },
};

// A single motivating comparison used in Wonder & Story — the classic
// "more digits doesn't mean bigger" misconception.
export const COMPARISON_EXAMPLE = {
  contextLabel: 'Long Jump',
  unit: 'm',
  a: { name: 'Mia', value: 3.45 },
  b: { name: 'Zoe', value: 3.50 },
  winnerName: 'Zoe',
  reason: 'Zoe\'s 3.50 m has 5 tenths, while Mia\'s 3.45 m only has 4 tenths — the whole numbers are tied (both 3), so we compare tenths next, and 5 tenths beats 4 tenths.',
};

function breakdown(value) {
  const whole = Math.floor(value);
  const rounded = Math.round(value * 1000); // avoid float error, work in thousandths
  const wholeThousandths = whole * 1000;
  const fracThousandths = rounded - wholeThousandths;
  const tenths = Math.floor(fracThousandths / 100);
  const hundredths = Math.floor((fracThousandths % 100) / 10);
  const thousandths = fracThousandths % 10;
  return { whole, tenths, hundredths, thousandths };
}

// 4 mini datasets used in Simulate stations A & B — parallel to fractionData.js's DATASETS
export const DATASETS = {
  longjump: {
    id: 'longjump',
    title: "Mia's Long Jump Distance",
    context: 'Long Jump',
    unit: 'm',
    value: 3.452,
    ...breakdown(3.452),
    color: '#4A90D9',
  },
  rainfall: {
    id: 'rainfall',
    title: 'Weekly Rainfall Total',
    context: 'Rainfall',
    unit: 'm',
    value: 2.708,
    ...breakdown(2.708),
    color: '#FF8A50',
  },
  weight: {
    id: 'weight',
    title: "Baby Otter's Weight",
    context: 'Otter Weight',
    unit: 'kg',
    value: 4.637,
    ...breakdown(4.637),
    color: '#A78BFA',
  },
  height: {
    id: 'height',
    title: "Bamboo Plant's Height",
    context: 'Bamboo Height',
    unit: 'm',
    value: 1.925,
    ...breakdown(1.925),
    color: '#34D399',
  },
};

// 3 boolean traits per dataset, used by the Comparison Sandbox (Station D)
export const SANDBOX_TRAITS = {
  longjump: { isWholeEven: false, hasZeroDigit: false, tenthsAtLeastHalf: false },
  rainfall: { isWholeEven: true, hasZeroDigit: true, tenthsAtLeastHalf: true },
  weight: { isWholeEven: true, hasZeroDigit: false, tenthsAtLeastHalf: true },
  height: { isWholeEven: false, hasZeroDigit: false, tenthsAtLeastHalf: true },
};
