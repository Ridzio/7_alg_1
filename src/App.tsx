/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calculator, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  BookOpen, 
  Star,
  Info,
  Trophy
} from 'lucide-react';
import { InlineMath, BlockMath } from 'react-katex';
import { TASKS, Task } from './constants';

type View = 'menu' | 'trainer' | 'explanation' | 'results';

export default function App() {
  const [view, setView] = useState<View>('menu');
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [attempts, setAttempts] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);

  // Coordinate task state
  const [coordAnswers, setCoordAnswers] = useState({
    p1: '', m1: '',
    p2: '', m2: '',
    p3: '', m3: '',
    p4: '', m4: ''
  });
  const [coordSubmitted, setCoordSubmitted] = useState(false);
  const [coordAttempts, setCoordAttempts] = useState(0);

  const currentTask = TASKS[currentTaskIndex];
  const isLastTask = currentTaskIndex === TASKS.length - 1;

  const handleAnswerChange = (val: string) => {
    setAnswers(prev => ({ ...prev, [currentTask.id]: val }));
  };

  const checkAnswer = () => {
    const userAns = (answers[currentTask.id] || '').replace(/\s/g, '').toLowerCase();
    const correctAns = currentTask.answer.replace(/\s/g, '').toLowerCase();
    const isCorrect = userAns === correctAns;

    if (isCorrect) {
      setSubmitted(prev => ({ ...prev, [currentTask.id]: true }));
    } else {
      const newAttempts = (attempts[currentTask.id] || 0) + 1;
      setAttempts(prev => ({ ...prev, [currentTask.id]: newAttempts }));
      if (newAttempts >= 2) {
        setSubmitted(prev => ({ ...prev, [currentTask.id]: true }));
      }
    }
  };

  const nextTask = () => {
    if (isLastTask) {
      setView('results');
    } else {
      setCurrentTaskIndex(prev => prev + 1);
      setShowExplanation(false);
    }
  };

  const prevTask = () => {
    if (currentTaskIndex > 0) {
      setCurrentTaskIndex(prev => prev - 1);
      setShowExplanation(false);
    }
  };

  const score = useMemo(() => {
    return TASKS.reduce((acc, task) => {
      const userAns = (answers[task.id] || '').replace(/\s/g, '').toLowerCase();
      const correctAns = task.answer.replace(/\s/g, '').toLowerCase();
      return acc + (userAns === correctAns ? 1 : 0);
    }, 0);
  }, [answers]);

  const resetTrainer = () => {
    setAnswers({});
    setSubmitted({});
    setAttempts({});
    setCurrentTaskIndex(0);
    setView('menu');
    setCoordAnswers({
      p1: '', m1: '', p2: '', m2: '', p3: '', m3: '', p4: '', m4: ''
    });
    setCoordSubmitted(false);
    setCoordAttempts(0);
  };

  const renderMenu = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-8 py-12 px-4"
    >
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-indigo-100 text-indigo-600 rounded-2xl mb-4">
          <Calculator size={40} />
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Алгебра 7 класс</h1>
        <p className="text-zinc-500 text-lg">Интерактивный тренажёр для подготовки и повторения</p>
      </div>

      <div className="grid gap-4">
        <button 
          onClick={() => setView('trainer')}
          className="group flex items-center justify-between p-6 bg-white border border-zinc-200 rounded-2xl hover:border-indigo-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:bg-emerald-100 transition-colors">
              <Trophy size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Основной тренажёр</h3>
              <p className="text-zinc-500 text-sm">Уравнения, степени, многочлены ({TASKS.length} заданий)</p>
            </div>
          </div>
          <ChevronRight className="text-zinc-400 group-hover:text-indigo-500 transition-colors" />
        </button>

        <button 
          onClick={() => setView('explanation')}
          className="group flex items-center justify-between p-6 bg-white border border-zinc-200 rounded-2xl hover:border-indigo-500 hover:shadow-md transition-all text-left"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-100 transition-colors">
              <BookOpen size={24} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Разбор темы: Промежутки</h3>
              <p className="text-zinc-500 text-sm">Координатная прямая и модули</p>
            </div>
          </div>
          <ChevronRight className="text-zinc-400 group-hover:text-indigo-500 transition-colors" />
        </button>
      </div>
    </motion.div>
  );

  const renderTrainer = () => {
    const userAns = (answers[currentTask.id] || '').replace(/\s/g, '').toLowerCase();
    const correctAns = currentTask.answer.replace(/\s/g, '').toLowerCase();
    const isCorrect = userAns === correctAns;
    const isSub = submitted[currentTask.id];
    const currentAttempts = attempts[currentTask.id] || 0;
    const hasFailedOnce = currentAttempts === 1 && !isSub;

    return (
      <div className="max-w-3xl mx-auto py-12 px-4 h-full flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <button onClick={() => setView('menu')} className="text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors">
            <ChevronLeft size={20} /> Назад в меню
          </button>
          <div className="text-sm font-medium text-zinc-400">
            Задание {currentTaskIndex + 1} из {TASKS.length}
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center space-y-12">
          <div className="text-center space-y-2">
            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-wider rounded-full mb-2">
              {currentTask.category}
            </span>
            {currentTask.isAdvanced && (
              <div className="flex items-center justify-center gap-1 text-amber-500 font-bold text-sm">
                <Star size={16} fill="currentColor" /> Повышенная сложность
              </div>
            )}
            <h2 className="text-2xl font-medium text-zinc-600">Решите задание:</h2>
          </div>

          <div className="text-5xl font-bold text-zinc-900 py-8">
            <BlockMath math={currentTask.question} />
          </div>

          <div className="w-full max-w-md space-y-6">
            <div className="relative">
              <input 
                type="text"
                value={answers[currentTask.id] || ''}
                onChange={(e) => handleAnswerChange(e.target.value)}
                disabled={isSub}
                placeholder="Введите ответ..."
                className={`w-full text-2xl font-mono text-center py-4 bg-white border-2 rounded-2xl outline-none transition-all ${
                  isSub 
                    ? isCorrect ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50'
                    : hasFailedOnce ? 'border-amber-400 bg-amber-50' : 'border-zinc-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10'
                }`}
              />
              {isSub && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  {isCorrect ? <CheckCircle2 className="text-emerald-500" size={32} /> : <XCircle className="text-rose-500" size={32} />}
                </div>
              )}
            </div>

            {hasFailedOnce && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-amber-600 font-medium text-sm bg-amber-50 py-2 rounded-xl border border-amber-100"
              >
                Неверно. Попробуйте ещё раз! (Осталась 1 попытка)
              </motion.div>
            )}

            {isSub && !isCorrect && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-rose-600 font-medium text-sm bg-rose-50 py-3 rounded-xl border border-rose-100"
              >
                Попытки закончились. Правильный ответ: <span className="font-bold font-mono">{currentTask.answer}</span>
              </motion.div>
            )}

            <div className="flex gap-3">
              {!isSub ? (
                <button 
                  onClick={checkAnswer}
                  disabled={!answers[currentTask.id]}
                  className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-600/20"
                >
                  {hasFailedOnce ? 'Попробовать снова' : 'Проверить'}
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => setShowExplanation(!showExplanation)}
                    className="flex-1 bg-zinc-100 text-zinc-600 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
                  >
                    <Info size={20} /> {showExplanation ? 'Скрыть разбор' : 'Разбор'}
                  </button>
                  <button 
                    onClick={nextTask}
                    className="flex-1 bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2"
                  >
                    {isLastTask ? 'Результаты' : 'Далее'} <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>
          </div>

          <AnimatePresence>
            {showExplanation && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="w-full max-w-md bg-indigo-50 border border-indigo-100 rounded-2xl p-6 overflow-hidden"
              >
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                  <BookOpen size={18} /> Объяснение:
                </h4>
                <div className="text-indigo-800 leading-relaxed">
                  {currentTask.explanation ? (
                    <InlineMath math={currentTask.explanation} />
                  ) : (
                    'Правильный ответ: ' + currentTask.answer
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-auto pt-8 flex justify-center gap-2">
          {TASKS.map((_, idx) => (
            <div 
              key={idx}
              className={`h-1.5 rounded-full transition-all ${
                idx === currentTaskIndex ? 'w-8 bg-indigo-600' : 
                submitted[TASKS[idx].id] ? 'w-4 bg-emerald-400' : 'w-4 bg-zinc-200'
              }`}
            />
          ))}
        </div>
      </div>
    );
  };

  const renderExplanation = () => {
    const isP1Correct = coordAnswers.p1 === '-14';
    const isM1Correct = coordAnswers.m1 === '-6';
    const isP2Correct = coordAnswers.p2 === '-8';
    const isM2Correct = coordAnswers.m2 === '0';
    const isP3Correct = coordAnswers.p3 === '4';
    const isM3Correct = coordAnswers.m3 === '-4';
    const isP4Correct = coordAnswers.p4 === '10';
    const isM4Correct = coordAnswers.m4 === '2';

    const allCorrect = isP1Correct && isM1Correct && isP2Correct && isM2Correct && isP3Correct && isM3Correct && isP4Correct && isM4Correct;

    const checkCoord = () => {
      if (allCorrect) {
        setCoordSubmitted(true);
      } else {
        const nextAttempts = coordAttempts + 1;
        setCoordAttempts(nextAttempts);
        if (nextAttempts >= 2) {
          setCoordSubmitted(true);
        }
      }
    };

    return (
      <div className="max-w-4xl mx-auto py-12 px-4 space-y-12">
        <button onClick={() => setView('menu')} className="text-zinc-500 hover:text-zinc-900 flex items-center gap-1 transition-colors">
          <ChevronLeft size={20} /> Назад в меню
        </button>

        <section className="space-y-6">
          <h1 className="text-3xl font-bold text-zinc-900">Разбор темы: Координатная прямая и промежутки</h1>
          
          <div className="glass-card p-8 space-y-6">
            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded-r-lg">
              <h3 className="font-bold text-indigo-900 mb-2">Условие задачи:</h3>
              <p className="text-indigo-800 italic">
                Дана точка <InlineMath math="K(-2)" />. Найди координаты точек <InlineMath math="P" /> и <InlineMath math="M" />, таких, что <InlineMath math="PM = 8" /> и <InlineMath math="KP = 3KM" />.
              </p>
            </div>

            <div className="space-y-4 text-zinc-700 leading-relaxed">
              <p>
                Пусть координата точки <InlineMath math="P" /> — число <InlineMath math="x" />, тогда координата точки <InlineMath math="M" /> — число <InlineMath math="x+8" /> или число <InlineMath math="x-8" />, так как <InlineMath math="PM = 8" />.
              </p>
              <p>
                Из условия известно, что <InlineMath math="KP = 3KM" />, следовательно:
                <BlockMath math="| -2 - x | = 3 \cdot | -2 - M |" />
              </p>
              <p>
                Выражения под знаком модуля могут быть или оба отрицательны, или оба положительны, или с разными знаками. Отсюда получим уравнения:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <h4 className="font-bold text-sm text-zinc-500 uppercase mb-2">Одинаковые знаки</h4>
                  <InlineMath math="-2-x = 3(-2-M)" />
                </div>
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200">
                  <h4 className="font-bold text-sm text-zinc-500 uppercase mb-2">Разные знаки</h4>
                  <InlineMath math="-(-2-x) = 3(-2-M)" />
                </div>
              </div>
              <p>
                Решив эти уравнения для обоих случаев <InlineMath math="M = x+8" /> и <InlineMath math="M = x-8" />, мы получим 4 пары координат.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-zinc-900">Практическое задание</h2>
          <p className="text-zinc-500">Введите найденные координаты (расположите ответы в порядке возрастания координат точек P):</p>
          
          <div className="glass-card p-8 space-y-8">
            {[1, 2, 3, 4].map((num) => (
              <div key={num} className="flex flex-wrap items-center gap-4 text-xl">
                <span className="text-zinc-400 font-mono">{num}.</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-indigo-600">P(</span>
                  <input 
                    type="text" 
                    value={coordAnswers[`p${num}` as keyof typeof coordAnswers]}
                    onChange={(e) => setCoordAnswers(prev => ({ ...prev, [`p${num}`]: e.target.value }))}
                    disabled={coordSubmitted}
                    className={`w-20 text-center border-b-2 outline-none transition-all ${
                      coordSubmitted 
                        ? (num === 1 && isP1Correct) || (num === 2 && isP2Correct) || (num === 3 && isP3Correct) || (num === 4 && isP4Correct)
                          ? 'border-emerald-500 text-emerald-600' : 'border-rose-500 text-rose-600'
                        : 'border-zinc-300 focus:border-indigo-500'
                    }`}
                  />
                  <span className="font-bold text-indigo-600">)</span>
                </div>
                <span className="text-zinc-400">и</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-600">M(</span>
                  <input 
                    type="text" 
                    value={coordAnswers[`m${num}` as keyof typeof coordAnswers]}
                    onChange={(e) => setCoordAnswers(prev => ({ ...prev, [`m${num}`]: e.target.value }))}
                    disabled={coordSubmitted}
                    className={`w-20 text-center border-b-2 outline-none transition-all ${
                      coordSubmitted 
                        ? (num === 1 && isM1Correct) || (num === 2 && isM2Correct) || (num === 3 && isM3Correct) || (num === 4 && isM4Correct)
                          ? 'border-emerald-500 text-emerald-600' : 'border-rose-500 text-rose-600'
                        : 'border-zinc-300 focus:border-indigo-500'
                    }`}
                  />
                  <span className="font-bold text-emerald-600">)</span>
                </div>
                {coordSubmitted && (
                  <div className="ml-auto">
                    {((num === 1 && isP1Correct && isM1Correct) || 
                      (num === 2 && isP2Correct && isM2Correct) || 
                      (num === 3 && isP3Correct && isM3Correct) || 
                      (num === 4 && isP4Correct && isM4Correct)) 
                      ? <CheckCircle2 className="text-emerald-500" /> 
                      : <XCircle className="text-rose-500" />
                    }
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 space-y-4">
              {coordAttempts === 1 && !coordSubmitted && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center text-amber-600 font-medium text-sm bg-amber-50 py-2 rounded-xl border border-amber-100"
                >
                  Некоторые ответы неверны. Попробуйте ещё раз! (Осталась 1 попытка)
                </motion.div>
              )}

              {coordSubmitted && !allCorrect && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-rose-50 border border-rose-100 rounded-2xl p-6 space-y-3"
                >
                  <h4 className="font-bold text-rose-900 flex items-center gap-2">
                    <Info size={18} /> Правильные ответы:
                  </h4>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-rose-800 font-mono text-sm">
                    <div>1. P(-14), M(-6)</div>
                    <div>2. P(-8), M(0)</div>
                    <div>3. P(4), M(-4)</div>
                    <div>4. P(10), M(2)</div>
                  </div>
                </motion.div>
              )}

              {!coordSubmitted ? (
                <button 
                  onClick={checkCoord}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20"
                >
                  {coordAttempts === 1 ? 'Попробовать снова' : 'Проверить ответы'}
                </button>
              ) : (
                <button 
                  onClick={() => {
                    setCoordSubmitted(false);
                    setCoordAnswers({ p1: '', m1: '', p2: '', m2: '', p3: '', m3: '', p4: '', m4: '' });
                  }}
                  className="w-full bg-zinc-100 text-zinc-600 py-4 rounded-2xl font-bold hover:bg-zinc-200 transition-all flex items-center justify-center gap-2"
                >
                  <RotateCcw size={20} /> Попробовать снова
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    );
  };

  const renderResults = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto py-24 px-4 text-center space-y-8"
    >
      <div className="inline-flex items-center justify-center w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full mb-4">
        <Trophy size={48} />
      </div>
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-zinc-900">Тренажёр завершён!</h1>
        <p className="text-zinc-500 text-lg">Вы отлично поработали над своими знаниями.</p>
      </div>

      <div className="bg-white border border-zinc-200 rounded-3xl p-8 shadow-sm">
        <div className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-2">Ваш результат</div>
        <div className="text-6xl font-black text-indigo-600 mb-4">{score} / {TASKS.length}</div>
        <div className="w-full bg-zinc-100 h-4 rounded-full overflow-hidden mb-6">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(score / TASKS.length) * 100}%` }}
            className="h-full bg-indigo-600"
          />
        </div>
        <p className="text-zinc-600">
          {score === TASKS.length ? 'Идеально! Вы настоящий мастер алгебры.' : 
           score > TASKS.length / 2 ? 'Хороший результат! Но есть куда стремиться.' : 
           'Неплохо, но стоит повторить некоторые темы.'}
        </p>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={resetTrainer}
          className="flex-1 bg-zinc-900 text-white py-4 rounded-2xl font-bold hover:bg-zinc-800 transition-all flex items-center justify-center gap-2"
        >
          <RotateCcw size={20} /> Начать заново
        </button>
        <button 
          onClick={() => setView('explanation')}
          className="flex-1 bg-white border border-zinc-200 text-zinc-900 py-4 rounded-2xl font-bold hover:bg-zinc-50 transition-all flex items-center justify-center gap-2"
        >
          <BookOpen size={20} /> Разбор промежутков
        </button>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <AnimatePresence mode="wait">
        {view === 'menu' && renderMenu()}
        {view === 'trainer' && renderTrainer()}
        {view === 'explanation' && renderExplanation()}
        {view === 'results' && renderResults()}
      </AnimatePresence>
    </div>
  );
}
