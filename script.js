// Portfolio data
const portfolioData = {
    name: "MANAS PANDURANG KALE",
    contact: {
        address: "Olkaiwadi, Kusgaon BK, Lonavala – 410401",
        email: "manaskale143@gmail.com",
        phone: "+91 9145005557"
    },
    careerObjective: "Aspiring researcher in robotics and human-centric AI systems and an aspiring entrepreneur, focused on building impactful, ethical, and scalable technology solutions through innovation, data science, and leadership.",
    professionalSummary: "Highly driven Computer Engineering undergraduate with extensive experience in robotics, artificial intelligence, data science, and large-scale event leadership. Recognized at national, inter-state, and state levels for excellence in robotics competitions, applied research publication, and innovation-driven initiatives. Proven track record of organizing high-impact technical events, leading large multidisciplinary teams, and delivering campus-scale projects with thousands of participants. Currently working on advanced AI evaluation frameworks and robotics simulation platforms.",
    education: {
        degree: "Bachelor of Engineering (B.E.) – Computer Engineering",
        honors: "Data Science & Visualization",
        institution: "Sinhgad Institutes of Technology, Lonavala",
        affiliation: "Affiliated to Savitribai Phule Pune University",
        duration: "Aug 2023 – May 2027 (Expected)",
        cgpa: "8.95 / 10"
    },
    achievements: [
        "All India Rank 3 – Robotex India 2025, Advanced Maze Solving Category; shortlisted to represent India at Robotex International Finals, Estonia (Europe).",
        "1st Runner-Up – Line & Maze Solving Competition, Inter-State Level Technical Competition, PCCOE&R, Ravet.",
        "Selected for Avhan Chancellor's Brigade – State Level Camp, representing Savitribai Phule Pune University; secured 2nd Rank in Written Test and 3rd Rank in Practical Test across Maharashtra.",
        "Best Team Award – NSS Winter Camp, served as Team Lead, recognized for leadership and coordination excellence."
    ],
    research: {
        title: "Weather Prediction Through Artificial Intelligence",
        publication: "Published in International Journal for Science and Advance Research in Technology (IJSART).",
        description: "Focused on machine learning–based weather forecasting and decision-support systems."
    },
    certifications: [
        "Innovation Ambassador – Ministry of Education, Innovation Cell, Government of India (Foundation Level, Advanced Level, and Reskilling Certification).",
        "AI Tools & ChatGPT Workshop Certification – be10X.",
        "Internship – Startup & Entrepreneurship – 1stop (1 Month) - Completed a business model development project covering ideation, market validation, and execution strategy.",
        "SSB Interview Training (Uncertified) – Leadership, communication, group discussions, decision-making, and psychological assessment exposure."
    ],
    projects: [
        {
            title: "AI Reality Gap Analyzer",
            status: "Ongoing",
            description: "A data-driven framework to quantify the gap between algorithmic performance metrics and real-world human impact, focusing on ethical AI auditing and human-aware evaluation systems.",
            id: "project-1"
        },
        {
            title: "Autonomous Drone Project",
            description: "Group project with primary responsibility for testing, validation, and performance evaluation of drone systems.",
            id: "project-2"
        },
        {
            title: "Robotics & Maze Solving Systems",
            description: "Designed, tested, and optimized robotic navigation algorithms for line-following and advanced maze-solving competitions at inter-state and national levels.",
            id: "project-3"
        }
    ],
    leadership: [
        "Startup & Innovation Coordinator – Campus Level: Promoting startup culture, entrepreneurship programs, and innovation activities across campus.",
        "Student President – Institution's Innovation Council (IIC): Organized 70+ technical and innovation events; led teams of 100+ students.",
        "Organizer – 'Kalpataru': Conceptualized and organized the largest technical event in campus history.",
        "Project Lead – 'Project Morpheus' (Ongoing): Leading the organization of the largest upcoming campus event with an expected footfall of 4500+ participants.",
        "Technical Head – National Service Scheme (NSS): Led a 20+ member technical team, integrating technology into social initiatives.",
        "Head of Research & Development – ACM Student Chapter: Led a 10+ member R&D team, promoting research culture and technical exploration.",
        "Class Representative: Represented and coordinated academic and administrative matters for 100+ students."
    ],
    technicalSkills: {
        programming: "Python (Basic proficiency); NumPy, Pandas (basic usage)",
        robotics: "Gazebo Simulation (hands-on), ROS 2 (currently exploring), Line & Maze Solving Algorithms, Robot Navigation & Testing",
        design: "Autodesk Fusion 360 (currently exploring; simulation-oriented design)",
        tools: "Canva (advanced usage for event branding and presentations), AI productivity tools, ChatGPT",
        aiData: "Artificial Intelligence fundamentals, applied machine learning (project and research exposure)"
    },
    softSkills: "Team Leadership — Large-Scale Coordination — Public Speaking — Strategic Planning — Decision Making — Problem Solving — Crisis Management",
    languages: "English — Marathi — Hindi"
};

// Speech synthesis
let speechSynthesis = window.speechSynthesis;
let currentUtterance = null;
let voicesLoaded = false;

// Optional GPT integration via local proxy server
const OPENAI_API_URL = getOpenAIApiUrl();
const OPENAI_MODEL = 'gpt-3.5-turbo';

// DOM elements
const loadingScreen = document.getElementById('loading-screen');
const homePage = document.getElementById('home-page');
const chatContainer = document.getElementById('chat-container');
const chatToggle = document.getElementById('chat-toggle');
const chatMessages = document.getElementById('chat-messages');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');
const closeChat = document.getElementById('close-chat');
const guideBtn = document.getElementById('guide-btn');
const caption = document.getElementById('caption');

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    // Load voices
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = () => {
            voicesLoaded = true;
        };
    }
    // Fallback for browsers that don't fire onvoiceschanged
    setTimeout(() => {
        if (!voicesLoaded) {
            voicesLoaded = true;
        }
    }, 1000);

    showLoadingScreen();
});

// Loading screen with greeting
function showLoadingScreen() {
    const greeting = "Welcome to portfolio website, I'm Jarvis an Artificial Intelligence Assistant of Mr. Manas and your Guide";
    const words = greeting.split(' ');
    let currentWordIndex = 0;
    let speechCompleted = false;

    function speakNextWord() {
        if (currentWordIndex < words.length) {
            const word = words[currentWordIndex];
            caption.textContent += (currentWordIndex === 0 ? '' : ' ') + word;

            speak(word, () => {
                currentWordIndex++;
                setTimeout(speakNextWord, 200);
            });
        } else {
            speechCompleted = true;
            console.log('Speech completed, transitioning to home page');
            transitionToHomePage();
        }
    }

    // Fallback timeout in case speech doesn't work
    setTimeout(() => {
        if (!speechCompleted) {
            console.log('Speech synthesis may not be working properly, transitioning to home page');
            transitionToHomePage();
        }
    }, 5000); // 5 seconds fallback

    speakNextWord();
}

function transitionToHomePage() {
    loadingScreen.classList.add('hidden');
    homePage.classList.remove('hidden');
    chatToggle.classList.remove('hidden');
}

// Text-to-speech function
function speak(text, callback) {
    if (speechSynthesis) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = getMiddleAgedVoice();
        utterance.rate = 0.8;
        utterance.pitch = 0.9;
        utterance.volume = 1;

        utterance.onend = () => {
            console.log('Speech ended for:', text);
            if (callback) callback();
        };

        utterance.onerror = (event) => {
            console.log('Speech synthesis error:', event.error, 'for:', text);
            if (callback) callback();
        };

        // Cancel any ongoing speech
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
    } else {
        console.log('Speech synthesis not supported');
        if (callback) callback();
    }
}

// Get a middle-aged voice
function getMiddleAgedVoice() {
    const voices = speechSynthesis.getVoices();
    if (voices.length === 0) {
        console.log('No voices available');
        return null;
    }

    const bunnyVoice = voices.find(voice => {
        const name = voice.name.toLowerCase();
        return name.includes('bunny_voice') || name.includes('bunny');
    });

    if (bunnyVoice) {
        console.log('Selected voice:', bunnyVoice.name);
        return bunnyVoice;
    }

    // Try to find a male voice, preferably English
    let selectedVoice = voices.find(voice =>
        (voice.name.toLowerCase().includes('male') ||
         voice.name.toLowerCase().includes('david') ||
         voice.name.toLowerCase().includes('alex') ||
         voice.name.toLowerCase().includes('tom') ||
         voice.name.toLowerCase().includes('paul')) &&
        voice.lang.startsWith('en')
    );

    if (!selectedVoice) {
        selectedVoice = voices.find(voice => voice.lang.startsWith('en'));
    }

    if (!selectedVoice) {
        selectedVoice = voices[0];
    }

    console.log('Selected voice:', selectedVoice ? selectedVoice.name : 'none');
    return selectedVoice;
}

// Guide through functionality
guideBtn.addEventListener('click', startGuidedTour);

function startGuidedTour() {
    const sections = [
        { id: 'about', message: "Let me introduce you to Manas Pandurang Kale, an aspiring researcher in robotics and AI systems with impressive achievements in robotics competitions." },
        { id: 'education', message: "Manas is pursuing Computer Engineering at Sinhgad Institutes of Technology with a remarkable CGPA of 8.95/10 and honors in Data Science & Visualization." },
        { id: 'achievements', message: "Manas has achieved All India Rank 3 at Robotex India 2025 and was selected for Avhan Chancellor's Brigade with outstanding ranks in state-level competitions." },
        { id: 'projects', message: "Here are Manas's innovative projects including the AI Reality Gap Analyzer, Autonomous Drone Project, and advanced Robotics & Maze Solving Systems." },
        { id: 'research', message: "Manas has published research on 'Weather Prediction Through Artificial Intelligence' in an international journal, focusing on machine learning applications." },
        { id: 'leadership', message: "Manas has extensive leadership experience, serving as Student President of IIC, organizing 70+ events, and leading teams of over 100 students." },
        { id: 'skills', message: "Manas possesses diverse technical skills in Python, robotics simulation with Gazebo and ROS 2, design tools, and strong soft skills in leadership and coordination." },
        { id: 'certifications', message: "Manas has earned prestigious certifications including Innovation Ambassador from Government of India and AI Tools & ChatGPT certification." },
        { id: 'contact', message: "Finally, here's how to connect with Manas - through email, phone, or visiting his address in Lonavala." }
    ];

    let currentSectionIndex = 0;

    function guideNextSection() {
        if (currentSectionIndex < sections.length) {
            const section = sections[currentSectionIndex];
            scrollToSection(section.id);
            highlightSection(section.id);
            setTimeout(() => {
                speak(section.message, () => {
                    currentSectionIndex++;
                    setTimeout(guideNextSection, 2500);
                });
            }, 800);
        }
    }

    guideNextSection();
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY - 20;
    window.scrollTo({ top, behavior: 'smooth' });
}

function highlightSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.classList.add('highlight');
    setTimeout(() => {
        section.classList.remove('highlight');
    }, 2000);
}

// Chat functionality
chatToggle.addEventListener('click', toggleChat);
closeChat.addEventListener('click', toggleChat);
sendBtn.addEventListener('click', sendMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function toggleChat() {
    chatContainer.classList.toggle('hidden');
    if (!chatContainer.classList.contains('hidden')) {
        chatInput.focus();
    }
}

async function sendMessage() {
    const message = chatInput.value.trim();
    if (message) {
        addMessage(message, 'user');
        chatInput.value = '';
        await processMessage(message);
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

const navigationTriggers = [
    'navigate', 'go to', 'show me', 'take me to', 'take me', 'open', 'scroll to', 'bring me', 'direct me', 'move to', 'goto'
];

const sectionMap = {
    about: ['about', 'introduction', 'objective', 'career', 'summary', 'bio'],
    education: ['education', 'degree', 'cgpa', 'college', 'university', 'sinhgad', 'honors'],
    achievements: ['achievement', 'honor', 'award', 'robotex', 'competition', 'rank', 'avhan', 'nss'],
    projects: ['project', 'projects', 'drone', 'robotics', 'maze', 'ai reality', 'analyzer', 'autonomous'],
    research: ['research', 'publication', 'paper', 'weather', 'ijsart'],
    leadership: ['leadership', 'event', 'coordination', 'president', 'organizer', 'project morpheus', 'kalpataru', 'technical head', 'acm'],
    skills: ['skill', 'technical', 'programming', 'python', 'gazebo', 'ros', 'design', 'canva', 'tools', 'ai', 'machine learning'],
    certifications: ['certification', 'training', 'innovation ambassador', 'workshop', 'internship', 'ssb'],
    contact: ['contact', 'email', 'phone', 'address', 'linkedin']
};

function isNavigationRequest(message) {
    return navigationTriggers.some(trigger => message.includes(trigger));
}

function getSectionFromMessage(message) {
    for (const section in sectionMap) {
        if (sectionMap[section].some(keyword => message.includes(keyword))) {
            return section;
        }
    }
    return null;
}

function getPortfolioAnswer(section) {
    switch (section) {
        case 'about':
            return "Manas is a Computer Engineering undergraduate focused on robotics, AI, and entrepreneurship, with a strong emphasis on ethical and human-centric technology solutions.";
        case 'education':
            return "Manas is pursuing a Bachelor of Engineering in Computer Engineering at Sinhgad Institutes of Technology, Lonavala, with honors in Data Science & Visualization and a CGPA of 8.95/10.";
        case 'achievements':
            return "Manas earned All India Rank 3 at Robotex India 2025, was selected for Avhan Chancellor's Brigade, and won multiple awards in robotics and leadership competitions.";
        case 'projects':
            return "His project experience includes an AI Reality Gap Analyzer, an Autonomous Drone Project, and Robotics & Maze Solving Systems for competitions and research.";
        case 'research':
            return "Manas published a paper titled 'Weather Prediction Through Artificial Intelligence' in IJSART, focusing on machine learning-based weather forecasting and decision-support systems.";
        case 'leadership':
            return "He has led large technical and innovation initiatives as Student President of IIC, Project Lead for Project Morpheus, and Technical Head for NSS, organizing events with hundreds of participants.";
        case 'skills':
            return "Manas's technical skills include Python, NumPy, Pandas, Gazebo Simulation, ROS 2 exploration, Autodesk Fusion 360, Canva, and AI productivity tools like ChatGPT.";
        case 'certifications':
            return "He is certified as an Innovation Ambassador by the Ministry of Education, completed an AI Tools & ChatGPT workshop, and completed an internship in startup entrepreneurship.";
        case 'contact':
            return "You can contact Manas at manaskale143@gmail.com or +91 9145005557, and he is based in Olkaiwadi, Kusgaon BK, Lonavala – 410401.";
        default:
            return null;
    }
}

async function processMessage(message) {
    const lowerMessage = message.toLowerCase();
    const section = getSectionFromMessage(lowerMessage);
    const wantsNavigation = section && isNavigationRequest(lowerMessage);

    if (wantsNavigation) {
        respondAndNavigate(`Navigating to the ${section} section for you.`, section);
        return;
    }

    if (section) {
        const answer = getPortfolioAnswer(section);
        if (answer) {
            respondWithInfo(answer, section);
            return;
        }
    }

    if (lowerMessage.includes('today') && lowerMessage.includes('date')) {
        const today = new Date();
        const dateString = today.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const response = `Today's date is ${dateString}.`;
        addMessage(response, 'bot');
        speak(response);
        return;
    }

    if (lowerMessage.includes('yesterday') && lowerMessage.includes('ipl')) {
        const response = "I don't have live sports updates in this demo. Please check a current sports news source for yesterday's IPL winner.";
        addMessage(response, 'bot');
        speak(response);
        return;
    }

    if (!lowerMessage.includes('api key') && !lowerMessage.includes('secret')) {
        await answerWithGPT(message);
        return;
    }

    const fallback = "I'm Jarvis, an AI assistant for Manas's portfolio. I can answer questions about his education, projects, skills, leadership, and contact details. What would you like to know?";
    addMessage(fallback, 'bot');
    speak(fallback);
}

function getOpenAIApiUrl() {
    if (window.location.protocol === 'file:') {
        return 'http://localhost:3000/api/openai';
    }
    return '/api/openai';
}


async function answerWithGPT(userMessage) {
    const loadingDiv = document.createElement('div');
    loadingDiv.className = 'message bot';
    loadingDiv.textContent = 'Thinking...';
    chatMessages.appendChild(loadingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    try {
        const gptResponse = await queryOpenAI(userMessage);
        loadingDiv.textContent = gptResponse;
        speak(gptResponse);
    } catch (error) {
        console.error('GPT request failed', error);
        const errorMessage = String(error).toLowerCase();
        if (errorMessage.includes('openai api key not configured')) {
            loadingDiv.textContent = "GPT proxy is running, but the server is missing OPENAI_API_KEY. Set the environment variable and restart the server.";
            speak("GPT proxy is running, but the server is missing OPENAI API key. Set the environment variable and restart the server.");
        } else if (window.location.protocol === 'file:') {
            loadingDiv.textContent = "GPT requires the page to be served from a local server. Start the Node server and open http://localhost:3000/index.html.";
            speak("GPT requires the page to be served from a local server. Start the Node server and open http://localhost:3000 slash index dot html.");
        } else {
            loadingDiv.textContent = "I couldn't fetch a GPT response right now, but I can still answer from my portfolio knowledge.";
            speak("I couldn't fetch a GPT response right now, but I can still answer from my portfolio knowledge.");
            const fallback = "Please ask me about Manas's portfolio, education, projects, achievements, or leadership.";
            addMessage(fallback, 'bot');
            speak(fallback);
        }
    }
}

async function queryOpenAI(message) {
    const systemPrompt = `You are Jarvis, the AI assistant for the portfolio website of Manas Pandurang Kale. Answer politely, accurately, and clearly. Use portfolio information when relevant. If a current-events question cannot be answered from existing knowledge, say that live updates are not available.`;

    const response = await fetch(OPENAI_API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: OPENAI_MODEL,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: message }
            ],
            temperature: 0.7,
            max_tokens: 250
        })
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`OpenAI error: ${response.status} ${errorText}`);
    }

    const data = await response.json();
    return data.choices?.[0]?.message?.content?.trim() || 'I could not generate a response from GPT.';
}

function respondAndNavigate(response, sectionId) {
    addMessage(response, 'bot');
    speak(response, () => {
        scrollToSection(sectionId);
        highlightSection(sectionId);
    });
}

function respondWithInfo(info, sectionId) {
    addMessage(info, 'bot');
    speak(info);

    // Add redirect link
    setTimeout(() => {
        const linkDiv = document.createElement('div');
        linkDiv.className = 'message bot';
        linkDiv.innerHTML = `<a href="#" class="redirect-link" data-section="${sectionId}">View on website</a>`;
        chatMessages.appendChild(linkDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Add event listener to the link
        linkDiv.querySelector('.redirect-link').addEventListener('click', (e) => {
            e.preventDefault();
            scrollToSection(sectionId);
            highlightSection(sectionId);
            toggleChat(); // Close chat after navigation
        });
    }, 1000);
}