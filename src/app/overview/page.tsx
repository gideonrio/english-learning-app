'use client';

import React from 'react';
import { BookOpen, Trophy, Star, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function OverviewPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold mb-4">
            <ArrowLeft size={20} />
            Back to Lessons
          </Link>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2">
            50-Day TamilGlish Course
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Complete daily vocabulary, grammar, and story reading practice
          </p>
        </div>

        {/* Course Structure */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-2xl flex items-center justify-center mb-4">
              <BookOpen size={24} className="text-blue-600" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-900 dark:text-white">Daily Vocabulary</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Learn 5 new words every day - 3 beginner + 2 intermediate level words with Tamil translations
            </p>
            <div className="text-3xl font-black text-blue-600">250+</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Total Words</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-2xl flex items-center justify-center mb-4">
              <Trophy size={24} className="text-purple-600" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-900 dark:text-white">Grammar Topics</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Master essential grammar concepts from basics to advanced level
            </p>
            <div className="text-3xl font-black text-purple-600">50</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Topics Covered</div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-lg">
            <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl flex items-center justify-center mb-4">
              <Star size={24} className="text-emerald-600" />
            </div>
            <h3 className="font-bold text-xl mb-2 text-slate-900 dark:text-white">Story Practice</h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
              Read moral stories in English and Tamil to improve comprehension
            </p>
            <div className="text-3xl font-black text-emerald-600">50</div>
            <div className="text-xs text-slate-500 uppercase tracking-wider">Bilingual Stories</div>
          </div>
        </div>

        {/* Daily Schedule */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-12">
          <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white">📅 Daily Learning Schedule</h2>
          
          <div className="space-y-6">
            {/* Morning Session */}
            <div className="border-l-4 border-blue-600 pl-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 px-3 py-1 rounded-lg font-bold text-sm">
                  8:30 AM - 11:30 AM
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Morning Session</h3>
              </div>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">✓</span>
                  <span><strong>Beginner Vocabulary:</strong> 3 common everyday words with Tamil translations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">✓</span>
                  <span><strong>Intermediate Vocabulary:</strong> 2 advanced words for career growth</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">✓</span>
                  <span><strong>Grammar Lesson:</strong> Daily topic with examples and practice</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-1">✓</span>
                  <span><strong>Audio Pronunciation:</strong> Listen to correct pronunciation</span>
                </li>
              </ul>
            </div>

            {/* Evening Session */}
            <div className="border-l-4 border-purple-600 pl-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 px-3 py-1 rounded-lg font-bold text-sm">
                  6:00 PM - 7:30 PM
                </div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">Evening Session</h3>
              </div>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">✓</span>
                  <span><strong>Story Reading:</strong> Bilingual story in English and Tamil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">✓</span>
                  <span><strong>Moral Lesson:</strong> Life lessons from each story</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">✓</span>
                  <span><strong>Practice Tasks:</strong> Speaking and writing exercises</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 mt-1">✓</span>
                  <span><strong>Daily Summary:</strong> Review and homework assignment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Vocabulary Categories */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-12">
          <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white">📚 Vocabulary Categories</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Greetings', emoji: '👋', count: 20 },
              { name: 'Food & Drink', emoji: '🍽️', count: 25 },
              { name: 'Emotions', emoji: '😊', count: 20 },
              { name: 'Actions', emoji: '🏃', count: 30 },
              { name: 'Places', emoji: '🏠', count: 20 },
              { name: 'People', emoji: '👨‍👩‍👧', count: 15 },
              { name: 'Career', emoji: '💼', count: 25 },
              { name: 'Technology', emoji: '💻', count: 20 },
              { name: 'Health', emoji: '🏥', count: 15 },
              { name: 'Business', emoji: '📊', count: 20 },
              { name: 'Nature', emoji: '🌳', count: 15 },
              { name: 'Education', emoji: '📖', count: 25 }
            ].map((category) => (
              <div key={category.name} className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-4 text-center border border-slate-200 dark:border-slate-700">
                <div className="text-3xl mb-2">{category.emoji}</div>
                <div className="font-bold text-sm text-slate-900 dark:text-white">{category.name}</div>
                <div className="text-xs text-slate-500 mt-1">{category.count} words</div>
              </div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-8 text-white shadow-2xl">
          <h2 className="text-2xl font-black mb-6">🚀 Course Features</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="text-3xl">🎧</div>
              <div>
                <h3 className="font-bold mb-1">Audio Lessons</h3>
                <p className="text-white/80 text-sm">Every lesson includes audio for pronunciation practice with customizable speed (0.5x to 5x)</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="text-3xl">🇮🇳</div>
              <div>
                <h3 className="font-bold mb-1">Tamil Translations</h3>
                <p className="text-white/80 text-sm">All vocabulary and stories in both English and Tamil for better understanding</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="text-3xl">📝</div>
              <div>
                <h3 className="font-bold mb-1">Daily Practice</h3>
                <p className="text-white/80 text-sm">Speaking, writing, and listening exercises to reinforce learning</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="text-3xl">🎯</div>
              <div>
                <h3 className="font-bold mb-1">Progress Tracking</h3>
                <p className="text-white/80 text-sm">Track completed days and monitor your learning journey</p>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-black px-8 py-4 rounded-2xl text-lg shadow-xl shadow-blue-500/20 transition-all hover:scale-105">
                Start Course →
              </button>
            </Link>
            <Link href="/practice">
              <button className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white font-black px-8 py-4 rounded-2xl text-lg shadow-xl transition-all hover:scale-105">
                ✨ Practice Generator
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
