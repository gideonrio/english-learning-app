
import { DayContent } from "@/utils/whatsapp-parser";

// Daily Vocabulary - Beginner Level (Common everyday words)
const beginnerVocabulary = [
  { word: "Hello", tamil: "வணக்கம்", usage: "Hello! How are you?", category: "Greetings" },
  { word: "Thank you", tamil: "நன்றி", usage: "Thank you for your help!", category: "Greetings" },
  { word: "Water", tamil: "தண்ணீர்", usage: "I need a glass of water.", category: "Food & Drink" },
  { word: "Food", tamil: "உணவு", usage: "The food is delicious.", category: "Food & Drink" },
  { word: "Home", tamil: "வீடு", usage: "I am going home.", category: "Places" },
  { word: "School", tamil: "பள்ளி", usage: "Children go to school.", category: "Places" },
  { word: "Friend", tamil: "நண்பர்", usage: "He is my best friend.", category: "People" },
  { word: "Family", tamil: "குடும்பம்", usage: "I love my family.", category: "People" },
  { word: "Happy", tamil: "மகிழ்ச்சி", usage: "I am very happy today.", category: "Emotions" },
  { word: "Good", tamil: "நல்ல", usage: "This is a good book.", category: "Adjectives" },
  { word: "Big", tamil: "பெரிய", usage: "That is a big house.", category: "Adjectives" },
  { word: "Small", tamil: "சிறிய", usage: "This is a small cat.", category: "Adjectives" },
  { word: "Work", tamil: "வேலை", usage: "I have work to do.", category: "Actions" },
  { word: "Sleep", tamil: "தூங்கு", usage: "I need to sleep now.", category: "Actions" },
  { word: "Eat", tamil: "சாப்பிடு", usage: "Let's eat breakfast.", category: "Actions" },
  { word: "Morning", tamil: "காலை", usage: "Good morning!", category: "Time" },
  { word: "Night", tamil: "இரவு", usage: "Good night!", category: "Time" },
  { word: "Today", tamil: "இன்று", usage: "Today is Monday.", category: "Time" },
  { word: "Tomorrow", tamil: "நாளை", usage: "See you tomorrow!", category: "Time" },
  { word: "Yes", tamil: "ஆம்", usage: "Yes, I agree.", category: "Response" }
];

// Daily Vocabulary - Intermediate Level
const intermediateVocabulary = [
  { word: "Achievement", tamil: "சாதனை", usage: "Her graduation was a great achievement.", category: "Success" },
  { word: "Opportunity", tamil: "வாய்ப்பு", usage: "This is a great opportunity for growth.", category: "Career" },
  { word: "Challenge", tamil: "சவால்", usage: "Every challenge makes us stronger.", category: "Life" },
  { word: "Confidence", tamil: "தன்னம்பிக்கை", usage: "She speaks with confidence.", category: "Personality" },
  { word: "Experience", tamil: "அனுபவம்", usage: "He has 10 years of experience.", category: "Career" },
  { word: "Knowledge", tamil: "அறிவு", usage: "Knowledge is power.", category: "Education" },
  { word: "Responsibility", tamil: "பொறுப்பு", usage: "It is my responsibility to help.", category: "Work" },
  { word: "Environment", tamil: "சூழல்", usage: "We must protect the environment.", category: "Nature" },
  { word: "Technology", tamil: "தொழில்நுட்பம்", usage: "Technology changes our lives.", category: "Modern" },
  { word: "Communication", tamil: "தொடர்பு", usage: "Good communication is essential.", category: "Skills" },
  { word: "Develop", tamil: "மேம்படுத்து", usage: "We need to develop new skills.", category: "Growth" },
  { word: "Improve", tamil: "முன்னேற்று", usage: "Practice will improve your English.", category: "Progress" },
  { word: "Important", tamil: "முக்கியமான", usage: "This is an important meeting.", category: "Priority" },
  { word: "Necessary", tamil: "அவசியமான", usage: "Sleep is necessary for health.", category: "Need" },
  { word: "Beneficial", tamil: "நன்மை பயக்கும்", usage: "Exercise is beneficial for everyone.", category: "Health" },
  { word: "Establish", tamil: "நிறுவு", usage: "They want to establish a new company.", category: "Business" },
  { word: "Maintain", tamil: "பராமரி", usage: "We must maintain good relationships.", category: "Relations" },
  { word: "Consider", tamil: "பரிசீலி", usage: "Please consider my suggestion.", category: "Thinking" },
  { word: "Decide", tamil: "முடிவு செய்", usage: "I need to decide soon.", category: "Choice" },
  { word: "Achieve", tamil: "அடை", usage: "You can achieve your dreams.", category: "Success" }
];

// Story Reading Practice (Bilingual)
const stories = [
  {
    title: "The Kind Farmer",
    titleTamil: "நல்ல விவசாயி",
    english: "Once upon a time, there was a kind farmer. He worked very hard every day. One day, he found a small bird with a broken wing. He took the bird home and helped it. After a few days, the bird flew away. The farmer was happy to help.",
    tamil: "ஒரு காலத்தில், ஒரு நல்ல விவசாயி இருந்தார். அவர் ஒவ்வொரு நாளும் மிகவும் கடினமாக உழைத்தார். ஒரு நாள், அவர் உடைந்த இறக்கையுடன் ஒரு சிறிய பறவையைக் கண்டார். அவர் பறவையை வீட்டிற்கு அழைத்து வந்து அதற்கு உதவினார். சில நாட்களுக்குப் பிறகு, பறவை பறந்து சென்றது. விவசாயி உதவியதில் மகிழ்ச்சி அடைந்தார்.",
    moral: "Kindness always comes back to us.",
    moralTamil: "நன்மை எப்போதும் நமக்கு திரும்பி வரும்."
  },
  {
    title: "The Clever Student",
    titleTamil: "புத்திசாலி மாணவன்",
    english: "Ram was a clever student. He loved to learn new things. His teacher gave him a difficult problem. Ram thought carefully and found a smart solution. His teacher was very proud of him. Ram learned that thinking carefully helps us solve problems.",
    tamil: "ராம் ஒரு புத்திசாலி மாணவன். அவர் புதிய விஷயங்களைக் கற்க விரும்பினார். அவரது ஆசிரியர் அவருக்கு ஒரு கடினமான சிக்கலைக் கொடுத்தார். ராம் கவனமாக சிந்தித்து புத்திசாலித்தனமான தீர்வைக் கண்டார். அவரது ஆசிரியர் அவரைப் பற்றி மிகவும் பெருமிதம் அடைந்தார். கவனமாக சிந்திப்பது சிக்கல்களைத் தீர்க்க உதவுகிறது என்பதை ராம் கற்றுக்கொண்டார்.",
    moral: "Careful thinking solves difficult problems.",
    moralTamil: "கவனமாக சிந்திப்பது கடினமான சிக்கல்களை தீர்க்கிறது."
  },
  {
    title: "The Honest Boy",
    titleTamil: "நேர்மையான சிறுவன்",
    english: "Kumar found a wallet on the street. Inside were money and important cards. He could have kept it, but he knew it was wrong. Kumar gave the wallet to the police. The owner thanked him with tears of joy. Kumar felt proud of doing the right thing.",
    tamil: "குமார் தெருவில் ஒரு பணப்பையைக் கண்டார். உள்ளே பணமும் முக்கியமான அட்டைகளும் இருந்தன. அவர் அதை வைத்திருந்திருக்கலாம், ஆனால் அது தவறு என்று அவருக்குத் தெரியும். குமார் பணப்பையை போலீசாரிடம் கொடுத்தார். உரிமையாளர் மகிழ்ச்சி கண்ணீருடன் அவருக்கு நன்றி தெரிவித்தார். குமார் சரியான காரியத்தைச் செய்ததில் பெருமை அடைந்தார்.",
    moral: "Honesty is the best policy.",
    moralTamil: "நேர்மை சிறந்த கொள்கை."
  },
  {
    title: "The Power of Practice",
    titleTamil: "பயிற்சியின் சக்தி",
    english: "Priya wanted to speak English fluently. At first, she made many mistakes. She felt nervous. But she practiced every day. She spoke with friends, watched movies, and read books. After six months, her English improved greatly. Now she speaks with confidence.",
    tamil: "பிரியா சரளமாக ஆங்கிலம் பேச விரும்பினார். முதலில், அவர் பல தவறுகள் செய்தார். அவர் பதட்டமாக உணர்ந்தார். ஆனால் அவர் ஒவ்வொரு நாளும் பயிற்சி செய்தார். அவர் நண்பர்களுடன் பேசினார், திரைப்படங்களைப் பார்த்தார், புத்தகங்களைப் படித்தார். ஆறு மாதங்களுக்குப் பிறகு, அவரது ஆங்கிலம் பெரிதும் மேம்பட்டது. இப்போது அவர் நம்பிக்கையுடன் பேசுகிறார்.",
    moral: "Practice makes perfect.",
    moralTamil: "பயிற்சி சிறந்ததை உருவாக்குகிறது."
  },
  {
    title: "The Dream Job",
    titleTamil: "கனவு வேலை",
    english: "Suresh dreamed of becoming a software engineer. He studied hard and learned programming. He faced many rejections at first. But he never gave up. Finally, a big company hired him. His hard work paid off. Today, he helps others achieve their dreams too.",
    tamil: "சுரேஷ் ஒரு மென்பொருள் பொறியாளராக வேண்டும் என்று கனவு கண்டார். அவர் கடினமாகப் படித்து நிரலாக்கத்தைக் கற்றுக்கொண்டார். முதலில் அவர் பல நிராகரிப்புகளை எதிர்கொண்டார். ஆனால் அவர் ஒருபோதும் கைவிடவில்லை. இறுதியாக, ஒரு பெரிய நிறுவனம் அவரை வேலைக்கு அமர்த்தியது. அவரது கடின உழைப்பு பலன் அளித்தது. இன்று, அவர் மற்றவர்களும் தங்கள் கனவுகளை அடைய உதவுகிறார்.",
    moral: "Hard work and patience lead to success.",
    moralTamil: "கடின உழைப்பும் பொறுமையும் வெற்றிக்கு வழிவகுக்கும்."
  }
];

export const generateMockData = (): DayContent[] => {
  const days: DayContent[] = [];
  const topics = [
    "Parts of Speech", "Present Tense", "Past Tense", "Future Tense", 
    "Passive Voice", "Conditionals", "Prepositions", "Direct & Indirect Speech",
    "Relative Clauses", "Modal Verbs", "Articles", "Pronouns", 
    "Gerunds and Infinitives", "Adjectives and Adverbs", "Sentence Structure",
    "Common Phrasal Verbs", "Idiomatic Expressions", "Reporting Verbs",
    "Collocations", "Question Tags", "Reported Speech: Questions",
    "Wishes and Regrets", "Causative Verbs", "Quantifiers",
    "Determiners", "Transitive and Intransitive Verbs", "Finite and Non-finite Verbs",
    "Compound Sentences", "Complex Sentences", "Punctuation Rules",
    "Capitalization", "Numerical Expressions", "Narrative Writing",
    "Formal Letter Writing", "Informal Email Writing", "Essay Writing: Argumentative",
    "Public Speaking: Persuasive", "Active Listening", "Debate Skills",
    "Vocabulary: Technology", "Vocabulary: Environment", "Vocabulary: Health",
    "Vocabulary: Business", "Review: Day 1-10", "Review: Day 11-20",
    "Review: Day 21-30", "Review: Day 31-40", "Advanced Idioms", 
    "Final Speaking Test Prep", "Conclusion and Course Wrap-up"
  ];

  for (let i = 1; i <= 50; i++) {
    const topic = topics[(i - 1) % topics.length];
    const dateOfLesson = new Date(2025, 11, 18 + i);
    const formattedDate = `${dateOfLesson.getDate()}/${dateOfLesson.getMonth() + 1}/${dateOfLesson.getFullYear()}`;
    
    // Select vocabularies for the day
    const beginnerWordIndex = (i - 1) % beginnerVocabulary.length;
    const intermediateWordIndex = (i - 1) % intermediateVocabulary.length;
    const beginnerWords = [
      beginnerVocabulary[beginnerWordIndex],
      beginnerVocabulary[(beginnerWordIndex + 1) % beginnerVocabulary.length],
      beginnerVocabulary[(beginnerWordIndex + 2) % beginnerVocabulary.length]
    ];
    const intermediateWords = [
      intermediateVocabulary[intermediateWordIndex],
      intermediateVocabulary[(intermediateWordIndex + 1) % intermediateVocabulary.length]
    ];
    
    // Select story for the day
    const story = stories[(i - 1) % stories.length];
    
    const items = [
      {
        id: `msg-${i}-0`,
        date: formattedDate,
        time: "08:30 am",
        sender: "JD Teacher",
        content: `📚 *DAY ${i} - DAILY LEARNING SCHEDULE*\n\n🌅 Morning Session:\n✅ Beginner Vocabulary (3 words)\n✅ Intermediate Vocabulary (2 words)\n\n📖 Evening Session:\n✅ Story Reading Practice (Tamil + English)\n\n🎯 Grammar Topic: ${topic}\n\nLet's start your learning journey! 🚀`,
        type: "text" as const
      },
      {
        id: `msg-${i}-1`,
        date: formattedDate,
        time: "09:00 am",
        sender: "JD Teacher",
        content: `🔰 *BEGINNER VOCABULARY - Day ${i}*\n\n━━━━━━━━━━━━━━━━━━━━\n\n📌 Word 1: *${beginnerWords[0].word}*\nதமிழ்: ${beginnerWords[0].tamil}\nCategory: ${beginnerWords[0].category}\nExample: "${beginnerWords[0].usage}"\n\n📌 Word 2: *${beginnerWords[1].word}*\nதமிழ்: ${beginnerWords[1].tamil}\nCategory: ${beginnerWords[1].category}\nExample: "${beginnerWords[1].usage}"\n\n📌 Word 3: *${beginnerWords[2].word}*\nதமிழ்: ${beginnerWords[2].tamil}\nCategory: ${beginnerWords[2].category}\nExample: "${beginnerWords[2].usage}"\n\n━━━━━━━━━━━━━━━━━━━━\n\n💡 Practice Task: Make 3 sentences using these words today!`,
        type: "text" as const
      },
      {
        id: `msg-${i}-2`,
        date: formattedDate,
        time: "09:15 am",
        sender: "JD Teacher",
        content: `<attached: beginner_vocab_${i}.opus>`,
        type: "audio" as const,
        fileName: `beginner_vocab_${i}.opus`
      },
      {
        id: `msg-${i}-3`,
        date: formattedDate,
        time: "10:00 am",
        sender: "JD Teacher",
        content: `🎓 *INTERMEDIATE VOCABULARY - Day ${i}*\n\n━━━━━━━━━━━━━━━━━━━━\n\n📌 Word 1: *${intermediateWords[0].word}*\nதமிழ்: ${intermediateWords[0].tamil}\nCategory: ${intermediateWords[0].category}\nExample: "${intermediateWords[0].usage}"\n\n📌 Word 2: *${intermediateWords[1].word}*\nதமிழ்: ${intermediateWords[1].tamil}\nCategory: ${intermediateWords[1].category}\nExample: "${intermediateWords[1].usage}"\n\n━━━━━━━━━━━━━━━━━━━━\n\n💡 Advanced Task: Use these words in a paragraph about your daily life!`,
        type: "text" as const
      },
      {
        id: `msg-${i}-4`,
        date: formattedDate,
        time: "10:15 am",
        sender: "JD Teacher",
        content: `<attached: intermediate_vocab_${i}.opus>`,
        type: "audio" as const,
        fileName: `intermediate_vocab_${i}.opus`
      },
      {
        id: `msg-${i}-5`,
        date: formattedDate,
        time: "11:00 am",
        sender: "JD Teacher",
        content: `*Day ${i}*\n\n🚀 Grammar Topic: ${topic}\n\nGood morning students! Today we are discussing "${topic}". It is one of the most important concepts for intermediate learners.\n\n📖 Key Points:\n1. Always watch for context\n2. Practice using this in sentences\n3. Note the pronunciation carefully\n\nCheck this resource: https://www.oxfordlearnersdictionaries.com/definition/english/${topic.toLowerCase().replace(' ', '-')}`,
        type: "text" as const
      },
      {
        id: `msg-${i}-6`,
        date: formattedDate,
        time: "11:05 am",
        sender: "JD Teacher",
        content: `<attached: class_audio_${i}.opus>`,
        type: "audio" as const,
        fileName: `class_audio_${i}.opus`
      },
      {
        id: `msg-${i}-7`,
        date: formattedDate,
        time: "11:20 am",
        sender: "JD Teacher",
        content: `<attached: grammar_chart_${i}.jpg>`,
        type: "image" as const,
        fileName: `grammar_chart_${i}.jpg`
      },
      {
        id: `msg-${i}-8`,
        date: formattedDate,
        time: "06:00 pm",
        sender: "JD Teacher",
        content: `📖 *STORY READING PRACTICE - Day ${i}*\n\n━━━━━━━━━━━━━━━━━━━━\n\n📚 Title: *${story.title}*\nதலைப்பு: *${story.titleTamil}*\n\n━━━━━━━━━━━━━━━━━━━━\n\n🇬🇧 *English Version:*\n\n${story.english}\n\n━━━━━━━━━━━━━━━━━━━━\n\n🇮🇳 *Tamil Version (தமிழ் பதிப்பு):*\n\n${story.tamil}\n\n━━━━━━━━━━━━━━━━━━━━\n\n💭 *Moral of the Story:*\nEnglish: ${story.moral}\nTamil: ${story.moralTamil}\n\n━━━━━━━━━━━━━━━━━━━━\n\n📝 Practice Task:\n1. Read the story aloud 3 times\n2. Record yourself reading it\n3. Write a summary in your own words\n4. Share what you learned from this story`,
        type: "text" as const
      },
      {
        id: `msg-${i}-9`,
        date: formattedDate,
        time: "06:10 pm",
        sender: "JD Teacher",
        content: `<attached: story_reading_${i}.opus>`,
        type: "audio" as const,
        fileName: `story_reading_${i}.opus`
      },
      {
        id: `msg-${i}-10`,
        date: formattedDate,
        time: "07:00 pm",
        sender: "JD Teacher",
        content: `✅ *DAY ${i} SUMMARY*\n\n━━━━━━━━━━━━━━━━━━━━\n\nToday you learned:\n\n📚 Vocabulary:\n• ${beginnerWords.length} Beginner words\n• ${intermediateWords.length} Intermediate words\n\n📖 Grammar:\n• Topic: ${topic}\n\n📕 Story:\n• "${story.title}"\n\n━━━━━━━━━━━━━━━━━━━━\n\n🎯 *HOMEWORK:*\n1. Practice all vocabulary words\n2. Create 5 sentences using today's words\n3. Read the story to a family member\n4. Prepare for Day ${i + 1}\n\n💪 Keep practicing! You're doing great! 🌟`,
        type: "text" as const
      },
      {
        id: `msg-${i}-11`,
        date: formattedDate,
        time: "07:30 pm",
        sender: "JD Teacher",
        content: `<attached: homework_day_${i}.pdf>`,
        type: "document" as const,
        fileName: `homework_day_${i}.pdf`
      }
    ];
    
    days.push({
      day: i,
      date: formattedDate,
      items: items
    });
  }
  return days;
};

export const MOCK_DAYS = generateMockData();
