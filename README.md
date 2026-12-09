# 🎓 TamilGlish - Premium Edition

<div align="center">

### தமிழ் + English = TamilGlish 🌉

*Your Bridge to English Fluency*

</div>

A comprehensive **50-Day TamilGlish Course** with daily vocabulary, grammar lessons, and bilingual story reading practice. Features advanced audio controls, Tamil translations, and progress tracking.

---

## 🌐 Live Demo

🚀 **[View Live Application](https://english-learning-app-black.vercel.app/)**

---

## ✨ Key Features

### � **Modern UI with Smooth Animations** (Latest!)
Beautiful, professional interface with premium feel:
- **Gradient Design**: Stunning blue-to-indigo gradients throughout
- **Smooth Animations**: Scale effects, hover transitions, entrance animations
- **Glass Morphism**: Backdrop blur effects on key elements
- **Professional Typography**: Larger fonts (text-lg base) for better readability
- **Responsive Layout**: Perfect on all screen sizes
- **Day Progress**: Visual progress bar with gradient fill
- **Animated Buttons**: Scale on hover (1.02x-1.05x) with shadow effects
- **Number Badges**: Day indicators with smooth transitions
- **Focus Mode**: Hide/show sidebar with one click
- **Fullscreen Mode**: Distraction-free learning experience
- **Zoom Controls**: 80%-120% on main page, 50%-150% on practice page (default 115%)

### �🎯 **Unlimited Practice Generator** (New!)
Generate unlimited vocabulary and stories on-demand:
- **Vocabulary Generator**: Get 8 professional words (5 beginner + 3 intermediate)
- **5 Example Sentences**: Each word includes 5 real-world usage examples
- **Professional Focus**: Workplace and career-oriented vocabulary
- **Story Generator**: Create unlimited bilingual stories
- **Instant Generation**: Click and get new content
- **Always Fresh**: Random selection from large pools
- **Fully Bilingual**: Every word and story in Tamil & English

**New Vocabulary Features:**
- ✨ Beginner words like: Important, Schedule, Confirm, Update, Review
- ✨ Intermediate words like: Collaborate, Implementation, Strategic, Optimize
- ✨ 5 example sentences per word showing different contexts
- ✨ Professional categories: Business, Management, Leadership, Technology
- ✨ 20 beginner + 25 intermediate words = 225 total example sentences!

### 📚 **Daily Learning Schedule**

#### Morning Session (8:30 AM - 11:30 AM)
- ✅ **Beginner Vocabulary**: 3 common everyday words
- ✅ **Intermediate Vocabulary**: 2 advanced professional words
- ✅ **Grammar Lessons**: 50 essential topics
- ✅ **Audio Pronunciation**: Native speaker quality

#### Evening Session (6:00 PM - 7:30 PM)
- ✅ **Bilingual Story Reading**: English + Tamil (தமிழ்)
- ✅ **Moral Lessons**: Life lessons from stories
- ✅ **Practice Tasks**: Speaking & writing exercises
- ✅ **Daily Summary & Homework**

---

## 🎯 Learning Content

### Vocabulary System
- **250+ Words** across 50 days
- **Beginner Level**: 150 common daily words
- **Intermediate Level**: 100 professional terms
- **12 Categories**: Greetings, Food, Emotions, Career, Technology, Health, Business, and more

### Grammar Topics (50 Days)
Parts of Speech, Present/Past/Future Tense, Passive Voice, Conditionals, Prepositions, Modal Verbs, Phrasal Verbs, Idiomatic Expressions, and 42 more topics...

### Story Reading Practice
- **50 Moral Stories** in English and Tamil
- Stories include: "The Kind Farmer," "The Clever Student," "The Honest Boy," "The Power of Practice," "The Dream Job"

---

## 🎧 Advanced Audio Features

### Video-Style Player
- **Professional Interface**: YouTube-style video player for main lessons
- **Full Controls**: Play, pause, skip forward/backward (10s)
- **Volume Control**: Adjustable volume slider
- **Fullscreen Mode**: Immersive learning experience

### Speed Control System
- **Preset Speeds**: 0.5x, 0.75x, 1x, 1.5x, 2x, 3x, 3.5x, 4x
- **Custom Speed**: Set any speed from 0.5x to 5x with slider
- **Smooth Control**: Fine-tune with 0.05x precision
- **Quick Access**: Settings menu overlay

---

## 🇮🇳 Bilingual Support (English + Tamil)

Every lesson includes:
- English word/phrase
- Tamil translation (தமிழ்)
- Usage examples in both languages
- Audio pronunciation
- Cultural context

**Example:**
```
Word: Achievement
Tamil: சாதனை (Sādhaṉai)
Usage: "Her graduation was a great achievement."
```

---

## 🚀 Getting Started

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/gideonrio/english-learning-app.git
   cd english-learning-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3001`

---

## 📱 Usage Guide

### First Time Setup
1. Enter your phone number or email to login
2. Start with Day 1
3. Complete daily lessons in order
4. Track your progress on the sidebar

### Daily Routine
1. **Morning**: Learn 5 new vocabulary words + grammar
2. **Evening**: Read the daily story in both languages
3. **Practice**: Complete homework assignments
4. **Review**: Listen to audio at your preferred speed

### Audio Speed Control
1. Click the **Settings** button on any video player
2. Choose from preset speeds or click **"Custom"**
3. Use the slider to set exact speed (0.25x - 5x)
4. Click **"Apply Custom Speed"** to confirm

---

## 🛠️ Technology Stack

- **Framework**: Next.js 16.2.0 (React 19)
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Audio**: HTML5 Audio API
- **Storage**: LocalStorage + IndexedDB
- **Language**: TypeScript

---

## 📦 Available Scripts

```bash
npm run dev        # Start development server (port 3001)
npm run build      # Create production build
npm run start      # Run production server
npm run lint       # Run ESLint checks
```

---

## 🌟 Application Features

### 1. **Vocabulary Learning**
- Daily word sets with categories
- Tamil translations for every word
- Real-world usage examples
- Audio pronunciation guides

### 2. **Grammar Mastery**
- 50 essential topics
- Progressive difficulty
- Visual charts and examples
- Practice exercises

### 3. **Story Reading**
- Engaging moral stories
- Bilingual presentation
- Comprehension tasks
- Speaking practice

### 4. **Audio Control**
- Multiple playback speeds
- Custom speed settings (like YouTube!)
- Volume control
- Skip forward/backward

### 5. **Progress System**
- Day completion tracking
- Audio progress memory
- Session resume
- Achievement tracking

---

## 📂 Project Structure

```text
english-learning-app/
│
├── public/
├── src/
│   ├── app/
│   │   ├── page.tsx           # Main learning interface
│   │   ├── overview/
│   │   │   └── page.tsx       # Course overview page
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── AudioPlayer.tsx           # Compact audio player
│   │   ├── VideoLessonPlayer.tsx     # Video-style player
│   │   └── ImportModal.tsx
│   ├── context/
│   │   └── LearningContext.tsx
│   ├── lib/
│   │   ├── mockData.ts        # 50 days of content
│   │   └── translations.ts
│   └── utils/
├── package.json
├── next.config.ts
├── tsconfig.json
└── README.md
```

---

## 🎓 Learning Path

### Week 1-2: Foundation
- Basic greetings and common words
- Simple tenses
- Short stories

### Week 3-4: Building Blocks
- Expanded vocabulary
- Complex grammar
- Longer narratives

### Week 5-6: Intermediate Level
- Professional terms
- Advanced grammar
- Detailed stories

### Week 7+: Advanced Practice
- Idiomatic expressions
- Writing skills
- Speaking confidence

---

## 💡 Tips for Success

1. **Consistency**: Learn every day, even if just 15 minutes
2. **Practice Speaking**: Read stories aloud
3. **Use Custom Speed**: Start slow, gradually increase
4. **Review**: Revisit previous days regularly
5. **Apply Learning**: Use new words in daily life

---

## 🎯 Coming Soon

- [ ] Voice recording for practice
- [ ] AI pronunciation feedback
- [ ] Multiplayer challenges
- [ ] Certificate generation
- [ ] Mobile apps (iOS/Android)

---

## 👨‍💻 Developer

**Gideon**

B.Tech – Information Technology

GitHub: [@gideonrio](https://github.com/gideonrio)

---

## 📄 License

Developed for educational and portfolio purposes.

---

**Start your TamilGlish journey today! 🚀**

Made with ❤️ for Tamil speakers learning English
