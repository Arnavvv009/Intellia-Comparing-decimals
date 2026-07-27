import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import GraphRotator from '../shared/GraphRotator';
import { COMPARISON_EXAMPLE } from '../../data/decimalData';

export default function WonderPhase({ onNext, playSound, speak }) {
  const [revealed, setRevealed] = useState(false);
  const { a, b, unit } = COMPARISON_EXAMPLE;

  useEffect(() => {
    speak("Two friends compare their long jump distances. Mia jumped 3.45 metres and Zoe jumped 3.5 metres. Mia says: 'I jumped further because 45 is bigger than 5!' Is she right?");
  }, [speak]);

  const handleReveal = () => {
    if (revealed) {
      onNext();
      return;
    }
    setRevealed(true);
    playSound('shapeReveal');
    speak("Mia is wrong! 3.5 m is the same as 3.50 m, which is MORE than 3.45 m — Zoe jumped further. When comparing decimals, we compare place value by place value, not just the digits after the point. Let's explore how in the story.");
  };

  const data = revealed
    ? [
        { label: `${a.name}`, value: a.value, color: '#4A90D9' },
        { label: `${b.name}`, value: b.value, color: '#ffbe1a' },
      ]
    : [
        { label: '?', value: 0, color: '#3b2875' },
        { label: '?', value: 0, color: '#3b2875' },
      ];

  return (
    <div className="main-card">
      <Mascot
        mood={revealed ? 'happy' : 'thinking'}
        bubble={revealed ? "Aha! Zoe's 3.50 m beats Mia's 3.45 m! 🏆" : 'Hmm... I wonder...'}
      />

      <div className="wonder-badge-circle">
        <div className={`wonder-silhouette ${revealed ? 'wonder-revealed' : ''}`}>
          <GraphRotator
            data={data}
            maxScale={4}
            scaleStep={1}
            size={190}
            highlight={revealed ? 'bars' : null}
            showValues={revealed}
            autoRotate={revealed}
          />
        </div>
      </div>

      <h2 className="wonder-heading">
        Two friends compare their long jump distances. Mia jumped 3.45 m and Zoe jumped 3.5 m. Mia says: "I jumped further because 45 is bigger than 5!" Is she right?
      </h2>

      <p className="wonder-subtitle">
        What if we lined up the decimal points and compared place by place, starting from the whole numbers?
      </p>

      <div className="hint-fact-pill">
        ✨ 3.5 m is the same as 3.50 m — writing zeros at the end doesn't change the value! ✨
      </div>

      {revealed && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden' }}>
          {Array.from({ length: 24 }).map((_, i) => {
            const left = Math.random() * 100;
            const delay = Math.random() * 0.5;
            const size = Math.random() * 6 + 6;
            const color = ['#ffbe1a', '#22c55e', '#a78bfa', '#ff8a50'][i % 4];
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: `${left}%`,
                  top: '60%',
                  width: `${size}px`,
                  height: `${size}px`,
                  backgroundColor: color,
                  borderRadius: i % 2 === 0 ? '50%' : '0',
                  opacity: 0.8,
                  transform: 'translateY(0)',
                  animation: `floatUp 1.2s ease-out forwards`,
                  animationDelay: `${delay}s`
                }}
              />
            );
          })}
        </div>
      )}

      <button
        className="btn-gold"
        onClick={handleReveal}
        style={{ marginTop: 'auto', alignSelf: 'center' }}
      >
        {revealed ? "Let's Read the Story! ➔" : "I have a guess! 🔍 Let's Find Out!"}
      </button>
    </div>
  );
}
