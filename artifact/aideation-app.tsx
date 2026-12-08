import React, { useState } from 'react';
import { Lightbulb, Zap, Sparkles, RotateCcw, Play, CheckCircle, RefreshCw } from 'lucide-react';

const AIdeationApp = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [challenge, setChallenge] = useState('');
  const [constraints, setConstraints] = useState('');
  const [goals, setGoals] = useState('');
  const [sparks, setSparks] = useState([]);
  const [selectedSpark, setSelectedSpark] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [whimsicalMode, setWhimsicalMode] = useState(null);
  const [rejectionCount, setRejectionCount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationType, setCelebrationType] = useState('spark');
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [emergencyStep, setEmergencyStep] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [awaitingUserInput, setAwaitingUserInput] = useState(false);
  const [showShareCard, setShowShareCard] = useState(false);
  const [shareableContent, setShareableContent] = useState('');
  const [newcomerMode, setNewcomerMode] = useState(false);
  const [newcomerStep, setNewcomerStep] = useState(0);
  const [showThinking, setShowThinking] = useState(false);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [confetti, setConfetti] = useState([]);
  const [sparkPop, setSparkPop] = useState(null);

  const whimsicalModes = [
    { id: 'metaphors', name: 'Only Metaphors', description: 'All ideas must be expressed as metaphors' },
    { id: 'five-words', name: '5-Word Max', description: 'Each idea limited to 5 words' },
    { id: 'no-nouns', name: 'No Nouns', description: 'Express ideas without using nouns' },
    { id: 'opposite-day', name: 'Opposite Day', description: 'Think backwards from the problem' }
  ];

  const triggerCelebration = (type) => {
    setCelebrationType(type);
    setShowCelebration(true);
    
    // Add confetti for special moments
    if (type === 'completion' || type === 'newcomer-complete') {
      createConfetti();
    }
    
    setTimeout(() => setShowCelebration(false), 2000);
  };

  const createConfetti = () => {
    const colors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#EF4444'];
    const newConfetti = [];
    
    for (let i = 0; i < 50; i++) {
      newConfetti.push({
        id: Math.random(),
        left: Math.random() * 100,
        delay: Math.random() * 3000,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4
      });
    }
    
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 4000);
  };

  const triggerSparkPop = (index) => {
    setSparkPop(index);
    setTimeout(() => setSparkPop(null), 600);
  };

  const triggerEmergencyMode = () => {
    setEmergencyMode(true);
    setEmergencyStep(0);
    setTimeout(() => setEmergencyStep(1), 3000);
    setTimeout(() => setEmergencyStep(2), 6000);
  };

  const exitEmergencyMode = () => {
    setEmergencyMode(false);
    setEmergencyStep(0);
  };

  const detectEmergency = (text) => {
    const emergencyWords = ['stuck', 'frustrated', 'impossible', 'overwhelmed', 'blocked'];
    return emergencyWords.some(word => text.toLowerCase().includes(word));
  };

  const generateAdvancedSparks = () => {
    const sparkLibrary = {
      playful: [
        { title: 'Ask a Fool', description: 'Find someone unrelated to your field. What would they suggest?', methodology: 'Creative Whack Pack' },
        { title: 'Honor Your Error', description: 'What if your mistake is actually pointing toward the solution?', methodology: 'Oblique Strategies' },
        { title: 'Combine Opposites', description: 'Take two opposing ideas and create a hybrid solution.', methodology: 'KnowBrainer' }
      ],
      logical: [
        { title: 'State It Clearly', description: 'Write your challenge in one sentence. Rewrite it 5 different ways.', methodology: 'Oblique Strategies' },
        { title: 'Criteria Matrix', description: 'List 5 success criteria. Score each solution against all criteria.', methodology: 'KnowBrainer' },
        { title: 'Minimum Viable Solution', description: 'Create the simplest version that proves your core idea.', methodology: 'Innovation Tactics' }
      ],
      wild: [
        { title: 'Short Circuit', description: 'Skip logical steps. Jump to the most outrageous solution.', methodology: 'Oblique Strategies' },
        { title: 'Reverse Everything', description: 'Instead of solving it, what would create this problem?', methodology: 'Thinkpak' },
        { title: 'Future Self Wisdom', description: 'What would the you who solved this advise current you?', methodology: 'ValAdd Insight' }
      ]
    };

    return [
      { type: 'playful', emoji: '🌱', ...sparkLibrary.playful[Math.floor(Math.random() * 3)] },
      { type: 'logical', emoji: '🧭', ...sparkLibrary.logical[Math.floor(Math.random() * 3)] },
      { type: 'wild', emoji: '🌀', ...sparkLibrary.wild[Math.floor(Math.random() * 3)] }
    ];
  };

  const generateSparks = async (challengeText) => {
    if (!challengeText?.trim()) return;
    
    setLoading(true);
    setShowThinking(true); // Show thinking animation immediately
    
    if (detectEmergency(challengeText)) {
      setTimeout(() => {
        if (window.confirm('I noticed you might be feeling stuck. Activate Creative Emergency Mode?')) {
          triggerEmergencyMode();
          setLoading(false);
          setShowThinking(false);
          return;
        }
      }, 1000);
    }

    try {
      // Check for Claude API availability
      if (typeof window !== 'undefined' && window.fetch) {
        try {
          const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1000,
              messages: [{
                role: "user",
                content: `Generate 3 creative sparks for: "${challengeText}"
                
                Context: ${constraints || 'None'}
                Goals: ${goals || 'Creative breakthrough'}
                ${whimsicalMode ? `Special constraint: ${whimsicalMode.description}` : ''}
                
                Return ONLY valid JSON in this exact format:
                {
                  "sparks": [
                    {"type": "playful", "emoji": "🌱", "title": "...", "description": "...", "methodology": "..."},
                    {"type": "logical", "emoji": "🧭", "title": "...", "description": "...", "methodology": "..."},
                    {"type": "wild", "emoji": "🌀", "title": "...", "description": "...", "methodology": "..."}
                  ]
                }`
              }]
            })
          });

          if (response.ok) {
            const data = await response.json();
            const responseText = data.content[0].text;
            
            // Clean up potential markdown formatting
            const cleanedText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            const parsed = JSON.parse(cleanedText);
            
            if (parsed.sparks && Array.isArray(parsed.sparks) && parsed.sparks.length === 3) {
              setSparks(parsed.sparks);
              setCurrentStep('sparks');
              setLoading(false);
              setShowThinking(false); // Hide thinking when content is ready
              return;
            }
          }
        } catch (apiError) {
          console.log('API call failed, using fallback sparks');
        }
      }
      
      // Fallback to local sparks
      setSparks(generateAdvancedSparks());
      setCurrentStep('sparks');
    } catch (error) {
      console.error('Error generating sparks:', error);
      setSparks(generateAdvancedSparks());
      setCurrentStep('sparks');
    } finally {
      setLoading(false);
      setShowThinking(false); // Always hide thinking when done
    }
  };

  const getNextActionForSpark = (spark) => {
    const actionMap = {
      'State It Clearly': 'Write your challenge in one clear sentence below. Then rewrite it 3 different ways.',
      'Ask a Fool': 'Think of someone who knows nothing about your field. What question would they ask?',
      'Combine Opposites': 'List two completely opposite approaches to your challenge.',
      'Short Circuit': 'Write down the most outrageous solution you can imagine.',
      'Reverse Everything': 'Describe what would make this problem worse.',
      'Future Self Wisdom': 'Imagine you solved this a year from now. What advice would you give?',
      'Criteria Matrix': 'List 3 criteria that any good solution must meet.',
      'Minimum Viable Solution': 'Describe the smallest version that would work.'
    };
    
    return actionMap[spark.title] || 'Take a moment to explore this approach and share what comes up.';
  };

  const getQuestionForSpark = (spark) => {
    const questionMap = {
      'State It Clearly': 'What did you discover when you rewrote your challenge different ways?',
      'Ask a Fool': 'What would that outsider question reveal about your assumptions?',
      'Combine Opposites': 'How could you blend these opposite approaches into something new?',
      'Short Circuit': 'What makes that outrageous idea appealing? What could you adapt?',
      'Reverse Everything': 'Now flip it - what would prevent those problems?',
      'Future Self Wisdom': 'What does your future self see that you might be missing?',
      'Criteria Matrix': 'Which criterion is most important? Why?',
      'Minimum Viable Solution': 'What would you need to start on this smallest version today?'
    };
    
    return questionMap[spark.title] || 'What insights are emerging for you?';
  };

  const expandSpark = async (spark) => {
    setSelectedSpark(spark);
    setCurrentStep('expansion');
    triggerCelebration('spark');
    
    try {
      // Try Claude API first
      if (typeof window !== 'undefined' && window.fetch) {
        try {
          const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1000,
              messages: [{
                role: "user",
                content: `The user chose "${spark.title}" for their challenge: "${challenge}"
                
                Provide an enthusiastic response that:
                1. Celebrates their choice and explains why this ${spark.methodology} approach is powerful
                2. Gives specific guidance on how to apply this technique
                3. Asks them to actually DO the technique right now
                4. Ends with a specific question that invites them to share their work
                
                Keep it conversational, encouraging, and action-oriented in the spirit of "Just Do The Thing".
                
                Format as ONLY valid JSON:
                {
                  "response": "Your enthusiastic guidance",
                  "nextAction": "Specific instruction for what they should do right now",
                  "question": "Question asking them to share their work or thoughts"
                }`
              }]
            })
          });

          if (response.ok) {
            const data = await response.json();
            const responseText = data.content[0].text;
            const cleanedText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            const parsed = JSON.parse(cleanedText);
            
            const assistantResponse = {
              role: 'assistant',
              content: parsed.response,
              nextAction: parsed.nextAction,
              question: parsed.question,
              awaitingInput: true
            };
            
            setConversationHistory([
              { role: 'user', content: `I chose: ${spark.title}` },
              assistantResponse
            ]);
            setAwaitingUserInput(true);
            return;
          }
        } catch (apiError) {
          console.log('API call failed, using fallback response');
        }
      }
      
      // Fallback response
      const assistantResponse = {
        role: 'assistant',
        content: `Perfect choice! "${spark.title}" is a powerful ${spark.methodology} technique that helps break through conventional thinking patterns. This approach works by challenging your assumptions and forcing you to see your challenge from a completely fresh perspective.`,
        nextAction: getNextActionForSpark(spark),
        question: getQuestionForSpark(spark),
        awaitingInput: true
      };
      
      setConversationHistory([
        { role: 'user', content: `I chose: ${spark.title}` },
        assistantResponse
      ]);
      setAwaitingUserInput(true);
    } catch (error) {
      console.error('Error expanding spark:', error);
      const assistantResponse = {
        role: 'assistant',
        content: `Great choice! "${spark.title}" is exactly what we need right now. Let's dive in and make this real.`,
        nextAction: getNextActionForSpark(spark),
        question: getQuestionForSpark(spark),
        awaitingInput: true
      };
      
      setConversationHistory([
        { role: 'user', content: `I chose: ${spark.title}` },
        assistantResponse
      ]);
      setAwaitingUserInput(true);
    }
  };

  const handleUserResponse = async () => {
    if (!userInput.trim()) return;
    
    const userMessage = { role: 'user', content: userInput };
    const updatedHistory = [...conversationHistory, userMessage];
    setConversationHistory(updatedHistory);
    setUserInput('');
    setAwaitingUserInput(false);
    
    try {
      // Try Claude API first
      if (typeof window !== 'undefined' && window.fetch) {
        try {
          const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "claude-sonnet-4-20250514",
              max_tokens: 1000,
              messages: [{
                role: "user",
                content: `The user is working on: "${challenge}"
                They chose the "${selectedSpark?.title}" approach and just shared: "${userInput}"
                
                Previous conversation: ${JSON.stringify(updatedHistory)}
                
                Respond as an enthusiastic creative facilitator in the spirit of "Just Do The Thing":
                1. Acknowledge what they shared with specific observations
                2. Build on their thinking with creative insights
                3. Suggest a concrete next step or creative technique
                4. Ask a follow-up question that deepens their exploration
                
                Keep the momentum going! This is about doing, not just thinking.
                
                Format as ONLY valid JSON:
                {
                  "response": "Your enthusiastic response with specific observations",
                  "nextAction": "Concrete next step they can take",
                  "question": "Follow-up question to continue the exploration"
                }`
              }]
            })
          });

          if (response.ok) {
            const data = await response.json();
            const responseText = data.content[0].text;
            const cleanedText = responseText.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
            const parsed = JSON.parse(cleanedText);
            
            const assistantResponse = {
              role: 'assistant',
              content: parsed.response,
              nextAction: parsed.nextAction,
              question: parsed.question,
              awaitingInput: true
            };
            
            setConversationHistory([...updatedHistory, assistantResponse]);
            setAwaitingUserInput(true);
            
            // Show share option after meaningful exchange
            if (updatedHistory.length >= 3) {
              const content = generateShareableContent();
              setShareableContent(content);
              setTimeout(() => setShowShareCard(true), 2000);
            }
            return;
          }
        } catch (apiError) {
          console.log('API call failed, using fallback response');
        }
      }
      
      // Fallback response
      const assistantResponse = {
        role: 'assistant',
        content: `I can see you're really thinking this through! What you shared reveals some interesting angles. Let's keep building on this momentum.`,
        nextAction: 'Take what you just discovered and push it one step further.',
        question: 'What would happen if you tried this approach right now?',
        awaitingInput: true
      };
      
      setConversationHistory([...updatedHistory, assistantResponse]);
      setAwaitingUserInput(true);
      
      // Show share option after meaningful exchange
      if (updatedHistory.length >= 3) {
        const content = generateShareableContent();
        setShareableContent(content);
        setTimeout(() => setShowShareCard(true), 2000);
      }
    } catch (error) {
      console.error('Error in user response:', error);
      const fallbackResponse = {
        role: 'assistant',
        content: `Interesting insight! I can see this is opening up new possibilities for you.`,
        nextAction: 'Build on what you just shared with one concrete experiment.',
        question: 'What wants to emerge next from this exploration?',
        awaitingInput: true
      };
      
      setConversationHistory([...updatedHistory, fallbackResponse]);
      setAwaitingUserInput(true);
      
      // Show share option after meaningful exchange
      if (updatedHistory.length >= 3) {
        const content = generateShareableContent();
        setShareableContent(content);
        setTimeout(() => setShowShareCard(true), 2000);
      }
    }
  };

  const generateShareableContent = () => {
    if (!selectedSpark || conversationHistory.length < 2) return '';
    
    // Find the user's most recent substantial response
    const userResponses = conversationHistory.filter(entry => entry.role === 'user' && entry.content.length > 20);
    const lastUserResponse = userResponses[userResponses.length - 1];
    
    // Extract key insight from their response
    const insight = lastUserResponse ? 
      lastUserResponse.content.split('.')[0].substring(0, 80) + '...' : 
      'Creative breakthrough in progress';
    
    return `🧠 Just had a creative breakthrough with AIdeation.dev
💡 Challenge: "${challenge.substring(0, 60)}${challenge.length > 60 ? '...' : ''}"
🎯 Best spark: "${insight}"
#creativity #innovation #AIdeation`;
  };

  const handleShare = (platform) => {
    const content = shareableContent || generateShareableContent();
    const encodedContent = encodeURIComponent(content);
    const url = encodeURIComponent('https://aideation.dev');
    
    const shareUrls = {
      twitter: `https://twitter.com/intent/tweet?text=${encodedContent}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}&summary=${encodedContent}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${encodedContent}`
    };
    
    if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      triggerCelebration('action');
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      triggerCelebration('action');
    }
  };

  const resetSession = () => {
    setCurrentStep('welcome');
    setChallenge('');
    setConstraints('');
    setGoals('');
    setSparks([]);
    setSelectedSpark(null);
    setConversationHistory([]);
    setRejectionCount(0);
    setWhimsicalMode(null);
    setEmergencyMode(false);
    setEmergencyStep(0);
    setUserInput('');
    setAwaitingUserInput(false);
    setShowShareCard(false);
    setShareableContent('');
    setNewcomerMode(false);
    setNewcomerStep(0);
    setShowThinking(false);
    setConfetti([]);
    setSparkPop(null);
  };

  // Smart rotating placeholders
  const challengePlaceholders = [
    "I want to make my morning routine more energizing and efficient...",
    "My team meetings feel boring and unproductive - need fresh ideas...",
    "I'm stuck on naming my new side project - it's about sustainable living...",
    "Need creative ways to stay motivated while working from home...",
    "Want to redesign my living space but have a tiny budget...",
    "Looking for unique date ideas that don't involve dinner and movies...",
    "My presentation next week needs to be memorable and engaging...",
    "Trying to build better habits but keep falling off track...",
    "Need innovative ways to network in my industry without being pushy...",
    "Want to teach my kids about money in fun, hands-on ways..."
  ];

  // Rotate placeholder every 3 seconds when field is empty
  React.useEffect(() => {
    if (!challenge.trim()) {
      const interval = setInterval(() => {
        setPlaceholderIndex(prev => (prev + 1) % challengePlaceholders.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [challenge, challengePlaceholders.length]);

  const handleReject = () => {
    const newCount = rejectionCount + 1;
    setRejectionCount(newCount);
    
    if (newCount >= 3) {
      if (window.confirm('Having trouble finding the right spark? Activate Creative Emergency Mode?')) {
        triggerEmergencyMode();
        return;
      }
    }
    generateSparks(challenge);
  };

  const startNewcomerFlow = () => {
    setNewcomerMode(true);
    setNewcomerStep(0);
    setCurrentStep('newcomer');
  };

  const exitNewcomerMode = () => {
    setNewcomerMode(false);
    setNewcomerStep(0);
    setCurrentStep('welcome');
  };

  const nextNewcomerStep = () => {
    setShowThinking(true);
    setTimeout(() => {
      setNewcomerStep(prev => prev + 1);
      setShowThinking(false);
    }, 1200); // Show thinking animation for 1.2 seconds
  };

  const generateSparksFromNewcomer = () => {
    setShowThinking(true);
    setNewcomerMode(false);
    // Trigger celebration for completing newcomer flow
    setTimeout(() => triggerCelebration('newcomer-complete'), 500);
    // Don't set timeout here - let generateSparks handle the timing
    generateSparks(challenge);
  };

  const newcomerSteps = [
    {
      title: "Welcome to AI-Powered Creativity! 🎉",
      content: "Hi there! I'm here to help you discover new ideas and solutions. Think of me as your creative thinking partner - I'll suggest different ways to approach your challenge, and you pick what feels right.",
      action: "Ready to see how this works?",
      buttonText: "Let's go!"
    },
    {
      title: "What's on your mind? 💭",
      content: "First, tell me about something you're working on. It could be anything - a work project, personal goal, creative endeavor, or problem you're trying to solve. Don't worry about making it perfect!",
      action: "Type it in simple terms, like you're telling a friend:",
      buttonText: "Got it!",
      showInput: true,
      inputPlaceholder: "For example: 'I want to make my morning routine better' or 'Need ideas for my team meeting'"
    },
    {
      title: "Perfect! Now let's add some context 📝",
      content: "Great start! Now I'll help you think about any limits or goals. This helps me suggest ideas that actually work for your situation.",
      action: "Are there any constraints I should know about?",
      buttonText: "Continue",
      showInput: true,
      inputPlaceholder: "Like: 'Only have 30 minutes' or 'Budget is tight' or 'Team is remote' (or leave blank if none)"
    },
    {
      title: "What does success look like? 🎯",
      content: "Last question before we get creative! Knowing what you're aiming for helps me suggest the most useful approaches.",
      action: "What would make this a win?",
      buttonText: "Get my sparks!",
      showInput: true,
      inputPlaceholder: "Like: 'Feel more energized' or 'Get everyone engaged' or 'Save time' (or leave blank)"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="relative">
              {/* Decorative elements around the logo */}
              <div className="absolute -top-8 -left-8 w-3 h-3 bg-gray-400 rounded-full opacity-60"></div>
              <div className="absolute -bottom-6 -right-6 w-2 h-2 bg-gray-500 rounded-full opacity-40"></div>
              <div className="absolute top-12 -left-12 grid grid-cols-3 gap-1">
                {Array(9).fill(0).map((_, i) => (
                  <div key={i} className="w-1 h-1 bg-gray-400 rounded-full opacity-50"></div>
                ))}
              </div>
              
              {/* Main logo container */}
              <div className="relative w-20 h-20">
                {/* Outer green ring */}
                <div className="absolute inset-0 rounded-full border-4 border-green-500 transform rotate-12">
                  {/* Arrow decoration */}
                  <div className="absolute -top-2 right-2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-green-500 transform rotate-45"></div>
                </div>
                
                {/* Inner yellow circle with lightbulb */}
                <div className="absolute inset-2 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-full flex items-center justify-center border-2 border-gray-800 shadow-lg">
                  <Lightbulb className="h-8 w-8 text-gray-800" strokeWidth={2.5} />
                </div>
                
                {/* Small plus sign */}
                <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
                  <div className="w-3 h-3 relative">
                    <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-600 transform -translate-y-1/2"></div>
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-600 transform -translate-x-1/2"></div>
                  </div>
                </div>
                
                {/* Small info icon */}
                <div className="absolute -right-3 bottom-1">
                  <div className="w-4 h-4 bg-green-500 rounded-sm flex items-center justify-center">
                    <span className="text-white text-xs font-bold">i</span>
                  </div>
                </div>
              </div>
              
              {/* Shadow effect */}
              <div className="absolute top-1 left-1 w-20 h-20 bg-gray-300 rounded-full opacity-30 -z-10"></div>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">AIdeation</h1>
          <p className="text-gray-600">Generate, refine, and act on your best ideas faster</p>
        </div>

        {/* Confetti Animation */}
        {confetti.length > 0 && (
          <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
            {confetti.map((piece) => (
              <div
                key={piece.id}
                className="absolute animate-bounce"
                style={{
                  left: `${piece.left}%`,
                  top: '-10px',
                  animationDelay: `${piece.delay}ms`,
                  animationDuration: '3s',
                  animationTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
                }}
              >
                <div
                  className="rounded-full animate-spin"
                  style={{
                    width: `${piece.size}px`,
                    height: `${piece.size}px`,
                    backgroundColor: piece.color,
                    animationDuration: '2s'
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* Thinking Overlay */}
        {showThinking && (
          <div className="fixed inset-0 bg-blue-900 bg-opacity-90 z-50 flex items-center justify-center">
            <div className="max-w-md w-full mx-4 text-center text-white">
              <div className="mb-6">
                <div className="relative mx-auto w-20 h-20">
                  {/* Animated brain icon */}
                  <div className="absolute inset-0 rounded-full border-4 border-blue-300 animate-pulse"></div>
                  <div className="absolute inset-2 rounded-full border-2 border-blue-200 animate-ping"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-3xl animate-bounce">
                    🧠
                  </div>
                </div>
              </div>
              
              <h3 className="text-xl font-bold mb-2">Processing your input...</h3>
              <p className="text-blue-200">
                {newcomerStep === 0 && "Getting ready to help you think creatively!"}
                {newcomerStep === 1 && "Understanding your challenge..."}
                {newcomerStep === 2 && "Considering your constraints..."}
                {newcomerStep === 3 && "Preparing personalized creative sparks..."}
                {!newcomerMode && currentStep === 'welcome' && "Generating your creative sparks..."}
                {!newcomerMode && currentStep !== 'welcome' && "Working on your request..."}
              </p>
              
              {/* Animated dots */}
              <div className="flex justify-center gap-1 mt-4">
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-2 h-2 bg-blue-300 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
              </div>
            </div>
          </div>
        )}
        {/* Emergency Mode Overlay */}
        {emergencyMode && (
          <div className="fixed inset-0 bg-red-900 bg-opacity-95 z-50 flex items-center justify-center">
            <div className="max-w-2xl w-full mx-4 text-center text-white">
              
              {emergencyStep === 0 && (
                <div>
                  <div className="text-6xl mb-4">🚨</div>
                  <h2 className="text-3xl font-bold mb-4">Creative Emergency Mode</h2>
                  <p className="text-xl mb-8">Let's pause and reset</p>
                  <div className="w-24 h-24 mx-auto rounded-full border-4 border-white animate-pulse"></div>
                  <p className="text-xl mt-4">Take a deep breath...</p>
                </div>
              )}

              {emergencyStep === 1 && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">Quick Reality Check</h2>
                  <div className="grid gap-6 mb-8">
                    <div className="bg-white bg-opacity-10 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-2">What would "good enough" look like?</h3>
                    </div>
                    <div className="bg-white bg-opacity-10 rounded-lg p-6">
                      <h3 className="text-xl font-bold mb-2">What's the smallest possible step?</h3>
                    </div>
                  </div>
                </div>
              )}

              {emergencyStep === 2 && (
                <div>
                  <h2 className="text-3xl font-bold mb-8">⚡ Emergency Sparks ⚡</h2>
                  <div className="grid gap-4 mb-8">
                    {generateAdvancedSparks().map((spark, i) => (
                      <div
                        key={i}
                        onClick={() => {
                          expandSpark(spark);
                          exitEmergencyMode();
                        }}
                        className="bg-white bg-opacity-10 hover:bg-opacity-20 rounded-lg p-4 cursor-pointer transition-all"
                      >
                        <div className="text-2xl mb-2">{spark.emoji}</div>
                        <h3 className="font-bold">{spark.title}</h3>
                        <p className="text-sm opacity-80">{spark.description}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={exitEmergencyMode}
                    className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-lg transition-all"
                  >
                    Exit Emergency Mode
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Emergency Button */}
        {!emergencyMode && currentStep !== 'welcome' && (
          <div className="fixed bottom-6 right-6">
            <button
              onClick={triggerEmergencyMode}
              className="bg-red-500 hover:bg-red-600 text-white p-4 rounded-full shadow-lg transition-colors"
              title="Creative Emergency Mode"
            >
              🚨
            </button>
          </div>
        )}

        {/* Celebration */}
        {showCelebration && (
          <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
            <div className={`bg-white bg-opacity-95 rounded-2xl p-6 shadow-2xl transform transition-all duration-500 ${
              showCelebration ? 'scale-100 rotate-0' : 'scale-75 rotate-12'
            }`}>
              <div className="text-2xl font-bold text-green-600 text-center mb-2">
                {celebrationType === 'spark' && 'Great choice!'}
                {celebrationType === 'action' && 'Taking action!'}
                {celebrationType === 'completion' && 'Challenge complete!'}
                {celebrationType === 'newcomer-complete' && 'Welcome to AI creativity!'}
              </div>
              <div className={`text-4xl text-center transition-all duration-300 ${
                showCelebration ? 'animate-bounce' : ''
              }`}>
                {celebrationType === 'spark' && '✨'}
                {celebrationType === 'action' && '🚀'}
                {celebrationType === 'completion' && '🏆'}
                {celebrationType === 'newcomer-complete' && '🎉'}
              </div>
            </div>
          </div>
        )}

        {/* Share Breakthrough Card */}
        {showShareCard && (
          <div className="fixed top-4 right-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6 border-2 border-purple-200 max-w-md z-40 shadow-xl">
            <div className="text-center mb-4">
              <h3 className="font-bold text-gray-800 mb-2">🎉 Share Your Creative Breakthrough!</h3>
              <div className="bg-white rounded-lg p-4 border border-gray-200 text-left">
                <pre className="whitespace-pre-wrap text-sm text-gray-700 font-medium">
                  {shareableContent}
                </pre>
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => copyToClipboard(shareableContent)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 flex items-center gap-2 text-sm transition-colors"
              >
                📋 Copy Text
              </button>
              <button
                onClick={() => handleShare('twitter')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2 text-sm transition-colors"
              >
                🐦 Twitter
              </button>
              <button
                onClick={() => handleShare('linkedin')}
                className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 flex items-center gap-2 text-sm transition-colors"
              >
                💼 LinkedIn
              </button>
              <button
                onClick={() => setShowShareCard(false)}
                className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 text-sm transition-colors"
              >
                ✕ Close
              </button>
            </div>
          </div>
        )}

        {/* Welcome Step */}
        {currentStep === 'welcome' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                What creative challenge are you exploring today?
              </h2>
              <div className="flex justify-center gap-4 text-sm">
                <button 
                  onClick={triggerEmergencyMode}
                  className="text-red-500 hover:text-red-600 underline transition-colors"
                >
                  🚨 Feeling stuck? Try Emergency Mode
                </button>
                <span className="text-gray-400">|</span>
                <button 
                  onClick={startNewcomerFlow}
                  className="text-blue-500 hover:text-blue-600 underline transition-colors"
                >
                  🤖 New to AI? Perfect!
                </button>
              </div>
            </div>
            
            <div className="space-y-6">
              <textarea
                value={challenge}
                onChange={(e) => setChallenge(e.target.value)}
                placeholder={challengePlaceholders[placeholderIndex]}
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                rows="4"
              />
              
              <input
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                placeholder="Any constraints or requirements?"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />
              
              <input
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                placeholder="What would success look like?"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
              />

              <div className="grid grid-cols-2 gap-3">
                {whimsicalModes.map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setWhimsicalMode(whimsicalMode?.id === mode.id ? null : mode)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      whimsicalMode?.id === mode.id
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    <div className="font-medium">{mode.name}</div>
                    <div className="text-sm text-gray-600">{mode.description}</div>
                  </button>
                ))}
              </div>
              
              <button
                onClick={() => generateSparks(challenge)}
                disabled={!challenge.trim() || loading || showThinking}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 px-6 rounded-lg font-medium disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
              >
                {(loading || showThinking) ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Play className="h-5 w-5" />}
                Generate Creative Sparks
              </button>
            </div>
          </div>
        )}

        {/* Newcomer Flow */}
        {currentStep === 'newcomer' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🤖</span>
                <span className="text-sm text-gray-600">AI Newcomer Guide</span>
              </div>
              <button
                onClick={exitNewcomerMode}
                className="text-gray-400 hover:text-gray-600 text-sm transition-colors"
              >
                Skip to full version →
              </button>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between text-xs text-gray-500 mb-2">
                <span>Step {newcomerStep + 1} of {newcomerSteps.length}</span>
                <span>{Math.round(((newcomerStep + 1) / newcomerSteps.length) * 100)}% complete</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((newcomerStep + 1) / newcomerSteps.length) * 100}%` }}
                ></div>
              </div>
            </div>

            {newcomerStep < newcomerSteps.length && (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    {newcomerSteps[newcomerStep].title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {newcomerSteps[newcomerStep].content}
                  </p>
                </div>

                {newcomerSteps[newcomerStep].showInput ? (
                  <div className="space-y-4">
                    <p className="font-medium text-gray-700">
                      {newcomerSteps[newcomerStep].action}
                    </p>
                    
                    {newcomerStep === 1 && (
                      <textarea
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        placeholder="For example: 'I want to make my morning routine better' or 'Need ideas for my team meeting'"
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                        rows="3"
                      />
                    )}
                    
                    {newcomerStep === 2 && (
                      <input
                        value={constraints}
                        onChange={(e) => setConstraints(e.target.value)}
                        placeholder={newcomerSteps[newcomerStep].inputPlaceholder}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                      />
                    )}
                    
                    {newcomerStep === 3 && (
                      <input
                        value={goals}
                        onChange={(e) => setGoals(e.target.value)}
                        placeholder={newcomerSteps[newcomerStep].inputPlaceholder}
                        className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                      />
                    )}

                    <button
                      onClick={() => {
                        if (newcomerStep === 3) {
                          // Final step - generate sparks with thinking animation
                          generateSparksFromNewcomer();
                        } else {
                          nextNewcomerStep();
                        }
                      }}
                      disabled={newcomerStep === 1 && !challenge.trim()}
                      className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-6 rounded-lg font-medium disabled:opacity-50 flex items-center justify-center gap-2 transition-all text-lg"
                    >
                      {newcomerStep === 3 ? <Sparkles className="h-5 w-5" /> : null}
                      {newcomerSteps[newcomerStep].buttonText}
                    </button>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="font-medium text-gray-700 mb-6">
                      {newcomerSteps[newcomerStep].action}
                    </p>
                    <button
                      onClick={nextNewcomerStep}
                      className="bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-8 rounded-lg font-medium transition-all text-lg"
                    >
                      {newcomerSteps[newcomerStep].buttonText}
                    </button>
                  </div>
                )}

                {/* Helpful tips */}
                <div className="bg-blue-50 rounded-lg p-4 mt-6">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-500 mt-1">💡</span>
                    <div className="text-sm text-blue-700">
                      {newcomerStep === 0 && "Don't worry about being 'good' at this - AI is here to help you think differently, not judge your ideas!"}
                      {newcomerStep === 1 && "The messier and more real your challenge, the better! AI works best with authentic problems."}
                      {newcomerStep === 2 && "Constraints aren't limitations - they're creative fuel! They help focus the ideas."}
                      {newcomerStep === 3 && "Success can be big or small. Even 'feeling less stuck' is a perfectly valid goal!"}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Sparks Step */}
        {currentStep === 'sparks' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose Your Creative Spark</h2>
              <p className="text-gray-600">Pick the one that energizes you most</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {loading ? (
                // Skeleton loading cards
                Array(3).fill(0).map((_, index) => (
                  <div key={index} className="border-2 border-gray-200 rounded-xl p-6 animate-pulse">
                    <div className="w-12 h-12 bg-gray-200 rounded-full mb-4"></div>
                    <div className="h-6 bg-gray-200 rounded mb-3 w-3/4"></div>
                    <div className="space-y-2 mb-4">
                      <div className="h-4 bg-gray-200 rounded w-full"></div>
                      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      <div className="h-4 bg-gray-200 rounded w-4/6"></div>
                    </div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-1"></div>
                    <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                  </div>
                ))
              ) : (
                // Actual spark cards with staggered animation
                sparks.map((spark, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      triggerSparkPop(index);
                      setTimeout(() => expandSpark(spark), 200);
                    }}
                    className={`border-2 border-gray-200 rounded-xl p-6 hover:border-green-400 hover:shadow-lg transition-all cursor-pointer opacity-0 animate-fade-in transform hover:scale-105 ${
                      sparkPop === index ? 'animate-pulse scale-110' : ''
                    }`}
                    style={{ animationDelay: `${index * 150}ms`, animationFillMode: 'forwards' }}
                  >
                    <div className={`text-4xl mb-4 transition-all duration-300 ${
                      sparkPop === index ? 'animate-spin' : ''
                    }`}>{spark.emoji}</div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{spark.title}</h3>
                    <p className="text-gray-600 mb-4">{spark.description}</p>
                    <div className="text-sm text-green-600 font-medium">
                      {spark.type.charAt(0).toUpperCase() + spark.type.slice(1)} approach
                    </div>
                    {spark.methodology && (
                      <div className="text-xs text-gray-500 italic mt-1">
                        via {spark.methodology}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
            
            <div className="flex justify-center gap-4">
              <button
                onClick={handleReject}
                disabled={loading}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <RotateCcw className="h-5 w-5 inline mr-2" />
                Generate New Sparks
              </button>
              <button
                onClick={resetSession}
                className="px-6 py-3 text-green-600 hover:bg-green-50 transition-colors"
              >
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* Expansion Step */}
        {currentStep === 'expansion' && (
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <button
              onClick={() => setCurrentStep('sparks')}
              className="text-green-600 hover:text-green-700 mb-6 transition-colors"
            >
              ← Back to Sparks
            </button>
            
            {selectedSpark && (
              <div className="bg-green-50 rounded-lg p-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{selectedSpark.emoji}</span>
                  <div>
                    <h3 className="font-semibold text-green-800">{selectedSpark.title}</h3>
                    <p className="text-green-700">{selectedSpark.description}</p>
                  </div>
                </div>
              </div>
            )}
            
            <div className="space-y-6">
              {conversationHistory.map((entry, index) => (
                <div key={index} className={entry.role === 'user' ? 'text-right' : 'text-left'}>
                  <div className={`inline-block max-w-3xl p-4 rounded-lg ${
                    entry.role === 'user' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    <div className="whitespace-pre-wrap">{entry.content}</div>
                    
                    {entry.nextAction && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="font-semibold mb-2">Try This:</h4>
                        <p className="bg-blue-50 p-3 rounded italic">{entry.nextAction}</p>
                      </div>
                    )}
                    
                    {entry.question && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <h4 className="font-semibold mb-2">Explore This:</h4>
                        <p className="font-medium text-purple-700">{entry.question}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              {awaitingUserInput && (
                <div className="bg-yellow-50 rounded-lg p-6 border-2 border-yellow-200">
                  <h3 className="font-semibold text-gray-800 mb-3">Your turn! Share your thoughts:</h3>
                  <div className="flex gap-3">
                    <textarea
                      value={userInput}
                      onChange={(e) => setUserInput(e.target.value)}
                      placeholder="Type your response here..."
                      className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                      rows="3"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleUserResponse();
                        }
                      }}
                    />
                    <button
                      onClick={handleUserResponse}
                      disabled={!userInput.trim()}
                      className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      Share
                    </button>
                  </div>
                  <p className="text-sm text-gray-600 mt-2">Press Enter to send, or Shift+Enter for new line</p>
                </div>
              )}
            </div>
            
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={() => generateSparks(challenge)}
                className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 flex items-center gap-2 transition-colors"
              >
                <Zap className="h-5 w-5" />
                Generate More Sparks
              </button>
              <button
                onClick={() => {
                  triggerCelebration('completion');
                  setTimeout(() => resetSession(), 2000);
                }}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 flex items-center gap-2 transition-all transform hover:scale-105 active:scale-95"
              >
                <CheckCircle className="h-5 w-5" />
                Mark as Done
              </button>
              <button
                onClick={resetSession}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Start New Session
              </button>
            </div>
          </div>
        )}

        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Claude and <a href="https://SnapSynapse.com/" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 transition-colors">Snap Synapse</a></p>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        
        @keyframes confetti-fall {
          0% { transform: translateY(-100vh) rotate(0deg); }
          100% { transform: translateY(100vh) rotate(720deg); }
        }
        
        .animate-confetti {
          animation: confetti-fall 3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default AIdeationApp;