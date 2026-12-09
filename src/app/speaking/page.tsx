'use client';

import React, { useState } from 'react';
import { Mic, Volume2, ArrowLeft, CheckCircle, Award, Target, MessageCircle, Users } from 'lucide-react';
import Link from 'next/link';

// Speaking Practice Exercises
const speakingExercises = {
  dailyConversations: [
    {
      title: "Office Introduction",
      level: "Beginner",
      scenario: "First day at office",
      dialogue: [
        { english: "Good morning! I'm the new team member.", tamil: "காலை வணக்கம்! நான் புதிய டீம் மெம்பர்." },
        { english: "Nice to meet you. What's your role?", tamil: "சந்தித்ததில் மகிழ்ச்சி. உங்க ரோல் என்ன?" },
        { english: "I'm a software developer. I'll be working on the mobile app.", tamil: "நான் சாஃப்ட்வேர் டெவலப்பர். மொபைல் ஆப்ல வேலை செய்வேன்." },
        { english: "Great! Let me know if you need any help.", tamil: "நல்லது! ஏதாவது உதவி வேணுமா சொல்லுங்க." }
      ],
      tips: [
        "Make eye contact when speaking",
        "Speak clearly and slowly",
        "Use polite greetings",
        "Smile when introducing yourself"
      ]
    },
    {
      title: "Client Meeting",
      level: "Intermediate",
      scenario: "Professional meeting",
      dialogue: [
        { english: "Thank you all for joining this meeting.", tamil: "இந்த மீட்டிங்கில் ஜாயின் ஆனதுக்கு எல்லாருக்கும் நன்றி." },
        { english: "Let me present our project timeline.", tamil: "நம்ம ப்ராஜெக்ட் டைம்லைன பிரசென்ட் பண்றேன்." },
        { english: "We'll complete the first phase by next month.", tamil: "நாம ஃபர்ஸ்ட் பேஸ் அடுத்த மாசம் கம்ப்ளீட் பண்ணிடுவோம்." },
        { english: "Do you have any questions?", tamil: "ஏதாவது கேள்விகள் இருக்கா?" }
      ],
      tips: [
        "Be confident and professional",
        "Use business vocabulary",
        "Listen actively to responses",
        "Maintain professional tone"
      ]
    },
    {
      title: "Phone Call",
      level: "Intermediate",
      scenario: "Business phone conversation",
      dialogue: [
        { english: "Hello, this is Raj calling from TechCorp.", tamil: "ஹலோ, இது டெக்கார்ப்ல இருந்து ராஜ் பேசுறேன்." },
        { english: "I'd like to schedule a meeting with your team.", tamil: "உங்க டீம் கூட ஒரு மீட்டிங் ஷெட்யூல் பண்ண விரும்புறேன்." },
        { english: "When would be convenient for you?", tamil: "உங்களுக்கு எப்போது கன்வீனியன்ட்?" },
        { english: "How about next Tuesday at 2 PM?", tamil: "அடுத்த செவ்வாய் 2 PM எப்படி?" }
      ],
      tips: [
        "Speak clearly on phone",
        "State your purpose early",
        "Be polite and professional",
        "Confirm details at the end"
      ]
    }
  ],
  
  commonPhrases: [
    {
      category: "Greetings",
      phrases: [
        { english: "Good morning!", tamil: "குட் மார்னிங்!", usage: "Before 12 PM" },
        { english: "Good afternoon!", tamil: "குட் ஆஃப்டர்னூன்!", usage: "12 PM - 5 PM" },
        { english: "Good evening!", tamil: "குட் இவினிங்!", usage: "After 5 PM" },
        { english: "How are you doing?", tamil: "எப்படி இருக்கீங்க?", usage: "Casual greeting" },
        { english: "Nice to meet you!", tamil: "சந்தித்ததில் மகிழ்ச்சி!", usage: "First meeting" }
      ]
    },
    {
      category: "At Work",
      phrases: [
        { english: "Could you please help me?", tamil: "ப்ளீஸ் ஹெல்ப் பண்ண முடியுமா?", usage: "Asking for help" },
        { english: "I'll get back to you.", tamil: "நான் உங்களுக்கு பேக் செய்றேன்.", usage: "Promise to respond" },
        { english: "Let me check and confirm.", tamil: "நான் செக் பண்ணி கன்ஃபர்ம் பண்றேன்.", usage: "Need verification" },
        { english: "Thank you for your support.", tamil: "உங்க சப்போர்ட்டுக்கு நன்றி.", usage: "Showing gratitude" },
        { english: "I appreciate your help.", tamil: "உங்க ஹெல்ப் அப்ரீஷியேட் பண்றேன்.", usage: "Appreciation" }
      ]
    },
    {
      category: "Problem Solving",
      phrases: [
        { english: "Let me look into this.", tamil: "நான் இத பாக்குறேன்.", usage: "Investigating issue" },
        { english: "I'll fix this right away.", tamil: "இத ரைட் அவே ஃபிக்ஸ் பண்றேன்.", usage: "Quick action" },
        { english: "We need to find a solution.", tamil: "நாம சொல்யூஷன் ஃபைண்ட் பண்ணணும்.", usage: "Team problem" },
        { english: "What do you suggest?", tamil: "நீங்க என்ன சஜெஸ்ட் பண்றீங்க?", usage: "Seeking advice" },
        { english: "Let's discuss this further.", tamil: "இத மேலும் டிஸ்கஸ் பண்ணலாம்.", usage: "Need more talk" }
      ]
    }
  ],

  pronunciationGuide: [
    {
      word: "Schedule",
      pronunciation: "SKED-yool (US) or SHED-yool (UK)",
      tamil: "ஷெட்யூல்",
      tips: "Americans say SKED, British say SHED",
      examples: ["Check your schedule", "Let's schedule a meeting"]
    },
    {
      word: "Presentation",
      pronunciation: "prez-en-TAY-shun",
      tamil: "பிரசென்டேஷன்",
      tips: "Stress on TAY",
      examples: ["Give a presentation", "Prepare your presentation"]
    },
    {
      word: "Analysis",
      pronunciation: "uh-NAL-ih-sis",
      tamil: "அனாலிசிஸ்",
      tips: "Stress on NAL, not on first syllable",
      examples: ["Data analysis", "Market analysis"]
    },
    {
      word: "Collaborate",
      pronunciation: "kuh-LAB-uh-rayt",
      tamil: "கொலாபரேட்",
      tips: "Stress on LAB",
      examples: ["Let's collaborate", "Team collaboration"]
    },
    {
      word: "Opportunity",
      pronunciation: "op-er-TOO-nih-tee",
      tamil: "ஆப்பர்ச்சூனிட்டி",
      tips: "Stress on TOO",
      examples: ["Great opportunity", "Job opportunity"]
    }
  ]
};

export default function SpeakingPracticePage() {
  const [selectedExercise, setSelectedExercise] = useState<number>(0);
  const [currentDialogue, setCurrentDialogue] = useState<number>(0);
  const [showTamil, setShowTamil] = useState(true);

  const exercise = speakingExercises.dailyConversations[selectedExercise];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-purple-600 hover:text-purple-700 font-bold mb-4">
            <ArrowLeft size={20} />
            Back to Course
          </Link>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2">
            <Mic className="inline-block mr-3 text-purple-500" size={40} />
            Speaking Practice Center
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Practice speaking English fluently with real conversations
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <MessageCircle size={32} className="text-purple-600 mb-4" />
            <h3 className="text-xl font-black mb-2">Real Conversations</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Practice office, meetings, and daily scenarios</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <Volume2 size={32} className="text-pink-600 mb-4" />
            <h3 className="text-xl font-black mb-2">Pronunciation Guide</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Learn correct pronunciation with tips</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <Users size={32} className="text-blue-600 mb-4" />
            <h3 className="text-xl font-black mb-2">Common Phrases</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Essential phrases for work and life</p>
          </div>
        </div>

        {/* Daily Conversations */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-8">
          <h2 className="text-2xl font-black mb-6">📱 Daily Conversation Practice</h2>
          
          {/* Exercise Selector */}
          <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
            {speakingExercises.dailyConversations.map((ex, idx) => (
              <button
                key={idx}
                onClick={() => { setSelectedExercise(idx); setCurrentDialogue(0); }}
                className={`px-4 py-2 rounded-xl font-bold whitespace-nowrap transition-all ${
                  selectedExercise === idx 
                    ? 'bg-purple-600 text-white shadow-lg' 
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>

          {/* Exercise Details */}
          <div className="mb-6 flex items-center gap-4">
            <span className="bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1 rounded-lg text-sm font-bold">
              {exercise.level}
            </span>
            <span className="text-slate-600 dark:text-slate-400 text-sm">
              Scenario: {exercise.scenario}
            </span>
            <button
              onClick={() => setShowTamil(!showTamil)}
              className="ml-auto px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-lg text-sm font-bold"
            >
              {showTamil ? 'Hide Tamil' : 'Show Tamil'}
            </button>
          </div>

          {/* Dialogue */}
          <div className="space-y-4 mb-8">
            {exercise.dialogue.map((line, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  currentDialogue === idx
                    ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                    {idx % 2 === 0 ? 'A' : 'B'}
                  </div>
                  <div className="flex-1">
                    <p className="text-lg font-semibold mb-2">{line.english}</p>
                    {showTamil && (
                      <p className="text-purple-600 dark:text-purple-400">{line.tamil}</p>
                    )}
                  </div>
                  <button
                    onClick={() => setCurrentDialogue(idx)}
                    className="p-2 hover:bg-purple-100 dark:hover:bg-purple-900/30 rounded-lg transition-colors"
                  >
                    <Volume2 size={20} className="text-purple-600" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Speaking Tips */}
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6">
            <h3 className="text-lg font-black mb-4 flex items-center gap-2">
              <Target size={20} className="text-purple-600" />
              Speaking Tips
            </h3>
            <ul className="space-y-2">
              {exercise.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                  <CheckCircle size={16} className="text-purple-600 mt-1 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Common Phrases */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-8">
          <h2 className="text-2xl font-black mb-6">💬 Essential Phrases for Work</h2>
          
          <div className="grid gap-6">
            {speakingExercises.commonPhrases.map((category, catIdx) => (
              <div key={catIdx} className="border-l-4 border-pink-500 pl-6">
                <h3 className="text-xl font-black mb-4 text-pink-600">{category.category}</h3>
                <div className="space-y-3">
                  {category.phrases.map((phrase, phraseIdx) => (
                    <div key={phraseIdx} className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="font-bold text-lg mb-1">{phrase.english}</p>
                          <p className="text-pink-600 dark:text-pink-400 mb-2">{phrase.tamil}</p>
                          <p className="text-sm text-slate-500 italic">Use: {phrase.usage}</p>
                        </div>
                        <button className="p-2 hover:bg-pink-100 dark:hover:bg-pink-900/30 rounded-lg transition-colors flex-shrink-0">
                          <Volume2 size={18} className="text-pink-600" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pronunciation Guide */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
          <h2 className="text-2xl font-black mb-6">🗣️ Pronunciation Guide</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {speakingExercises.pronunciationGuide.map((item, idx) => (
              <div key={idx} className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-black text-blue-600">{item.word}</h3>
                    <p className="text-sm text-slate-500 mt-1">{item.tamil}</p>
                  </div>
                  <button className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                    <Volume2 size={18} />
                  </button>
                </div>
                
                <div className="bg-white dark:bg-slate-800 rounded-lg p-3 mb-3">
                  <p className="text-sm font-mono font-bold text-blue-600">{item.pronunciation}</p>
                </div>
                
                <div className="mb-3">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Tip:</strong> {item.tips}
                  </p>
                </div>
                
                <div className="space-y-1">
                  <p className="text-xs font-bold text-slate-500 uppercase">Examples:</p>
                  {item.examples.map((ex, exIdx) => (
                    <p key={exIdx} className="text-sm text-slate-700 dark:text-slate-300">
                      • {ex}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Practice Challenge */}
        <div className="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl p-8 text-white shadow-2xl">
          <div className="flex items-center gap-4 mb-4">
            <Award size={40} />
            <div>
              <h2 className="text-2xl font-black">Daily Speaking Challenge</h2>
              <p className="text-white/80">Practice 10 minutes daily for fluency!</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mt-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-3xl font-black mb-1">3</p>
              <p className="text-sm text-white/80">Conversations</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-3xl font-black mb-1">15</p>
              <p className="text-sm text-white/80">Common Phrases</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
              <p className="text-3xl font-black mb-1">5</p>
              <p className="text-sm text-white/80">Pronunciation Words</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
