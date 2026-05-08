# Portfolio Website with Jarvis AI Chatbot

A modern portfolio website featuring an AI-powered chatbot assistant named Jarvis, showcasing Manas Pandurang Kale's background in robotics, AI, and leadership.

## Features

- **Loading Screen**: Jarvis greets visitors with a spoken welcome message and captions
- **Comprehensive Portfolio**: Complete resume information including education, achievements, projects, research, leadership roles, skills, and certifications
- **Guided Tour**: "Guide Me Through" button for automatic navigation through all portfolio sections
- **Interactive Chat**: Chat with Jarvis to get detailed information, navigate sections, and ask questions
- **Voice Integration**: Text-to-speech with middle-aged voice for Jarvis
- **Smart Navigation**: Chatbot can redirect to specific sections and highlight information
- **Responsive Design**: Works on desktop and mobile devices

## Portfolio Sections

- **About**: Career objective and professional summary
- **Education**: B.E. Computer Engineering with honors in Data Science & Visualization
- **Achievements**: National and state-level robotics competition wins
- **Projects**: AI Reality Gap Analyzer, Autonomous Drone Project, Robotics & Maze Solving Systems
- **Research**: Published paper on AI-based weather prediction
- **Leadership**: Extensive experience in event organization and student leadership roles
- **Skills**: Technical skills in Python, robotics, AI, and soft skills
- **Certifications**: Innovation Ambassador, AI tools, and entrepreneurship training
- **Contact**: Complete contact information

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Web Speech API for text-to-speech

## Jarvis AI Assistant Capabilities

Jarvis can answer questions about:

- **Personal Information**: Background, education, career goals
- **Achievements**: Robotics competitions, awards, recognitions
- **Projects**: Detailed explanations of AI Reality Gap Analyzer, drone project, maze solving systems
- **Research**: Weather prediction publication and focus areas
- **Leadership**: Event organization, team leadership, coordination roles
- **Skills**: Technical proficiencies, tools, languages
- **Certifications**: Training programs and qualifications
- **Contact**: How to reach Manas

## Setup

1. Clone or download the project files
2. Install dependencies:
   - Open a terminal in the project folder
   - Run `npm install`
3. Set your OpenAI API key and start the server using one of these methods:
   - Create a `.env` file in the project folder with:
     - `OPENAI_API_KEY=your-key-here`
   - Or set the environment variable directly:
     - PowerShell:
       - `$env:OPENAI_API_KEY = "your-key-here"`
       - `npm start`
     - Linux/macOS:
       - `export OPENAI_API_KEY="your-key-here"`
       - `npm start`
   - If you do not set `OPENAI_API_KEY`, GPT will fail with a server error.
4. Open `http://localhost:3000/index.html` in a browser

## Browser Compatibility

- Chrome/Edge: Full support for speech synthesis
- Firefox: Limited speech synthesis support
- Safari: Basic support

## Customization

### Portfolio Content
Edit the `portfolioData` object in `script.js` to update:
- Personal information and contact details
- Education, achievements, and projects
- Skills, certifications, and leadership roles

### Styling
Modify `styles.css` to change:
- Color scheme (currently uses blue/purple gradient)
- Layout and spacing
- Animations and transitions

### Voice Settings
Adjust voice parameters in the `speak()` function:
- `rate`: Speech speed (0.1 to 10)
- `pitch`: Voice pitch (0 to 2)
- Voice selection in `getMiddleAgedVoice()`

## Future Enhancements

- Integration with AI APIs for more dynamic responses
- Voice recognition for hands-free interaction
- Analytics tracking for user interactions
- Multi-language support
- Resume PDF download feature

## Notes

- Speech synthesis requires browser support and may not work in all environments
- For production use, consider adding error handling for unsupported browsers
- The chatbot uses rule-based responses optimized for Manas's background