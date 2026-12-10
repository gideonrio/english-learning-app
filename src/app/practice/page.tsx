'use client';

import React, { useState } from 'react';
import { RefreshCw, BookOpen, Zap, ArrowLeft, Volume2, Sparkles } from 'lucide-react';
import Link from 'next/link';

// Vocabulary word pools for random generation
const vocabularyPools = {
  beginner: [
    { 
      word: "Important", 
      tamil: "முக்கியம்", 
      tamilSpoken: "ரொம்ப முக்கியம்",
      category: "Professional", 
      examples: [
        "This meeting is very important for our project.",
        "It's important to arrive on time every day.",
        "She plays an important role in the company.",
        "Important documents should be kept safely.",
        "Time management is an important skill."
      ],
      tamilExamples: [
        "இந்த மீட்டிங் நம்ம ப்ரொஜெக்ட்க்கு ரொம்ப முக்கியம்.",
        "ஒவ்வொரு நாளும் டைம்க்கு வர்றது முக்கியம்.",
        "அவங்க கம்பெனில ரொம்ப முக்கியமான ரோல் பண்றாங்க.",
        "முக்கியமான டாகுமென்ட்ஸ் சேஃப்டா வெச்சுக்கணும்.",
        "டைம் மேனேஜ்மென்ட் ஒரு முக்கியமான ஸ்கில்."
      ]
    },
    { 
      word: "Information", 
      tamil: "தகவல்", 
      tamilSpoken: "விவரம் / இன்ஃபர்மேஷன்",
      category: "Business", 
      examples: [
        "Please send me the information by email.",
        "We need more information before making a decision.",
        "The information you provided was very helpful.",
        "He shared important information about the project.",
        "Access to information is crucial for success."
      ]
    },
    { 
      word: "Available", 
      tamil: "கிடைக்கும்", 
      tamilSpoken: "கிடைக்கும்",
      category: "Professional", 
      examples: [
        "I am available for the meeting tomorrow.",
        "The manager is not available right now.",
        "These products are available in our store.",
        "Is this service available in your area?",
        "She will be available after 3 PM."
      ],
      tamilExamples: [
        "நாளைக்கு மீட்டிங்க்கு நான் அவெய்லபிள் இருக்கேன்.",
        "இப்போ மேனேஜர் அவெய்லபிள் இல்ல.",
        "இந்த ப்ராடக்ட்ஸ் நம்ம ஸ்டோர்ல கிடைக்கும்.",
        "உங்க ஏரியால இந்த சர்வீஸ் கிடைக்குமா?",
        "அவங்க 3 மணிக்கு அப்றம் அவெய்லபிள் இருப்பாங்க."
      ]
    },
    { 
      word: "Schedule", 
      tamil: "அட்டவணை", 
      tamilSpoken: "ஷெட்யூல் / நேரம்",
      category: "Time Management", 
      examples: [
        "Please check your schedule for next week.",
        "The training schedule has been updated.",
        "We need to schedule a meeting with the client.",
        "My schedule is full this afternoon.",
        "Can you schedule an appointment for me?"
      ]
    },
    { 
      word: "Complete", 
      tamil: "முடி", 
      tamilSpoken: "முடிச்சு / கம்ப்ளீட் பண்ணு",
      category: "Work", 
      examples: [
        "Please complete this task by Friday.",
        "I need to complete my report today.",
        "The project is now complete.",
        "He completed his training successfully.",
        "Complete the form and submit it online."
      ],
      tamilExamples: [
        "இந்த வேல வெள்ளிக்கிழமைக்குள்ள முடிச்சுடுங்க.",
        "இன்னிக்கு என் ரிப்போர்ட் முடிக்கணும்.",
        "ப்ரொஜெக்ட் இப்போ கம்ப்ளீட் ஆயிடுச்சு.",
        "அவரு ட்ரெய்னிங் சக்ஸஸ்ஃபுல்லா முடிச்சாரு.",
        "ஃபார்ம் ஃபில் பண்ணி ஆன்லைன்ல சப்மிட் பண்ணுங்க."
      ]
    },
    { 
      word: "Prepare", 
      tamil: "தயார் பண்ணு", 
      tamilSpoken: "ரெடி பண்ணு",
      category: "Professional", 
      examples: [
        "We need to prepare for the presentation.",
        "She is preparing documents for the meeting.",
        "Please prepare a detailed report.",
        "They are preparing for the interview.",
        "Prepare yourself for new challenges."
      ]
    },
    { 
      word: "Understand", 
      tamil: "புரிஞ்சுக்கோ", 
      tamilSpoken: "புரியுதா? / அண்டர்ஸ்டாண்ட் ஆச்சா?",
      category: "Communication", 
      examples: [
        "Do you understand the instructions clearly?",
        "I understand your concern about this issue.",
        "It's important to understand customer needs.",
        "He doesn't understand the new process yet.",
        "Let me know if you don't understand anything."
      ],
      tamilExamples: [
        "இன்ஸ்ட்ரக்ஷன்ஸ் கிளியரா புரியுதா?",
        "இந்த இஷ்யூல உங்க கவலை எனக்கு புரியுது.",
        "கஸ்டமர் வேணும்னு சொல்றத புரிஞ்சுக்கிறது முக்கியம்.",
        "அவருக்கு இன்னும் புது ப்ராஸஸ் புரியல.",
        "ஏதாவது புரியலனா சொல்லுங்க."
      ]
    },
    { 
      word: "Provide", 
      tamil: "கொடு", 
      tamilSpoken: "குடு / தா",
      category: "Service", 
      examples: [
        "We provide excellent customer service.",
        "Can you provide more details about this?",
        "The company provides training to all employees.",
        "Please provide your contact information.",
        "They provide support 24/7."
      ]
    },
    { 
      word: "Support", 
      tamil: "ஆதரவு", 
      tamilSpoken: "சப்போர்ட் / உதவி",
      category: "Professional", 
      examples: [
        "Thank you for your support and cooperation.",
        "The team provides technical support.",
        "We support our employees in their growth.",
        "Customer support is available all day.",
        "I appreciate your support on this project."
      ]
    },
    { 
      word: "Receive", 
      tamil: "வாங்கு", 
      tamilSpoken: "கெட் பண்ணு / வாங்கு",
      category: "Business", 
      examples: [
        "Did you receive my email yesterday?",
        "We will receive the shipment next week.",
        "I received excellent feedback from my manager.",
        "Please confirm when you receive this message.",
        "She received an award for her performance."
      ]
    },
    { 
      word: "Require", 
      tamil: "தேவைப்படு", 
      tamilSpoken: "வேணும் / ரிக்வயர் ஆகுது",
      category: "Professional", 
      examples: [
        "This position requires good communication skills.",
        "The project requires more resources.",
        "Do you require any assistance?",
        "This task requires immediate attention.",
        "We require your approval to proceed."
      ]
    },
    { 
      word: "Confirm", 
      tamil: "உறுதிப்படுத்து", 
      tamilSpoken: "கன்ஃபர்ம் பண்ணு",
      category: "Business", 
      examples: [
        "Please confirm your attendance for the meeting.",
        "I need to confirm the booking details.",
        "Can you confirm the delivery date?",
        "She confirmed the appointment via email.",
        "Confirm your password to continue."
      ]
    },
    { 
      word: "Update", 
      tamil: "அப்டேட் பண்ணு", 
      tamilSpoken: "அப்டேட் பண்ணு",
      category: "Technology", 
      examples: [
        "Please update your profile information.",
        "We need to update the software regularly.",
        "I will update you on the project progress.",
        "The website needs an update.",
        "Keep me updated about any changes."
      ]
    },
    { 
      word: "Review", 
      tamil: "பார்", 
      tamilSpoken: "செக் பண்ணு / ரிவியூ பண்ணு",
      category: "Professional", 
      examples: [
        "Please review the document carefully.",
        "We need to review our strategy.",
        "The manager will review your performance.",
        "Let me review the terms and conditions.",
        "She received a positive review from clients."
      ]
    },
    { 
      word: "Process", 
      tamil: "செய்முறை", 
      tamilSpoken: "பிராசஸ் / வழி",
      category: "Business", 
      examples: [
        "The application process is very simple.",
        "We are processing your request now.",
        "Understanding the process is important.",
        "The payment process takes 3-5 days.",
        "Please follow the standard process."
      ]
    },
    { 
      word: "Improve", 
      tamil: "மெச்சம் படுத்து", 
      tamilSpoken: "நல்லாக்கு / இம்ப்ரூவ் பண்ணு",
      category: "Development", 
      examples: [
        "We need to improve our communication.",
        "This training will improve your skills.",
        "Sales have improved this quarter.",
        "He is working to improve his English.",
        "How can we improve customer satisfaction?"
      ]
    },
    { 
      word: "Organize", 
      tamil: "ஒழுங்கு பண்ணு", 
      tamilSpoken: "அரேஞ்ச் பண்ணு",
      category: "Professional", 
      examples: [
        "I need to organize my desk better.",
        "She organized the entire event successfully.",
        "We should organize a team meeting.",
        "Learn to organize your time effectively.",
        "The files are well organized."
      ]
    },
    { 
      word: "Experience", 
      tamil: "அனுபவம்", 
      tamilSpoken: "எக்ஸ்பீரியன்ஸ்",
      category: "Career", 
      examples: [
        "He has 5 years of experience in IT.",
        "Experience is more valuable than qualifications.",
        "Share your experience with the team.",
        "This job requires relevant experience.",
        "I gained valuable experience from this project."
      ]
    },
    { 
      word: "Solution", 
      tamil: "தீர்வு", 
      tamilSpoken: "சொல்யூஷன் / தீர்வு",
      category: "Problem-Solving", 
      examples: [
        "We found a solution to the problem.",
        "What is your solution for this issue?",
        "The team proposed an innovative solution.",
        "Every problem has a solution.",
        "Let's work together to find a solution."
      ]
    },
    { 
      word: "Quality", 
      tamil: "தரம்", 
      tamilSpoken: "குவாலிட்டி / தரம்",
      category: "Professional", 
      examples: [
        "We deliver high-quality products.",
        "Quality is more important than quantity.",
        "The quality of work has improved.",
        "Maintaining quality is our priority.",
        "This product is known for its quality."
      ]
    }
  ],
  intermediate: [
    { 
      word: "Collaborate", 
      tamil: "ஒத்துழை", 
      tamilSpoken: "சேர்ந்து வேலை செய்",
      category: "Teamwork", 
      examples: [
        "We need to collaborate effectively with other departments.",
        "Teams that collaborate well achieve better results.",
        "Let's collaborate on this project together.",
        "Modern technology helps us collaborate remotely.",
        "Learning to collaborate is essential for success."
      ],
      tamilExamples: [
        "நாம மற்ற டிபார்ட்மென்ட்ல இருக்கிறவங்களோட ஒத்துழைக்கணும்.",
        "நல்லா ஒத்துழைக்கிற டீம் நல்ல ரிசல்ட் அடையும்.",
        "இந்த ப்ரொஜெக்ட்ல நாம சேர்ந்து வேலை செய்வோம்.",
        "மாடர்ன் டெக்னாலஜி ரிமோட்ல ஒத்துழைக்க உதவுது.",
        "ஒத்துழைக்க கத்துக்கிறது சக்ஸஸ்க்கு அவசியம்."
      ]
    },
    { 
      word: "Implementation", 
      tamil: "செயல்படுத்தல்", 
      category: "Project Management", 
      examples: [
        "The implementation phase will begin next month.",
        "Successful implementation requires careful planning.",
        "We are monitoring the implementation process closely.",
        "Implementation of new policies takes time.",
        "The implementation team is working efficiently."
      ]
    },
    { 
      word: "Deadline", 
      tamil: "காலக்கெடு", 
      category: "Time Management", 
      examples: [
        "The deadline for submission is Friday, 5 PM.",
        "We must meet all project deadlines.",
        "Missing a deadline can affect client relationships.",
        "She always completes work before the deadline.",
        "Can we extend the deadline by two days?"
      ]
    },
    { 
      word: "Prioritize", 
      tamil: "முன்னுரிமை", 
      category: "Professional", 
      examples: [
        "Learn to prioritize your tasks effectively.",
        "We should prioritize urgent matters first.",
        "Managers must prioritize team well-being.",
        "Prioritizing helps manage time better.",
        "Let's prioritize the most critical issues."
      ]
    },
    { 
      word: "Efficiency", 
      tamil: "செயல்திறன்", 
      category: "Performance", 
      examples: [
        "We aim to improve operational efficiency.",
        "Efficiency in work leads to better productivity.",
        "The new system increased efficiency by 40%.",
        "Energy efficiency is important for sustainability.",
        "Time management improves overall efficiency."
      ]
    },
    { 
      word: "Initiative", 
      tamil: "முன்முயற்சி", 
      category: "Leadership", 
      examples: [
        "She took the initiative to solve the problem.",
        "Showing initiative impresses employers.",
        "The company launched a new initiative for employee wellness.",
        "Take initiative when you see opportunities.",
        "His initiative led to significant improvements."
      ]
    },
    { 
      word: "Coordinate", 
      tamil: "ஒருங்கிணை", 
      category: "Management", 
      examples: [
        "I will coordinate with the marketing team.",
        "We need to coordinate our schedules.",
        "The manager coordinates all department activities.",
        "Coordinate with suppliers for timely delivery.",
        "Good communication helps coordinate efforts."
      ]
    },
    { 
      word: "Analyze", 
      tamil: "பகுப்பாய்வு செய்", 
      category: "Critical Thinking", 
      examples: [
        "We need to analyze the market trends.",
        "Analyze the data before making decisions.",
        "The team will analyze customer feedback.",
        "Learn to analyze problems systematically.",
        "Financial analysts analyze investment opportunities."
      ]
    },
    { 
      word: "Strategic", 
      tamil: "மூலோபாய", 
      category: "Planning", 
      examples: [
        "We need strategic planning for growth.",
        "Make strategic decisions for long-term success.",
        "Strategic thinking is crucial for leaders.",
        "The company has a strategic partnership with suppliers.",
        "Develop strategic goals for your career."
      ]
    },
    { 
      word: "Optimize", 
      tamil: "உகந்ததாக்கு", 
      category: "Technology", 
      examples: [
        "We should optimize our website for mobile devices.",
        "Optimize your workflow to save time.",
        "The software helps optimize business processes.",
        "Optimize resource allocation for better results.",
        "Learning to optimize is essential in tech."
      ]
    },
    { 
      word: "Facilitate", 
      tamil: "எளிதாக்கு", 
      category: "Professional", 
      examples: [
        "Technology facilitates remote communication.",
        "The trainer will facilitate the workshop.",
        "Good infrastructure facilitates business growth.",
        "His role is to facilitate team discussions.",
        "Training programs facilitate skill development."
      ]
    },
    { 
      word: "Execute", 
      tamil: "செயல்படுத்து", 
      category: "Action", 
      examples: [
        "We need to execute the plan effectively.",
        "The team executed the project flawlessly.",
        "Learn to execute tasks with precision.",
        "Execute your strategies with confidence.",
        "Proper planning helps execute goals successfully."
      ]
    },
    { 
      word: "Accountability", 
      tamil: "பொறுப்புணர்வு", 
      category: "Professional Ethics", 
      examples: [
        "Accountability is important in leadership.",
        "Take accountability for your actions.",
        "The company promotes a culture of accountability.",
        "Financial accountability ensures transparency.",
        "Accountability builds trust in teams."
      ]
    },
    { 
      word: "Stakeholder", 
      tamil: "பங்குதாரர்", 
      category: "Business", 
      examples: [
        "We must consult all stakeholders before deciding.",
        "Stakeholder feedback is valuable for projects.",
        "The presentation is for key stakeholders.",
        "Manage stakeholder expectations carefully.",
        "Investors are important stakeholders in the company."
      ]
    },
    { 
      word: "Methodology", 
      tamil: "முறைமை", 
      category: "Process", 
      examples: [
        "We follow agile methodology for development.",
        "Research methodology is crucial for validity.",
        "The training covers various teaching methodologies.",
        "Choose the right methodology for your project.",
        "Understanding methodology improves work quality."
      ]
    },
    { 
      word: "Sustainable", 
      tamil: "நிலையான", 
      category: "Environment", 
      examples: [
        "We focus on sustainable business practices.",
        "Sustainable development protects future generations.",
        "The company aims for sustainable growth.",
        "Use sustainable materials whenever possible.",
        "Sustainable solutions benefit everyone."
      ]
    },
    { 
      word: "Delegation", 
      tamil: "பகிர்தல்", 
      category: "Management", 
      examples: [
        "Effective delegation improves team productivity.",
        "Learn the art of delegation as a leader.",
        "Delegation allows managers to focus on strategy.",
        "Proper delegation requires trust in your team.",
        "Delegation is key to scaling businesses."
      ]
    },
    { 
      word: "Benchmark", 
      tamil: "தரநிலை", 
      category: "Performance", 
      examples: [
        "We need to benchmark against industry standards.",
        "Set benchmarks to measure progress.",
        "This performance is the benchmark for excellence.",
        "Benchmark your skills against market requirements.",
        "Industry benchmarks help identify gaps."
      ]
    },
    { 
      word: "Transparent", 
      tamil: "வெளிப்படையான", 
      category: "Communication", 
      examples: [
        "Maintain transparent communication with clients.",
        "Transparent processes build customer trust.",
        "Be transparent about challenges and solutions.",
        "The company values transparent leadership.",
        "Transparent pricing attracts more customers."
      ]
    },
    { 
      word: "Innovative", 
      tamil: "புதுமையான", 
      category: "Creativity", 
      examples: [
        "We encourage innovative thinking in our team.",
        "Innovative solutions drive business growth.",
        "The company is known for innovative products.",
        "Be innovative in your approach to problems.",
        "Innovative companies attract top talent."
      ]
    },
    { 
      word: "Versatile", 
      tamil: "பல்துறை", 
      category: "Skills", 
      examples: [
        "She is a versatile professional with many skills.",
        "Versatile employees adapt to any situation.",
        "Being versatile increases career opportunities.",
        "The tool is versatile and easy to use.",
        "Develop versatile skills for future success."
      ]
    },
    { 
      word: "Coherent", 
      tamil: "ஒத்திசைவான", 
      category: "Communication", 
      examples: [
        "Present your ideas in a coherent manner.",
        "The strategy must be coherent across departments.",
        "Write coherent reports for better understanding.",
        "Coherent communication prevents misunderstandings.",
        "His explanation was clear and coherent."
      ]
    },
    { 
      word: "Proactive", 
      tamil: "முன்செயல்", 
      category: "Professional", 
      examples: [
        "Be proactive in identifying problems.",
        "Proactive employees anticipate needs.",
        "Take a proactive approach to learning.",
        "Proactive communication prevents issues.",
        "Proactive planning ensures smooth execution."
      ]
    },
    { 
      word: "Comprehensive", 
      tamil: "விரிவான", 
      category: "Detail", 
      examples: [
        "We need a comprehensive analysis of the situation.",
        "The training provides comprehensive coverage.",
        "Submit a comprehensive report by Monday.",
        "Comprehensive planning reduces risks.",
        "The guide offers comprehensive information."
      ]
    },
    { 
      word: "Resilient", 
      tamil: "மீள்திறன்", 
      tamilSpoken: "திடமா இருக்கிற",
      category: "Personal Quality", 
      examples: [
        "Resilient teams overcome any challenge.",
        "Build resilient systems that can handle failures.",
        "Be resilient in the face of adversity.",
        "Resilient employees adapt to change quickly.",
        "Resilience is key to long-term success."
      ],
      tamilExamples: [
        "திறமையான டீம் எந்த சவாலையும் சமாளிக்கும்.",
        "ஃபெயில் ஆனாலும் சமாளிக்கக்கூடிய சிஸ்டம் பில்ட் பண்ணுங்க.",
        "கஷ்டத்துல திடமா இருங்க.",
        "திடமான எம்ப்ளாய்ஸ் மாற்றத்துக்கு விரைவா அடாப்ட் ஆவாங்க.",
        "நீண்ட கால சக்ஸஸ்க்கு திடத்தன்மை முக்கியம்."
      ]
    }
  ]
};

// Story templates for random generation
const storyTemplates = [
  {
    type: "success",
    titles: ["The Dream Job", "The Successful Student", "The Winner", "The Champion"],
    characters: ["Raj", "Priya", "Kumar", "Deepa", "Arjun", "Lakshmi"],
    settings: ["office", "school", "competition", "workplace"],
    morals: {
      english: "Hard work and determination lead to success.",
      tamil: "கடின உழைப்பும் உறுதியும் வெற்றிக்கு வழிவகுக்கும்."
    }
  },
  {
    type: "kindness",
    titles: ["The Kind Heart", "The Helper", "The Generous Friend", "The Caring Neighbor"],
    characters: ["Ravi", "Meena", "Suresh", "Kavitha", "Anand", "Prema"],
    settings: ["street", "village", "neighborhood", "market"],
    morals: {
      english: "Kindness creates a better world for everyone.",
      tamil: "நன்மை அனைவருக்கும் சிறந்த உலகத்தை உருவாக்குகிறது."
    }
  },
  {
    type: "honesty",
    titles: ["The Honest Person", "The Truth Teller", "The Righteous One", "The Trustworthy"],
    characters: ["Karthik", "Divya", "Mahesh", "Anjali", "Vinod", "Saranya"],
    settings: ["shop", "school", "office", "home"],
    morals: {
      english: "Honesty is always the best policy.",
      tamil: "நேர்மை எப்போதும் சிறந்த கொள்கை."
    }
  },
  {
    type: "perseverance",
    titles: ["Never Give Up", "The Persistent One", "The Fighter", "The Determined"],
    characters: ["Ramesh", "Pooja", "Dinesh", "Mythili", "Prakash", "Nithya"],
    settings: ["training ground", "classroom", "workshop", "gym"],
    morals: {
      english: "Persistence and practice lead to excellence.",
      tamil: "விடாமுயற்சியும் பயிற்சியும் சிறப்புக்கு வழிவகுக்கும்."
    }
  },
  {
    type: "wisdom",
    titles: ["The Wise Decision", "The Smart Choice", "The Clever Solution", "The Thoughtful Action"],
    characters: ["Ganesh", "Bharathi", "Senthil", "Valli", "Murali", "Kamala"],
    settings: ["crossroads", "meeting room", "family gathering", "village square"],
    morals: {
      english: "Wise thinking solves difficult problems.",
      tamil: "புத்திசாலித்தனமான சிந்தனை கடினமான சிக்கல்களைத் தீர்க்கிறது."
    }
  }
];

export default function PracticePage() {
  const [beginnerWords, setBeginnerWords] = useState<any[]>([]);
  const [intermediateWords, setIntermediateWords] = useState<any[]>([]);
  const [currentStory, setCurrentStory] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100); // 100% default - standard view

  // Generate random vocabulary
  const generateVocabulary = () => {
    setIsGenerating(true);
    
    // Get 5 random beginner words
    const shuffledBeginner = [...vocabularyPools.beginner].sort(() => Math.random() - 0.5);
    const selectedBeginner = shuffledBeginner.slice(0, 5);
    
    // Get 3 random intermediate words
    const shuffledIntermediate = [...vocabularyPools.intermediate].sort(() => Math.random() - 0.5);
    const selectedIntermediate = shuffledIntermediate.slice(0, 3);
    
    setTimeout(() => {
      setBeginnerWords(selectedBeginner);
      setIntermediateWords(selectedIntermediate);
      setIsGenerating(false);
    }, 500);
  };

  // Generate random story
  const generateStory = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      const template = storyTemplates[Math.floor(Math.random() * storyTemplates.length)];
      const character = template.characters[Math.floor(Math.random() * template.characters.length)];
      const title = template.titles[Math.floor(Math.random() * template.titles.length)];
      const setting = template.settings[Math.floor(Math.random() * template.settings.length)];
      
      // Generate story based on type
      let english = "";
      let tamil = "";
      
      // Generate story with important words highlighted
      let storyParts = [];
      let moral = "";
      let moralTamil = "";
      
      if (template.type === "success") {
        storyParts = [
          { text: `${character} always `, isBasic: true },
          { text: "dreamed", isImportant: true, tamil: "கனவு கண்டாரு" },
          { text: " of ", isBasic: true },
          { text: "achieving", isImportant: true, tamil: "அடையுறது" },
          { text: ` great things. Every day, ${character} worked `, isBasic: true },
          { text: "hard", isImportant: true, tamil: "கடினமா உழைச்சாரு" },
          { text: ` at the ${setting}. Despite many `, isBasic: true },
          { text: "challenges", isImportant: true, tamil: "சவால்கள்" },
          { text: `, ${character} never gave up. One day, all the hard work `, isBasic: true },
          { text: "paid off", isImportant: true, tamil: "பலன் கொடுத்துச்சு" },
          { text: `. ${character} `, isBasic: true },
          { text: "achieved", isImportant: true, tamil: "அடைஞ்சாரு" },
          { text: " the dream and became very ", isBasic: true },
          { text: "successful", isImportant: true, tamil: "வெற்றியாச்சு" },
          { text: `. Everyone was `, isBasic: true },
          { text: "proud", isImportant: true, tamil: "பெருமைப்பட்டாங்க" },
          { text: ` of ${character}'s `, isBasic: true },
          { text: "dedication", isImportant: true, tamil: "அர்ப்பணிப்பு" },
          { text: ".", isBasic: true },
        ];
        moral = "Hard work and determination lead to success.";
        moralTamil = "கடின உழைப்பும் உறுதியும் வெற்றிக்கு வழிவகுக்கும்.";
      } else if (template.type === "kindness") {
        storyParts = [
          { text: `${character} lived near the ${setting}. One day, ${character} saw someone who `, isBasic: true },
          { text: "needed help", isImportant: true, tamil: "உதவி வேணும்னு இருந்தாங்க" },
          { text: ". Without thinking twice, ${character} ", isBasic: true },
          { text: "rushed", isImportant: true, tamil: "ஓடிப்போயி" },
          { text: " to help. The ", isBasic: true },
          { text: "grateful", isImportant: true, tamil: "நன்றியுள்ள" },
          { text: " person thanked ${character} with tears of joy. From that day, ${character} made it a ", isBasic: true },
          { text: "habit", isImportant: true, tamil: "பழக்கம்" },
          { text: " to help others. Everyone in the ${setting} ", isBasic: true },
          { text: "loved", isImportant: true, tamil: "நேசிச்சாங்க" },
          { text: ` ${character}.`, isBasic: true },
        ];
        moral = "Kindness creates a better world for everyone.";
        moralTamil = "நன்மை அனைவருக்கும் சிறந்த உலகத்தை உருவாக்குகிறது.";
      } else if (template.type === "honesty") {
        storyParts = [
          { text: `${character} worked at the ${setting}. One day, ${character} found something `, isBasic: true },
          { text: "valuable", isImportant: true, tamil: "மதிப்புள்ளது" },
          { text: `. Many people would have kept it, but ${character} knew what was `, isBasic: true },
          { text: "right", isImportant: true, tamil: "சரியானது" },
          { text: `. ${character} `, isBasic: true },
          { text: "returned", isImportant: true, tamil: "திரும்பக் கொடுத்தாரு" },
          { text: " it to the owner immediately. The owner was ", isBasic: true },
          { text: "amazed", isImportant: true, tamil: "ஆச்சரியப்பட்டாரு" },
          { text: ` by ${character}'s `, isBasic: true },
          { text: "honesty", isImportant: true, tamil: "நேர்மை" },
          { text: " and rewarded the truthfulness. ${character} felt ", isBasic: true },
          { text: "proud", isImportant: true, tamil: "பெருமையா இருந்தாரு" },
          { text: " of making the right choice.", isBasic: true },
        ];
        moral = "Honesty is always the best policy.";
        moralTamil = "நேர்மை எப்போதும் சிறந்த கொள்கை.";
      } else if (template.type === "perseverance") {
        storyParts = [
          { text: `${character} started `, isBasic: true },
          { text: "learning", isImportant: true, tamil: "கத்துக்கிட்டாரு" },
          { text: ` at the ${setting}. At first, it was very `, isBasic: true },
          { text: "difficult", isImportant: true, tamil: "கஷ்டமா இருந்துச்சு" },
          { text: `. ${character} made many `, isBasic: true },
          { text: "mistakes", isImportant: true, tamil: "தப்புகள்" },
          { text: " and felt like giving up. But ${character} ", isBasic: true },
          { text: "remembered", isImportant: true, tamil: "நினைவில் வெச்சாரு" },
          { text: " why the journey started. Every day, ${character} ", isBasic: true },
          { text: "practiced", isImportant: true, tamil: "பிராக்டிஸ் பண்ணினாரு" },
          { text: " a little more. After months of hard work, ${character} became ", isBasic: true },
          { text: "skilled", isImportant: true, tamil: "திறமையானவரு" },
          { text: " and confident. The ", isBasic: true },
          { text: "persistence", isImportant: true, tamil: "விடாமுயற்சி" },
          { text: " paid off beautifully.", isBasic: true },
        ];
        moral = "Persistence and practice lead to excellence.";
        moralTamil = "விடாமுயற்சியும் பயிற்சியும் சிறப்புக்கு வழிவகுக்கும்.";
      } else {
        storyParts = [
          { text: `${character} faced a `, isBasic: true },
          { text: "difficult situation", isImportant: true, tamil: "கஷ்டமான சூழ்நிலை" },
          { text: ` at the ${setting}. Everyone was `, isBasic: true },
          { text: "confused", isImportant: true, tamil: "குழப்பமா இருந்தாங்க" },
          { text: " about what to do. ${character} thought ", isBasic: true },
          { text: "carefully", isImportant: true, tamil: "கவனமா யோசிச்சாரு" },
          { text: " and came up with a ", isBasic: true },
          { text: "clever solution", isImportant: true, tamil: "புத்திசாலித்தனமான தீர்வு" },
          { text: ". The solution worked perfectly and ", isBasic: true },
          { text: "solved", isImportant: true, tamil: "தீர்த்துச்சு" },
          { text: " everyone's problem. People ", isBasic: true },
          { text: "praised", isImportant: true, tamil: "பாராட்டினாங்க" },
          { text: ` ${character} for the `, isBasic: true },
          { text: "wisdom", isImportant: true, tamil: "ஞானம்" },
          { text: " and smart thinking. ${character} learned that ", isBasic: true },
          { text: "careful thinking", isImportant: true, tamil: "கவனமான சிந்தனை" },
          { text: " always helps.", isBasic: true },
        ];
        moral = "Wise thinking solves difficult problems.";
        moralTamil = "புத்திசாலித்தனமான சிந்தனை கடினமான சிக்கல்களைத் தீர்க்கிறது.";
      }
      
      setCurrentStory({
        title: title,
        storyParts: storyParts,
        moral: moral,
        moralTamil: moralTamil
      });
      
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-8">
      <div className="max-w-6xl mx-auto" style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.3s ease' }}>
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link href="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold">
              <ArrowLeft size={20} />
              Back to Course
            </Link>
            
            {/* Zoom Controls */}
            <div className="flex items-center gap-3 bg-white dark:bg-slate-900 rounded-xl px-4 py-2 shadow-lg border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-slate-500 uppercase">Zoom</span>
              <button
                onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Zoom Out"
              >
                <span className="text-lg font-bold">−</span>
              </button>
              <span className="text-sm font-bold text-blue-600 min-w-[50px] text-center">
                {zoomLevel}%
              </span>
              <button
                onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title="Zoom In"
              >
                <span className="text-lg font-bold">+</span>
              </button>
              <button
                onClick={() => setZoomLevel(100)}
                className="ml-2 px-3 py-1 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                title="Reset Zoom"
              >
                Reset
              </button>
            </div>
          </div>
          
          <h1 className="text-4xl font-black text-slate-900 dark:text-white mb-2">
            <Sparkles className="inline-block mr-3 text-yellow-500" size={40} />
            Unlimited Practice Generator
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Generate unlimited vocabulary words and stories in Tamil & English
          </p>
        </div>

        {/* Generator Buttons */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <button
            onClick={generateVocabulary}
            disabled={isGenerating}
            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <BookOpen size={40} />
              <RefreshCw size={32} className={isGenerating ? 'animate-spin' : ''} />
            </div>
            <h3 className="text-2xl font-black mb-2">Generate Vocabulary</h3>
            <p className="text-white/80">Get 8 new random words (5 beginner + 3 intermediate)</p>
          </button>

          <button
            onClick={generateStory}
            disabled={isGenerating}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-3xl shadow-2xl hover:scale-105 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <div className="flex items-center justify-center gap-4 mb-4">
              <Zap size={40} />
              <RefreshCw size={32} className={isGenerating ? 'animate-spin' : ''} />
            </div>
            <h3 className="text-2xl font-black mb-2">Generate Story</h3>
            <p className="text-white/80">Create a new bilingual story with moral lesson</p>
          </button>
        </div>

        {/* Vocabulary Display */}
        {beginnerWords.length > 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-8">
            <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                <BookOpen size={24} className="text-blue-600" />
              </div>
              Beginner Vocabulary (5 words)
            </h2>
            <div className="grid gap-6">
              {beginnerWords.map((word, idx) => (
                <div key={idx} className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border-2 border-blue-200 dark:border-blue-800">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-blue-200 dark:border-blue-700">
                          <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-2 uppercase tracking-wide">English</p>
                          <h3 className="text-2xl font-black text-blue-600">{word.word}</h3>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-orange-200 dark:border-orange-700">
                          <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mb-2 uppercase tracking-wide">Chennai Tamil (2026)</p>
                          <p className="text-2xl text-orange-600 dark:text-orange-400 font-semibold">{word.tamilSpoken}</p>
                        </div>
                      </div>
                    </div>
                    <span className="bg-blue-200 dark:bg-blue-800 text-blue-700 dark:text-blue-200 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-4">
                      {word.category}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-3">Example Sentences:</p>
                    {word.examples.map((example: string, exIdx: number) => (
                      <div key={exIdx} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="border-l-4 border-orange-400 pl-3">
                            <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mb-1">தமிழ் (2026)</p>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {word.tamilExamples && word.tamilExamples[exIdx] ? 
                                `${exIdx + 1}. ${word.tamilExamples[exIdx]}` : 
                                `${exIdx + 1}. [Tamil translation - add tamilExamples array]`
                              }
                            </p>
                          </div>
                          <div className="border-l-4 border-blue-400 pl-3">
                            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">English</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {exIdx + 1}. {example}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {intermediateWords.length > 0 && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg mb-8">
            <h2 className="text-2xl font-black mb-6 text-slate-900 dark:text-white flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                <Zap size={24} className="text-purple-600" />
              </div>
              Intermediate Vocabulary (3 words)
            </h2>
            <div className="grid gap-6">
              {intermediateWords.map((word, idx) => (
                <div key={idx} className="bg-purple-50 dark:bg-purple-900/20 rounded-2xl p-6 border-2 border-purple-200 dark:border-purple-800">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-purple-200 dark:border-purple-700">
                          <p className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-2 uppercase tracking-wide">English</p>
                          <h3 className="text-2xl font-black text-purple-600">{word.word}</h3>
                        </div>
                        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-orange-200 dark:border-orange-700">
                          <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mb-2 uppercase tracking-wide">Chennai Tamil</p>
                          <p className="text-2xl text-orange-600 dark:text-orange-400 font-semibold">{word.tamilSpoken || word.tamil}</p>
                        </div>
                      </div>
                    </div>
                    <span className="bg-purple-200 dark:bg-purple-800 text-purple-700 dark:text-purple-200 px-3 py-1 rounded-lg text-xs font-bold ml-4 whitespace-nowrap">
                      {word.category}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-purple-600 uppercase tracking-wide mb-3">Example Sentences:</p>
                    {word.examples.map((example: string, exIdx: number) => (
                      <div key={exIdx} className="bg-white dark:bg-slate-800 rounded-xl p-4 border border-purple-100 dark:border-purple-800">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="border-l-4 border-orange-400 pl-3">
                            <p className="text-xs font-bold text-orange-600 dark:text-orange-400 mb-1">தமிழ் (2026)</p>
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                              {word.tamilExamples && word.tamilExamples[exIdx] ? 
                                `${exIdx + 1}. ${word.tamilExamples[exIdx]}` : 
                                `${exIdx + 1}. [Tamil translation - add tamilExamples array]`
                              }
                            </p>
                          </div>
                          <div className="border-l-4 border-purple-400 pl-3">
                            <p className="text-xs font-bold text-purple-600 dark:text-purple-400 mb-1">English</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                              {exIdx + 1}. {example}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Story Display */}
        {currentStory && (
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-lg">
            <h2 className="text-3xl font-black mb-8 text-center text-slate-900 dark:text-white">
              📖 {currentStory.title}
            </h2>

            <div className="space-y-8">
              {/* English Version with Tamil for Important Words */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-black">🇬🇧 ENGLISH</span>
                  <span className="text-xs text-slate-600 dark:text-slate-400 ml-2">
                    (Hover over highlighted words to see Chennai Tamil meaning)
                  </span>
                </div>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentStory.storyParts.map((part: any, idx: number) => {
                    if (part.isImportant) {
                      return (
                        <span
                          key={idx}
                          className="font-bold text-blue-600 dark:text-blue-400 underline decoration-dotted cursor-help relative group"
                          title={part.tamil}
                        >
                          {part.text}
                          <span className="invisible group-hover:visible absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-sm rounded-lg whitespace-nowrap z-10 shadow-xl">
                            {part.tamil}
                            <span className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-slate-900"></span>
                          </span>
                        </span>
                      );
                    }
                    return <span key={idx}>{part.text}</span>;
                  })}
                </p>
              </div>

              {/* Important Words List */}
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800">
                <h3 className="text-xl font-black mb-4 text-orange-700 dark:text-orange-400 flex items-center gap-2">
                  <span className="text-2xl">📚</span> Important Words (Chennai Tamil)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {currentStory.storyParts
                    .filter((part: any) => part.isImportant)
                    .map((part: any, idx: number) => (
                      <div
                        key={idx}
                        className="bg-white dark:bg-slate-800 rounded-lg p-3 border border-orange-200 dark:border-orange-700"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-blue-600 dark:text-blue-400">
                            {part.text}
                          </span>
                          <span className="text-orange-600 dark:text-orange-400 font-semibold">
                            {part.tamil}
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Moral */}
              <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                <h3 className="text-xl font-black mb-4 text-emerald-700 dark:text-emerald-400">💭 Moral of the Story</h3>
                <p className="text-lg mb-2 text-slate-700 dark:text-slate-300">
                  <strong>English:</strong> {currentStory.moral}
                </p>
                <p className="text-lg text-slate-700 dark:text-slate-300">
                  <strong>Tamil:</strong> {currentStory.moralTamil}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        {!beginnerWords.length && !currentStory && (
          <div className="text-center py-20">
            <Sparkles size={60} className="mx-auto mb-6 text-yellow-500" />
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">
              Start Generating Content!
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-8">
              Click the buttons above to generate unlimited vocabulary and stories
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
