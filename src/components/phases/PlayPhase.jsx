import React, { useState, useEffect } from 'react';
import Mascot from '../shared/Mascot';
import GraphRotator from '../shared/GraphRotator';
import { questionBank } from '../../data/questionBank';

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const WORLD_COLORS = ["#4A90D9", "#FF8A50", "#A78BFA", "#34D399", "#e6a200", "#8b5cf6", "#06b6d4", "#ec4899", "#ef4444", "#10b981"];

const WORLDS = [
  { id: 0, name: "Place Value Point", color: WORLD_COLORS[0], focus: "Reading whole, tenths, hundredths, thousandths", difficulty: "Easy" },
  { id: 1, name: "Tenths Face-off", color: WORLD_COLORS[1], focus: "Comparing decimals by tenths", difficulty: "Easy-Med" },
  { id: 2, name: "Hundredths Arena", color: WORLD_COLORS[2], focus: "Comparing decimals by hundredths", difficulty: "Medium" },
  { id: 3, name: "Thousandths Precision Lab", color: WORLD_COLORS[3], focus: "Comparing decimals by thousandths", difficulty: "Medium" },
  { id: 4, name: "Zero Padding Workshop", color: WORLD_COLORS[4], focus: "Trailing zeros & different digit counts", difficulty: "Med-Hard" },
  { id: 5, name: "Ordering Decimals Factory", color: WORLD_COLORS[5], focus: "Ordering 3+ decimals", difficulty: "Medium" },
  { id: 6, name: "Real World Decimal Race", color: WORLD_COLORS[6], focus: "Real-life word problems", difficulty: "Hard" },
  { id: 7, name: "Rounding & Estimating Lab", color: WORLD_COLORS[7], focus: "Rounding decimals", difficulty: "Hard" },
  { id: 8, name: "Decimal vs Fraction Bridge", color: WORLD_COLORS[8], focus: "Relating decimals & fractions", difficulty: "Hard" },
  { id: 9, name: "Mystery Decimal Palace", color: WORLD_COLORS[9], focus: "Mixed hard, reverse reasoning", difficulty: "Hardest" }
];

function breakdown(value) {
  const whole = Math.floor(value);
  const rounded = Math.round(value * 1000);
  const fracThousandths = rounded - whole * 1000;
  const tenths = Math.floor(fracThousandths / 100);
  const hundredths = Math.floor((fracThousandths % 100) / 10);
  const thousandths = fracThousandths % 10;
  return { whole, tenths, hundredths, thousandths };
}

export default function PlayPhase({
  onNext, playSound, speak,
  xp, setXp, totalStars, setTotalStars,
  streak, setStreak, maxStreak, setMaxStreak,
  worldScores, setWorldScores,
  unlockedBadges, unlockBadge,
  usedQuestionIds, setUsedQuestionIds,
  onResetWorlds, setCorrectAnswers
}) {
  const [activeWorld, setActiveWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currQIdx, setCurrQIdx] = useState(0);

  const [lives, setLives] = useState(3);
  const [attempts, setAttempts] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [answeredState, setAnsweredState] = useState(null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [floatScore, setFloatScore] = useState(null);

  const startWorld = (worldId) => {
    const worldQuestions = questionBank.filter(q => q.world === worldId);
    const usedForThisWorld = usedQuestionIds[worldId] || [];
    const availableQuestions = worldQuestions.filter(q => !usedForThisWorld.includes(q.id));
    const questionsToUse = availableQuestions.length > 0 ? availableQuestions : worldQuestions;

    setQuestions(shuffle(questionsToUse).slice(0, 10)); // take up to 10 questions
    setCurrQIdx(0);
    setLives(3);
    setAttempts(0);
    setHintsUsed(0);
    setAnsweredState(null);
    setSelectedOption(null);
    setShowExplanation(false);
    setActiveWorld(worldId);
    playSound('levelUp');
    speak(`Welcome to World ${worldId + 1}: ${WORLDS[worldId].name}. Let's answer some questions!`);
  };

  const currentQ = questions[currQIdx];
  const totalQ = questions.length || 10;

  useEffect(() => {
    if (activeWorld !== null && currentQ) {
      speak(currentQ.questionText);
    }
  }, [currQIdx, activeWorld, currentQ, speak]);

  const handleAnswerSubmit = (option, e) => {
    if (answeredState === 'correct') return;

    setSelectedOption(option);
    const isCorrect = option === currentQ.correctAnswer;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    setUsedQuestionIds(prev => {
      const world = { ...prev };
      if (!world[activeWorld]) world[activeWorld] = [];
      if (!world[activeWorld].includes(currentQ.id)) world[activeWorld].push(currentQ.id);
      return world;
    });

    if (isCorrect) {
      playSound('correct');
      setAnsweredState('correct');
      setCorrectAnswers(prev => prev + 1);
      setStreak(prev => {
        const nextStreak = prev + 1;
        if (nextStreak > maxStreak) setMaxStreak(nextStreak);
        return nextStreak;
      });

      let earnedXP = 10;
      if (nextAttempts === 2) earnedXP = 7;
      if (hintsUsed > 0) earnedXP = 5;

      let bonusXP = 0;
      if (streak >= 4) {
        bonusXP = 5;
        playSound('streak');
      }

      const totalEarned = earnedXP + bonusXP;
      setXp(prev => prev + totalEarned);

      if (e) {
        const rect = e.target.getBoundingClientRect();
        setFloatScore({ x: rect.left + rect.width / 2, y: rect.top, val: `+${totalEarned} XP` });
        setTimeout(() => setFloatScore(null), 1000);
      }

      speakPraisePhrase();

      if (streak + 1 >= 10) unlockBadge('streak_legend');
    } else {
      playSound('wrong');
      setStreak(0);
      setShowExplanation(true);
      setAnsweredState('incorrect');

      if (lives > 1) {
        setLives(prev => prev - 1);
      } else {
        setLives(0);
        speak("Oh no! You have run out of hearts. Let's retry this world.");
      }
    }
  };

  const speakPraisePhrase = () => {
    const praises = ["Excellent!", "Well done!", "Brilliant!", "You got it!", "Super smart!", "Great reading!"];
    speak(praises[Math.floor(Math.random() * praises.length)]);
  };

  const handleNextQuestion = () => {
    if (currQIdx < totalQ - 1) {
      setCurrQIdx(prev => prev + 1);
      setAttempts(0);
      setHintsUsed(0);
      setAnsweredState(null);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      const finalWorldScore = Math.max(0, lives + 7);
      setWorldScores(prev => {
        const nextScores = [...prev];
        nextScores[activeWorld] = finalWorldScore;
        return nextScores;
      });

      let stars = 0;
      if (finalWorldScore >= 9) stars = 3;
      else if (finalWorldScore >= 7) stars = 2;
      else if (finalWorldScore >= 5) stars = 1;

      setTotalStars(prev => prev + stars);
      playSound('badge');

      if (activeWorld === 2 && finalWorldScore >= 9) unlockBadge('real_world_champion');
      if (activeWorld === 3 && finalWorldScore >= 9) unlockBadge('perfect_world');

      speak(`Fabulous! You completed the world with ${stars} stars and a score of ${finalWorldScore} out of 10.`);
      setActiveWorld(null);
    }
  };

  const handleRetryWorld = () => { startWorld(activeWorld); };

  const handleUseHint = () => {
    if (hintsUsed < 2) {
      setHintsUsed(prev => prev + 1);
      playSound('explore');
      const hintText = hintsUsed === 0 ? currentQ.hint1 : currentQ.hint2;
      speak(hintText);
    }
  };

  const isWorldUnlocked = (idx) => {
    if (idx === 0) return true;
    const priorScore = worldScores[idx - 1];
    return priorScore !== null && priorScore >= 5;
  };

  // -------------------------------------------------------------
  // RENDER VISUAL for each question — a live 3D place-value bar
  // chart built from the question's own values (up to 2 numbers
  // shown side by side; 3+ numbers fall back to a simple digit list).
  // -------------------------------------------------------------
  const PLACE_LABELS = ['1s', '.1s', '.01s', '.001s'];

  const renderVisual = () => {
    if (!currentQ || !currentQ.values || currentQ.values.length === 0) return null;
    const vals = currentQ.values;
    const color = WORLD_COLORS[currentQ.world % WORLD_COLORS.length];

    if (vals.length === 1) {
      const v = vals[0];
      const bd = breakdown(v);
      const placeColors = ['#4A90D9', '#FF8A50', '#A78BFA', '#34D399'];
      const bars = [
        { label: PLACE_LABELS[0], value: bd.whole, color: placeColors[0] },
        { label: PLACE_LABELS[1], value: bd.tenths, color: placeColors[1] },
        { label: PLACE_LABELS[2], value: bd.hundredths, color: placeColors[2] },
        { label: PLACE_LABELS[3], value: bd.thousandths, color: placeColors[3] },
      ];
      return (
        <GraphRotator
          data={bars}
          maxScale={9}
          scaleStep={3}
          title={`${v}`}
          size={195}
          showValues
          autoRotate={true}
        />
      );
    }

    if (vals.length === 2) {
      const groupColors = ['#4A90D9', '#ffbe1a'];
      const bars = [];
      vals.forEach((v, gi) => {
        const bd = breakdown(v);
        const prefix = `${v} `;
        bars.push(
          { label: `${prefix}${PLACE_LABELS[0]}`, value: bd.whole, color: groupColors[gi] },
          { label: `${prefix}${PLACE_LABELS[1]}`, value: bd.tenths, color: groupColors[gi] },
          { label: `${prefix}${PLACE_LABELS[2]}`, value: bd.hundredths, color: groupColors[gi] },
          { label: `${prefix}${PLACE_LABELS[3]}`, value: bd.thousandths, color: groupColors[gi] },
        );
      });
      return (
        <GraphRotator
          data={bars}
          maxScale={9}
          scaleStep={3}
          title={vals.join(' vs ')}
          size={195}
          showValues
          autoRotate={true}
        />
      );
    }

    // 3+ numbers: show a simple readable digit list instead of a crowded chart
    return (
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center', padding: '10px' }}>
        {vals.map((v, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '10px', padding: '10px 16px', fontSize: '20px', fontWeight: '800', color }}>
            {v}
          </div>
        ))}
      </div>
    );
  };

  // -------------------------------------------------------------
  // VIEWPORT: WORLD SELECT SCREEN
  // -------------------------------------------------------------
  if (activeWorld === null) {
    const allCompleted = worldScores.every(score => score !== null);
    if (allCompleted) unlockBadge('decimal_master');

    return (
      <div className="main-card" style={{ flex: 1, justifyContent: 'space-between', padding: '16px 22px', overflow: 'hidden' }}>
        <div className="simulate-header" style={{ marginBottom: '8px' }}>
          <h2 className="simulate-heading" style={{ fontSize: '24px', fontWeight: '900', color: 'var(--accent-gold)' }}>🎮 Choose Your Practice World!</h2>
          <p className="simulate-sub" style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-muted-lavender)' }}>Beat each world to unlock the next. Earn stars and XP!</p>
        </div>

        <div className="world-select-list" style={{ gap: '8px' }}>
          {WORLDS.map((w, idx) => {
            const unlocked = isWorldUnlocked(idx);
            const score = worldScores[idx];
            let starRating = 0;
            if (score >= 9) starRating = 3;
            else if (score >= 7) starRating = 2;
            else if (score >= 5) starRating = 1;

            return (
              <div key={w.id} className={`world-card ${unlocked ? '' : 'world-card--locked'}`} style={{ padding: '10px 14px' }}>
                <div className="world-card-left">
                  {unlocked ? (
                    <div className="world-dot-icon" style={{ backgroundColor: `${w.color}20`, border: `2.5px solid ${w.color}` }}>
                      <span style={{ fontSize: '14px' }}>🔢</span>
                    </div>
                  ) : (
                    <div className="world-lock-icon">🔒</div>
                  )}
                  <div className="world-info">
                    <span className="world-name" style={{ fontSize: '16px', fontWeight: '800', color: unlocked ? '#ffffff' : 'var(--text-locked-gray)' }}>World {w.id + 1}: {w.name}</span>
                    <span className="world-difficulty" style={{ fontSize: '13px', fontWeight: '600' }}>Focus: {w.focus} ({w.difficulty})</span>
                  </div>
                </div>

                <div className="world-card-right">
                  {unlocked && score !== null && (
                    <div className="world-stars">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <span key={i} style={{ opacity: i < starRating ? 1 : 0.2, fontSize: '16px' }}>⭐</span>
                      ))}
                    </div>
                  )}
                  {unlocked ? (
                    <button className="btn-play-world" onClick={() => startWorld(w.id)} style={{ fontSize: '14px', fontWeight: '900', padding: '8px 18px' }}>
                      {score !== null ? 'REPLAY' : 'PRACTICE'}
                    </button>
                  ) : (
                    <span style={{ fontSize: '12px', fontWeight: '900', color: 'var(--text-locked-gray)' }}>LOCKED</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '10px' }}>
          <button className="btn-nav-outline" onClick={onResetWorlds} style={{ padding: '8px 20px', fontSize: '14px', fontWeight: '800' }}>
            🔄 Reset Worlds
          </button>

          {worldScores[0] !== null && (
            <button className="btn-gold" onClick={onNext} style={{ padding: '10px 24px', fontSize: '15px', fontWeight: '900' }}>
              Go to Reflection ➔
            </button>
          )}
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------
  // VIEWPORT: QUIZ HUD & GAME SCREEN
  // -------------------------------------------------------------
  const pct = Math.round(((currQIdx + 1) / totalQ) * 100);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div className="quiz-header" style={{ marginBottom: '8px' }}>
        <div className="world-pill-badge" style={{ fontSize: '14px', fontWeight: '800', padding: '6px 16px' }}>
          <div className="world-badge-dot" style={{ backgroundColor: WORLDS[activeWorld].color }} />
          <span>{WORLDS[activeWorld].name}</span>
        </div>

        <div className="stats-hud" style={{ padding: '8px 18px', marginBottom: '8px' }}>
          <span className="hud-item hud-item--xp" style={{ fontSize: '15px', fontWeight: '800' }}>⭐ {xp} XP</span>
          <span className="hud-item hud-item--lives" style={{ fontSize: '15px' }}>
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} style={{ opacity: i < lives ? 1 : 0.2 }}>❤️</span>
            ))}
          </span>
          <span className="hud-item hud-item--streak" style={{ fontSize: '15px', fontWeight: '800' }}>🔥 {streak}x Streak</span>
        </div>

        <div className="progress-row" style={{ fontSize: '13px', fontWeight: '800' }}>
          <span>Question {currQIdx + 1}/{totalQ}</span>
          <span>{pct}%</span>
        </div>
        <div className="progress-track" style={{ marginBottom: '4px' }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="main-card" style={{ flex: 1, padding: '16px 20px', justifyContent: 'space-between', overflow: 'hidden' }}>
        {lives === 0 ? (
          <div className="results-box" style={{ justifyContent: 'center', height: '100%', marginTop: '20px' }}>
            <span style={{ fontSize: '64px' }}>😢</span>
            <h3 className="results-title" style={{ color: 'var(--accent-alert-coral)', fontSize: '26px', fontWeight: '900' }}>Out of Hearts!</h3>
            <p style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700' }}>
              Deci says: "No worries! Let me help you practice again!"
            </p>
            <div className="results-actions">
              <button className="btn-gold" onClick={handleRetryWorld} style={{ fontSize: '16px', fontWeight: '900' }}>🔄 Retry World</button>
              <button className="btn-nav-outline" onClick={() => setActiveWorld(null)} style={{ fontSize: '16px', fontWeight: '800' }}>🚪 Quit World</button>
            </div>
          </div>
        ) : (
          <div className="quiz-question-box" style={{ gap: '10px' }}>
            <h2 className="quiz-question-text" style={{ fontSize: '22px', fontWeight: '900', color: '#ffffff', lineHeight: '1.3' }}>{currentQ.questionText}</h2>

            <div className="quiz-visual-area" style={{ height: '180px', marginBottom: '4px' }}>
              {renderVisual()}
            </div>

            <div className="answer-grid" style={{ gap: '8px' }}>
              {currentQ.options.map((opt, i) => {
                const isSelected = selectedOption === opt;
                const isCorrectAns = opt === currentQ.correctAnswer;

                let btnClass = "answer-btn";
                if (answeredState) {
                  if (isCorrectAns) btnClass += " answer-btn--correct";
                  else if (isSelected) btnClass += " answer-btn--incorrect";
                }

                return (
                  <button
                    key={i}
                    className={btnClass}
                    onClick={(e) => handleAnswerSubmit(opt, e)}
                    disabled={answeredState !== null}
                    style={{ fontSize: '20px', fontWeight: '900', minHeight: '56px' }}
                  >
                    {opt.toString()}
                  </button>
                );
              })}
            </div>

            {floatScore && (
              <div className="float-up-score" style={{ left: `${floatScore.x}px`, top: `${floatScore.y}px` }}>
                {floatScore.val}
              </div>
            )}

            {hintsUsed > 0 && (
              <div className="hint-drawer" style={{ padding: '10px 14px' }}>
                <span className="hint-drawer-icon" style={{ fontSize: '18px' }}>💡</span>
                <span className="hint-drawer-text" style={{ fontSize: '15.5px', fontWeight: '800', color: '#ffffff' }}>{hintsUsed === 1 ? currentQ.hint1 : currentQ.hint2}</span>
              </div>
            )}

            {showExplanation && (
              <div className="explanation-panel" style={{ padding: '12px 16px' }}>
                <div className="explanation-heading" style={{ fontSize: '15.5px', fontWeight: '900' }}>💡 Correct Answer Explanation:</div>
                <div className="explanation-text" style={{ fontSize: '15.5px', fontWeight: '800', color: '#ffffff' }}>{currentQ.explanation}</div>
              </div>
            )}

            <div className="quiz-actions" style={{ marginTop: '8px' }}>
              <button
                className="btn-hint"
                onClick={handleUseHint}
                disabled={hintsUsed >= 2 || answeredState === 'correct'}
                style={{ opacity: answeredState === 'correct' ? 0.3 : 1, fontSize: '15.5px', fontWeight: '900' }}
              >
                💡 {hintsUsed === 0 ? 'Use Hint' : hintsUsed === 1 ? 'Show Another Hint' : 'No More Hints'}
              </button>

              {answeredState !== null && (
                <button className="btn-gold" onClick={handleNextQuestion} style={{ padding: '12px 28px', fontSize: '17px', fontWeight: '900' }}>
                  {currQIdx < totalQ - 1 ? 'Next Question ➔' : 'Complete World ➔'}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

