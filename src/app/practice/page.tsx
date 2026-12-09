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
      category: "Teamwork", 
      examples: [
        "We need to collaborate effectively with other departments.",
        "Teams that collaborate well achieve better results.",
        "Let's collaborate on this project together.",
        "Modern technology helps us collaborate remotely.",
        "Learning to collaborate is essential for success."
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
      category: "Personal Quality", 
      examples: [
        "Resilient teams overcome any challenge.",
        "Build resilient systems that can handle failures.",
        "Be resilient in the face of adversity.",
        "Resilient employees adapt to change quickly.",
        "Resilience is key to long-term success."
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
  const [zoomLevel, setZoomLevel] = useState(110); // 110% default - slightly zoomed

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
      
      if (template.type === "success") {
        english = `${character} always dreamed of achieving great things. Every day, ${character} worked hard at the ${setting}. Despite many challenges, ${character} never gave up. One day, all the hard work paid off. ${character} achieved the dream and became very successful. Everyone was proud of ${character}'s dedication.`;
        tamil = `${character} எப்போதும் பெரிய விஷயங்களை அடைய கனவு கண்டார். ஒவ்வொரு நாளும், ${character} ${setting === 'office' ? 'அலுவலகத்தில்' : setting === 'school' ? 'பள்ளியில்' : 'பணியிடத்தில்'} கடினமாக உழைத்தார். பல சவால்கள் இருந்தபோதிலும், ${character} ஒருபோதும் கைவிடவில்லை. ஒரு நாள், அனைத்து கடின உழைப்பும் பலன் அளித்தது. ${character} கனவை அடைந்து மிகவும் வெற்றியடைந்தார். அனைவரும் ${character} இன் அர்ப்பணிப்பைப் பற்றி பெருமைப்பட்டனர்.`;
      } else if (template.type === "kindness") {
        english = `${character} lived near the ${setting}. One day, ${character} saw someone who needed help. Without thinking twice, ${character} rushed to help. The grateful person thanked ${character} with tears of joy. From that day, ${character} made it a habit to help others. Everyone in the ${setting} loved ${character}.`;
        tamil = `${character} ${setting === 'street' ? 'தெருவுக்கு' : setting === 'village' ? 'கிராமத்திற்கு' : 'சந்தைக்கு'} அருகில் வசித்தார். ஒரு நாள், ${character} உதவி தேவைப்படும் ஒருவரைக் கண்டார். இருமுறை சிந்திக்காமல், ${character} உதவ விரைந்தார். நன்றியுள்ள நபர் மகிழ்ச்சி கண்ணீருடன் ${character} க்கு நன்றி தெரிவித்தார். அன்றிலிருந்து, ${character} மற்றவர்களுக்கு உதவுவதை பழக்கமாக்கினார். ${setting} இல் உள்ள அனைவரும் ${character} ஐ நேசித்தனர்.`;
      } else if (template.type === "honesty") {
        english = `${character} worked at the ${setting}. One day, ${character} found something valuable. Many people would have kept it, but ${character} knew what was right. ${character} returned it to the owner immediately. The owner was amazed by ${character}'s honesty and rewarded the truthfulness. ${character} felt proud of making the right choice.`;
        tamil = `${character} ${setting === 'shop' ? 'கடையில்' : setting === 'office' ? 'அலுவலகத்தில்' : 'பணியிடத்தில்'} பணிபுரிந்தார். ஒரு நாள், ${character} மதிப்புமிக்க ஒன்றைக் கண்டார். பலர் அதை வைத்திருந்திருப்பார்கள், ஆனால் ${character} சரியானது எது என்று அறிந்திருந்தார். ${character} உடனடியாக அதை உரிமையாளரிடம் திருப்பித் தந்தார். உரிமையாளர் ${character} இன் நேர்மையைக் கண்டு ஆச்சரியப்பட்டு உண்மையைப் பாராட்டினார். ${character} சரியான தேர்வு செய்ததில் பெருமை அடைந்தார்.`;
      } else if (template.type === "perseverance") {
        english = `${character} started learning at the ${setting}. At first, it was very difficult. ${character} made many mistakes and felt like giving up. But ${character} remembered why the journey started. Every day, ${character} practiced a little more. After months of hard work, ${character} became skilled and confident. The persistence paid off beautifully.`;
        tamil = `${character} ${setting === 'training ground' ? 'பயிற்சி மைதானத்தில்' : setting === 'classroom' ? 'வகுப்பறையில்' : 'பட்டறையில்'} கற்கத் தொடங்கினார். முதலில், அது மிகவும் கடினமாக இருந்தது. ${character} பல தவறுகள் செய்து விட்டு விடுவது போல் உணர்ந்தார். ஆனால் ${character} பயணம் ஏன் தொடங்கியது என்பதை நினைவு கூர்ந்தார். ஒவ்வொரு நாளும், ${character} இன்னும் சிறிது பயிற்சி செய்தார். மாதக்கணக்கான கடின உழைப்புக்குப் பிறகு, ${character} திறமையானவராகவும் நம்பிக்கையுடனும் ஆனார். விடாமுயற்சி அழகாக பலன் அளித்தது.`;
      } else {
        english = `${character} faced a difficult situation at the ${setting}. Everyone was confused about what to do. ${character} thought carefully and came up with a clever solution. The solution worked perfectly and solved everyone's problem. People praised ${character} for the wisdom and smart thinking. ${character} learned that careful thinking always helps.`;
        tamil = `${character} ${setting === 'meeting room' ? 'கூட்டத்தில்' : setting === 'family gathering' ? 'குடும்ப கூட்டத்தில்' : 'சதுக்கத்தில்'} கடினமான சூழ்நிலையை எதிர்கொண்டார். என்ன செய்வது என்று அனைவரும் குழப்பமடைந்தனர். ${character} கவனமாக சிந்தித்து புத்திசாலித்தனமான தீர்வைக் கண்டார். தீர்வு சரியாக வேலை செய்து அனைவரின் பிரச்சினையையும் தீர்த்தது. மக்கள் ${character} இன் ஞானத்தையும் புத்திசாலித்தனமான சிந்தனையையும் பாராட்டினார்கள். ${character} கவனமான சிந்தனை எப்போதும் உதவுகிறது என்பதை கற்றுக்கொண்டார்.`;
      }
      
      setCurrentStory({
        title: title,
        titleTamil: title, // You can translate these too
        english: english,
        tamil: tamil,
        moral: template.morals.english,
        moralTamil: template.morals.tamil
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
                      <h3 className="text-2xl font-black text-blue-600 mb-2">{word.word}</h3>
                      <div className="space-y-1">
                        <p className="text-2xl text-slate-700 dark:text-slate-300">{word.tamil}</p>
                        <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold">
                          <span className="text-xs bg-blue-100 dark:bg-blue-900/50 px-2 py-1 rounded-md mr-2">Chennai Tamil</span>
                          {word.tamilSpoken}
                        </p>
                      </div>
                    </div>
                    <span className="bg-blue-200 dark:bg-blue-800 text-blue-700 dark:text-blue-200 px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap ml-4">
                      {word.category}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wide mb-2">Example Sentences:</p>
                    {word.examples.map((example: string, exIdx: number) => (
                      <p key={exIdx} className="text-sm text-slate-600 dark:text-slate-400 pl-4 border-l-2 border-blue-300 dark:border-blue-700">
                        {exIdx + 1}. {example}
                      </p>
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
                    <div>
                      <h3 className="text-2xl font-black text-purple-600 mb-1">{word.word}</h3>
                      <p className="text-3xl text-slate-700 dark:text-slate-300 mb-2">{word.tamil}</p>
                    </div>
                    <span className="bg-purple-200 dark:bg-purple-800 text-purple-700 dark:text-purple-200 px-3 py-1 rounded-lg text-xs font-bold">
                      {word.category}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-purple-600 uppercase tracking-wide mb-2">Example Sentences:</p>
                    {word.examples.map((example: string, exIdx: number) => (
                      <p key={exIdx} className="text-sm text-slate-600 dark:text-slate-400 pl-4 border-l-2 border-purple-300 dark:border-purple-700">
                        {exIdx + 1}. {example}
                      </p>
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
              {/* English Version */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-black">🇬🇧 ENGLISH</span>
                </div>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentStory.english}
                </p>
              </div>

              {/* Tamil Version */}
              <div className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl p-6 border border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-2 mb-4">
                  <span className="bg-orange-600 text-white px-3 py-1 rounded-lg text-sm font-black">🇮🇳 தமிழ்</span>
                </div>
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">
                  {currentStory.tamil}
                </p>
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
