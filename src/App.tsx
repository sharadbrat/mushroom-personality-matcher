import { useEffect, useMemo, useRef, useState } from 'react';
import Header from './components/Header';
import MushroomGrid from './components/MushroomGrid';
import DetailModal from './components/DetailModal';
import QuizQuestion from './components/QuizQuestion';
import QuizLoading from './components/QuizLoading';
import QuizReveal from './components/QuizReveal';
import MatchFlowModal from './components/MatchFlowModal';
import TraitPicker from './components/TraitPicker';
import MatchResults from './components/MatchResults';
import { mushrooms, questions } from './data/mushrooms';
import { questionsNl } from './data/questionsNl';
import { compatQuestionSets } from './data/compatQuestions';
import { QUIZ_TEXT, REVEAL_MESSAGES_RU } from './i18n';
import { useLanguage } from './LanguageContext';
import SettingsButton from './components/SettingsButton';
import SettingsDialog from './components/SettingsDialog';
import FilterDialog from './components/FilterDialog';
import LuckyDialog from './components/LuckyDialog';
import { buildTraitGroups, fuzzyMatch, pickMatchPct, pickQuizQuestions } from './utils';
import { useSoldMushrooms } from './hooks/useSoldMushrooms';
import type { ConfettiPiece, Mushroom, Question, QuizPhase, QuizMode, MatchFlowPhase } from './types';
import './styles/global.css';
import './styles/gallery.css';
import './styles/modal.css';
import './styles/quiz.css';
import './styles/matchflow.css';
import './styles/bookkeeping.css';
import BookkeepingPage from './components/BookkeepingPage';

const CONFETTI_COLORS = ['#c4703f', '#6b7d4f', '#e0a83a', '#a15c8c', '#4f8ba7'];

function buildConfetti(): ConfettiPiece[] {
  return Array.from({ length: 44 }, (_, i) => ({
    id: i,
    left: (i * 37) % 100,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    duration: 1.8 + ((i * 29) % 100) / 60,
    delay: ((i * 53) % 120) / 100,
  }));
}

const TRAIT_GROUPS = buildTraitGroups(mushrooms);
const COMPAT_SET_KEY = 'compatSetIndex';

export default function App() {
  const { lang: uiLang, t } = useLanguage();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [luckyOpen, setLuckyOpen] = useState(false);
  const [view, setView] = useState<'gallery' | 'bookkeeping'>('gallery');
  const openBookkeeping = () => {
    setSettingsOpen(false);
    setView('bookkeeping');
    window.scrollTo(0, 0);
  };
  const [hideSold, setHideSold] = useState(
    () => window.localStorage.getItem('shroomarium-hide-sold') === '1'
  );
  const changeHideSold = (v: boolean) => {
    setHideSold(v);
    window.localStorage.setItem('shroomarium-hide-sold', v ? '1' : '0');
  };
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [phase, setPhase] = useState<QuizPhase>('detail');
  const [mode, setMode] = useState<QuizMode>('personality');
  const [qIndex, setQIndex] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [loadingPct, setLoadingPct] = useState(0);
  const [matchPct, setMatchPct] = useState(0);
  const [revealMsgIdx, setRevealMsgIdx] = useState(0);
  const lastMsgRef = useRef<number | null>(null);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const { soldIds, toggleSold } = useSoldMushrooms();
  const loadingTimer = useRef<number | null>(null);
  const lastPctRef = useRef<number | null>(null);

  const [matchFlow, setMatchFlow] = useState<MatchFlowPhase>(null);
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [matchLoadingPct, setMatchLoadingPct] = useState(0);
  const [matchResults, setMatchResults] = useState<Mushroom[]>([]);
  const matchTimer = useRef<number | null>(null);

  useEffect(() => () => {
    if (loadingTimer.current) window.clearInterval(loadingTimer.current);
    if (matchTimer.current) window.clearInterval(matchTimer.current);
  }, []);

  // Hiding sold mushrooms only filters the list. Nothing is removed from the catalog.
  const filtered = useMemo(
    () =>
      mushrooms.filter(
        (m) => fuzzyMatch(m.name, query) && !(hideSold && soldIds.includes(m.id))
      ),
    [query, hideSold, soldIds]
  );

  const selected = mushrooms.find((m) => m.id === selectedId) ?? null;

  const resetQuiz = () => {
    setPhase('detail');
    setQIndex(0);
    setLoadingPct(0);
  };

  // The lucky pick only draws mushrooms that are still for sale.
  const luckyPool = useMemo(() => {
    const free = mushrooms.filter((m) => !soldIds.includes(m.id));
    return free.length ? free : mushrooms;
  }, [soldIds]);

  const openCard = (m: { id: string }) => {
    setSelectedId(m.id);
    resetQuiz();
  };

  const closeModal = () => {
    if (loadingTimer.current) window.clearInterval(loadingTimer.current);
    setSelectedId(null);
    resetQuiz();
  };

  // The compatibility test walks through its fixed sets in order, one per run,
  // and remembers where it stopped so a reload does not restart at set 1.
  const nextCompatSet = (): Question[] => {
    let idx = 0;
    try {
      idx = Number(window.localStorage.getItem(COMPAT_SET_KEY)) || 0;
    } catch {
      /* storage unavailable: start at set 1 */
    }
    idx = ((idx % compatQuestionSets.length) + compatQuestionSets.length) % compatQuestionSets.length;
    try {
      window.localStorage.setItem(COMPAT_SET_KEY, String((idx + 1) % compatQuestionSets.length));
    } catch {
      /* ignore */
    }
    return compatQuestionSets[idx];
  };

  const startQuiz = (m: QuizMode) => {
    setMode(m);
    setQuizQuestions(m === 'compat' ? nextCompatSet() : pickQuizQuestions(uiLang === 'nl' ? questionsNl : questions, 5));
    setPhase('question');
    setQIndex(0);
    setLoadingPct(0);
  };

  // One button. English runs the personality test, Russian runs the compatibility test.
  const startTest = () => startQuiz(uiLang === 'ru' ? 'compat' : 'personality');

  const beginLoading = () => {
    if (loadingTimer.current) window.clearInterval(loadingTimer.current);
    const start = Date.now();
    const totalMs = 1800;
    loadingTimer.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      if (pct >= 100) {
        window.clearInterval(loadingTimer.current!);
        loadingTimer.current = null;
        setLoadingPct(100);
        const score = pickMatchPct(lastPctRef.current);
        lastPctRef.current = score;
        setMatchPct(score);
        // Pick one of the Russian end texts at random. Never the same one twice in a row.
        let idx = Math.floor(Math.random() * REVEAL_MESSAGES_RU.length);
        if (idx === lastMsgRef.current) idx = (idx + 1) % REVEAL_MESSAGES_RU.length;
        lastMsgRef.current = idx;
        setRevealMsgIdx(idx);
        setConfetti(buildConfetti());
        setPhase('reveal');
      } else {
        setLoadingPct(pct);
      }
    }, 150);
  };

  const answerQuestion = () => {
    if (qIndex + 1 >= quizQuestions.length) {
      setPhase('loading');
      setLoadingPct(0);
      beginLoading();
    } else {
      setQIndex((i) => i + 1);
    }
  };

  const retakeTest = () => startQuiz(mode);

  const openMatchFlow = () => {
    setMatchFlow('picking');
    setSelectedTraits([]);
    setMatchLoadingPct(0);
    setMatchResults([]);
  };

  const closeMatchFlow = () => {
    if (matchTimer.current) window.clearInterval(matchTimer.current);
    setMatchFlow(null);
  };

  const toggleTrait = (trait: string) => {
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const beginMatchLoading = () => {
    if (matchTimer.current) window.clearInterval(matchTimer.current);
    const start = Date.now();
    const totalMs = 1800;
    matchTimer.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      if (pct >= 100) {
        window.clearInterval(matchTimer.current!);
        matchTimer.current = null;
        const scored = mushrooms
          .filter((m) => !soldIds.includes(m.id))
          .map((m) => ({ m, count: m.tags.filter((t) => selectedTraits.includes(t)).length }))
          .filter((x) => x.count > 0)
          .sort((a, b) => b.count - a.count);
        setMatchLoadingPct(100);
        setMatchResults(scored.slice(0, 3).map((x) => x.m));
        setMatchFlow('results');
      } else {
        setMatchLoadingPct(pct);
      }
    }, 150);
  };

  const confirmTraits = () => {
    if (selectedTraits.length < 3) return;
    setMatchFlow('loading');
    setMatchLoadingPct(0);
    beginMatchLoading();
  };

  const selectFromResults = (m: Mushroom) => {
    if (matchTimer.current) window.clearInterval(matchTimer.current);
    setMatchFlow(null);
    setSelectedId(m.id);
    resetQuiz();
  };

  // The compatibility test is Russian-only. The personality test follows the language setting.
  const lang = mode === 'compat' ? 'ru' : uiLang;
  let quizContent = null;
  if (selected) {
    if (phase === 'question') {
      quizContent = (
        <QuizQuestion
          question={quizQuestions[qIndex]}
          questionNumber={qIndex + 1}
          questionTotal={quizQuestions.length}
          onAnswer={answerQuestion}
          lang={lang}
        />
      );
    } else if (phase === 'loading') {
      quizContent = (
        <QuizLoading title={QUIZ_TEXT[lang].loadingTitle} subtitle={QUIZ_TEXT[lang].loadingSubtitle} pct={loadingPct} />
      );
    } else if (phase === 'reveal') {
      quizContent = (
        <QuizReveal
          matchPct={matchPct}
          mushroom={selected}
          confetti={confetti}
          onRetake={retakeTest}
          onClose={closeModal}
          onBackToMushroom={resetQuiz}
          messageIndex={revealMsgIdx}
          lang={lang}
        />
      );
    }
  }

  if (view === 'bookkeeping') {
    return (
      <div className="app-shell">
        <BookkeepingPage onBack={() => setView('gallery')} />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <Header
        query={query}
        onQueryChange={setQuery}
        onFindMushroom={openMatchFlow}
        onOpenFilters={() => setFiltersOpen(true)}
        onLucky={() => setLuckyOpen(true)}
        filtersActive={hideSold}
      />
      <MushroomGrid mushrooms={filtered} soldIds={soldIds} onOpen={openCard} />
      {selected && (
        <DetailModal
          mushroom={selected}
          sold={soldIds.includes(selected.id)}
          phase={phase}
          onClose={closeModal}
          onToggleSold={() => toggleSold(selected.id)}
          onStartTest={startTest}
          quizContent={quizContent}
        />
      )}
      {matchFlow && (
        <MatchFlowModal onClose={closeMatchFlow}>
          {matchFlow === 'picking' && (
            <TraitPicker
              traitGroups={TRAIT_GROUPS}
              selectedTraits={selectedTraits}
              onToggleTrait={toggleTrait}
              onConfirm={confirmTraits}
            />
          )}
          {matchFlow === 'loading' && (
            <QuizLoading
              title={QUIZ_TEXT[uiLang].loadingTitle}
              subtitle={t.matchLoadingSubtitle}
              pct={matchLoadingPct}
            />
          )}
          {matchFlow === 'results' && (
            <MatchResults results={matchResults} selectedTraits={selectedTraits} onSelect={selectFromResults} />
          )}
        </MatchFlowModal>
      )}
      <SettingsButton label={t.settings} onClick={() => setSettingsOpen(true)} />
      {luckyOpen && (
        <LuckyDialog
          pool={luckyPool}
          onClose={() => setLuckyOpen(false)}
          onOpenDetails={(m) => {
            setLuckyOpen(false);
            openCard(m);
          }}
        />
      )}
      {filtersOpen && (
        <FilterDialog
          hideSold={hideSold}
          onHideSoldChange={changeHideSold}
          onClose={() => setFiltersOpen(false)}
        />
      )}
      {settingsOpen && <SettingsDialog onClose={() => setSettingsOpen(false)} onOpenBookkeeping={openBookkeeping} />}
    </div>
  );
}
