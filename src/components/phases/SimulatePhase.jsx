import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import { DECIMAL_PARTS, DATASETS } from '../../data/decimalData';

// ─── helpers ──────────────────────────────────────────────────────────────────
const PLACE_COLORS = {
  whole:       '#4A90D9',
  tenths:      '#FF8A50',
  hundredths:  '#A78BFA',
  thousandths: '#34D399',
};
const PLACE_LABELS = ['Whole', 'Tenths', 'Hundredths', 'Thousandths'];
const PLACE_KEYS   = ['whole', 'tenths', 'hundredths', 'thousandths'];

function getDigits(ds) {
  return [ds.whole, ds.tenths, ds.hundredths, ds.thousandths];
}

// ─── Station A ─ Decimal Dissector ───────────────────────────────────────────
// Click each glowing digit to reveal its place-value meaning. All 4 must be
// revealed on at least one dataset to complete the station.
function StationA({ playSound, speak, onComplete }) {
  const dsKeys = Object.keys(DATASETS);
  const [activeDs, setActiveDs] = useState('longjump');
  const [revealed, setRevealed] = useState(new Set());  // tracks place indices revealed this session

  const ds = DATASETS[activeDs];
  const digits = getDigits(ds);

  const [activeIdx, setActiveIdx] = useState(null);

  useEffect(() => {
    speak(`Station A: Decimal Dissector! Click each glowing digit to zoom in and discover its place value.`);
  }, []);

  const handleDigitClick = (idx) => {
    setActiveIdx(idx);
    playSound('explore');
    speak(DECIMAL_PARTS[Object.keys(DECIMAL_PARTS)[idx]].funFact);
    const next = new Set(revealed);
    next.add(idx);
    setRevealed(next);
    if (next.size === 4) {
      setTimeout(() => { playSound('badge'); onComplete(); }, 400);
    }
  };

  const facts = [
    { label: 'Always compared FIRST', example: `"${ds.whole}" in ${ds.value}`, emoji: '🔵', rule: 'Biggest place value wins immediately!' },
    { label: 'Compared SECOND if whole tied', example: `"${ds.tenths}" in ${ds.value}`, emoji: '🟠', rule: '5 tenths > 4 tenths always!' },
    { label: 'Compared THIRD if tenths tied', example: `"${ds.hundredths}" in ${ds.value}`, emoji: '🟣', rule: 'Only matters when whole & tenths match.' },
    { label: 'Final tiebreaker', example: `"${ds.thousandths}" in ${ds.value}`, emoji: '🟢', rule: 'Super-precise — used in photo-finishes!' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <h3 className="sim-station-title">🔬 Decimal Dissector</h3>
      <p className="sim-station-instruction">
        Click each glowing digit to zoom in and discover what it means. Reveal all 4 place values to complete!
      </p>

      {/* Dataset picker */}
      <div className="shape-selector-row">
        {dsKeys.map(k => (
          <button key={k}
            className={`shape-selector-btn ${activeDs === k ? 'shape-selector-btn--active' : ''}`}
            onClick={() => { setActiveDs(k); setActiveIdx(null); playSound('explore'); }}>
            {DATASETS[k].context}
          </button>
        ))}
      </div>

      {/* Giant decimal display */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px', margin: '8px 0' }}>
        {digits.map((d, i) => {
          const isActive = activeIdx === i;
          const isRevealed = revealed.has(i);
          return (
            <React.Fragment key={i}>
              {i === 1 && (
                <div style={{ fontSize: '44px', fontWeight: '900', color: 'white', lineHeight: 1, padding: '0 2px' }}>.</div>
              )}
              <button
                onClick={() => handleDigitClick(i)}
                style={{
                  width: '64px', height: '80px', borderRadius: '14px',
                  background: isActive
                    ? `linear-gradient(135deg, ${PLACE_COLORS[PLACE_KEYS[i]]}, #fff2)`
                    : isRevealed
                      ? `${PLACE_COLORS[PLACE_KEYS[i]]}99`
                      : `${PLACE_COLORS[PLACE_KEYS[i]]}44`,
                  border: `3px solid ${PLACE_COLORS[PLACE_KEYS[i]]}`,
                  color: 'white', fontSize: '36px', fontWeight: '900',
                  cursor: 'pointer', fontFamily: 'var(--font-display)',
                  boxShadow: isActive
                    ? `0 0 24px ${PLACE_COLORS[PLACE_KEYS[i]]}, 0 4px 12px #0005`
                    : isRevealed
                      ? `0 0 10px ${PLACE_COLORS[PLACE_KEYS[i]]}88`
                      : 'none',
                  transform: isActive ? 'scale(1.18) translateY(-6px)' : 'scale(1)',
                  transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
                  position: 'relative',
                  animation: !isRevealed ? 'pulse-soft 2s infinite' : 'none',
                }}>
                {d}
                {!isRevealed && (
                  <div style={{
                    position: 'absolute', top: '-6px', right: '-6px',
                    width: '16px', height: '16px', background: '#ffbe1a',
                    borderRadius: '50%', fontSize: '9px', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', color: '#1b103c', fontWeight: '900'
                  }}>!</div>
                )}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Place label row */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '4px' }}>
        {PLACE_KEYS.map((k, i) => (
          <div key={k} style={{
            width: '64px', textAlign: 'center', fontSize: '10px', fontWeight: '700',
            color: revealed.has(i) ? PLACE_COLORS[k] : 'var(--text-muted-lavender)',
            fontFamily: 'var(--font-display)',
            marginLeft: i === 1 ? '20px' : 0,
            transition: 'color 0.3s',
          }}>{PLACE_LABELS[i]}</div>
        ))}
      </div>

      {/* Fact card */}
      {activeIdx !== null && (
        <div style={{
          background: `linear-gradient(135deg, ${PLACE_COLORS[PLACE_KEYS[activeIdx]]}22, var(--surface-card-nested))`,
          border: `2px solid ${PLACE_COLORS[PLACE_KEYS[activeIdx]]}`,
          borderRadius: '16px', padding: '16px', animation: 'slideInUp 0.3s ease-out',
          display: 'flex', flexDirection: 'column', gap: '8px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '30px' }}>{facts[activeIdx].emoji}</span>
            <div>
              <div style={{ fontSize: '16px', fontWeight: '800', color: PLACE_COLORS[PLACE_KEYS[activeIdx]], fontFamily: 'var(--font-display)' }}>
                {PLACE_LABELS[activeIdx]} Place
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted-lavender)' }}>{facts[activeIdx].label}</div>
            </div>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '10px 12px' }}>
            <div style={{ fontSize: '13px', color: '#ece9f5', marginBottom: '4px' }}>
              📌 Example: <strong style={{ color: PLACE_COLORS[PLACE_KEYS[activeIdx]] }}>{facts[activeIdx].example}</strong>
            </div>
            <div style={{ fontSize: '13px', color: '#ffbe1a', fontWeight: '700' }}>💡 {facts[activeIdx].rule}</div>
          </div>
        </div>
      )}

      {/* Progress */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        {PLACE_KEYS.map((k, i) => (
          <div key={k} style={{
            padding: '5px 12px', borderRadius: '20px', fontSize: '11px', fontWeight: '700',
            background: revealed.has(i) ? PLACE_COLORS[k] : 'var(--surface-pill-dark)',
            color: revealed.has(i) ? '#1b103c' : 'var(--text-muted-lavender)',
            transition: 'all 0.3s', fontFamily: 'var(--font-display)',
          }}>
            {revealed.has(i) ? '✓' : '○'} {PLACE_LABELS[i]}
          </div>
        ))}
      </div>

      <Mascot mood="curious" bubble={activeIdx !== null ? DECIMAL_PARTS[Object.keys(DECIMAL_PARTS)[activeIdx]].funFact : 'Click each digit to zoom in! Every digit has a special place value story 🔍'} />
    </div>
  );
}

// ─── Station B ─ Decimal Builder ─────────────────────────────────────────────
// Each round shows a real-world decimal. The user fills ONE slot at a time by
// clicking a digit chip, then presses CHECK when all 4 slots are filled.
// Slots store null (empty) or a number 0-9. Checking compares slot[i] === correctDigits[i].
const BUILDER_ROUNDS = [
  { ds: 'longjump', target: 3.452, clue: "Mia's long jump distance", emoji: '🏃', hint: 'Three point four five two metres' },
  { ds: 'rainfall', target: 2.708, clue: "Weekly rainfall total",    emoji: '☔', hint: 'Two point seven zero eight metres' },
  { ds: 'weight',   target: 4.637, clue: "Baby otter's weight",      emoji: '🦦', hint: 'Four point six three seven kilograms' },
  { ds: 'height',   target: 1.925, clue: "Bamboo plant height",      emoji: '🎋', hint: 'One point nine two five metres' },
];

function StationB({ playSound, speak, onComplete }) {
  // slots[i] = null (empty) | number 0-9
  const [roundIdx, setRoundIdx]         = useState(0);
  const [slots, setSlots]               = useState([null, null, null, null]);
  const [activeSlot, setActiveSlot]     = useState(0);
  const [feedback, setFeedback]         = useState(null); // null | 'correct' | 'wrong'
  const [wrongSlots, setWrongSlots]     = useState([]);   // indices that are wrong
  const [completedRounds, setCompletedRounds] = useState(0);

  const round        = BUILDER_ROUNDS[roundIdx];
  const ds           = DATASETS[round.ds];
  const correctDigits = [ds.whole, ds.tenths, ds.hundredths, ds.thousandths];
  // e.g. longjump → [3, 4, 5, 2]

  const allFilled = slots.every(v => v !== null);

  const resetRound = () => {
    setSlots([null, null, null, null]);
    setActiveSlot(0);
    setFeedback(null);
    setWrongSlots([]);
  };

  useEffect(() => {
    resetRound();
    speak(`Build the decimal ${round.target}. ${round.hint}.`);
  }, [roundIdx]);

  // Place a digit into the active slot, then advance to the next empty slot
  const handleDigitClick = (d) => {
    if (feedback === 'correct') return;
    const next = [...slots];
    next[activeSlot] = d;
    setSlots(next);
    setFeedback(null);
    setWrongSlots([]);
    playSound('explore');
    // Advance activeSlot to next null slot
    for (let i = activeSlot + 1; i < 4; i++) {
      if (next[i] === null) { setActiveSlot(i); return; }
    }
    // All filled or wrap — find first null
    for (let i = 0; i < 4; i++) {
      if (next[i] === null) { setActiveSlot(i); return; }
    }
    // All filled — keep activeSlot where it is; user will press Check
  };

  const handleClear = () => {
    if (feedback === 'correct') return;
    const next = [...slots];
    next[activeSlot] = null;
    setSlots(next);
    setFeedback(null);
    setWrongSlots([]);
    playSound('explore');
  };

  const handleCheck = () => {
    if (!allFilled) {
      speak('Fill all four slots first, then press Check!');
      return;
    }
    const wrong = slots.reduce((acc, v, i) => {
      if (v !== correctDigits[i]) acc.push(i);
      return acc;
    }, []);

    if (wrong.length === 0) {
      setFeedback('correct');
      playSound('correct');
      speak(`Perfect! You built ${round.target} correctly!`);
      const next = completedRounds + 1;
      setCompletedRounds(next);
      if (next >= 2) setTimeout(() => onComplete(), 1400);
      else setTimeout(() => setRoundIdx(p => (p + 1) % BUILDER_ROUNDS.length), 1600);
    } else {
      setFeedback('wrong');
      setWrongSlots(wrong);
      playSound('wrong');
      speak(`Almost! ${wrong.length} slot${wrong.length > 1 ? 's are' : ' is'} wrong. Check the highlighted slots and try again.`);
      setTimeout(() => {
        // Only clear the wrong slots so user can fix them
        const fixed = [...slots];
        wrong.forEach(i => { fixed[i] = null; });
        setSlots(fixed);
        setFeedback(null);
        setWrongSlots([]);
        setActiveSlot(wrong[0]);
      }, 1200);
    }
  };

  // Slot background colour helper — uses new state (null = empty, number = filled)
  const slotBg = (i) => {
    if (feedback === 'correct') return 'rgba(34,197,94,0.25)';
    if (wrongSlots.includes(i)) return 'rgba(239,68,68,0.25)';
    if (activeSlot === i) return `${PLACE_COLORS[PLACE_KEYS[i]]}33`;
    if (slots[i] !== null) return `${PLACE_COLORS[PLACE_KEYS[i]]}22`;
    return 'var(--surface-pill-dark)';
  };

  const slotBorder = (i) => {
    if (feedback === 'correct') return '#22c55e';
    if (wrongSlots.includes(i)) return '#ef4444';
    if (activeSlot === i) return PLACE_COLORS[PLACE_KEYS[i]];
    return `${PLACE_COLORS[PLACE_KEYS[i]]}44`;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
      <h3 className="sim-station-title" style={{ marginBottom: 0 }}>🏗️ Decimal Builder</h3>

      {/* ── How to play (compact single line) ── */}
      <div style={{
        background: 'rgba(255,190,26,0.08)', border: '1px dashed rgba(255,190,26,0.35)',
        borderRadius: '10px', padding: '7px 12px',
        fontSize: '11px', color: '#ece9f5', lineHeight: '1.5',
      }}>
        <strong style={{ color: '#ffbe1a' }}>How to play:</strong> Select a slot → click a digit chip to fill it → repeat for all 4 slots → press <strong style={{ color: '#22c55e' }}>✓ Check</strong>.
      </div>

      {/* ── Clue card (compact) ── */}
      <div style={{
        background: 'var(--surface-card-nested)', borderRadius: '12px',
        padding: '10px 14px', border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex', alignItems: 'center', gap: '10px',
      }}>
        <span style={{ fontSize: '28px' }}>{round.emoji}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '10px', fontWeight: '800', color: 'var(--accent-gold)', letterSpacing: '1px', fontFamily: 'var(--font-display)' }}>
            ROUND {roundIdx + 1}/{BUILDER_ROUNDS.length} — {round.clue}
          </div>
          <div style={{ fontSize: '22px', fontWeight: '900', color: '#ffbe1a', fontFamily: 'var(--font-display)', lineHeight: 1.2 }}>
            {round.target} <span style={{ fontSize: '13px', color: 'var(--text-muted-lavender)' }}>{ds.unit}</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
          {BUILDER_ROUNDS.map((_, i) => (
            <div key={i} style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: i < completedRounds ? '#22c55e' : i === roundIdx ? '#ffbe1a' : 'var(--surface-pill-dark)',
            }}/>
          ))}
        </div>
      </div>

      {/* ── Place-value slots ── */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '6px' }}>
        {PLACE_KEYS.map((k, i) => (
          <React.Fragment key={k}>
            {i === 1 && (
              <div style={{ fontSize: '42px', fontWeight: '900', color: 'white', lineHeight: 1, paddingBottom: '24px' }}>.</div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
              <div style={{ fontSize: '10px', fontWeight: '800', color: PLACE_COLORS[k], fontFamily: 'var(--font-display)', letterSpacing: '0.3px', textAlign: 'center' }}>
                {PLACE_LABELS[i]}
              </div>
              <button
                onClick={() => { if (feedback !== 'correct') { setActiveSlot(i); setFeedback(null); setWrongSlots([]); } }}
                style={{
                  width: '60px', height: '68px', borderRadius: '13px',
                  background: slotBg(i),
                  border: `3px solid ${slotBorder(i)}`,
                  color: wrongSlots.includes(i) ? '#ef4444' : feedback === 'correct' ? '#22c55e' : 'white',
                  fontSize: '32px', fontWeight: '900', cursor: feedback === 'correct' ? 'default' : 'pointer',
                  fontFamily: 'var(--font-display)',
                  boxShadow: activeSlot === i && !feedback ? `0 0 14px ${PLACE_COLORS[k]}88` : 'none',
                  transition: 'all 0.2s',
                }}>
                {slots[i] !== null ? slots[i] : <span style={{ opacity: 0.3 }}>?</span>}
              </button>
              <div style={{ fontSize: '11px', minHeight: '14px', lineHeight: 1 }}>
                {feedback === 'correct' && <span style={{ color: '#22c55e' }}>✓</span>}
                {wrongSlots.includes(i) && <span style={{ color: '#ef4444' }}>✗</span>}
                {!feedback && activeSlot === i && <span style={{ color: PLACE_COLORS[k], fontWeight: '800' }}>▲</span>}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>

      {/* ── Current slot label + feedback (same row) ── */}
      <div style={{ textAlign: 'center', fontSize: '11px', fontFamily: 'var(--font-display)', minHeight: '18px' }}>
        {feedback ? (
          <span style={{
            padding: '4px 12px', borderRadius: '8px', fontWeight: '800',
            background: feedback === 'correct' ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.12)',
            color: feedback === 'correct' ? '#22c55e' : '#ef4444',
            border: `1px solid ${feedback === 'correct' ? '#22c55e' : '#ef4444'}`,
          }}>
            {feedback === 'correct'
              ? `🎉 Correct! ${round.target} built!`
              : `❌ ${wrongSlots.length} slot${wrongSlots.length > 1 ? 's' : ''} wrong — red slots cleared, fix them!`}
          </span>
        ) : (
          <span style={{ color: PLACE_COLORS[PLACE_KEYS[activeSlot]], fontWeight: '700' }}>
            Selected: <strong>{PLACE_LABELS[activeSlot]}</strong>
            {slots[activeSlot] !== null
              ? ` = ${slots[activeSlot]}`
              : ' — click a digit chip below'}
          </span>
        )}
      </div>

      {/* ── Digit chips + Clear + Check (all one row) ── */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center', alignItems: 'center' }}>
        {[0,1,2,3,4,5,6,7,8,9].map(d => (
          <button key={d}
            onClick={() => handleDigitClick(d)}
            disabled={feedback === 'correct'}
            style={{
              width: '46px', height: '46px', borderRadius: '11px',
              background: 'var(--surface-card-nested)', border: `2px solid #4a3485`,
              color: 'white', fontSize: '20px', fontWeight: '800',
              cursor: feedback === 'correct' ? 'not-allowed' : 'pointer',
              fontFamily: 'var(--font-display)', transition: 'all 0.12s',
              opacity: feedback === 'correct' ? 0.4 : 1,
            }}
            onMouseEnter={e => { if (feedback !== 'correct') e.currentTarget.style.borderColor = PLACE_COLORS[PLACE_KEYS[activeSlot]]; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = '#4a3485'; }}
          >{d}</button>
        ))}
        <button onClick={handleClear} disabled={feedback === 'correct'}
          style={{
            padding: '0 14px', height: '46px', borderRadius: '11px',
            background: 'var(--surface-pill-dark)', border: '2px solid rgba(255,255,255,0.15)',
            color: 'var(--text-muted-lavender)', fontSize: '13px', fontWeight: '700',
            cursor: feedback === 'correct' ? 'not-allowed' : 'pointer',
            fontFamily: 'var(--font-display)', opacity: feedback === 'correct' ? 0.4 : 1,
          }}>⌫</button>
        <button
          onClick={handleCheck}
          disabled={!allFilled || feedback === 'correct'}
          style={{
            padding: '0 20px', height: '46px', borderRadius: '11px',
            background: allFilled && feedback !== 'correct' ? 'linear-gradient(180deg,#22c55e,#15803d)' : 'var(--surface-pill-dark)',
            border: 'none', color: allFilled && feedback !== 'correct' ? '#1b103c' : 'var(--text-muted-lavender)',
            fontSize: '13px', fontWeight: '800', fontFamily: 'var(--font-display)',
            cursor: allFilled && feedback !== 'correct' ? 'pointer' : 'not-allowed',
            boxShadow: allFilled && feedback !== 'correct' ? '0 4px 14px rgba(34,197,94,0.4)' : 'none',
            transition: 'all 0.2s', opacity: !allFilled ? 0.5 : 1,
          }}>
          {allFilled ? '✓ Check' : `${slots.filter(v => v !== null).length}/4`}
        </button>
      </div>

      <Mascot
        mood={feedback === 'correct' ? 'excited' : 'thinking'}
        bubble={
          feedback === 'correct'
            ? `Brilliant! ${round.target} = ${correctDigits[0]} whole · ${correctDigits[1]} tenths · ${correctDigits[2]} hundredths · ${correctDigits[3]} thousandths 🎉`
            : `Click a glowing slot, then pick its digit below. Fill all 4, then hit ✓ Check!`
        }
      />
    </div>
  );
}

// ─── Station C ─ Compare the Pair ────────────────────────────────────────────
// Two decimals shown side by side. User picks which column to compare first,
// then clicks BIGGER / EQUAL / SMALLER. Visual step-by-step walkthrough.
const COMPARE_ROUNDS = [
  { a: 3.45, b: 3.50, label: 'Long Jump Finals', unit: 'm' },
  { a: 5.72, b: 5.27, label: 'Swimming Heat',    unit: 's' },
  { a: 2.08, b: 2.80, label: 'Rainfall Week',    unit: 'm' },
  { a: 4.63, b: 4.63, label: 'Identical Weights', unit: 'kg' },
  { a: 1.9,  b: 1.90, label: 'Trailing Zero',    unit: 'm' },
];

function getPlaces(n) {
  const whole = Math.floor(n);
  const rem   = Math.round(n * 100) - whole * 100;
  const tens  = Math.floor(rem / 10);
  const hunds = rem % 10;
  return { whole, tenths: tens, hundredths: hunds };
}

function StationC({ playSound, speak, onComplete }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [step, setStep] = useState(0);           // which column is being compared (0,1,2)
  const [userPick, setUserPick] = useState(null); // 'A' | 'EQUAL' | 'B'
  const [verdict, setVerdict] = useState(null);   // null | 'correct' | 'wrong'
  const [completedRounds, setCompletedRounds] = useState(0);

  const round = COMPARE_ROUNDS[roundIdx];
  const placesA = getPlaces(round.a);
  const placesB = getPlaces(round.b);
  const placeOrder = ['whole', 'tenths', 'hundredths'];
  const placeLabels = ['Whole Number', 'Tenths', 'Hundredths'];

  useEffect(() => {
    speak(`Station C: Compare the Pair! Compare ${round.a} and ${round.b} step by step.`);
    setStep(0); setUserPick(null); setVerdict(null);
  }, [roundIdx]);

  const valA = placesA[placeOrder[step]];
  const valB = placesB[placeOrder[step]];
  const correct = valA > valB ? 'A' : valA < valB ? 'B' : 'EQUAL';

  const handlePick = (pick) => {
    if (verdict) return;
    setUserPick(pick);
    const isCorrect = pick === correct;
    if (isCorrect) {
      playSound('correct');
      setVerdict('correct');
      speak(isCorrect
        ? (correct === 'EQUAL'
          ? `Correct! Both ${placeLabels[step]} digits match — move to the next place!`
          : `Correct! ${round[correct.toLowerCase()]} has a bigger ${placeLabels[step].toLowerCase()}!`)
        : 'Not quite!');
      setTimeout(() => {
        if (correct === 'EQUAL' && step < 2) {
          setStep(p => p + 1); setUserPick(null); setVerdict(null);
        } else {
          const next = completedRounds + 1;
          setCompletedRounds(next);
          if (next >= 3) { onComplete(); return; }
          setTimeout(() => {
            setRoundIdx(p => (p + 1) % COMPARE_ROUNDS.length);
          }, 600);
        }
      }, 1200);
    } else {
      playSound('wrong');
      setVerdict('wrong');
      speak('Take another look — compare the digits carefully!');
      setTimeout(() => { setUserPick(null); setVerdict(null); }, 1100);
    }
  };

  const stepColors = ['#4A90D9', '#FF8A50', '#A78BFA'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <h3 className="sim-station-title">⚔️ Compare the Pair</h3>
      <p className="sim-station-instruction">
        Compare the two decimals step by step. Click A, EQUAL, or B for each column — left to right!
      </p>

      {/* Context label */}
      <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-muted-lavender)', fontFamily: 'var(--font-display)' }}>
        🏷️ <strong style={{ color: 'white' }}>{round.label}</strong> &nbsp;|&nbsp; Unit: <strong style={{ color: 'white' }}>{round.unit}</strong>
        &nbsp;&nbsp;
        {Array.from({ length: 3 }).map((_, i) => (
          <span key={i} style={{ marginLeft: '4px', opacity: i < completedRounds ? 1 : 0.3, fontSize: '16px' }}>⭐</span>
        ))}
      </div>

      {/* Two big numbers side by side */}
      <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: '0' }}>
        {/* Number A */}
        <div style={{
          flex: 1, maxWidth: '220px', background: 'var(--surface-card-nested)',
          borderRadius: '16px 0 0 16px', padding: '16px 12px', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '8px',
          border: '2px solid #4a3485', borderRight: 'none',
        }}>
          <div style={{ fontSize: '11px', fontWeight: '800', color: '#4A90D9', letterSpacing: '1px', fontFamily: 'var(--font-display)' }}>NUMBER A</div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            {placeOrder.map((p, i) => (
              <React.Fragment key={p}>
                {i === 1 && <span style={{ fontSize: '28px', fontWeight: '900', color: 'white' }}>.</span>}
                <div style={{
                  width: '44px', height: '52px', borderRadius: '10px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '900',
                  fontFamily: 'var(--font-display)', color: 'white',
                  background: step === i
                    ? `${stepColors[i]}55`
                    : i < step && placesA[p] === placesB[p]
                      ? 'rgba(34,197,94,0.15)'
                      : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${step === i ? stepColors[i] : 'transparent'}`,
                  boxShadow: step === i ? `0 0 14px ${stepColors[i]}88` : 'none',
                  transition: 'all 0.3s',
                }}>
                  {placesA[p]}
                </div>
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: '22px', fontWeight: '900', color: 'white', fontFamily: 'var(--font-display)' }}>{round.a}</div>
        </div>

        {/* VS divider */}
        <div style={{
          width: '48px', background: 'var(--surface-pill-dark)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          border: '2px solid #4a3485', borderLeft: 'none', borderRight: 'none',
        }}>
          <div style={{ fontSize: '13px', fontWeight: '900', color: '#ef4444', fontFamily: 'var(--font-display)' }}>VS</div>
        </div>

        {/* Number B */}
        <div style={{
          flex: 1, maxWidth: '220px', background: 'var(--surface-card-nested)',
          borderRadius: '0 16px 16px 0', padding: '16px 12px', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '8px',
          border: '2px solid #4a3485', borderLeft: 'none',
        }}>
          <div style={{ fontSize: '11px', fontWeight: '800', color: '#A78BFA', letterSpacing: '1px', fontFamily: 'var(--font-display)' }}>NUMBER B</div>
          <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
            {placeOrder.map((p, i) => (
              <React.Fragment key={p}>
                {i === 1 && <span style={{ fontSize: '28px', fontWeight: '900', color: 'white' }}>.</span>}
                <div style={{
                  width: '44px', height: '52px', borderRadius: '10px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '900',
                  fontFamily: 'var(--font-display)', color: 'white',
                  background: step === i
                    ? `${stepColors[i]}55`
                    : i < step && placesA[p] === placesB[p]
                      ? 'rgba(34,197,94,0.15)'
                      : 'rgba(255,255,255,0.05)',
                  border: `2px solid ${step === i ? stepColors[i] : 'transparent'}`,
                  boxShadow: step === i ? `0 0 14px ${stepColors[i]}88` : 'none',
                  transition: 'all 0.3s',
                }}>
                  {placesB[p]}
                </div>
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: '22px', fontWeight: '900', color: 'white', fontFamily: 'var(--font-display)' }}>{round.b}</div>
        </div>
      </div>

      {/* Step indicator */}
      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
        {placeLabels.map((l, i) => (
          <div key={l} style={{
            padding: '5px 14px', borderRadius: '20px', fontSize: '11px', fontWeight: '700',
            fontFamily: 'var(--font-display)',
            background: i < step ? 'rgba(34,197,94,0.2)' : i === step ? stepColors[i] : 'var(--surface-pill-dark)',
            color: i < step ? '#22c55e' : i === step ? '#1b103c' : 'var(--text-muted-lavender)',
            border: `1px solid ${i < step ? '#22c55e' : i === step ? stepColors[i] : 'transparent'}`,
            transition: 'all 0.3s',
          }}>
            {i < step ? '✓ ' : i === step ? '→ ' : ''}{l}
          </div>
        ))}
      </div>

      {/* The question */}
      <div style={{
        background: `${stepColors[step]}22`, border: `2px solid ${stepColors[step]}`,
        borderRadius: '14px', padding: '14px 18px', textAlign: 'center',
      }}>
        <div style={{ fontSize: '14px', fontWeight: '800', color: 'white', fontFamily: 'var(--font-display)', marginBottom: '6px' }}>
          Compare the <span style={{ color: stepColors[step] }}>{placeLabels[step]}</span> digits:
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <span style={{ fontSize: '36px', fontWeight: '900', color: '#4A90D9', fontFamily: 'var(--font-display)' }}>{valA}</span>
          <span style={{ fontSize: '20px', color: 'var(--text-muted-lavender)' }}>vs</span>
          <span style={{ fontSize: '36px', fontWeight: '900', color: '#A78BFA', fontFamily: 'var(--font-display)' }}>{valB}</span>
        </div>
      </div>

      {/* Answer buttons */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
        {[
          { pick: 'A',     label: 'A is bigger', color: '#4A90D9', icon: '👈' },
          { pick: 'EQUAL', label: 'They\'re EQUAL', color: '#22c55e', icon: '⚖️' },
          { pick: 'B',     label: 'B is bigger', color: '#A78BFA', icon: '👉' },
        ].map(({ pick, label, color, icon }) => {
          const isChosen = userPick === pick;
          const isCorrect = isChosen && verdict === 'correct';
          const isWrong   = isChosen && verdict === 'wrong';
          return (
            <button key={pick}
              onClick={() => handlePick(pick)}
              disabled={!!verdict}
              style={{
                padding: '12px 8px', borderRadius: '14px', fontSize: '13px', fontWeight: '800',
                fontFamily: 'var(--font-display)', cursor: verdict ? 'not-allowed' : 'pointer',
                background: isCorrect ? '#22c55e' : isWrong ? '#ef4444' : `${color}22`,
                border: `2px solid ${isCorrect ? '#22c55e' : isWrong ? '#ef4444' : color}`,
                color: isCorrect || isWrong ? 'white' : color,
                transition: 'all 0.2s', display: 'flex', flexDirection: 'column',
                alignItems: 'center', gap: '4px',
                animation: isCorrect ? 'bounceIn 0.4s ease' : 'none',
              }}>
              <span style={{ fontSize: '20px' }}>{icon}</span>
              {label}
            </button>
          );
        })}
      </div>

      <Mascot mood={verdict === 'correct' ? 'happy' : 'thinking'}
        bubble={verdict === 'correct' && correct === 'EQUAL'
          ? `Both ${placeLabels[step]} digits are the same — keep going to the next place! 🔍`
          : verdict === 'correct'
            ? `${correct === 'A' ? round.a : round.b} wins on the ${placeLabels[step].toLowerCase()} digit! 🎉`
            : `Compare the highlighted ${placeLabels[step].toLowerCase()} digits — which is bigger?`}
      />
    </div>
  );
}

// ─── Station D ─ Ordering Race ───────────────────────────────────────────────
// 4 decimals are shown shuffled. User clicks them in ascending order
// to place them on a number line. Wrong click flashes red.
const RACE_ROUNDS = [
  { values: [3.45, 3.50, 3.42, 3.48], unit: 'm', label: '🏃 Long Jump Finals' },
  { values: [2.7, 2.07, 2.70, 2.17],  unit: 's', label: '🏊 Swim Times' },
  { values: [4.6, 4.06, 4.60, 4.16],  unit: 'kg', label: '🦦 Otter Weights' },
  { values: [1.3, 1.03, 1.30, 1.13],  unit: 'm', label: '🎋 Bamboo Heights' },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function StationD({ playSound, speak, onComplete }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [cards, setCards] = useState(() => shuffle(RACE_ROUNDS[0].values));
  const [placed, setPlaced] = useState([]);  // in ascending order
  const [wrongIdx, setWrongIdx] = useState(null);
  const [completedRounds, setCompletedRounds] = useState(0);

  const round = RACE_ROUNDS[roundIdx];
  const sorted = [...round.values].sort((a, b) => a - b);

  const resetRound = (idx) => {
    const r = RACE_ROUNDS[idx];
    setCards(shuffle(r.values));
    setPlaced([]);
    setWrongIdx(null);
  };

  useEffect(() => {
    resetRound(roundIdx);
    speak(`Station D: Ordering Race! Click the decimals from smallest to largest to place them on the number line.`);
  }, [roundIdx]);

  const handleCardClick = (val, cardIdx) => {
    if (placed.includes(val)) return;
    const nextExpected = sorted[placed.length];
    if (val === nextExpected) {
      playSound('correct');
      const nextPlaced = [...placed, val];
      setPlaced(nextPlaced);
      if (nextPlaced.length === sorted.length) {
        playSound('badge');
        speak('Amazing! You ordered all four decimals correctly!');
        const next = completedRounds + 1;
        setCompletedRounds(next);
        if (next >= 2) { setTimeout(() => onComplete(), 1200); }
        else { setTimeout(() => { setRoundIdx(p => (p + 1) % RACE_ROUNDS.length); }, 1400); }
      }
    } else {
      setWrongIdx(cardIdx);
      playSound('wrong');
      speak('Not the smallest remaining — compare more carefully!');
      setTimeout(() => setWrongIdx(null), 700);
    }
  };

  const CARD_COLORS = ['#4A90D9', '#FF8A50', '#A78BFA', '#34D399'];

  // Number line positions (0–100%)
  const min = Math.min(...round.values) - 0.05;
  const max = Math.max(...round.values) + 0.05;
  const toPercent = (v) => ((v - min) / (max - min)) * 100;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <h3 className="sim-station-title">🏁 Ordering Race</h3>
      <p className="sim-station-instruction">
        Click the decimals from <strong style={{ color: '#22c55e' }}>smallest → largest</strong> to place them on the number line and finish the race!
      </p>

      {/* Context + progress */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ fontSize: '13px', color: 'white', fontFamily: 'var(--font-display)', fontWeight: '700' }}>{round.label} <span style={{ color: 'var(--text-muted-lavender)', fontWeight: '400' }}>({round.unit})</span></div>
        <div style={{ display: 'flex', gap: '5px' }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} style={{ fontSize: '18px', opacity: i < completedRounds ? 1 : 0.25 }}>⭐</span>
          ))}
        </div>
      </div>

      {/* Shuffled clickable cards */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
        {cards.map((val, i) => {
          const isPlaced  = placed.includes(val);
          const isWrong   = wrongIdx === i;
          const placeRank = placed.indexOf(val); // -1 if not placed
          return (
            <button key={i}
              onClick={() => handleCardClick(val, i)}
              disabled={isPlaced}
              style={{
                width: '80px', height: '64px', borderRadius: '14px',
                fontSize: '20px', fontWeight: '900', fontFamily: 'var(--font-display)',
                cursor: isPlaced ? 'default' : 'pointer',
                background: isPlaced
                  ? 'rgba(34,197,94,0.15)'
                  : isWrong
                    ? 'rgba(239,68,68,0.25)'
                    : `${CARD_COLORS[i % 4]}22`,
                border: `3px solid ${isPlaced ? '#22c55e' : isWrong ? '#ef4444' : CARD_COLORS[i % 4]}`,
                color: isPlaced ? '#22c55e' : isWrong ? '#ef4444' : 'white',
                boxShadow: isPlaced ? 'none' : `0 4px 14px ${CARD_COLORS[i % 4]}44`,
                transform: isWrong ? 'scale(0.93)' : isPlaced ? 'scale(0.95)' : 'scale(1)',
                transition: 'all 0.2s',
                opacity: isPlaced ? 0.6 : 1,
                position: 'relative',
              }}>
              {val}
              {isPlaced && (
                <div style={{
                  position: 'absolute', top: '-8px', right: '-8px',
                  width: '20px', height: '20px', background: '#22c55e',
                  borderRadius: '50%', fontSize: '10px', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', color: '#1b103c', fontWeight: '900',
                }}>
                  {placeRank + 1}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Number line */}
      <div style={{ position: 'relative', height: '60px', margin: '4px 16px 0' }}>
        {/* Line */}
        <div style={{
          position: 'absolute', top: '22px', left: '0', right: '0', height: '4px',
          background: 'var(--surface-pill-dark)', borderRadius: '2px',
        }}>
          {/* Progress fill */}
          <div style={{
            height: '100%', borderRadius: '2px', background: '#22c55e',
            width: placed.length === 0 ? '0%' : `${toPercent(Math.max(...placed))}%`,
            transition: 'width 0.5s ease',
          }}/>
        </div>
        {/* Min / Max labels */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, fontSize: '10px', color: 'var(--text-muted-lavender)', fontFamily: 'var(--font-display)' }}>
          ← Smallest
        </div>
        <div style={{ position: 'absolute', bottom: 0, right: 0, fontSize: '10px', color: 'var(--text-muted-lavender)', fontFamily: 'var(--font-display)' }}>
          Largest →
        </div>
        {/* Placed markers */}
        {placed.map((val, rank) => (
          <div key={val} style={{
            position: 'absolute', top: '6px', left: `${toPercent(val)}%`,
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            animation: 'bounceIn 0.4s ease',
          }}>
            <div style={{
              width: '20px', height: '20px', background: '#22c55e',
              borderRadius: '50%', border: '2px solid white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '9px', fontWeight: '900', color: '#1b103c',
            }}>
              {rank + 1}
            </div>
            <div style={{ fontSize: '9px', color: '#22c55e', fontWeight: '700', marginTop: '2px', fontFamily: 'var(--font-display)', whiteSpace: 'nowrap' }}>
              {val}
            </div>
          </div>
        ))}
      </div>

      {/* What to do next hint */}
      {placed.length < sorted.length && (
        <div style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-muted-lavender)', fontFamily: 'var(--font-display)' }}>
          {placed.length === 0
            ? 'Click the SMALLEST decimal first!'
            : `Good! Now click the next smallest from the remaining cards.`}
        </div>
      )}

      {/* Completion message */}
      {placed.length === sorted.length && (
        <div style={{
          textAlign: 'center', padding: '12px', borderRadius: '14px', fontWeight: '800',
          fontSize: '15px', fontFamily: 'var(--font-display)',
          background: 'rgba(34,197,94,0.15)', color: '#22c55e',
          border: '1px solid #22c55e', animation: 'bounceIn 0.4s ease',
        }}>
          🏁 Perfect order! {sorted.join(' &lt; ')} ✓
        </div>
      )}

      <Mascot mood={placed.length === sorted.length ? 'excited' : 'curious'}
        bubble={placed.length === 0
          ? 'Compare the whole numbers first — the smallest whole number is the smallest decimal!'
          : placed.length === sorted.length
            ? `Nailed it! The order is ${sorted.join(' < ')} 🏆`
            : `${placed.length} placed! Keep going — what's the next smallest?`}
      />
    </div>
  );
}

// ─── Main SimulatePhase shell ─────────────────────────────────────────────────
export default function SimulatePhase({ onNext, playSound, speak }) {
  const [station, setStation] = useState(0);
  const [completedStations, setCompletedStations] = useState([false, false, false, false]);

  useEffect(() => {
    const msgs = [
      'Welcome to Simulate! In Station A you will explore how decimals are built from place values.',
      'Great work! Station B: now build a decimal yourself by placing the right digits.',
      'Excellent! Station C: compare two decimals step by step and decide which is bigger.',
      'Final station! Order 4 decimals from smallest to largest on a number line.',
    ];
    speak(msgs[station]);
  }, [station]);

  const markDone = (idx) => {
    setCompletedStations(prev => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
  };

  const TABS = [
    { id: 0, label: 'Decimal Dissector', badge: 'A', color: '#a78bfa' },
    { id: 1, label: 'Decimal Builder',   badge: 'B', color: '#34d399' },
    { id: 2, label: 'Compare the Pair',  badge: 'C', color: '#ffbe1a' },
    { id: 3, label: 'Ordering Race',     badge: 'D', color: '#ff8a50' },
  ];

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div className="simulate-header" style={{ marginBottom: '8px' }}>
        <h2 className="simulate-heading" style={{ fontSize: '26px', fontWeight: '900', color: 'var(--accent-gold)' }}>✏️ Simulate</h2>
        <p className="simulate-sub" style={{ fontSize: '16.5px', fontWeight: '800', color: 'var(--text-muted-lavender)' }}>Explore, build, compare and order — hands-on!</p>
      </div>

      <div className="simulate-tabs" style={{ marginBottom: '8px' }}>
        {TABS.map(tab => (
          <div key={tab.id}
            className={`sim-tab ${station === tab.id ? 'sim-tab--active' : ''}`}
            onClick={() => setStation(tab.id)}>
            <div className="sim-tab-badge" style={{ backgroundColor: tab.color, fontSize: '13px', fontWeight: '900' }}>{tab.badge}</div>
            <span style={{ fontSize: '15.5px', fontWeight: '900' }}>{tab.label}</span>
            {completedStations[tab.id] && <span style={{ color: 'var(--accent-success-green)', fontWeight: '900' }}>✓</span>}
          </div>
        ))}
      </div>

      <div className="main-card" style={{ flex: 1, padding: '16px 20px', justifyContent: 'space-between', overflow: 'hidden' }}>
        {station === 0 && <StationA playSound={playSound} speak={speak} onComplete={() => markDone(0)} />}
        {station === 1 && <StationB playSound={playSound} speak={speak} onComplete={() => markDone(1)} />}
        {station === 2 && <StationC playSound={playSound} speak={speak} onComplete={() => markDone(2)} />}
        {station === 3 && <StationD playSound={playSound} speak={speak} onComplete={() => markDone(3)} />}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
        <button className="btn-nav-outline"
          onClick={() => { if (station > 0) setStation(p => p - 1); }}
          disabled={station === 0}
          style={{ fontSize: '17px', fontWeight: '900', opacity: station === 0 ? 0.4 : 1 }}>
          🠔 Previous Station
        </button>

        {station < 3 ? (
          <button className="btn-nav-outline" onClick={() => setStation(p => p + 1)} style={{ fontSize: '17px', fontWeight: '900' }}>
            Next Station ➔
          </button>
        ) : (
          <button className="btn-gold" onClick={onNext} style={{ padding: '14px 32px', fontSize: '18px', fontWeight: '900' }}>
            Go to Practice Phase! ➔
          </button>
        )}
      </div>
    </div>
  );
}

