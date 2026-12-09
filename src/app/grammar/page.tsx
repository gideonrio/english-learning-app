'use client';

import React, { useState } from 'react';
import { BookOpen, ArrowLeft, CheckCircle, X as XIcon, Award, Lightbulb } from 'lucide-react';
import Link from 'next/link';

// Grammar Exercises Database
const grammarTopics = [
  {
    id: 1,
    title: "Present Tense",
    level: "Beginner",
    description: "Learn Simple, Continuous, and Perfect Present Tenses",
    rules: [
      "Simple Present: Used for habits, facts, and general truths",
      "Present Continuous: Used for actions happening now",
      "Present Perfect: Used for actions completed in the past with present relevance"
    ],
    examples: [
      { correct: "I work in an office.", tamil: "நான் ஆஃபிஸ்ல வேலை செய்றேன்.", explanation: "Simple Present - habit" },
      { correct: "She is working on a project.", tamil: "அவ ஒரு ப்ராஜெக்ட்ல வேலை செய்துட்டு இருக்கா.", explanation: "Present Continuous - happening now" },
      { correct: "We have completed the task.", tamil: "நாம டாஸ்க் கம்ப்ளீட் பண்ணிட்டோம்.", explanation: "Present Perfect - completed action" }
    ],
    quiz: [
      {
        question: "I _____ to office every day.",
        options: ["go", "going", "gone", "goes"],
        correct: 0,
        explanation: "Simple present for daily habit. Subject 'I' takes 'go'",
        tamil: "நான் தினமும் ஆஃபிஸ் போறேன்."
      },
      {
        question: "She _____ on the phone right now.",
        options: ["talk", "is talking", "talked", "has talked"],
        correct: 1,
        explanation: "Present continuous for action happening now",
        tamil: "அவ இப்போ போன்ல பேசிட்டு இருக்கா."
      },
      {
        question: "They _____ this project already.",
        options: ["finish", "are finishing", "have finished", "finished"],
        correct: 2,
        explanation: "Present perfect with 'already' for completed action",
        tamil: "அவங்க இந்த ப்ராஜெக்ட் ஆல்ரெடி முடிச்சிட்டாங்க."
      }
    ]
  },
  {
    id: 2,
    title: "Articles (a, an, the)",
    level: "Beginner",
    description: "Master the usage of articles in English",
    rules: [
      "Use 'a' before consonant sounds: a book, a car",
      "Use 'an' before vowel sounds: an apple, an hour",
      "Use 'the' for specific things: the manager, the office"
    ],
    examples: [
      { correct: "I need a pen.", tamil: "எனக்கு ஒரு பேனா வேணும்.", explanation: "'a' for any pen (not specific)" },
      { correct: "She is an engineer.", tamil: "அவ ஒரு இன்ஜினியர்.", explanation: "'an' before vowel sound" },
      { correct: "The meeting starts at 2 PM.", tamil: "அந்த மீட்டிங் 2 PM க்கு ஆரம்பிக்கும்.", explanation: "'the' for specific meeting" }
    ],
    quiz: [
      {
        question: "I saw _____ interesting movie yesterday.",
        options: ["a", "an", "the", "no article"],
        correct: 1,
        explanation: "'an' before vowel sound (interesting)",
        tamil: "நான் நேத்து ஒரு இன்ட்ரஸ்டிங் மூவி பாத்தேன்."
      },
      {
        question: "_____ sun rises in the east.",
        options: ["A", "An", "The", "No article"],
        correct: 2,
        explanation: "'The' for unique things (there's only one sun)",
        tamil: "சூரியன் கிழக்கில் உதிக்கிறது."
      }
    ]
  },
  {
    id: 3,
    title: "Modal Verbs",
    level: "Intermediate",
    description: "Learn can, could, should, must, would, may, might",
    rules: [
      "Can/Could: Ability, permission, possibility",
      "Should: Advice, recommendation",
      "Must: Strong obligation or certainty",
      "Would: Polite requests, hypothetical situations",
      "May/Might: Possibility"
    ],
    examples: [
      { correct: "I can speak English.", tamil: "என்னால ஆங்கிலம் பேச முடியும்.", explanation: "Can - ability" },
      { correct: "You should check your email.", tamil: "நீங்க உங்க மெயில் செக் பண்ணனும்.", explanation: "Should - advice" },
      { correct: "We must complete this today.", tamil: "நாம இன்னிக்கே இத முடிக்கணும்.", explanation: "Must - strong obligation" },
      { correct: "Would you help me?", tamil: "நீங்க எனக்கு ஹெல்ப் பண்ணுவீங்களா?", explanation: "Would - polite request" }
    ],
    quiz: [
      {
        question: "I _____ swim when I was young.",
        options: ["can", "could", "must", "should"],
        correct: 1,
        explanation: "'could' for past ability",
        tamil: "நான் சின்ன வயசுல நீந்த முடியும்."
      },
      {
        question: "You _____ wear a helmet while riding.",
        options: ["can", "may", "must", "might"],
        correct: 2,
        explanation: "'must' for strong obligation/safety rule",
        tamil: "நீங்க பைக் ஓட்டும் போது ஹெல்மெட் போடணும்."
      },
      {
        question: "_____ I borrow your pen?",
        options: ["Must", "Should", "Can", "Will"],
        correct: 2,
        explanation: "'Can' for requesting permission",
        tamil: "நான் உங்க பேனா எடுக்கலாமா?"
      }
    ]
  },
  {
    id: 4,
    title: "Prepositions",
    level: "Intermediate",
    description: "Master in, on, at, by, with, from, to",
    rules: [
      "Time: at 5 PM, on Monday, in January",
      "Place: at the office, on the table, in the room",
      "Movement: to office, from home, by bus"
    ],
    examples: [
      { correct: "I work at TechCorp.", tamil: "நான் டெக்கார்ப்ல வேலை செய்றேன்.", explanation: "'at' for specific place/company" },
      { correct: "The meeting is on Friday.", tamil: "மீட்டிங் வெள்ளிக்கிழமை.", explanation: "'on' for days" },
      { correct: "I'll finish this in two hours.", tamil: "நான் இத ரெண்டு மணி நேரத்துல முடிப்பேன்.", explanation: "'in' for time duration" }
    ],
    quiz: [
      {
        question: "The file is _____ the desk.",
        options: ["in", "on", "at", "by"],
        correct: 1,
        explanation: "'on' for surface contact",
        tamil: "ஃபைல் டெஸ்க் மேல இருக்கு."
      },
      {
        question: "I will meet you _____ 3 PM.",
        options: ["in", "on", "at", "by"],
        correct: 2,
        explanation: "'at' for specific time",
        tamil: "நான் உன்னை 3 PM க்கு மீட் பண்றேன்."
      }
    ]
  },
  {
    id: 5,
    title: "Conditionals (If clauses)",
    level: "Advanced",
    description: "Learn Zero, First, Second, and Third Conditionals",
    rules: [
      "Zero Conditional: If + present, present (general truths)",
      "First Conditional: If + present, will + verb (real future possibility)",
      "Second Conditional: If + past, would + verb (unreal/hypothetical present)",
      "Third Conditional: If + past perfect, would have + past participle (unreal past)"
    ],
    examples: [
      { correct: "If you heat water, it boils.", tamil: "தண்ணீர சூடுபடுத்தினா அது கொதிக்கும்.", explanation: "Zero - general truth" },
      { correct: "If it rains, we will cancel the trip.", tamil: "மழை பெஞ்சா நாம ட்ரிப் கேன்சல் பண்ணுவோம்.", explanation: "First - real possibility" },
      { correct: "If I were rich, I would buy a house.", tamil: "நான் பணக்காரனா இருந்தா வீடு வாங்குவேன்.", explanation: "Second - hypothetical" }
    ],
    quiz: [
      {
        question: "If I _____ time, I will help you.",
        options: ["have", "had", "will have", "would have"],
        correct: 0,
        explanation: "First conditional: If + present, will...",
        tamil: "எனக்கு டைம் இருந்தா நான் உனக்கு ஹெல்ப் பண்றேன்."
      },
      {
        question: "If I _____ the CEO, I would change the policy.",
        options: ["am", "was", "were", "will be"],
        correct: 2,
        explanation: "Second conditional: If + were (formal), would...",
        tamil: "நான் CEO ஆ இருந்தா பாலிசி மாத்துவேன்."
      }
    ]
  }
];

export default function GrammarPracticePage() {
  const [selectedTopic, setSelectedTopic] = useState(0);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<Set<number>>(new Set());

  const topic = grammarTopics[selectedTopic];
  const quiz = topic.quiz[currentQuiz];

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === quiz.correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz < topic.quiz.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(new Set(completed).add(selectedTopic));
      alert(`Topic completed! Score: ${score + 1}/${topic.quiz.length}`);
      setCurrentQuiz(0);
      setSelectedAnswer(null);
      setShowResult(false);
      setScore(0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-bold mb-4">
            <ArrowLeft size={20} />
            Back to Course
          </Link>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2">
            <BookOpen className="inline-block mr-3 text-green-500" size={40} />
            Grammar Mastery Center
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Master English grammar with interactive exercises and quizzes
          </p>
        </div>

        {/* Progress */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-black">Your Progress</h2>
            <div className="text-2xl font-black text-green-600">
              {completed.size}/{grammarTopics.length}
            </div>
          </div>
          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${(completed.size / grammarTopics.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Topic Selector */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          {grammarTopics.map((t, idx) => (
            <button
              key={idx}
              onClick={() => { setSelectedTopic(idx); setCurrentQuiz(0); setSelectedAnswer(null); setShowResult(false); setScore(0); }}
              className={`p-4 rounded-2xl font-bold text-sm transition-all relative ${
                selectedTopic === idx
                  ? 'bg-green-600 text-white shadow-xl'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {completed.has(idx) && (
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle size={16} className="text-white" />
                </div>
              )}
              <div className="text-xs opacity-70 mb-1">{t.level}</div>
              <div>{t.title}</div>
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Theory */}
          <div className="space-y-6">
            {/* Topic Info */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1 rounded-lg text-sm font-bold">
                  {topic.level}
                </span>
              </div>
              <h2 className="text-2xl font-black mb-2">{topic.title}</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">{topic.description}</p>

              {/* Rules */}
              <div className="space-y-3 mb-6">
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Lightbulb size={20} className="text-yellow-500" />
                  Grammar Rules
                </h3>
                {topic.rules.map((rule, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-green-50 dark:bg-green-900/20 p-3 rounded-lg">
                    <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-sm">{rule}</span>
                  </div>
                ))}
              </div>

              {/* Examples */}
              <div className="space-y-3">
                <h3 className="font-bold text-lg">Examples</h3>
                {topic.examples.map((example, idx) => (
                  <div key={idx} className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                    <p className="font-semibold mb-1 text-green-600">✓ {example.correct}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{example.tamil}</p>
                    <p className="text-xs text-slate-500 italic">{example.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Quiz */}
          <div className="space-y-6">
            {/* Quiz Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-black">Practice Quiz</h3>
                <span className="text-sm font-bold text-slate-500">
                  Question {currentQuiz + 1}/{topic.quiz.length}
                </span>
              </div>

              {/* Question */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6 mb-6">
                <p className="text-lg font-semibold mb-3">{quiz.question}</p>
                <p className="text-sm text-green-600 dark:text-green-400">{quiz.tamil}</p>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {quiz.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => !showResult && handleAnswer(idx)}
                    disabled={showResult}
                    className={`w-full text-left p-4 rounded-xl font-semibold transition-all ${
                      showResult
                        ? idx === quiz.correct
                          ? 'bg-green-100 dark:bg-green-900/30 border-2 border-green-500 text-green-700 dark:text-green-300'
                          : idx === selectedAnswer
                          ? 'bg-red-100 dark:bg-red-900/30 border-2 border-red-500 text-red-700 dark:text-red-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        : 'bg-slate-100 dark:bg-slate-800 hover:bg-green-50 dark:hover:bg-green-900/20 hover:border-green-500 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showResult && (
                        idx === quiz.correct ? (
                          <CheckCircle size={20} className="text-green-600" />
                        ) : idx === selectedAnswer ? (
                          <XIcon size={20} className="text-red-600" />
                        ) : null
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {/* Explanation */}
              {showResult && (
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-6">
                  <h4 className="font-bold mb-2 flex items-center gap-2">
                    <Lightbulb size={18} className="text-blue-600" />
                    Explanation
                  </h4>
                  <p className="text-sm">{quiz.explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {showResult && (
                <button
                  onClick={nextQuestion}
                  className="w-full bg-green-600 text-white font-bold py-4 rounded-xl hover:bg-green-700 transition-all shadow-lg"
                >
                  {currentQuiz < topic.quiz.length - 1 ? 'Next Question →' : 'Complete Topic ✓'}
                </button>
              )}
            </div>

            {/* Score */}
            <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-6 text-white shadow-2xl">
              <div className="flex items-center gap-4">
                <Award size={40} />
                <div>
                  <p className="text-sm opacity-80">Current Score</p>
                  <p className="text-3xl font-black">{score}/{currentQuiz + (showResult ? 1 : 0)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
