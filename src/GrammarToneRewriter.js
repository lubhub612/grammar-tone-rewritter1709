import React, { useState, useEffect, useRef } from 'react';
import './GrammarToneRewriter.css';

const GrammarToneRewriter = () => {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [activeTone, setActiveTone] = useState('professional');
  const [isProcessing, setIsProcessing] = useState(false);
  const [metrics, setMetrics] = useState({
    clarity: 0,
    conciseness: 0,
    readability: 0
  });
  const [suggestions, setSuggestions] = useState([]);
  const [history, setHistory] = useState([]);
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [readingTime, setReadingTime] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('rewriter');
  const [targetAudience, setTargetAudience] = useState('general');
  const [complexity, setComplexity] = useState('medium');
  const [customInstructions, setCustomInstructions] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [exportFormat, setExportFormat] = useState('text');
  const [collaborators, setCollaborators] = useState([]);
  const [collaboratorEmail, setCollaboratorEmail] = useState('');
  const [isShared, setIsShared] = useState(false);
  const [documentTitle, setDocumentTitle] = useState('Untitled Document');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [grammarStats, setGrammarStats] = useState({ sentences: 0, passive: 0, adverbs: 0 });
  const [goals, setGoals] = useState([]);
  const [newGoal, setNewGoal] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [showTutorial, setShowTutorial] = useState(false);
  const [textAnalysis, setTextAnalysis] = useState({ sentiment: 'neutral', keywords: [] });
  const [plagiarismScore, setPlagiarismScore] = useState(0);
  const [writingStyle, setWritingStyle] = useState('neutral');
  const [activeView, setActiveView] = useState('split');
  const [autoImprove, setAutoImprove] = useState(false);
  const [textShortcuts, setTextShortcuts] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [activeTemplate, setActiveTemplate] = useState('');
  const [language, setLanguage] = useState('en');
  const [documentStats, setDocumentStats] = useState({});
  const [focusMode, setFocusMode] = useState(false);
  const [textToSpeech, setTextToSpeech] = useState({ isPlaying: false, rate: 1 });
  const [aiAssist, setAiAssist] = useState(false);
  const [versionHistory, setVersionHistory] = useState([]);
  const [currentVersion, setCurrentVersion] = useState(0);
  const [rewriteOptions, setRewriteOptions] = useState({ preserveFormatting: true, improveReadability: true });
  const [integrationStatus, setIntegrationStatus] = useState({ googleDocs: false, word: false });
  const [premiumFeatures, setPremiumFeatures] = useState({ unlocked: false });
  const [writingGoals, setWritingGoals] = useState({ targetWords: 500, currentWords: 0 });
  const [textEnhancements, setTextEnhancements] = useState({ synonyms: true, sentenceVariety: true });
  const [errorDetection, setErrorDetection] = useState({ grammar: [], spelling: [] });
  const [contentSuggestions, setContentSuggestions] = useState([]);
  const [textSummarization, setTextSummarization] = useState({ originalLength: 0, summaryLength: 0, summary: '' });
  const [citationSupport, setCitationSupport] = useState({ enabled: false, style: 'apa' });
  const [translation, setTranslation] = useState({ enabled: false, targetLanguage: 'es' });
  const [accessibility, setAccessibility] = useState({ readabilityScore: 0, suggestions: [] });
  const [brandVoice, setBrandVoice] = useState({ consistency: 0, suggestions: [] });
  const [seoAnalysis, setSeoAnalysis] = useState({ score: 0, keywords: [], suggestions: [] });
  const [outline, setOutline] = useState([]);
  const [outlineLevel, setOutlineLevel] = useState('detailed');
  const [showOutline, setShowOutline] = useState(false);
  const [contentIdeas, setContentIdeas] = useState([]);
  const [ideaCategories, setIdeaCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isGeneratingIdeas, setIsGeneratingIdeas] = useState(false);
  const [ideaQuality, setIdeaQuality] = useState('balanced'); // balanced, creative, practical
  const [contentPrompt, setContentPrompt] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGeneratingContent, setIsGeneratingContent] = useState(false);
  const [contentType, setContentType] = useState('blog');
  const [contentLength, setContentLength] = useState('medium');
  const [contentTone, setContentTone] = useState('professional');
  const [contentStyle, setContentStyle] = useState('informative');
  const [contentKeywords, setContentKeywords] = useState('');
  const [contentHistory, setContentHistory] = useState([]);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState(null);
  const [contentTemplates, setContentTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [pointsToExpand, setPointsToExpand] = useState('');
  const [expandedContent, setExpandedContent] = useState('');
  const [isExpandingContent, setIsExpandingContent] = useState(false);
  const [expansionLevel, setExpansionLevel] = useState('medium');
  const [expansionStyle, setExpansionStyle] = useState('explanation');
  const [expansionHistory, setExpansionHistory] = useState([]);
  const [selectedExpansion, setSelectedExpansion] = useState(null);
  const [condensationLevel, setCondensationLevel] = useState('medium');
  const [condensedContent, setCondensedContent] = useState('');
  const [isCondensingContent, setIsCondensingContent] = useState(false);
  const [summaryFocus, setSummaryFocus] = useState('key-points');
  const [condensationHistory, setCondensationHistory] = useState([]);
  const [selectedCondensation, setSelectedCondensation] = useState(null);
  const [repurposeFormat, setRepurposeFormat] = useState('social-media');
  const [repurposedContent, setRepurposedContent] = useState('');
  const [isRepurposingContent, setIsRepurposingContent] = useState(false);
  const [repurposePlatform, setRepurposePlatform] = useState('twitter');
  const [repurposeTone, setRepurposeTone] = useState('engaging');
  const [repurposeHistory, setRepurposeHistory] = useState([]);
  const [selectedRepurpose, setSelectedRepurpose] = useState(null);
  
  const textareaRef = useRef(null);
  const speechSynthesisRef = useRef(null);

  const tones = [
    { id: 'professional', name: 'Professional', icon: 'fa-building' },
    { id: 'friendly', name: 'Friendly', icon: 'fa-smile' },
    { id: 'formal', name: 'Formal', icon: 'fa-graduation-cap' },
    { id: 'casual', name: 'Casual', icon: 'fa-tshirt' },
    { id: 'confident', name: 'Confident', icon: 'fa-rocket' },
    { id: 'empathetic', name: 'Empathetic', icon: 'fa-heart' },
    { id: 'persuasive', name: 'Persuasive', icon: 'fa-comments' },
    { id: 'diplomatic', name: 'Diplomatic', icon: 'fa-dove' },
    { id: 'authoritative', name: 'Authoritative', icon: 'fa-crown' },
    { id: 'inspirational', name: 'Inspirational', icon: 'fa-lightbulb' },
    { id: 'conversational', name: 'Conversational', icon: 'fa-comment-dots' }
  ];

  const audiences = [
    { id: 'general', name: 'General' },
    { id: 'academic', name: 'Academic' },
    { id: 'business', name: 'Business' },
    { id: 'technical', name: 'Technical' },
    { id: 'creative', name: 'Creative' },
    { id: 'legal', name: 'Legal' },
    { id: 'medical', name: 'Medical' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'social-media', name: 'Social Media' }
  ];

  const complexityLevels = [
    { id: 'simple', name: 'Simple' },
    { id: 'medium', name: 'Medium' },
    { id: 'complex', name: 'Complex' }
  ];

  const exportFormats = [
    { id: 'text', name: 'Text', icon: 'fa-file-alt' },
    { id: 'html', name: 'HTML', icon: 'fa-code' },
    { id: 'json', name: 'JSON', icon: 'fa-file-code' },
    { id: 'pdf', name: 'PDF', icon: 'fa-file-pdf' },
    { id: 'docx', name: 'DOCX', icon: 'fa-file-word' },
    { id: 'markdown', name: 'Markdown', icon: 'fa-markdown' }
  ];

  const languages = [
    { id: 'en', name: 'English' },
    { id: 'es', name: 'Spanish' },
    { id: 'fr', name: 'French' },
    { id: 'de', name: 'German' },
    { id: 'it', name: 'Italian' },
    { id: 'pt', name: 'Portuguese' },
    { id: 'ru', name: 'Russian' },
    { id: 'zh', name: 'Chinese' },
    { id: 'ja', name: 'Japanese' }
  ];

  const writingStyles = [
    { id: 'neutral', name: 'Neutral' },
    { id: 'academic', name: 'Academic' },
    { id: 'creative', name: 'Creative' },
    { id: 'business', name: 'Business' },
    { id: 'technical', name: 'Technical' },
    { id: 'journalistic', name: 'Journalistic' },
    { id: 'storytelling', name: 'Storytelling' }
  ];

  const citationStyles = [
    { id: 'apa', name: 'APA' },
    { id: 'mla', name: 'MLA' },
    { id: 'chicago', name: 'Chicago' },
    { id: 'ieee', name: 'IEEE' },
    { id: 'harvard', name: 'Harvard' }
  ];

  // Add outline levels option
const outlineLevels = [
  { id: 'basic', name: 'Basic' },
  { id: 'detailed', name: 'Detailed' },
  { id: 'comprehensive', name: 'Comprehensive' }
];

// Add outline types option
const outlineTypes = [
  { id: 'academic', name: 'Academic Paper' },
  { id: 'blog', name: 'Blog Post' },
  { id: 'business', name: 'Business Document' },
  { id: 'email', name: 'Email' },
  { id: 'report', name: 'Report' },
  { id: 'story', name: 'Story/Narrative' }
];

  const ideaQualities = [
  { id: 'balanced', name: 'Balanced', icon: 'fa-scale-balanced' },
  { id: 'creative', name: 'Creative', icon: 'fa-lightbulb' },
  { id: 'practical', name: 'Practical', icon: 'fa-gear' }
];

  const contentTypes = [
  { id: 'blog', name: 'Blog Post', icon: 'fa-blog' },
  { id: 'article', name: 'Article', icon: 'fa-newspaper' },
  { id: 'email', name: 'Email', icon: 'fa-envelope' },
  { id: 'social', name: 'Social Media', icon: 'fa-hashtag' },
  { id: 'ad', name: 'Advertisement', icon: 'fa-ad' },
  { id: 'story', name: 'Story', icon: 'fa-book' },
  { id: 'product', name: 'Product Description', icon: 'fa-tag' },
  { id: 'bio', name: 'Bio/Profile', icon: 'fa-user' },
  { id: 'summary', name: 'Summary', icon: 'fa-file-alt' },
  { id: 'script', name: 'Video Script', icon: 'fa-video' },
  { id: 'presentation', name: 'Presentation', icon: 'fa-presentation' },
  { id: 'letter', name: 'Letter', icon: 'fa-letter' }
];

// Content lengths
const contentLengths = [
  { id: 'short', name: 'Short (1-2 paragraphs)', words: '100-200' },
  { id: 'medium', name: 'Medium (3-5 paragraphs)', words: '300-500' },
  { id: 'long', name: 'Long (6+ paragraphs)', words: '600-1000' },
  { id: 'custom', name: 'Custom Length', words: 'Variable' }
];

// Content tones
const contentTones = [
  { id: 'professional', name: 'Professional' },
  { id: 'casual', name: 'Casual' },
  { id: 'friendly', name: 'Friendly' },
  { id: 'formal', name: 'Formal' },
  { id: 'humorous', name: 'Humorous' },
  { id: 'serious', name: 'Serious' },
  { id: 'enthusiastic', name: 'Enthusiastic' },
  { id: 'educational', name: 'Educational' }
];

// Content styles
const contentStyles = [
  { id: 'informative', name: 'Informative' },
  { id: 'persuasive', name: 'Persuasive' },
  { id: 'descriptive', name: 'Descriptive' },
  { id: 'narrative', name: 'Narrative' },
  { id: 'creative', name: 'Creative' },
  { id: 'technical', name: 'Technical' },
  { id: 'conversational', name: 'Conversational' }
];

  // Expansion levels
const expansionLevels = [
  { id: 'brief', name: 'Brief', description: 'Adds minimal elaboration' },
  { id: 'medium', name: 'Medium', description: 'Balanced expansion with examples' },
  { id: 'detailed', name: 'Detailed', description: 'Comprehensive elaboration with multiple examples' },
  { id: 'comprehensive', name: 'Comprehensive', description: 'Thorough expansion with case studies and data' }
];

// Expansion styles
const expansionStyles = [
  { id: 'explanation', name: 'Explanation', icon: 'fa-comment' },
  { id: 'examples', name: 'Examples', icon: 'fa-lightbulb' },
  { id: 'story', name: 'Story', icon: 'fa-book' },
  { id: 'persuasive', name: 'Persuasive', icon: 'fa-comments' },
  { id: 'technical', name: 'Technical', icon: 'fa-cog' },
  { id: 'educational', name: 'Educational', icon: 'fa-graduation-cap' }
];

  // Condensation levels
const condensationLevels = [
  { id: 'extreme', name: 'Extreme', description: 'Most concise (10-15% of original)', percent: 10 },
  { id: 'high', name: 'High', description: 'Very concise (20-25% of original)', percent: 20 },
  { id: 'medium', name: 'Medium', description: 'Balanced (30-40% of original)', percent: 30 },
  { id: 'low', name: 'Low', description: 'Minimal reduction (50-60% of original)', percent: 50 }
];

// Summary focus options
const summaryFocusOptions = [
  { id: 'key-points', name: 'Key Points', icon: 'fa-key' },
  { id: 'overview', name: 'Overview', icon: 'fa-eye' },
  { id: 'action-items', name: 'Action Items', icon: 'fa-tasks' },
  { id: 'decision-points', name: 'Decisions', icon: 'fa-check-circle' },
  { id: 'problem-solution', name: 'Problems & Solutions', icon: 'fa-puzzle-piece' },
  { id: 'technical', name: 'Technical Details', icon: 'fa-cog' }
];

  // Repurposing formats
const repurposeFormats = [
  { id: 'social-media', name: 'Social Media', icon: 'fa-hashtag' },
  { id: 'blog', name: 'Blog Post', icon: 'fa-blog' },
  { id: 'email', name: 'Email', icon: 'fa-envelope' },
  { id: 'presentation', name: 'Presentation', icon: 'fa-presentation' },
  { id: 'video-script', name: 'Video Script', icon: 'fa-video' },
  { id: 'newsletter', name: 'Newsletter', icon: 'fa-newspaper' },
  { id: 'ad-copy', name: 'Ad Copy', icon: 'fa-ad' },
  { id: 'press-release', name: 'Press Release', icon: 'fa-bullhorn' },
  { id: 'whitepaper', name: 'Whitepaper', icon: 'fa-file-alt' },
  { id: 'case-study', name: 'Case Study', icon: 'fa-chart-line' }
];

// Social media platforms
const socialPlatforms = [
  { id: 'twitter', name: 'Twitter/X', icon: 'fa-twitter', charLimit: 280 },
  { id: 'facebook', name: 'Facebook', icon: 'fa-facebook', charLimit: 63206 },
  { id: 'instagram', name: 'Instagram', icon: 'fa-instagram', charLimit: 2200 },
  { id: 'linkedin', name: 'LinkedIn', icon: 'fa-linkedin', charLimit: 3000 },
  { id: 'tiktok', name: 'TikTok', icon: 'fa-music', charLimit: 150 },
  { id: 'pinterest', name: 'Pinterest', icon: 'fa-pinterest', charLimit: 500 },
  { id: 'youtube', name: 'YouTube', icon: 'fa-youtube', charLimit: 5000 }
];

// Repurposing tones
const repurposeTones = [
  { id: 'professional', name: 'Professional' },
  { id: 'casual', name: 'Casual' },
  { id: 'engaging', name: 'Engaging' },
  { id: 'persuasive', name: 'Persuasive' },
  { id: 'educational', name: 'Educational' },
  { id: 'inspirational', name: 'Inspirational' },
  { id: 'humorous', name: 'Humorous' },
  { id: 'urgent', name: 'Urgent' }
];

  // Text statistics calculation
  useEffect(() => {
    const words = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
    const characters = inputText.length;
    const readingTimeMinutes = Math.ceil(words / 200);
    
    setWordCount(words);
    setCharCount(characters);
    setReadingTime(readingTimeMinutes);
    setWritingGoals(prev => ({ ...prev, currentWords: words }));
    
    // Calculate grammar stats
    const sentences = inputText.split(/[.!?]+/).filter(s => s.length > 0).length;
    const passiveMatches = inputText.match(/\b(am|is|are|was|were|be|being|been)\s+[a-z]+\b/gi) || [];
    const adverbMatches = inputText.match(/\b\w+ly\b/gi) || [];
    
    setGrammarStats({
      sentences,
      passive: passiveMatches.length,
      adverbs: adverbMatches.length
    });

    // Analyze sentiment (mock)
    const positiveWords = inputText.match(/\b(good|great|excellent|amazing|wonderful|happy|pleased)\b/gi) || [];
    const negativeWords = inputText.match(/\b(bad|terrible|awful|horrible|sad|angry|disappointed)\b/gi) || [];
    
    let sentiment = 'neutral';
    if (positiveWords.length > negativeWords.length + 2) sentiment = 'positive';
    if (negativeWords.length > positiveWords.length + 2) sentiment = 'negative';

    // Extract keywords (mock)
    const wordsArray = inputText.toLowerCase().split(/\s+/);
    const wordCountMap = {};
    wordsArray.forEach(word => {
      if (word.length > 4) {
        wordCountMap[word] = (wordCountMap[word] || 0) + 1;
      }
    });
    
    const keywords = Object.entries(wordCountMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(entry => entry[0]);

    setTextAnalysis({
      sentiment,
      keywords
    });

    // Calculate plagiarism score (mock)
    setPlagiarismScore(Math.min(100, Math.floor(Math.random() * 15)));

    // Auto-improve if enabled
    if (autoImprove && inputText.length > 10) {
      processText();
    }

    // Calculate document stats
    const longSentences = inputText.split(/[.!?]+/).filter(s => s.split(/\s+/).length > 20).length;
    const veryLongWords = inputText.split(/\s+/).filter(word => word.length > 12).length;
    
    setDocumentStats({
      longSentences,
      veryLongWords,
      averageSentenceLength: sentences > 0 ? (words / sentences).toFixed(1) : 0
    });

    // Detect errors (mock)
    const grammarErrors = [
      { issue: "Passive voice", count: passiveMatches.length },
      { issue: "Adverb overuse", count: adverbMatches.length },
      { issue: "Long sentences", count: longSentences }
    ].filter(error => error.count > 0);

    const spellingErrors = [
      { word: "recieve", suggestions: ["receive"] },
      { word: "adress", suggestions: ["address"] }
    ];

    setErrorDetection({
      grammar: grammarErrors,
      spelling: spellingErrors
    });

    // Generate content suggestions (mock)
    const newContentSuggestions = [];
    if (sentences < 3 && words > 20) {
      newContentSuggestions.push("Consider adding more detail to explain your points");
    }
    if (passiveMatches.length > 3) {
      newContentSuggestions.push("Try using more active voice for clearer writing");
    }
    if (adverbMatches.length > 5) {
      newContentSuggestions.push("Reduce adverb usage for more impactful writing");
    }

    setContentSuggestions(newContentSuggestions);

    // Generate SEO analysis (mock)
    setSeoAnalysis({
      score: Math.min(100, Math.floor(Math.random() * 30) + 70),
      keywords: keywords.slice(0, 3),
      suggestions: [
        "Include more relevant keywords",
        "Add headings to improve structure",
        "Consider adding meta description"
      ]
    });

    // Generate accessibility suggestions (mock)
    setAccessibility({
      readabilityScore: Math.min(100, Math.floor(Math.random() * 25) + 75),
      suggestions: [
        "Use shorter sentences for better readability",
        "Add alt text for any images",
        "Ensure color contrast meets accessibility standards"
      ]
    });

    // Generate brand voice analysis (mock)
    setBrandVoice({
      consistency: Math.min(100, Math.floor(Math.random() * 20) + 80),
      suggestions: [
        "Maintain consistent tone throughout",
        "Use brand-specific terminology consistently",
        "Align with your brand's communication style"
      ]
    });
  }, [inputText, autoImprove]);

  // Check if current text is in favorites
  useEffect(() => {
    const isCurrentlyFavorite = favorites.some(fav => 
      fav.text === inputText && fav.tone === activeTone
    );
    setIsFavorite(isCurrentlyFavorite);

  }, [inputText, activeTone, favorites]);

  // Load templates on component mount
  useEffect(() => {
    const savedTemplates = [
      { id: 'businessEmail', name: 'Business Email', content: 'Dear [Recipient],\n\nI am writing to follow up on our recent conversation regarding [Topic].\n\nBest regards,\n[Your Name]' },
      { id: 'blogIntro', name: 'Blog Introduction', content: 'In today\'s fast-paced world, [Topic] has become increasingly important. In this article, we will explore...' },
      { id: 'productDescription', name: 'Product Description', content: 'Introducing our revolutionary [Product Name] - designed to [Key Benefit 1], [Key Benefit 2], and [Key Benefit 3].' },
      { id: 'reportSummary', name: 'Report Summary', content: 'This report provides an analysis of [Subject]. Key findings include [Finding 1], [Finding 2], and [Finding 3].' },
      { id: 'socialMediaPost', name: 'Social Media Post', content: 'Excited to share [News]! 🎉 [Description]. #hashtag' }
    ];
    setTemplates(savedTemplates);
  }, []);

  useEffect(() => {
  // ... existing code ...
  
  // Generate outline when text changes and outline is visible
  if (showOutline && inputText.length > 50) {
    generateOutline();
  }
}, [inputText, showOutline, outlineLevel]);

useEffect(() => {
  // ... existing code ...
  
  // Extract potential categories when text changes
  if (inputText.length > 100) {
    extractIdeaCategories();
  }
}, [inputText]);
  
   useEffect(() => {
  const savedTemplates = [
    { 
      id: 'blog-intro', 
      name: 'Blog Introduction', 
      prompt: 'Write an engaging introduction for a blog post about [topic] that hooks the reader',
      type: 'blog',
      tone: 'engaging'
    },
    { 
      id: 'product-desc', 
      name: 'Product Description', 
      prompt: 'Create a compelling product description for [product] that highlights its key features and benefits',
      type: 'product',
      tone: 'persuasive'
    },
    { 
      id: 'email-newsletter', 
      name: 'Email Newsletter', 
      prompt: 'Write a newsletter email about [topic] that provides value to subscribers and encourages engagement',
      type: 'email',
      tone: 'friendly'
    },
    { 
      id: 'social-post', 
      name: 'Social Media Post', 
      prompt: 'Create an engaging social media post about [topic] that encourages likes, shares, and comments',
      type: 'social',
      tone: 'casual'
    },
    { 
      id: 'story-opening', 
      name: 'Story Opening', 
      prompt: 'Write an captivating opening paragraph for a story about [theme] that draws readers in',
      type: 'story',
      tone: 'creative'
    }
  ];
  setContentTemplates(savedTemplates);
}, []);

  // Mock AI processing function
  const processText = () => {
    if (inputText.trim().length === 0) return;
    
    // Add to version history
    if (inputText !== (versionHistory[0] || {}).content) {
      setVersionHistory([{ 
        content: inputText, 
        timestamp: new Date().toISOString(),
        version: versionHistory.length + 1
      }, ...versionHistory]);
      setCurrentVersion(0);
    }
    
    // Add to history
    if (inputText !== (history[0] || {}).original) {
      setHistory([{ 
        original: inputText, 
        tone: activeTone,
        timestamp: new Date().toISOString(),
        title: documentTitle
      }, ...history.slice(0, 9)]);
    }
    
    setIsProcessing(true);
    
    // Simulate API call delay
    setTimeout(() => {
      let result = inputText;
      
      // Apply different transformations based on selected tone
      switch(activeTone) {
        case 'professional':
          result = result.replace(/\bdon't\b/gi, 'do not')
                      .replace(/\bcan't\b/gi, 'cannot')
                      .replace(/\bwanna\b/gi, 'want to')
                      .replace(/\bgonna\b/gi, 'going to')
                      .replace(/\bgotta\b/gi, 'must')
                      .replace(/\bawesome\b/gi, 'excellent');
          break;
        case 'friendly':
          result = result.replace(/\bDear\b/g, 'Hi')
                      .replace(/\bTherefore\b/g, 'So')
                      .replace(/\bHowever\b/g, 'But')
                      .replace(/\bapproximately\b/g, 'about')
                      .replace(/\brequire\b/g, 'need')
                      .replace(/\bassist\b/g, 'help');
          break;
        case 'formal':
          result = result.replace(/\bhey\b/gi, 'Dear')
                      .replace(/\bthanks\b/gi, 'Thank you')
                      .replace(/\bplease\b/gi, 'Kindly')
                      .replace(/\bsorry\b/gi, 'I apologize')
                      .replace(/\bbut\b/gi, 'however')
                      .replace(/\bso\b/gi, 'therefore');
          break;
        case 'casual':
          result = result.replace(/\bdo not\b/gi, "don't")
                      .replace(/\bcannot\b/gi, "can't")
                      .replace(/\bI would\b/gi, "I'd")
                      .replace(/\byou are\b/gi, "you're")
                      .replace(/\bwill not\b/gi, "won't")
                      .replace(/\bit is\b/gi, "it's");
          break;
        case 'confident':
          result = result.replace(/\bI think\b/gi, 'I believe')
                      .replace(/\bmaybe\b/gi, '')
                      .replace(/\bperhaps\b/gi, '')
                      .replace(/\bsort of\b/gi, '')
                      .replace(/\bkind of\b/gi, '')
                      .replace(/\bjust\b/gi, '');
          break;
        case 'empathetic':
          result = result.replace(/\bI understand\b/gi, 'I truly understand')
                      .replace(/\bproblem\b/gi, 'challenge')
                      .replace(/\bsorry\b/gi, 'I appreciate your patience')
                      .replace(/\byou should\b/gi, 'you might consider')
                      .replace(/\bfailure\b/gi, 'learning opportunity');
          break;
        case 'persuasive':
          result = result.replace(/\bgood\b/gi, 'exceptional')
                      .replace(/\bbuy\b/gi, 'invest in')
                      .replace(/\bthink about\b/gi, 'consider')
                      .replace(/\bmaybe\b/gi, 'undoubtedly')
                      .replace(/\boption\b/gi, 'opportunity');
          break;
        case 'diplomatic':
          result = result.replace(/\bwrong\b/gi, 'could be improved')
                      .replace(/\bbad\b/gi, 'less optimal')
                      .replace(/\byou must\b/gi, 'you might consider')
                      .replace(/\bfailure\b/gi, 'learning experience')
                      .replace(/\bproblem\b/gi, 'situation');
          break;
        case 'authoritative':
          result = result.replace(/\bI think\b/gi, 'research shows')
                      .replace(/\bmaybe\b/gi, 'definitely')
                      .replace(/\bperhaps\b/gi, 'without a doubt')
                      .replace(/\bsome\b/gi, 'significant evidence')
                      .replace(/\bmight\b/gi, 'will');
          break;
        case 'inspirational':
          result = result.replace(/\bcan't\b/gi, 'can')
                      .replace(/\bhard\b/gi, 'challenging')
                      .replace(/\bproblem\b/gi, 'opportunity')
                      .replace(/\bfail\b/gi, 'learn')
                      .replace(/\bgive up\b/gi, 'persevere');
          break;
        case 'conversational':
          result = result.replace(/\bhowever\b/gi, 'but')
                      .replace(/\btherefore\b/gi, 'so')
                      .replace(/\badditionally\b/gi, 'also')
                      .replace(/\bfurthermore\b/gi, 'what\'s more')
                      .replace(/\bthus\b/gi, 'so');
          break;
      }
      
      // Apply complexity adjustments
      switch(complexity) {
        case 'simple':
          result = result.replace(/\butilize\b/gi, 'use')
                      .replace(/\bapproximately\b/gi, 'about')
                      .replace(/\bterminate\b/gi, 'end')
                      .replace(/\bcommence\b/gi, 'start')
                      .replace(/\badditional\b/gi, 'more')
                      .replace(/\b facilitate\b/gi, 'help');
          break;
        case 'complex':
          result = result.replace(/\buse\b/gi, 'utilize')
                      .replace(/\babout\b/gi, 'approximately')
                      .replace(/\bend\b/gi, 'terminate')
                      .replace(/\bstart\b/gi, 'commence')
                      .replace(/\bhelp\b/gi, 'facilitate')
                      .replace(/\bmore\b/gi, 'additional');
          break;
      }
      
      // Apply audience-specific adjustments
      switch(targetAudience) {
        case 'academic':
          result = result.replace(/\bbig\b/gi, 'substantial')
                      .replace(/\bsmall\b/gi, 'limited')
                      .replace(/\bgood\b/gi, 'advantageous')
                      .replace(/\bbad\b/gi, 'problematic');
          break;
        case 'technical':
          result = result.replace(/\bproblem\b/gi, 'issue')
                      .replace(/\bfix\b/gi, 'resolve')
                      .replace(/\bexplain\b/gi, 'document')
                      .replace(/\bshow\b/gi, 'demonstrate');
          break;
        case 'legal':
          result = result.replace(/\bagreement\b/gi, 'contract')
                      .replace(/\bpromise\b/gi, 'covenant')
                      .replace(/\bstart\b/gi, 'commencement')
                      .replace(/\bend\b/gi, 'termination');
          break;
        case 'marketing':
          result = result.replace(/\bbuy\b/gi, 'invest in')
                      .replace(/\bcheap\b/gi, 'affordable')
                      .replace(/\bproduct\b/gi, 'solution')
                      .replace(/\bsell\b/gi, 'offer');
          break;
        case 'social-media':
          result = result.replace(/\bexcited\b/gi, 'thrilled')
                      .replace(/\bgood\b/gi, 'awesome')
                      .replace(/\binteresting\b/gi, 'fascinating')
                      .replace(/\bimportant\b/gi, 'crucial');
          break;
      }
      
      // Apply writing style adjustments
      switch(writingStyle) {
        case 'academic':
          result = result.replace(/\bI\b/gi, 'the author')
                      .replace(/\byou\b/gi, 'the reader')
                      .replace(/\bget\b/gi, 'obtain')
                      .replace(/\bthink\b/gi, 'contend');
          break;
        case 'business':
          result = result.replace(/\bhopefully\b/gi, 'with confidence')
                      .replace(/\btry\b/gi, 'endeavor')
                      .replace(/\bbe about\b/gi, 'pertain to');
          break;
        case 'journalistic':
          result = result.replace(/\bI think\b/gi, 'it appears')
                      .replace(/\bbeautiful\b/gi, 'picturesque')
                      .replace(/\bbad\b/gi, 'concerning');
          break;
        case 'storytelling':
          result = result.replace(/\bwalked\b/gi, 'strolled')
                      .replace(/\bsaid\b/gi, 'exclaimed')
                      .replace(/\blooked\b/gi, 'gazed');
          break;
      }
      
      // Apply some general improvements
      result = result.replace(/\bvery\b/gi, '')
                  .replace(/\breally\b/gi, '')
                  .replace(/\bquite\b/gi, '')
                  .replace(/\bactually\b/gi, '')
                  .replace(/\bas a matter of fact\b/gi, 'in fact')
                  .replace(/\bdue to the fact that\b/gi, 'because');
      
      // Apply custom instructions if provided
      if (customInstructions.includes('concise')) {
        result = result.replace(/\b\s+\b/gi, ' ').replace(/\s{2,}/gi, ' ');
      }
      
      if (customInstructions.includes('simple')) {
        result = result.replace(/\butilize\b/gi, 'use')
                    .replace(/\bapproximately\b/gi, 'about')
                    .replace(/\bterminate\b/gi, 'end');
      }

      // Apply text enhancements
      if (textEnhancements.synonyms) {
        result = result.replace(/\bgood\b/gi, 'excellent')
                    .replace(/\bbad\b/gi, 'poor')
                    .replace(/\bbig\b/gi, 'large');
      }

      if (textEnhancements.sentenceVariety && result.split(/[.!?]+/).length > 3) {
        // Simple sentence variety simulation
        const sentences = result.split(/[.!?]+/);
        if (sentences.length > 2) {
          sentences[1] = "Additionally, " + sentences[1].trim();
          result = sentences.join('. ') + '.';
        }
      }

      // Apply translation if enabled
      if (translation.enabled) {
        // Mock translation effect
        result = result + " [Translated to " + translation.targetLanguage.toUpperCase() + "]";
      }

      // Apply citation if enabled
      if (citationSupport.enabled) {
        result = result + "\n\nReferences:\n[1] Sample Reference (" + citationSupport.style.toUpperCase() + " format)";
      }
      
      setOutputText(result);
      
      // Generate text summarization
      if (inputText.length > 200) {
        const summary = inputText.split('.')[0] + '. ' + 
                       inputText.split('.')[1] + '. ' + 
                       '[Summary shortened for brevity]';
        setTextSummarization({
          originalLength: inputText.length,
          summaryLength: summary.length,
          summary: summary
        });
      }
      
      // Generate mock suggestions
      const mockSuggestions = [
        { original: "don't", suggestion: "do not", reason: "More formal" },
        { original: "can't", suggestion: "cannot", reason: "Appropriate for professional contexts" },
        { original: "very", suggestion: "[remove]", reason: "Strengthens writing by removing weak modifiers" },
        { original: "I think", suggestion: "I believe", reason: "Sounds more confident" },
        { original: "a lot", suggestion: "significantly", reason: "More precise language" }
      ].filter(s => inputText.toLowerCase().includes(s.original));
      
      setSuggestions(mockSuggestions);
      
      // Generate AI suggestions
      const mockAiSuggestions = [
        { type: "structure", text: "Consider adding an introduction paragraph", importance: "medium" },
        { type: "clarity", text: "Break this long sentence into two shorter ones", importance: "high" },
        { type: "engagement", text: "Add a rhetorical question to engage readers", importance: "low" }
      ];
      
      setAiSuggestions(mockAiSuggestions);
      
      // Update metrics (random improvements for demo)
      setMetrics({
        clarity: Math.min(100, Math.floor(Math.random() * 20) + 80),
        conciseness: Math.min(100, Math.floor(Math.random() * 25) + 75),
        readability: Math.min(100, Math.floor(Math.random() * 15) + 85)
      });
      
      setIsProcessing(false);
    }, 1500);
  };

  const handleClear = () => {
    setInputText('');
    setOutputText('');
    setSuggestions([]);
    setAiSuggestions([]);
    setMetrics({
      clarity: 0,
      conciseness: 0,
      readability: 0
    });
    setCustomInstructions('');
    setDocumentTitle('Untitled Document');
  };

  useEffect(() => {
    if (inputText.trim().length > 0 && autoImprove) {
      processText();
    }
  }, [activeTone, targetAudience, complexity, writingStyle, autoImprove]);

  const sampleText = "Hey, I'm just writing to say that I think maybe we should probably meet up to discuss the thing. I don't know, perhaps next week? Actually, I'm really very busy, but I guess we can try to figure something out.";

  const loadSample = () => {
    setInputText(sampleText);
  };

  const handleSuggestionClick = (suggestion) => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      const newText = inputText.replace(
        new RegExp(`\\b${suggestion.original}\\b`, 'gi'), 
        suggestion.suggestion === '[remove]' ? '' : suggestion.suggestion
      );
      setInputText(newText);
    }
  };

  const loadFromHistory = (item) => {
    setInputText(item.original);
    setActiveTone(item.tone);
    setDocumentTitle(item.title || 'Untitled Document');
  };

  const handleTextToSpeech = () => {
    if ('speechSynthesis' in window) {
      if (textToSpeech.isPlaying) {
        window.speechSynthesis.cancel();
        setTextToSpeech({ ...textToSpeech, isPlaying: false });
      } else if (outputText) {
        const speech = new SpeechSynthesisUtterance(outputText);
        speech.rate = textToSpeech.rate;
        speech.pitch = 1;
        speechSynthesisRef.current = speech;
        window.speechSynthesis.speak(speech);
        setTextToSpeech({ ...textToSpeech, isPlaying: true });
        
        speech.onend = () => {
          setTextToSpeech({ ...textToSpeech, isPlaying: false });
        };
      }
    }
  };

  const handleCopyToClipboard = () => {
    if (outputText) {
      navigator.clipboard.writeText(outputText);
      alert('Text copied to clipboard!');
    }
  };

  const handleExport = () => {
    if (outputText) {
      let content = outputText;
      let mimeType = 'text/plain';
      let extension = 'txt';
      
      if (exportFormat === 'html') {
        content = `<html><head><title>${documentTitle}</title></head><body><p>${outputText.replace(/\n/g, '</p><p>')}</p></body></html>`;
        mimeType = 'text/html';
        extension = 'html';
      } else if (exportFormat === 'json') {
        content = JSON.stringify({
          title: documentTitle,
          original: inputText,
          improved: outputText,
          tone: activeTone,
          audience: targetAudience,
          complexity: complexity,
          metrics: metrics,
          timestamp: new Date().toISOString()
        }, null, 2);
        mimeType = 'application/json';
        extension = 'json';
      } else if (exportFormat === 'pdf') {
        // In a real app, this would generate a PDF
        alert('PDF export would be implemented with a library like jsPDF');
        return;
      } else if (exportFormat === 'docx') {
        // In a real app, this would generate a DOCX file
        alert('DOCX export would be implemented with a library like docx');
        return;
      } else if (exportFormat === 'markdown') {
        content = `# ${documentTitle}\n\n${outputText}`;
        mimeType = 'text/markdown';
        extension = 'md';
      }
      
      const blob = new Blob([content], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${documentTitle}.${extension}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const toggleFavorite = () => {
    if (isFavorite) {
      // Remove from favorites
      setFavorites(favorites.filter(fav => 
        !(fav.text === inputText && fav.tone === activeTone)
      ));
    } else {
      // Add to favorites
      setFavorites([...favorites, {
        text: inputText,
        tone: activeTone,
        title: documentTitle,
        timestamp: new Date().toISOString()
      }]);
    }
    setIsFavorite(!isFavorite);
  };

  const loadFromFavorites = (fav) => {
    setInputText(fav.text);
    setActiveTone(fav.tone);
    setDocumentTitle(fav.title || 'Untitled Document');
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setInputText(e.target.result);
        setDocumentTitle(file.name.replace(/\.[^/.]+$/, ""));
      };
      reader.readAsText(file);
    }
  };

  const addCollaborator = () => {
    if (collaboratorEmail && !collaborators.includes(collaboratorEmail)) {
      setCollaborators([...collaborators, collaboratorEmail]);
      setCollaboratorEmail('');
      setIsShared(true);
    }
  };

  const removeCollaborator = (email) => {
    setCollaborators(collaborators.filter(c => c !== email));
  };

  const addGoal = () => {
    if (newGoal.trim()) {
      setGoals([...goals, { text: newGoal, completed: false }]);
      setNewGoal('');
    }
  };

  const toggleGoal = (index) => {
    const updatedGoals = [...goals];
    updatedGoals[index].completed = !updatedGoals[index].completed;
    setGoals(updatedGoals);
  };

  const removeGoal = (index) => {
    setGoals(goals.filter((_, i) => i !== index));
  };

  const startTutorial = () => {
    setShowTutorial(true);
    setTimeout(() => setShowTutorial(false), 5000);
  };

  const applyTemplate = (templateId) => {
    const template = templates.find(t => t.id === templateId);
    if (template) {
      setInputText(template.content);
      setActiveTemplate(templateId);
    }
  };

  const saveAsTemplate = () => {
    if (inputText.trim().length > 0) {
      const newTemplate = {
        id: `template_${Date.now()}`,
        name: `Custom Template ${templates.length + 1}`,
        content: inputText
      };
      setTemplates([...templates, newTemplate]);
      alert('Template saved successfully!');
    }
  };

  const addTextShortcut = () => {
    const shortcut = prompt('Enter a shortcut (e.g., /email):');
    if (shortcut) {
      const expansion = prompt('Enter the text expansion:');
      if (expansion) {
        setTextShortcuts([...textShortcuts, { shortcut, expansion }]);
        alert(`Shortcut "${shortcut}" added!`);
      }
    }
  };

  const expandShortcuts = (text) => {
    let expandedText = text;
    textShortcuts.forEach(({ shortcut, expansion }) => {
      const regex = new RegExp(shortcut, 'g');
      expandedText = expandedText.replace(regex, expansion);
    });
    return expandedText;
  };

  const handleInputChange = (e) => {
    const text = e.target.value;
    const expandedText = expandShortcuts(text);
    setInputText(expandedText);
  };

  const toggleFocusMode = () => {
    setFocusMode(!focusMode);
  };

  const handleSpeechRateChange = (rate) => {
    setTextToSpeech({ ...textToSpeech, rate });
    if (textToSpeech.isPlaying && speechSynthesisRef.current) {
      window.speechSynthesis.cancel();
      const speech = new SpeechSynthesisUtterance(outputText);
      speech.rate = rate;
      speech.pitch = 1;
      speechSynthesisRef.current = speech;
      window.speechSynthesis.speak(speech);
    }
  };

  const toggleAiAssist = () => {
    setAiAssist(!aiAssist);
    if (!aiAssist) {
      alert('AI Assist enabled! Get real-time suggestions as you type.');
    }
  };

  const loadVersion = (version) => {
    setInputText(version.content);
    setCurrentVersion(version.version);
  };

  const togglePremium = () => {
    setPremiumFeatures({ ...premiumFeatures, unlocked: !premiumFeatures.unlocked });
    alert(premiumFeatures.unlocked ? 'Premium features disabled' : 'Premium features enabled!');
  };

  const handleIntegrationConnect = (service) => {
    setIntegrationStatus({ ...integrationStatus, [service]: true });
    alert(`Connected to ${service}`);
  };

  const handleWordGoalChange = (e) => {
    setWritingGoals({ ...writingGoals, targetWords: parseInt(e.target.value) });
  };

  const toggleTextEnhancement = (enhancement) => {
    setTextEnhancements({ ...textEnhancements, [enhancement]: !textEnhancements[enhancement] });
  };

  const toggleCitationSupport = () => {
    setCitationSupport({ ...citationSupport, enabled: !citationSupport.enabled });
  };

  const toggleTranslation = () => {
    setTranslation({ ...translation, enabled: !translation.enabled });
  };

  // Add this function to generate outlines
const generateOutline = () => {
  if (inputText.trim().length === 0) return;
  
  // Simple algorithm to extract key points and structure
  const sentences = inputText.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const words = inputText.toLowerCase().split(/\s+/);
  
  // Count word frequency for important concepts
  const wordCountMap = {};
  words.forEach(word => {
    if (word.length > 4 && !['which', 'there', 'their', 'about', 'would'].includes(word)) {
      wordCountMap[word] = (wordCountMap[word] || 0) + 1;
    }
  });
  
  // Get top keywords
  const keywords = Object.entries(wordCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(entry => entry[0]);
  
  let generatedOutline = [];
  
  // Basic outline structure
  if (outlineLevel === 'basic') {
    generatedOutline = [
      { level: 1, text: "Introduction", id: "intro" },
      { level: 1, text: "Main Content", id: "main" },
      { level: 2, text: `Key Point: ${keywords[0] || 'Primary Topic'}`, id: "key1" },
      { level: 2, text: `Key Point: ${keywords[1] || 'Secondary Topic'}`, id: "key2" },
      { level: 1, text: "Conclusion", id: "conclusion" }
    ];
  } 
  // Detailed outline
  else if (outlineLevel === 'detailed') {
    generatedOutline = [
      { level: 1, text: "Introduction", id: "intro" },
      { level: 2, text: "Background Context", id: "background" },
      { level: 2, text: "Thesis Statement", id: "thesis" },
      { level: 1, text: "Main Content", id: "main" },
      { level: 2, text: `Primary Topic: ${keywords[0] || 'Main Subject'}`, id: "primary" },
      { level: 3, text: "Supporting Evidence", id: "support1" },
      { level: 3, text: "Examples", id: "examples1" },
      { level: 2, text: `Secondary Topic: ${keywords[1] || 'Related Subject'}`, id: "secondary" },
      { level: 3, text: "Supporting Evidence", id: "support2" },
      { level: 3, text: "Examples", id: "examples2" },
      { level: 1, text: "Conclusion", id: "conclusion" },
      { level: 2, text: "Summary of Key Points", id: "summary" },
      { level: 2, text: "Final Thoughts", id: "final" }
    ];
  } 
  // Comprehensive outline
  else if (outlineLevel === 'comprehensive') {
    generatedOutline = [
      { level: 1, text: "Introduction", id: "intro" },
      { level: 2, text: "Hook/Attention Grabber", id: "hook" },
      { level: 2, text: "Background Information", id: "background" },
      { level: 2, text: "Thesis Statement/Main Argument", id: "thesis" },
      { level: 2, text: "Roadmap of Content", id: "roadmap" },
      { level: 1, text: "Literature Review/Context", id: "context" },
      { level: 2, text: "Previous Research", id: "previous" },
      { level: 2, text: "Theoretical Framework", id: "framework" },
      { level: 1, text: "Main Analysis/Discussion", id: "analysis" },
      { level: 2, text: `First Major Point: ${keywords[0] || 'Primary Concept'}`, id: "point1" },
      { level: 3, text: "Evidence and Examples", id: "evidence1" },
      { level: 3, text: "Analysis and Interpretation", id: "analysis1" },
      { level: 2, text: `Second Major Point: ${keywords[1] || 'Secondary Concept'}`, id: "point2" },
      { level: 3, text: "Evidence and Examples", id: "evidence2" },
      { level: 3, text: "Analysis and Interpretation", id: "analysis2" },
      { level: 2, text: `Third Major Point: ${keywords[2] || 'Additional Concept'}`, id: "point3" },
      { level: 3, text: "Evidence and Examples", id: "evidence3" },
      { level: 3, text: "Analysis and Interpretation", id: "analysis3" },
      { level: 1, text: "Counterarguments/Alternative Views", id: "counter" },
      { level: 2, text: "Opposing Perspectives", id: "opposing" },
      { level: 2, text: "Rebuttal/Response", id: "rebuttal" },
      { level: 1, text: "Conclusion", id: "conclusion" },
      { level: 2, text: "Restatement of Thesis", id: "restate" },
      { level: 2, text: "Summary of Key Findings", id: "findings" },
      { level: 2, text: "Implications and Significance", id: "implications" },
      { level: 2, text: "Recommendations for Future Research/Action", id: "recommendations" },
      { level: 2, text: "Concluding Statement", id: "closing" }
    ];
  }
  
  setOutline(generatedOutline);
};

// Add this function to export the outline
const exportOutline = (format) => {
  let content = '';
  let mimeType = 'text/plain';
  let extension = 'txt';
  
  if (format === 'markdown') {
    content = outline.map(item => {
      const prefix = '#'.repeat(item.level) + ' ';
      return prefix + item.text;
    }).join('\n');
    mimeType = 'text/markdown';
    extension = 'md';
  } else if (format === 'html') {
    content = '<!DOCTYPE html>\n<html>\n<head>\n<title>Document Outline</title>\n</head>\n<body>\n';
    content += outline.map(item => {
      return `<h${item.level}>${item.text}</h${item.level}>`;
    }).join('\n');
    content += '\n</body>\n</html>';
    mimeType = 'text/html';
    extension = 'html';
  } else {
    // Plain text
    content = outline.map(item => {
      const indent = '  '.repeat(item.level - 1);
      return indent + (item.level > 1 ? '• ' : '') + item.text;
    }).join('\n');
  }
  
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${documentTitle}-outline.${extension}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Add this function to apply the outline structure to the text
const applyOutlineStructure = () => {
  if (outline.length === 0) return;
  
  // Create headings based on outline
  let structuredText = '';
  
  outline.forEach(item => {
    if (item.level === 1) {
      structuredText += `\n\n${'#'.repeat(item.level)} ${item.text}\n\n`;
    } else {
      structuredText += `\n${'#'.repeat(item.level)} ${item.text}\n`;
    }
  });
  
  setInputText(structuredText.trim());
  setShowOutline(false);
};

// Function to extract categories from text
const extractIdeaCategories = () => {
  const words = inputText.toLowerCase().split(/\s+/);
  
  // Count word frequency for category extraction
  const wordCountMap = {};
  words.forEach(word => {
    if (word.length > 5 && !['which', 'there', 'their', 'about', 'would'].includes(word)) {
      wordCountMap[word] = (wordCountMap[word] || 0) + 1;
    }
  });
  
  // Get top keywords as potential categories
  const categories = Object.entries(wordCountMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(entry => entry[0]);
  
  // Add some general categories based on content type
  if (inputText.length > 300) {
    if (inputText.includes('?')) categories.push('questions');
    if (inputText.includes('research') || inputText.includes('study')) categories.push('research');
    if (inputText.includes('how to') || inputText.includes('tutorial')) categories.push('tutorials');
    if (inputText.includes('review') || inputText.includes('compare')) categories.push('reviews');
  }
  
  setIdeaCategories(['all', ...categories]);
};

// Function to generate content ideas
const generateContentIdeas = () => {
  if (inputText.trim().length === 0) return;
  
  setIsGeneratingIdeas(true);
  
  // Simulate API call delay
  setTimeout(() => {
    const keywords = textAnalysis.keywords.slice(0, 5);
    const sentiment = textAnalysis.sentiment;
    const newIdeas = [];
    
    // Generate different types of ideas based on quality setting
    if (ideaQuality === 'balanced' || ideaQuality === 'creative') {
      // Creative ideas
      newIdeas.push(
        {
          title: `The Future of ${keywords[0] || 'Technology'}: Trends to Watch`,
          type: 'article',
          category: keywords[0] || 'technology',
          description: `Explore emerging trends and innovations in ${keywords[0] || 'this field'} that will shape the future.`,
          effort: 'medium',
          audience: 'general',
          score: 85
        },
        {
          title: `5 Creative Ways to Use ${keywords[0] || 'Technology'} in Everyday Life`,
          type: 'list',
          category: keywords[0] || 'technology',
          description: `Discover innovative applications of ${keywords[0] || 'this technology'} that you haven't considered before.`,
          effort: 'low',
          audience: 'general',
          score: 78
        },
        {
          title: `Why ${keywords[0] || 'This Topic'} Matters More Than You Think`,
          type: 'opinion',
          category: keywords[0] || 'technology',
          description: `A thought-provoking piece on the significance and impact of ${keywords[0] || 'this topic'} in our world.`,
          effort: 'medium',
          audience: 'informed',
          score: 92
        }
      );
    }
    
    if (ideaQuality === 'balanced' || ideaQuality === 'practical') {
      // Practical ideas
      newIdeas.push(
        {
          title: `Step-by-Step Guide to Mastering ${keywords[0] || 'This Skill'}`,
          type: 'tutorial',
          category: keywords[0] || 'technology',
          description: `A comprehensive tutorial that breaks down the process of learning ${keywords[0] || 'this skill'} into manageable steps.`,
          effort: 'high',
          audience: 'beginners',
          score: 88
        },
        {
          title: `Common Mistakes to Avoid When Working with ${keywords[0] || 'This Technology'}`,
          type: 'guide',
          category: keywords[0] || 'technology',
          description: `Learn from others' experiences and avoid these common pitfalls in ${keywords[0] || 'this field'}.`,
          effort: 'medium',
          audience: 'practitioners',
          score: 82
        },
        {
          title: `Tools and Resources for ${keywords[0] || 'Professionals'} in 2023`,
          type: 'resource',
          category: keywords[0] || 'technology',
          description: `A curated list of essential tools, software, and resources for anyone working with ${keywords[0] || 'this technology'}.`,
          effort: 'high',
          audience: 'practitioners',
          score: 79
        }
      );
    }
    
    // Add some sentiment-based ideas
    if (sentiment === 'positive') {
      newIdeas.push(
        {
          title: `Success Stories: How ${keywords[0] || 'Companies'} Are Achieving Great Results`,
          type: 'case-study',
          category: keywords[0] || 'business',
          description: `Inspiring examples of organizations that have successfully implemented ${keywords[0] || 'these strategies'}.`,
          effort: 'high',
          audience: 'business',
          score: 86
        }
      );
    } else if (sentiment === 'negative') {
      newIdeas.push(
        {
          title: `Solving the Challenges of ${keywords[0] || 'This Industry'}`,
          type: 'analysis',
          category: keywords[0] || 'industry',
          description: `An in-depth look at the problems facing ${keywords[0] || 'this field'} and potential solutions.`,
          effort: 'high',
          audience: 'experts',
          score: 90
        }
      );
    }
    
    // Add comparison ideas if we have multiple keywords
    if (keywords.length > 1) {
      newIdeas.push(
        {
          title: `${keywords[0]} vs ${keywords[1]}: Which Is Right for You?`,
          type: 'comparison',
          category: keywords[0],
          description: `A detailed comparison of ${keywords[0]} and ${keywords[1]} to help you make an informed decision.`,
          effort: 'medium',
          audience: 'decision-makers',
          score: 84
        }
      );
    }
    
    setContentIdeas(newIdeas);
    setIsGeneratingIdeas(false);
  }, 2000);
};

// Function to save an idea to favorites
const saveIdea = (idea) => {
  const savedIdeas = JSON.parse(localStorage.getItem('savedContentIdeas') || '[]');
  const newSavedIdeas = [...savedIdeas, { ...idea, savedAt: new Date().toISOString() }];
  localStorage.setItem('savedContentIdeas', JSON.stringify(newSavedIdeas));
  alert('Idea saved to your collection!');
};

// Function to load saved ideas
const loadSavedIdeas = () => {
  const savedIdeas = JSON.parse(localStorage.getItem('savedContentIdeas') || '[]');
  setContentIdeas(savedIdeas);
  setSelectedCategory('saved');
};

// Function to export ideas
const exportIdeas = (format) => {
  if (contentIdeas.length === 0) return;
  
  let content = '';
  let mimeType = 'text/plain';
  let extension = 'txt';
  
  const ideasToExport = selectedCategory === 'saved' 
    ? JSON.parse(localStorage.getItem('savedContentIdeas') || '[]')
    : contentIdeas;
  
  if (format === 'json') {
    content = JSON.stringify(ideasToExport, null, 2);
    mimeType = 'application/json';
    extension = 'json';
  } else if (format === 'csv') {
    // CSV format
    content = 'Title,Type,Category,Description,Effort,Audience,Score\n';
    ideasToExport.forEach(idea => {
      content += `"${idea.title}","${idea.type}","${idea.category}","${idea.description}","${idea.effort}","${idea.audience}","${idea.score}"\n`;
    });
    mimeType = 'text/csv';
    extension = 'csv';
  } else {
    // Plain text
    ideasToExport.forEach((idea, index) => {
      content += `${index + 1}. ${idea.title}\n`;
      content += `   Type: ${idea.type} | Category: ${idea.category} | Score: ${idea.score}/100\n`;
      content += `   ${idea.description}\n\n`;
    });
  }
  
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `content-ideas.${extension}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

// Function to generate content from prompt
const generateContentFromPrompt = () => {
  if (contentPrompt.trim().length === 0) return;
  
  setIsGeneratingContent(true);
  
  // Simulate API call delay
  setTimeout(() => {
    let content = '';
    const keywords = contentKeywords.split(',').map(k => k.trim()).filter(k => k.length > 0);
    
    // Generate content based on type and parameters
    switch(contentType) {
      case 'blog':
        content = generateBlogContent(contentPrompt, keywords);
        break;
      case 'article':
        content = generateArticleContent(contentPrompt, keywords);
        break;
      case 'email':
        content = generateEmailContent(contentPrompt, keywords);
        break;
      case 'social':
        content = generateSocialContent(contentPrompt, keywords);
        break;
      case 'ad':
        content = generateAdContent(contentPrompt, keywords);
        break;
      case 'story':
        content = generateStoryContent(contentPrompt, keywords);
        break;
      case 'product':
        content = generateProductContent(contentPrompt, keywords);
        break;
      case 'bio':
        content = generateBioContent(contentPrompt, keywords);
        break;
      case 'summary':
        content = generateSummaryContent(contentPrompt, keywords);
        break;
      case 'script':
        content = generateScriptContent(contentPrompt, keywords);
        break;
      case 'presentation':
        content = generatePresentationContent(contentPrompt, keywords);
        break;
      case 'letter':
        content = generateLetterContent(contentPrompt, keywords);
        break;
      default:
        content = generateBlogContent(contentPrompt, keywords);
    }
    
    // Apply tone and style adjustments
    content = applyToneAndStyle(content, contentTone, contentStyle);
    
    // Adjust length
    content = adjustContentLength(content, contentLength);
    
    setGeneratedContent(content);
    
    // Add to history
    setContentHistory([{
      prompt: contentPrompt,
      content: content,
      type: contentType,
      tone: contentTone,
      style: contentStyle,
      length: contentLength,
      keywords: contentKeywords,
      timestamp: new Date().toISOString()
    }, ...contentHistory.slice(0, 9)]);
    
    setIsGeneratingContent(false);
  }, 3000);
};

// Content generation functions
const generateBlogContent = (prompt, keywords) => {
  return `# ${prompt}

In today's fast-paced world, ${prompt.toLowerCase()} has become increasingly important. Whether you're a seasoned professional or just getting started, understanding the nuances of this topic can provide significant benefits.

${keywords.length > 0 ? `When it comes to ${keywords[0]}, there are several key considerations. First and foremost, ${keywords[0]} requires careful attention to detail and a thorough understanding of the underlying principles.` : ''}

Recent developments in this field have shown promising results. Many experts agree that we're on the brink of major breakthroughs that could revolutionize how we approach ${prompt.toLowerCase()}.

${keywords.length > 1 ? `One particularly interesting aspect is ${keywords[1]}. This component often gets overlooked but plays a crucial role in the overall success of any ${prompt.toLowerCase()} initiative.` : ''}

As we look to the future, it's clear that ${prompt.toLowerCase()} will continue to evolve. Staying informed about the latest trends and best practices will be essential for anyone looking to succeed in this area.

What are your thoughts on ${prompt.toLowerCase()}? Share your experiences and insights in the comments below.`;
};

const generateArticleContent = (prompt, keywords) => {
  return `# ${prompt}: A Comprehensive Analysis

## Introduction
${prompt} represents one of the most significant developments in recent years. This article examines the various facets of this phenomenon, exploring its implications and potential future directions.

## Historical Context
The concept of ${prompt.toLowerCase()} is not entirely new. Its roots can be traced back to earlier developments in related fields, where pioneers laid the groundwork for what we see today.

${keywords.length > 0 ? `## The Role of ${keywords[0]}
${keywords[0]} has emerged as a critical factor in understanding ${prompt.toLowerCase()}. Research indicates that proper implementation of ${keywords[0]} principles can lead to substantial improvements in outcomes.` : ''}

## Current Trends
Recent data suggests several important trends in how ${prompt.toLowerCase()} is being approached. These include increased focus on sustainability, greater integration of technology, and more collaborative approaches.

${keywords.length > 1 ? `## ${keywords[1]} Considerations
When examining ${keywords[1]}, it becomes apparent that this aspect requires specialized attention. Experts recommend a multifaceted approach that considers both technical and human factors.` : ''}

## Future Outlook
Looking ahead, the trajectory of ${prompt.toLowerCase()} appears promising. However, challenges remain, particularly in the areas of standardization and accessibility.

## Conclusion
${prompt} continues to evolve at a rapid pace. By staying informed and adaptable, professionals can position themselves to take advantage of emerging opportunities in this dynamic field.`;
};

const generateEmailContent = (prompt, keywords) => {
  return `Subject: ${prompt}

Hi [Name],

I hope this email finds you well!

I'm writing to you today about ${prompt.toLowerCase()}. This is an important topic that I believe would be valuable for you to know about.

${keywords.length > 0 ? `Specifically, I wanted to highlight the role of ${keywords[0]} in this context. Understanding ${keywords[0]} can help us better approach the challenges and opportunities we're facing.` : ''}

Here are the key points I'd like to share:
- First important point about ${prompt.toLowerCase()}
- Second key aspect to consider
- ${keywords.length > 1 ? `How ${keywords[1]} factors into the equation` : 'Additional consideration'}

I'd love to hear your thoughts on this matter. Would you be available for a quick chat sometime next week to discuss further?

Best regards,

[Your Name]
[Your Position]
[Your Contact Information]`;
};

const generateSocialContent = (prompt, keywords) => {
  const hashtags = keywords.map(k => `#${k.replace(/\s+/g, '')}`).join(' ');
  return `🔥 Exciting news about ${prompt.toLowerCase()}! 

Did you know that ${prompt.toLowerCase()} is changing the game in incredible ways? Here's why you should care:

✨ [Key benefit 1]
✨ [Key benefit 2]
✨ [Key benefit 3]

${keywords.length > 0 ? `Special focus on ${keywords[0]} - this is a game changer! 🚀` : ''}

What's your take on ${prompt.toLowerCase()}? Let me know in the comments! 👇

${hashtags} #${prompt.replace(/\s+/g, '')} #Innovation #Future`;
};

const generateAdContent = (prompt, keywords) => {
  return `ATTENTION: Discover the Revolutionary ${prompt} That Will Transform Your Life!

Tired of struggling with [common problem]? Our breakthrough ${prompt.toLowerCase()} solution is here to change everything.

Here's what makes our ${prompt.toLowerCase()} different:
✅ [Unique feature 1]
✅ [Unique feature 2]
✅ [Unique feature 3]

${keywords.length > 0 ? `With patented ${keywords[0]} technology, you'll experience results like never before.` : ''}

But don't just take our word for it:
"${prompt} completely changed my approach! I've seen incredible results." - Satisfied Customer

LIMITED TIME OFFER: Get 20% OFF when you use code [CODE] at checkout!

👉 [Click here to learn more] 👈

[Button: Get Started Now]`;
};

const generateStoryContent = (prompt, keywords) => {
  return `The ${prompt}

The air was still as [Character] approached the ancient [object]. Little did they know that this ${prompt.toLowerCase()} would change everything.

${keywords.length > 0 ? `"It's all about the ${keywords[0]}," they whispered, their breath forming clouds in the chill air. The ${keywords[0]} had been their family's secret for generations, but now it was time to share it with the world.` : ''}

As the first light of dawn broke over the horizon, [Character] realized the true significance of their discovery. This wasn't just about ${prompt.toLowerCase()}; it was about something much larger.

${keywords.length > 1 ? `The ${keywords[1]} glowed with an ethereal light, pulsating with energy that seemed to resonate with the very core of their being.` : ''}

What happens next? The journey has only just begun...`;
};

const generateProductContent = (prompt, keywords) => {
  return `Introducing the Revolutionary ${prompt}

Product Description:
Our ${prompt} is designed to exceed your expectations and transform your experience. Crafted with precision and attention to detail, this innovative solution addresses the needs of modern users.

Key Features:
• [Feature 1] - Designed for optimal performance
• [Feature 2] - Enhanced functionality for better results
• [Feature 3] - User-friendly interface for seamless operation

${keywords.length > 0 ? `Special ${keywords[0]} Technology: Our proprietary ${keywords[0]} system ensures unparalleled efficiency and reliability.` : ''}

Benefits:
- Achieve [benefit 1] with minimal effort
- Experience [benefit 2] like never before
- Enjoy [benefit 3] with our innovative design

${keywords.length > 1 ? `The ${keywords[1]} Advantage: Unlike conventional solutions, our product incorporates advanced ${keywords[1]} principles for superior outcomes.` : ''}

Perfect For:
• [Target user 1]
• [Target user 2]
• [Target user 3]

Technical Specifications:
- Dimensions: [Size]
- Weight: [Weight]
- Material: [Material]
- Warranty: [Duration]

Order yours today and experience the difference!`;
};

// Additional content generation functions would be defined here
const generateBioContent = (prompt, keywords) => {
  return `${prompt} is a dedicated professional with over [number] years of experience in [field]. Their expertise in ${keywords.length > 0 ? keywords[0] : 'their field'} has made them a sought-after expert and thought leader.

Education:
- [Degree] from [University]
- [Certification] from [Institution]

Professional Experience:
- [Current Position] at [Company]
- [Previous Position] at [Company]
- [Previous Position] at [Company]

${keywords.length > 1 ? `Specializes in ${keywords[1]} and related areas, with a proven track record of success in implementing innovative solutions.` : ''}

Awards and Recognition:
- [Award 1]
- [Award 2]
- [Award 3]

When not working, ${prompt} enjoys [hobby 1] and [hobby 2]. They are passionate about [cause] and actively volunteer with [organization].`;
};

const generateSummaryContent = (prompt, keywords) => {
  return `Summary: ${prompt}

Key Points:
• Main point 1: Overview of the primary concept
• Main point 2: Important details and context
• Main point 3: Implications and significance

${keywords.length > 0 ? `The role of ${keywords[0]} is particularly noteworthy, as it influences several aspects of the overall topic.` : ''}

Critical Analysis:
The information presented suggests that ${prompt.toLowerCase()} has substantial impact on [related area]. The evidence indicates that proper understanding and application can lead to improved outcomes.

${keywords.length > 1 ? `Future considerations should include greater attention to ${keywords[1]}, which appears to be an emerging factor in this domain.` : ''}

Conclusion:
In summary, ${prompt.toLowerCase()} represents an important area worthy of continued study and application. The insights gained from examining this topic can inform future decisions and strategies.`;
};

const generateScriptContent = (prompt, keywords) => {
  return `VIDEO SCRIPT: ${prompt}

[OPENING SCENE]
Visual: [ engaging intro visuals ]
Music: [ upbeat intro music ]

HOST: (smiling) "Hey everyone, and welcome back to our channel! Today, we're diving into something really exciting - ${prompt.toLowerCase()}!"

[SCENE 2]
Visual: [ graphics illustrating key points ]

HOST: "Now, you might be wondering, what exactly is ${prompt.toLowerCase()}? Well, in simple terms, it's [simple explanation]."

${keywords.length > 0 ? `Visual: [ graphic highlighting ${keywords[0]} ]
HOST: "One of the most important aspects is ${keywords[0]}. This is crucial because [reason]."` : ''}

[SCENE 3]
Visual: [ demonstration or example ]

HOST: "Let me show you how this works in practice. First, you'll want to [step 1]. Then, [step 2]. Finally, [step 3]."

${keywords.length > 1 ? `Visual: [ focus on ${keywords[1]} ]
HOST: "Pay special attention to ${keywords[1]} here - this can make a huge difference in your results!"` : ''}

[CLOSING SCENE]
Visual: [ recap of main points ]

HOST: "So there you have it - everything you need to know about ${prompt.toLowerCase()}! If you found this helpful, don't forget to like and subscribe for more content."

[OUTRO]
Visual: [ channel branding ]
Music: [ outro music ]`;
};

const generatePresentationContent = (prompt, keywords) => {
  return `PRESENTATION: ${prompt}

Slide 1: Title Slide
- ${prompt}
- Presented by: [Your Name]
- Date: [Date]
- Company/Organization: [Name]

Slide 2: Agenda
- Introduction to ${prompt.toLowerCase()}
- Key concepts and framework
- ${keywords.length > 0 ? `The importance of ${keywords[0]}` : 'Important considerations'}
- Practical applications
- Q&A

Slide 3: Introduction
- What is ${prompt.toLowerCase()}?
- Why is it relevant today?
- Key statistics or data points

Slide 4: Core Concepts
- Concept 1: [Description]
- Concept 2: [Description]
- Concept 3: [Description]

${keywords.length > 0 ? `Slide 5: ${keywords[0]} Deep Dive
- Understanding ${keywords[0]}
- How it relates to ${prompt.toLowerCase()}
- Best practices` : ''}

Slide 6: Case Study
- Real-world example
- Challenges faced
- Solutions implemented
- Results achieved

${keywords.length > 1 ? `Slide 7: ${keywords[1]} Integration
- Role of ${keywords[1]}
- Implementation strategies
- Expected benefits` : ''}

Slide 8: Action Plan
- Step 1: [Action]
- Step 2: [Action]
- Step 3: [Action]
- Timeline and milestones

Slide 9: Conclusion
- Summary of key points
- Final recommendations
- Next steps

Slide 10: Q&A
- Questions?
- Contact information
- Thank you!`;
};

const generateLetterContent = (prompt, keywords) => {
  return `[Your Name]
[Your Address]
[City, State, ZIP Code]
[Email Address]
[Phone Number]
[Date]

[Recipient Name]
[Recipient Position]
[Company/Organization Name]
[Company Address]
[City, State, ZIP Code]

Dear [Recipient Name],

I am writing to you today regarding ${prompt.toLowerCase()}. This matter is of considerable importance, and I believe it warrants your attention.

${keywords.length > 0 ? `As you may know, ${keywords[0]} plays a significant role in this context. The current situation regarding ${keywords[0]} requires thoughtful consideration and decisive action.` : ''}

The primary reasons for bringing this to your attention are:
1. [Reason 1]
2. [Reason 2]
3. [Reason 3]

${keywords.length > 1 ? `I would particularly like to highlight the issue of ${keywords[1]}, which I believe deserves special consideration given the circumstances.` : ''}

I would appreciate the opportunity to discuss this matter with you further. Please let me know when might be a convenient time for us to speak.

Thank you for your time and consideration.

Sincerely,

[Your Name]
[Your Position/Title]`;
};

// Helper functions
const applyToneAndStyle = (content, tone, style) => {
  // Apply tone adjustments
  switch(tone) {
    case 'professional':
      content = content.replace(/I'm/g, 'I am')
                      .replace(/don't/g, 'do not')
                      .replace(/can't/g, 'cannot')
                      .replace(/\bawesome\b/g, 'exceptional')
                      .replace(/\bgreat\b/g, 'valuable');
      break;
    case 'casual':
      content = content.replace(/I am/g, "I'm")
                      .replace(/do not/g, "don't")
                      .replace(/cannot/g, "can't")
                      .replace(/\bexceptional\b/g, 'awesome')
                      .replace(/\bvaluable\b/g, 'great');
      break;
    case 'humorous':
      content = content.replace(/important/g, 'mind-blowingly important')
                      .replace(/benefits/g, 'fantastic benefits')
                      .replace(/solutions/g, 'magical solutions');
      break;
    // Additional tone adjustments
  }
  
  // Apply style adjustments
  switch(style) {
    case 'persuasive':
      content = content.replace(/important/g, 'crucial')
                      .replace(/benefits/g, 'significant advantages')
                      .replace(/solutions/g, 'proven solutions');
      break;
    case 'technical':
      content = content.replace(/important/g, 'critical')
                      .replace(/benefits/g, 'functional advantages')
                      .replace(/solutions/g, 'methodologies');
      break;
    // Additional style adjustments
  }
  
  return content;
};

const adjustContentLength = (content, length) => {
  const paragraphs = content.split('\n\n');
  
  switch(length) {
    case 'short':
      return paragraphs.slice(0, 4).join('\n\n');
    case 'medium':
      return paragraphs.slice(0, 8).join('\n\n');
    case 'long':
      return content;
    default:
      return content;
  }
};

// Function to apply template
const applyContentTemplate = (templateId) => {
  const template = contentTemplates.find(t => t.id === templateId);
  if (template) {
    setContentPrompt(template.prompt);
    setContentType(template.type);
    setContentTone(template.tone);
    setSelectedTemplate(templateId);
  }
};

// Function to save generated content to input
const useGeneratedContent = () => {
  setInputText(generatedContent);
  setActiveTab('rewriter');
};

// Function to save content as template
const saveContentAsTemplate = () => {
  if (contentPrompt && generatedContent) {
    const newTemplate = {
      id: `template_${Date.now()}`,
      name: `Custom: ${contentPrompt.substring(0, 30)}...`,
      prompt: contentPrompt,
      type: contentType,
      tone: contentTone,
      content: generatedContent
    };
    setContentTemplates([...contentTemplates, newTemplate]);
    alert('Template saved successfully!');
  }
};

// Function to load from history
const loadContentFromHistory = (item) => {
  setContentPrompt(item.prompt);
  setGeneratedContent(item.content);
  setContentType(item.type);
  setContentTone(item.tone);
  setContentStyle(item.style);
  setContentLength(item.length);
  setContentKeywords(item.keywords);
  setSelectedHistoryItem(item.timestamp);
};

 // Function to expand content
const expandContent = () => {
  if (pointsToExpand.trim().length === 0) return;
  
  setIsExpandingContent(true);
  
  // Simulate API call delay
  setTimeout(() => {
    const points = pointsToExpand.split('\n').filter(point => point.trim().length > 0);
    let expandedText = '';
    
    points.forEach((point, index) => {
      // Skip empty lines
      if (!point.trim()) return;
      
      // Check if it's a bullet point
      const isBullet = point.trim().startsWith('-') || point.trim().startsWith('•') || point.trim().startsWith('*');
      const cleanPoint = point.replace(/^[-•*]\s*/, '').trim();
      
      expandedText += expandPoint(cleanPoint, isBullet, index);
      expandedText += '\n\n';
    });
    
    setExpandedContent(expandedText.trim());
    
    // Add to history
    setExpansionHistory([{
      original: pointsToExpand,
      expanded: expandedText.trim(),
      level: expansionLevel,
      style: expansionStyle,
      timestamp: new Date().toISOString()
    }, ...expansionHistory.slice(0, 9)]);
    
    setIsExpandingContent(false);
  }, 2500);
};

// Function to expand a single point
const expandPoint = (point, isBullet, index) => {
  let expansion = '';
  const pointKey = point.toLowerCase().split(' ').slice(0, 3).join(' ');
  
  switch(expansionStyle) {
    case 'explanation':
      expansion = generateExplanation(point, isBullet, index);
      break;
    case 'examples':
      expansion = generateExamples(point, isBullet, index);
      break;
    case 'story':
      expansion = generateStory(point, isBullet, index);
      break;
    case 'persuasive':
      expansion = generatePersuasive(point, isBullet, index);
      break;
    case 'technical':
      expansion = generateTechnical(point, isBullet, index);
      break;
    case 'educational':
      expansion = generateEducational(point, isBullet, index);
      break;
    default:
      expansion = generateExplanation(point, isBullet, index);
  }
  
  // Adjust based on expansion level
  expansion = adjustExpansionLength(expansion, expansionLevel);
  
  return expansion;
};

// Expansion generation functions
const generateExplanation = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  
  switch(expansionLevel) {
    case 'brief':
      return `${bulletPrefix}${point}. This is important because it contributes significantly to overall effectiveness and efficiency.`;
    
    case 'medium':
      return `${bulletPrefix}${point}. This concept is crucial because it directly impacts outcomes and results. When properly implemented, it can lead to substantial improvements in performance and productivity. For instance, many organizations have found that focusing on this area yields positive returns.`;
    
    case 'detailed':
      return `${bulletPrefix}${point}. This represents a fundamental aspect that requires careful consideration. Its importance cannot be overstated, as it serves as the foundation for many related processes and systems. 

Research has shown that attention to this area correlates strongly with success metrics across various domains. Specifically, studies indicate that organizations prioritizing this element experience approximately 30% better outcomes compared to those that don't.

Furthermore, this concept interacts with several other critical factors, creating synergistic effects that amplify overall impact.`;
    
    case 'comprehensive':
      return `${bulletPrefix}${point}. This constitutes a multidimensional concept that has evolved significantly over the past decade. Its contemporary understanding encompasses several interrelated components that collectively determine efficacy and applicability.

Historical context reveals that the modern interpretation of this concept emerged from early 21st century developments in the field. Pioneering work by leading researchers established the theoretical framework that continues to inform current practices.

From a practical perspective, implementation typically involves several key phases:
1. Assessment and evaluation of current status
2. Strategic planning with clearly defined objectives
3. Systematic execution with appropriate resource allocation
4. Continuous monitoring and adjustment based on feedback

Case studies from industry leaders demonstrate that comprehensive adoption of this approach can yield impressive results. For example, Company X reported a 45% improvement in key performance indicators after implementing a structured program focused on this area.

Current challenges include integration with emerging technologies and adaptation to changing regulatory environments. However, ongoing innovation suggests that these hurdles will be addressed through collaborative efforts across the industry.`;
    
    default:
      return `${bulletPrefix}${point}. This is an important consideration that deserves attention.`;
  }
};

const generateExamples = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  const examples = [
    'For example, in marketing contexts, this might involve A/B testing different approaches to determine what resonates most with target audiences.',
    'A practical example can be seen in software development, where this principle guides agile methodology implementation.',
    'In education, this might manifest through differentiated instruction techniques that accommodate various learning styles.',
    'Healthcare provides another relevant example, where this approach informs patient care protocols and treatment plans.',
    'Manufacturing industries often apply this concept through quality control processes and continuous improvement initiatives.'
  ];
  
  let selectedExamples = [];
  
  switch(expansionLevel) {
    case 'brief':
      selectedExamples = [examples[0]];
      break;
    case 'medium':
      selectedExamples = examples.slice(0, 2);
      break;
    case 'detailed':
      selectedExamples = examples.slice(0, 3);
      break;
    case 'comprehensive':
      selectedExamples = examples;
      break;
    default:
      selectedExamples = [examples[0]];
  }
  
  return `${bulletPrefix}${point}. This concept can be illustrated through various real-world applications. ${selectedExamples.join(' ')}`;
};

const generateStory = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  const stories = [
    `I remember when Sarah, a project manager at TechInnovate, faced challenges with team coordination. She decided to focus on ${point.toLowerCase()} and within weeks, her team's productivity increased by 40%.`,
    `At GlobalSolutions Inc., the implementation of ${point.toLowerCase()} principles transformed their customer service department. What was once their weakest link became a competitive advantage, earning them industry recognition.`,
    `A small startup called NextGen Apps embraced ${point.toLowerCase()} from their inception. This foundational approach helped them scale rapidly while maintaining quality, eventually leading to their acquisition by a major tech company.`
  ];
  
  let storyContent = '';
  
  switch(expansionLevel) {
    case 'brief':
      storyContent = stories[0];
      break;
    case 'medium':
      storyContent = `${stories[0]} This experience taught her valuable lessons about effective implementation.`;
      break;
    case 'detailed':
      storyContent = `${stories[0]} ${stories[1]} These cases demonstrate the transformative potential when applied consistently.`;
      break;
    case 'comprehensive':
      storyContent = `${stories[0]} ${stories[1]} ${stories[2]} Collectively, these narratives illustrate how diverse organizations can benefit from strategic focus on this area.`;
      break;
    default:
      storyContent = stories[0];
  }
  
  return `${bulletPrefix}${point}. ${storyContent}`;
};

const generatePersuasive = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  const persuasiveElements = [
    `Consider the compelling evidence: organizations that prioritize ${point.toLowerCase()} experience 35% higher satisfaction rates.`,
    `The data is unequivocal - implementation correlates with measurable improvements across multiple metrics.`,
    `Industry leaders overwhelmingly agree that this represents a critical success factor in today's competitive landscape.`,
    `Forward-thinking companies are investing significantly in this area, recognizing its strategic importance.`,
    `The return on investment for focusing on ${point.toLowerCase()} typically exceeds expectations, often yielding 3-5x the initial resource allocation.`
  ];
  
  let persuasiveContent = '';
  
  switch(expansionLevel) {
    case 'brief':
      persuasiveContent = persuasiveElements[0];
      break;
    case 'medium':
      persuasiveContent = `${persuasiveElements[0]} ${persuasiveElements[1]}`;
      break;
    case 'detailed':
      persuasiveContent = `${persuasiveElements[0]} ${persuasiveElements[1]} ${persuasiveElements[2]}`;
      break;
    case 'comprehensive':
      persuasiveContent = persuasiveElements.join(' ');
      break;
    default:
      persuasiveContent = persuasiveElements[0];
  }
  
  return `${bulletPrefix}${point}. ${persuasiveContent} The conclusion is clear: attention to this area is not just beneficial but essential for sustainable success.`;
};

const generateTechnical = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  const technicalDetails = [
    `From a technical perspective, ${point.toLowerCase()} involves specific protocols and standards that ensure interoperability and compliance.`,
    `The underlying architecture typically follows established patterns such as MVC (Model-View-Controller) or microservices, depending on implementation context.`,
    `Key technical considerations include scalability requirements, security protocols, and integration capabilities with existing systems.`,
    `Performance metrics should be established early, with benchmarks for response times, throughput, and resource utilization.`,
    `Documentation standards must be maintained throughout the development lifecycle to ensure maintainability and knowledge transfer.`
  ];
  
  let technicalContent = '';
  
  switch(expansionLevel) {
    case 'brief':
      technicalContent = technicalDetails[0];
      break;
    case 'medium':
      technicalContent = `${technicalDetails[0]} ${technicalDetails[1]}`;
      break;
    case 'detailed':
      technicalContent = `${technicalDetails[0]} ${technicalDetails[1]} ${technicalDetails[2]}`;
      break;
    case 'comprehensive':
      technicalContent = technicalDetails.join(' ');
      break;
    default:
      technicalContent = technicalDetails[0];
  }
  
  return `${bulletPrefix}${point}. ${technicalContent} Technical implementation should follow industry best practices and relevant compliance frameworks.`;
};

const generateEducational = (point, isBullet, index) => {
  const bulletPrefix = isBullet ? '• ' : '';
  const educationalContent = [
    `Understanding ${point.toLowerCase()} begins with recognizing its foundational principles and historical development.`,
    `The concept emerged from earlier work in related fields, evolving through theoretical refinement and practical application.`,
    `Key theorists have contributed significantly to our current understanding, each building upon previous research.`,
    `Practical application involves several methodological approaches, each with distinct advantages in specific contexts.`,
    `Assessment techniques have been developed to measure effectiveness and identify areas for improvement.`,
    `Contemporary research continues to expand our understanding, with recent studies exploring intersections with emerging technologies.`
  ];
  
  let content = '';
  
  switch(expansionLevel) {
    case 'brief':
      content = educationalContent[0];
      break;
    case 'medium':
      content = `${educationalContent[0]} ${educationalContent[1]}`;
      break;
    case 'detailed':
      content = `${educationalContent[0]} ${educationalContent[1]} ${educationalContent[2]} ${educationalContent[3]}`;
      break;
    case 'comprehensive':
      content = educationalContent.join(' ');
      break;
    default:
      content = educationalContent[0];
  }
  
  return `${bulletPrefix}${point}. ${content} This educational foundation enables more effective application across various domains and contexts.`;
};

// Helper function to adjust expansion length
const adjustExpansionLength = (content, level) => {
  // This is a simplified version - in a real implementation, 
  // you would have more sophisticated content adjustment
  switch(level) {
    case 'brief':
      return content.split('.')[0] + '.';
    case 'medium':
      return content.split('.').slice(0, 2).join('.') + '.';
    case 'detailed':
      return content.split('.').slice(0, 4).join('.') + '.';
    case 'comprehensive':
      return content;
    default:
      return content;
  }
};

// Function to use expanded content
const useExpandedContent = () => {
  setInputText(expandedContent);
  setActiveTab('rewriter');
};

// Function to load from expansion history
const loadExpansionFromHistory = (item) => {
  setPointsToExpand(item.original);
  setExpandedContent(item.expanded);
  setExpansionLevel(item.level);
  setExpansionStyle(item.style);
  setSelectedExpansion(item.timestamp);
};

// Function to extract points from existing text
const extractPointsFromText = () => {
  if (inputText.trim().length === 0) return;
  
  // Simple extraction of bullet points or short sentences
  const sentences = inputText.split(/[.!?]+/);
  const shortSentences = sentences.filter(s => {
    const words = s.trim().split(/\s+/);
    return words.length > 2 && words.length < 15;
  });
  
  // Also look for bullet points
  const bulletPoints = inputText.split('\n').filter(line => {
    return line.trim().match(/^[-•*]\s/) && line.trim().length > 3;
  });
  
  // Combine and limit to 10 points
  const allPoints = [...bulletPoints, ...shortSentences.slice(0, 5)];
  setPointsToExpand(allPoints.slice(0, 10).join('\n'));
};

  // Function to condense content
const condenseContent = () => {
  if (inputText.trim().length === 0) return;
  
  setIsCondensingContent(true);
  
  // Simulate API call delay
  setTimeout(() => {
    const sentences = inputText.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = inputText.split(/\s+/);
    const paragraphs = inputText.split('\n\n').filter(p => p.trim().length > 0);
    
    let condensedText = '';
    
    // Different condensation strategies based on focus
    switch(summaryFocus) {
      case 'key-points':
        condensedText = condenseToKeyPoints(sentences, paragraphs);
        break;
      case 'overview':
        condensedText = condenseToOverview(sentences, paragraphs);
        break;
      case 'action-items':
        condensedText = condenseToActionItems(sentences, paragraphs);
        break;
      case 'decision-points':
        condensedText = condenseToDecisions(sentences, paragraphs);
        break;
      case 'problem-solution':
        condensedText = condenseToProblemSolution(sentences, paragraphs);
        break;
      case 'technical':
        condensedText = condenseToTechnical(sentences, paragraphs);
        break;
      default:
        condensedText = condenseToKeyPoints(sentences, paragraphs);
    }
    
    // Apply length adjustment based on condensation level
    condensedText = adjustCondensationLength(condensedText, condensationLevel, words.length);
    
    setCondensedContent(condensedText);
    
    // Add to history
    setCondensationHistory([{
      originalLength: words.length,
      condensedLength: condensedText.split(/\s+/).length,
      content: condensedText,
      level: condensationLevel,
      focus: summaryFocus,
      timestamp: new Date().toISOString()
    }, ...condensationHistory.slice(0, 9)]);
    
    setIsCondensingContent(false);
  }, 2000);
};

// Condensation strategies
const condenseToKeyPoints = (sentences, paragraphs) => {
  // Extract key sentences (first sentence of each paragraph and sentences with important keywords)
  const keySentences = [];
  
  // Add first sentence of each paragraph
  paragraphs.forEach(paragraph => {
    const firstSentence = paragraph.split(/[.!?]+/)[0];
    if (firstSentence && firstSentence.trim().length > 10) {
      keySentences.push(firstSentence.trim() + '.');
    }
  });
  
  // Find sentences with important keywords (longer words that appear frequently)
  const wordFrequency = {};
  sentences.forEach(sentence => {
    const words = sentence.split(/\s+/).filter(word => word.length > 5);
    words.forEach(word => {
      const cleanWord = word.toLowerCase().replace(/[^\w]/g, '');
      if (cleanWord.length > 3) {
        wordFrequency[cleanWord] = (wordFrequency[cleanWord] || 0) + 1;
      }
    });
  });
  
  // Get top keywords
  const topKeywords = Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(entry => entry[0]);
  
  // Add sentences containing top keywords
  sentences.forEach(sentence => {
    if (keySentences.length >= sentences.length * 0.5) return; // Limit size
    
    const hasKeyword = topKeywords.some(keyword => 
      sentence.toLowerCase().includes(keyword)
    );
    
    if (hasKeyword && !keySentences.includes(sentence)) {
      keySentences.push(sentence.trim() + '.');
    }
  });
  
  return keySentences.join(' ');
};

const condenseToOverview = (sentences, paragraphs) => {
  // Create an overview by extracting the main ideas
  let overview = '';
  
  // Use the first and last sentences of the text (often contain main ideas)
  if (sentences.length > 0) {
    overview += sentences[0].trim() + '. ';
  }
  
  if (sentences.length > 1) {
    overview += sentences[sentences.length - 1].trim() + '. ';
  }
  
  // Add paragraph topic sentences
  paragraphs.slice(0, 3).forEach(paragraph => {
    const firstSentence = paragraph.split(/[.!?]+/)[0];
    if (firstSentence && firstSentence.trim().length > 10) {
      overview += firstSentence.trim() + '. ';
    }
  });
  
  return overview;
};

const condenseToActionItems = (sentences, paragraphs) => {
  // Extract action items and imperative statements
  const actionItems = [];
  const actionVerbs = ['implement', 'create', 'develop', 'build', 'design', 'execute', 
                       'complete', 'finish', 'submit', 'send', 'review', 'analyze',
                       'improve', 'optimize', 'enhance', 'update', 'upgrade', 'fix'];
  
  sentences.forEach(sentence => {
    // Look for imperative sentences or sentences with action verbs
    const hasActionVerb = actionVerbs.some(verb => 
      sentence.toLowerCase().includes(verb)
    );
    
    const isImperative = sentence.trim().length > 0 && 
                        !sentence.trim().toLowerCase().startsWith('i ') &&
                        !sentence.trim().toLowerCase().startsWith('we ') &&
                        !sentence.trim().toLowerCase().startsWith('they ');
    
    if (hasActionVerb || isImperative) {
      actionItems.push('• ' + sentence.trim() + '.');
    }
  });
  
  if (actionItems.length === 0) {
    return "No specific action items identified. The content appears to be descriptive rather than instructional.";
  }
  
  return "Action Items:\n\n" + actionItems.join('\n');
};

const condenseToDecisions = (sentences, paragraphs) => {
  // Extract decisions and conclusions
  const decisions = [];
  const decisionKeywords = ['decided', 'concluded', 'determined', 'selected', 'chose', 
                           'agreed', 'resolved', 'approved', 'recommended', 'suggested'];
  
  sentences.forEach(sentence => {
    const hasDecisionKeyword = decisionKeywords.some(keyword => 
      sentence.toLowerCase().includes(keyword)
    );
    
    const hasDecisionContext = sentence.toLowerCase().includes('decision') ||
                              sentence.toLowerCase().includes('conclusion') ||
                              sentence.toLowerCase().includes('result');
    
    if (hasDecisionKeyword || hasDecisionContext) {
      decisions.push('• ' + sentence.trim() + '.');
    }
  });
  
  if (decisions.length === 0) {
    return "No explicit decisions identified. The content may not contain clear decision points.";
  }
  
  return "Key Decisions:\n\n" + decisions.join('\n');
};

const condenseToProblemSolution = (sentences, paragraphs) => {
  // Extract problems and solutions
  const problems = [];
  const solutions = [];
  
  const problemKeywords = ['problem', 'issue', 'challenge', 'difficulty', 'obstacle', 
                          'limitation', 'barrier', 'drawback', 'weakness'];
  
  const solutionKeywords = ['solution', 'resolve', 'fix', 'address', 'mitigate', 
                           'overcome', 'improve', 'enhance', 'optimize', 'correct'];
  
  sentences.forEach(sentence => {
    const hasProblemKeyword = problemKeywords.some(keyword => 
      sentence.toLowerCase().includes(keyword)
    );
    
    const hasSolutionKeyword = solutionKeywords.some(keyword => 
      sentence.toLowerCase().includes(keyword)
    );
    
    if (hasProblemKeyword) {
      problems.push('• ' + sentence.trim() + '.');
    }
    
    if (hasSolutionKeyword) {
      solutions.push('• ' + sentence.trim() + '.');
    }
  });
  
  let result = '';
  
  if (problems.length > 0) {
    result += "Identified Problems:\n\n" + problems.join('\n') + '\n\n';
  } else {
    result += "No specific problems identified.\n\n";
  }
  
  if (solutions.length > 0) {
    result += "Proposed Solutions:\n\n" + solutions.join('\n');
  } else {
    result += "No specific solutions identified.";
  }
  
  return result;
};

const condenseToTechnical = (sentences, paragraphs) => {
  // Extract technical details, specifications, and data
  const technicalDetails = [];
  
  // Patterns that might indicate technical information
  const technicalPatterns = [
    /\d+\.\d+/, // Decimal numbers
    /[A-Z]{2,}/, // Acronyms (all caps)
    /[A-Z][a-z]+ [A-Z][a-z]+/, // Proper nouns (likely technical terms)
    /%|ratio|efficiency|performance|specification|parameter|metric/,
    /mm|cm|m|km|mg|g|kg|ml|l|ms|s|min|h/ // Units of measurement
  ];
  
  sentences.forEach(sentence => {
    const hasTechnicalPattern = technicalPatterns.some(pattern => 
      pattern.test(sentence)
    );
    
    const hasTechnicalContext = sentence.toLowerCase().includes('data') ||
                              sentence.toLowerCase().includes('result') ||
                              sentence.toLowerCase().includes('measure') ||
                              sentence.toLowerCase().includes('analysis') ||
                              sentence.toLowerCase().includes('test');
    
    if (hasTechnicalPattern || hasTechnicalContext) {
      technicalDetails.push('• ' + sentence.trim() + '.');
    }
  });
  
  if (technicalDetails.length === 0) {
    return "No specific technical details identified. The content may not contain technical specifications or data.";
  }
  
  return "Technical Details:\n\n" + technicalDetails.join('\n');
};

// Helper function to adjust condensation length
const adjustCondensationLength = (content, level, originalWordCount) => {
  const words = content.split(/\s+/);
  const targetPercent = condensationLevels.find(l => l.id === level)?.percent || 30;
  const targetWordCount = Math.max(30, Math.floor(originalWordCount * targetPercent / 100));
  
  if (words.length <= targetWordCount) {
    return content;
  }
  
  // Reduce content to target word count by removing less important sentences
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const importantSentences = [];
  
  // Keep the most important sentences (prioritize shorter ones for density)
  sentences.forEach(sentence => {
    if (importantSentences.join(' ').split(/\s+/).length < targetWordCount) {
      importantSentences.push(sentence.trim() + '.');
    }
  });
  
  return importantSentences.join(' ');
};

// Function to use condensed content
const useCondensedContent = () => {
  setInputText(condensedContent);
  setActiveTab('rewriter');
};

// Function to load from condensation history
const loadCondensationFromHistory = (item) => {
  setCondensedContent(item.content);
  setCondensationLevel(item.level);
  setSummaryFocus(item.focus);
  setSelectedCondensation(item.timestamp);
};

// Function to calculate compression ratio
const calculateCompressionRatio = () => {
  if (!condensedContent || !condensationHistory[0]) return null;
  
  const original = condensationHistory[0].originalLength;
  const condensed = condensationHistory[0].condensedLength;
  const ratio = Math.round((1 - (condensed / original)) * 100);
  
  return {
    original,
    condensed,
    ratio,
    percent: Math.round((condensed / original) * 100)
  };
};

  // Function to repurpose content
const repurposeContent = () => {
  if (inputText.trim().length === 0) return;
  
  setIsRepurposingContent(true);
  
  // Simulate API call delay
  setTimeout(() => {
    let repurposedText = '';
    
    // Different repurposing strategies based on format
    switch(repurposeFormat) {
      case 'social-media':
        repurposedText = repurposeForSocialMedia(inputText);
        break;
      case 'blog':
        repurposedText = repurposeForBlog(inputText);
        break;
      case 'email':
        repurposedText = repurposeForEmail(inputText);
        break;
      case 'presentation':
        repurposedText = repurposeForPresentation(inputText);
        break;
      case 'video-script':
        repurposedText = repurposeForVideoScript(inputText);
        break;
      case 'newsletter':
        repurposedText = repurposeForNewsletter(inputText);
        break;
      case 'ad-copy':
        repurposedText = repurposeForAdCopy(inputText);
        break;
      case 'press-release':
        repurposedText = repurposeForPressRelease(inputText);
        break;
      case 'whitepaper':
        repurposedText = repurposeForWhitepaper(inputText);
        break;
      case 'case-study':
        repurposedText = repurposeForCaseStudy(inputText);
        break;
      default:
        repurposedText = repurposeForSocialMedia(inputText);
    }
    
    // Apply tone adjustments
    repurposedText = applyRepurposeTone(repurposedText, repurposeTone);
    
    setRepurposedContent(repurposedText);
    
    // Add to history
    setRepurposeHistory([{
      original: inputText,
      repurposed: repurposedText,
      format: repurposeFormat,
      platform: repurposePlatform,
      tone: repurposeTone,
      timestamp: new Date().toISOString()
    }, ...repurposeHistory.slice(0, 9)]);
    
    setIsRepurposingContent(false);
  }, 2500);
};

// Repurposing strategies
const repurposeForSocialMedia = (content) => {
  const platform = socialPlatforms.find(p => p.id === repurposePlatform);
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const firstSentence = sentences[0] || '';
  const keywords = extractKeywords(content);
  
  let post = '';
  const hashtags = keywords.map(k => `#${k.replace(/\s+/g, '')}`).join(' ');
  
  switch(repurposePlatform) {
    case 'twitter':
      post = `🔥 ${firstSentence.substring(0, 200)}...\n\n💡 Key insight: ${sentences[1] ? sentences[1].substring(0, 50) : 'Learn more in our latest content!'}\n\n${hashtags}`;
      break;
    case 'facebook':
      post = `🌟 New Content Alert! 🌟\n\n${firstSentence}\n\nWe're excited to share that ${sentences[1] ? sentences[1].substring(0, 100) : 'our latest insights are now available!'}\n\n👉 Read more: [Link to full content]\n\n${hashtags}`;
      break;
    case 'instagram':
      post = `✨ ${firstSentence.substring(0, 150)}\n\n🌟 ${sentences[1] ? sentences[1].substring(0, 100) : 'Swipe up for more insights!'}\n\n.\n.\n.\n\n${hashtags}\n\n#content #insights #knowledge`;
      break;
    case 'linkedin':
      post = `Professional Insight: ${firstSentence}\n\nKey Takeaway: ${sentences[1] ? sentences[1].substring(0, 120) : 'Valuable information for professionals in our industry.'}\n\nThis aligns with current industry trends and provides actionable insights for implementation.\n\n${hashtags}\n\n#professionaldevelopment #industryinsights`;
      break;
    case 'tiktok':
      post = `🚀 Quick tip: ${firstSentence.substring(0, 120)}\n\n👉 Comment "MORE" for additional insights!\n\n${hashtags}`;
      break;
    case 'pinterest':
      post = `${firstSentence.substring(0, 150)} | Learn how to implement these strategies effectively. Perfect for professionals looking to enhance their skills. \n\n${hashtags}`;
      break;
    case 'youtube':
      post = `In this content: ${firstSentence}\n\nWe explore: ${sentences[1] ? sentences[1].substring(0, 100) : 'key concepts and strategies'}\n\nTimestamps:\n0:00 - Introduction\n1:30 - Key Concept 1\n3:45 - Implementation Tips\n\nDon't forget to LIKE and SUBSCRIBE for more content!\n\n${hashtags}`;
      break;
    default:
      post = `${firstSentence.substring(0, 200)}...\n\nRead more: [Link]\n\n${hashtags}`;
  }
  
  // Ensure content fits platform limits
  if (platform && post.length > platform.charLimit) {
    post = post.substring(0, platform.charLimit - 3) + '...';
  }
  
  return post;
};

const repurposeForBlog = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const title = sentences[0] || 'Insightful Content Analysis';
  const keywords = extractKeywords(content);
  
  return `# ${title}

## Introduction
${sentences[0] || 'In today\'s rapidly evolving landscape, understanding key concepts is more important than ever.'} This blog post explores the main ideas from our recent analysis and provides practical insights for implementation.

## Key Insights
${sentences.slice(1, 4).map((s, i) => `${i + 1}. ${s.trim()}.`).join('\n\n')}

## Practical Applications
Based on these insights, here are three ways you can apply this knowledge:

1. **Implement Strategy A**: ${sentences[4] ? sentences[4].substring(0, 80) : 'Apply the core concepts in your daily workflow.'}
2. **Develop Approach B**: ${sentences[5] ? sentences[5].substring(0, 80) : 'Create systems that leverage these principles.'}
3. **Optimize Process C**: ${sentences[6] ? sentences[6].substring(0, 80) : 'Refine existing methods using these insights.'}

## Conclusion
${sentences[7] || 'These concepts represent significant opportunities for improvement and innovation.'} By implementing these strategies, you can achieve measurable results in your projects and initiatives.

---
*This post was adapted from original content. For the full analysis, [contact us/visit our website].*

*Tags: ${keywords.slice(0, 5).join(', ')}*`;
};

const repurposeForEmail = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const subject = sentences[0] ? sentences[0].substring(0, 60) : 'Important Insights for You';
  
  return `Subject: ${subject}

Hi [Name],

I wanted to share some important insights with you that I think you'll find valuable.

${sentences[0] || 'Recent developments in our field have created new opportunities for innovation and growth.'}

Here are the key points:
${sentences.slice(1, 4).map(s => `• ${s.trim()}.`).join('\n')}

This is particularly relevant because:
${sentences[4] ? `- ${sentences[4].substring(0, 80)}` : '- These concepts can significantly impact your results'}
${sentences[5] ? `- ${sentences[5].substring(0, 80)}` : '- Implementation is straightforward with the right approach'}

I'd love to discuss how we can apply these insights to your specific situation. Would you be available for a quick call next week?

Best regards,

[Your Name]
[Your Position]
[Your Company]

P.S. If you'd like to read the full content, you can find it [here].`;
};

const repurposeForPresentation = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  return `PRESENTATION: ${sentences[0] ? sentences[0].substring(0, 40) : 'Key Insights and Strategies'}

Slide 1: Title Slide
- ${sentences[0] ? sentences[0].substring(0, 60) : 'Strategic Insights Presentation'}
- Presented by: [Your Name]
- Date: [Date]

Slide 2: Agenda
- Introduction and context
- Key findings
- Implementation strategies
- Q&A

Slide 3: Introduction
- ${sentences[0] || 'Overview of the topic and its relevance'}
- Current challenges and opportunities

Slide 4: Key Finding 1
- ${sentences[1] ? sentences[1].substring(0, 80) : 'Important insight with significant implications'}
- Supporting data or evidence

Slide 5: Key Finding 2
- ${sentences[2] ? sentences[2].substring(0, 80) : 'Additional insight that complements the first finding'}
- Practical examples

Slide 6: Implementation Strategy
- Step 1: ${sentences[3] ? sentences[3].substring(0, 60) : 'Initial assessment and planning'}
- Step 2: ${sentences[4] ? sentences[4].substring(0, 60) : 'Development and execution'}
- Step 3: ${sentences[5] ? sentences[5].substring(0, 60) : 'Evaluation and adjustment'}

Slide 7: Benefits and Outcomes
- Expected results: ${sentences[6] ? sentences[6].substring(0, 80) : 'Improved performance and efficiency'}
- Long-term impact: ${sentences[7] ? sentences[7].substring(0, 80) : 'Sustainable growth and development'}

Slide 8: Next Steps
- Immediate actions: [Specific tasks]
- Timeline: [Proposed schedule]
- Resources needed: [Support requirements]

Slide 9: Q&A
- Questions?
- Contact information
- Thank you!`;
};

const repurposeForVideoScript = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  return `VIDEO SCRIPT: ${sentences[0] ? sentences[0].substring(0, 40) : 'Insights and Analysis'}

[00:00-00:15] INTRODUCTION
Visual: [Engaging intro with title graphics]
Host: "Hey everyone, welcome back to the channel! Today we're talking about ${sentences[0] ? sentences[0].substring(0, 30) : 'some really important concepts'} that you need to know."

[00:15-01:00] MAIN POINT 1
Visual: [Graphics illustrating key concept]
Host: "So let's start with the first key insight: ${sentences[1] ? sentences[1].substring(0, 80) : 'Understanding this fundamental principle is crucial for success.'}"

[01:00-02:00] MAIN POINT 2
Visual: [Examples or case studies]
Host: "Now here's where it gets really interesting: ${sentences[2] ? sentences[2].substring(0, 80) : 'When you apply these concepts, you can achieve significant results.'}"

[02:00-03:00] PRACTICAL APPLICATION
Visual: [Step-by-step demonstration]
Host: "Here's how you can implement this yourself: First, ${sentences[3] ? sentences[3].substring(0, 60) : 'start with a clear assessment of your current situation'}. Then, ${sentences[4] ? sentences[4].substring(0, 60) : 'develop a structured plan for implementation'}."

[03:00-03:30] CONCLUSION
Visual: [Recap of main points]
Host: "So to summarize: ${sentences[5] ? sentences[5].substring(0, 70) : 'These strategies can transform your approach and deliver real results.'}"

[03:30-04:00] CALL TO ACTION
Visual: [Channel branding and links]
Host: "If you found this helpful, please give it a thumbs up and subscribe for more content. Let me know in the comments how you'll apply these ideas!"

[END]`;
};

// Additional repurposing functions
const repurposeForNewsletter = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const keywords = extractKeywords(content);
  
  return `NEWSLETTER: ${new Date().toLocaleDateString()}

# ${sentences[0] ? sentences[0].substring(0, 60) : 'This Week\'s Insights'}

Hello [Subscriber Name],

Here are the key insights we're sharing this week:

## Featured Content
${sentences[0] || 'Our analysis reveals important trends and opportunities.'} ${sentences[1] ? sentences[1].substring(0, 100) : 'These findings have significant implications for professionals in our field.'}

## Key Takeaways
${sentences.slice(1, 4).map((s, i) => `### ${i + 1}. ${s.substring(0, 80)}`).join('\n\n')}

## Practical Tips
- **Tip 1**: ${sentences[4] ? sentences[4].substring(0, 80) : 'Apply these concepts in your daily work'}
- **Tip 2**: ${sentences[5] ? sentences[5].substring(0, 80) : 'Share these insights with your team'}
- **Tip 3**: ${sentences[6] ? sentences[6].substring(0, 80) : 'Schedule time to implement these strategies'}

## Upcoming Events
- [Event 1]: [Date] - Learn more about these concepts
- [Event 2]: [Date] - Implementation workshop

## Resource Spotlight
[Featured resource] - Perfect for applying these insights

---
*You're receiving this because you subscribed to our newsletter. [Unsubscribe]*

*Tags: ${keywords.slice(0, 5).join(', ')}*`;
};

const repurposeForAdCopy = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  return `ADVERTISEMENT: ${sentences[0] ? sentences[0].substring(0, 30) : 'Transform Your Results'}

HEADLINE: Discover How ${sentences[0] ? sentences[0].substring(0, 40) : 'These Insights'} Can Transform Your Approach!

SUBHEADLINE: ${sentences[1] ? sentences[1].substring(0, 80) : 'Learn the strategies that successful professionals are using right now.'}

BODY COPY:
Are you struggling with [common problem]? Our analysis reveals that ${sentences[2] ? sentences[2].substring(0, 100) : 'implementing these proven strategies can deliver significant results'}.

Here's what you'll get:
✓ ${sentences[3] ? sentences[3].substring(0, 60) : 'Actionable insights you can use immediately'}
✓ ${sentences[4] ? sentences[4].substring(0, 60) : 'Proven methods that deliver real results'}
✓ ${sentences[5] ? sentences[5].substring(0, 60) : 'Strategies used by industry leaders'}

BUTTON: [Learn More Now] / [Get Started]

TESTIMONIAL:
"${sentences[6] ? sentences[6].substring(0, 100) : 'This transformed our approach and delivered amazing results.'}" - Satisfied Client

OFFER: Limited time offer - [Special discount or bonus]`;
};

const repurposeForPressRelease = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const keywords = extractKeywords(content);
  
  return `FOR IMMEDIATE RELEASE

${sentences[0] ? sentences[0].toUpperCase() : 'NEW ANALYSIS REVEALS IMPORTANT INSIGHTS'}

[City, State] - [Date] - ${sentences[0] || 'A new analysis reveals significant insights'} that could impact industry practices and approaches.

The findings, based on comprehensive research, indicate that ${sentences[1] ? sentences[1].substring(0, 100) : 'current methods may be overlooking important opportunities for improvement'}.

"${sentences[2] ? sentences[2].substring(0, 120) : 'These insights represent a significant advancement in our understanding of these concepts,'}" said [Spokesperson Name], [Title] at [Company].

Key findings include:
- ${sentences[3] ? sentences[3].substring(0, 80) : 'Important discovery with broad implications'}
- ${sentences[4] ? sentences[4].substring(0, 80) : 'Novel approach that challenges conventional thinking'}
- ${sentences[5] ? sentences[5].substring(0, 80) : 'Practical applications that can be implemented immediately'}

These insights are particularly relevant for ${keywords[0] ? keywords[0] : 'industry professionals'} and ${keywords[1] ? keywords[1] : 'decision-makers'} seeking to ${sentences[6] ? sentences[6].substring(0, 60) : 'improve their results and outcomes'}.

About [Company]:
[Company description and background]

Media Contact:
[Name]
[Title]
[Email]
[Phone]

###`;
};

const repurposeForWhitepaper = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const keywords = extractKeywords(content);
  
  return `WHITEPAPER: ${sentences[0] ? sentences[0].substring(0, 60) : 'Comprehensive Analysis and Insights'}

Abstract:
This whitepaper examines ${sentences[0] ? sentences[0].substring(0, 80) : 'key concepts and their implications for modern practice'}. Through detailed analysis, we identify ${sentences[1] ? sentences[1].substring(0, 80) : 'significant opportunities for improvement and innovation'}.

Table of Contents:
1. Introduction
2. Methodology
3. Key Findings
4. Analysis
5. Recommendations
6. Conclusion

1. Introduction
${sentences[0] || 'The rapidly changing landscape requires new approaches and understanding.'} This whitepaper addresses ${sentences[1] ? sentences[1].substring(0, 80) : 'critical gaps in current knowledge and practice'}.

2. Methodology
Our analysis employed [methods used] to examine [data sources]. This approach ensured ${sentences[2] ? sentences[2].substring(0, 80) : 'comprehensive coverage and reliable results'}.

3. Key Findings
3.1 ${sentences[3] ? sentences[3].substring(0, 80) : 'Primary discovery with significant implications'}
3.2 ${sentences[4] ? sentences[4].substring(0, 80) : 'Secondary finding that supports main conclusions'}
3.3 ${sentences[5] ? sentences[5].substring(0, 80) : 'Additional insights that complete the analysis'}

4. Analysis
The findings suggest that ${sentences[6] ? sentences[6].substring(0, 100) : 'current approaches may need revision based on these new insights'}. Specifically, ${sentences[7] ? sentences[7].substring(0, 100) : 'these results indicate potential for significant improvement'}.

5. Recommendations
Based on our analysis, we recommend:
- ${sentences[8] ? sentences[8].substring(0, 80) : 'Immediate action to address primary concerns'}
- ${sentences[9] ? sentences[9].substring(0, 80) : 'Strategic planning for long-term implementation'}
- ${sentences[10] ? sentences[10].substring(0, 80) : 'Ongoing evaluation to measure effectiveness'}

6. Conclusion
${sentences[11] || 'This analysis provides valuable insights that can inform future practice and decision-making.'} By implementing these recommendations, organizations can ${sentences[12] ? sentences[12].substring(0, 80) : 'achieve better outcomes and improved performance'}.

References:
[1] [Citation]
[2] [Citation]
[3] [Citation]

Keywords: ${keywords.slice(0, 6).join(', ')}`;
};

const repurposeForCaseStudy = (content) => {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
  
  return `CASE STUDY: ${sentences[0] ? sentences[0].substring(0, 50) : 'Implementing Innovative Strategies'}

Client: [Client Name]
Industry: [Industry]
Challenge: ${sentences[1] ? sentences[1].substring(0, 80) : 'Addressing specific problems or opportunities'}
Solution: ${sentences[2] ? sentences[2].substring(0, 80) : 'Implementing tailored strategies based on analysis'}
Results: ${sentences[3] ? sentences[3].substring(0, 80) : 'Achieving significant improvements and outcomes'}

Executive Summary:
${sentences[0] || 'This case study examines how innovative approaches delivered measurable results.'} By applying ${sentences[4] ? sentences[4].substring(0, 80) : 'specific strategies and methodologies'}, we helped [Client Name] achieve ${sentences[5] ? sentences[5].substring(0, 80) : 'their goals and objectives'}.

The Challenge:
[Client Name] faced ${sentences[6] ? sentences[6].substring(0, 100) : 'significant challenges in their operations and approach'}. These included:
- ${sentences[7] ? sentences[7].substring(0, 80) : 'Specific problem 1 impacting results'}
- ${sentences[8] ? sentences[8].substring(0, 80) : 'Problem 2 creating barriers to success'}
- ${sentences[9] ? sentences[9].substring(0, 80) : 'Additional challenges requiring solution'}

Our Approach:
We developed a comprehensive strategy that included:
1. ${sentences[10] ? sentences[10].substring(0, 80) : 'Initial assessment and analysis'}
2. ${sentences[11] ? sentences[11].substring(0, 80) : 'Customized solution development'}
3. ${sentences[12] ? sentences[12].substring(0, 80) : 'Implementation and execution'}
4. ${sentences[13] ? sentences[13].substring(0, 80) : 'Ongoing evaluation and adjustment'}

Results Achieved:
The implementation delivered significant results:
- ${Math.floor(Math.random() * 100) + 50}% improvement in [metric 1]
- ${Math.floor(Math.random() * 40) + 30}% reduction in [metric 2]
- ${Math.floor(Math.random() * 5) + 3}x return on investment

Client Feedback:
"${sentences[14] ? sentences[14].substring(0, 120) : 'The results exceeded our expectations and transformed our approach,'} said [Client Representative], [Title] at [Client Name].

Conclusion:
This case study demonstrates how ${sentences[15] ? sentences[15].substring(0, 100) : 'targeted strategies can deliver significant value and results'}. The approaches used here can be adapted for similar challenges in other contexts.`;
};

// Helper functions
const extractKeywords = (content) => {
  const words = content.toLowerCase().split(/\s+/);
  const wordFrequency = {};
  
  words.forEach(word => {
    const cleanWord = word.replace(/[^\w]/g, '');
    if (cleanWord.length > 4 && !['which', 'there', 'their', 'about', 'would'].includes(cleanWord)) {
      wordFrequency[cleanWord] = (wordFrequency[cleanWord] || 0) + 1;
    }
  });
  
  return Object.entries(wordFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(entry => entry[0]);
};

const applyRepurposeTone = (content, tone) => {
  switch(tone) {
    case 'professional':
      return content.replace(/I'm/g, 'I am')
                   .replace(/don't/g, 'do not')
                   .replace(/can't/g, 'cannot')
                   .replace(/\bawesome\b/g, 'exceptional')
                   .replace(/\bgreat\b/g, 'valuable');
    case 'casual':
      return content.replace(/I am/g, "I'm")
                   .replace(/do not/g, "don't")
                   .replace(/cannot/g, "can't")
                   .replace(/\bexceptional\b/g, 'awesome')
                   .replace(/\bvaluable\b/g, 'great');
    case 'engaging':
      return content.replace(/important/g, 'crucial')
                   .replace(/benefits/g, 'amazing benefits')
                   .replace(/solutions/g, 'breakthrough solutions')
                   .replace(/\./g, '!');
    case 'persuasive':
      return content.replace(/important/g, 'essential')
                   .replace(/benefits/g, 'significant advantages')
                   .replace(/solutions/g, 'proven solutions')
                   .replace(/can/g, 'will')
                   .replace(/may/g, 'will');
    case 'educational':
      return content.replace(/important/g, 'fundamental')
                   .replace(/benefits/g, 'learning outcomes')
                   .replace(/solutions/g, 'methodologies');
    case 'inspirational':
      return content.replace(/important/g, 'transformative')
                   .replace(/benefits/g, 'opportunities for growth')
                   .replace(/solutions/g, 'pathways to success');
    case 'humorous':
      return content.replace(/important/g, 'mind-blowingly important')
                   .replace(/benefits/g, 'fantastic benefits')
                   .replace(/solutions/g, 'magical solutions');
    case 'urgent':
      return content.replace(/important/g, 'critical')
                   .replace(/benefits/g, 'immediate advantages')
                   .replace(/solutions/g, 'urgent solutions')
                   .replace(/\./g, '. NOW.');
    default:
      return content;
  }
};

// Function to use repurposed content
const useRepurposedContent = () => {
  setInputText(repurposedContent);
  setActiveTab('rewriter');
};

// Function to load from repurpose history
const loadRepurposeFromHistory = (item) => {
  setRepurposedContent(item.repurposed);
  setRepurposeFormat(item.format);
  setRepurposePlatform(item.platform);
  setRepurposeTone(item.tone);
  setSelectedRepurpose(item.timestamp);
};

// Function to get character count for platform
const getPlatformCharCount = () => {
  if (repurposeFormat !== 'social-media') return null;
  
  const platform = socialPlatforms.find(p => p.id === repurposePlatform);
  return platform ? platform.charLimit : null;
};

// Function to get current character count
const getCurrentCharCount = () => {
  return repurposedContent.length;
};

  return (
    <div className={`container ${isDarkMode ? 'dark-mode' : ''}`}>
      <header>
        <div className="header-top">
          <div className="document-title">
            {isEditingTitle ? (
              <input
                type="text"
                value={documentTitle}
                onChange={(e) => setDocumentTitle(e.target.value)}
                onBlur={() => setIsEditingTitle(false)}
                onKeyPress={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                autoFocus
              />
            ) : (
              <h1 onClick={() => setIsEditingTitle(true)}>{documentTitle}</h1>
            )}
          </div>
          <button 
            className="theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            {isDarkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
        <p className="subtitle">Improve your writing with AI-powered grammar checking and tone adjustments</p>
        <button className="tutorial-btn" onClick={startTutorial}>
          <i className="fas fa-question-circle"></i> Show Tutorial
        </button>
      </header>
      
      {showTutorial && (
        <div className="tutorial-overlay">
          <div className="tutorial-content">
            <h3>How to Use Grammar & Tone Rewriter</h3>
            <ol>
              <li>Type or paste your text in the left panel</li>
              <li>Select your desired tone and audience</li>
              <li>Click "Improve Text" to process</li>
              <li>Review suggestions and apply changes</li>
              <li>Export or share your improved text</li>
            </ol>
            <button onClick={() => setShowTutorial(false)}>Got it!</button>
          </div>
        </div>
      )}
      
      <div className="tabs">
        <button 
          className={`tab ${activeTab === 'rewriter' ? 'active' : ''}`}
          onClick={() => setActiveTab('rewriter')}
        >
          <i className="fas fa-edit"></i> Rewriter
        </button>
        <button 
          className={`tab ${activeTab === 'suggestions' ? 'active' : ''}`}
          onClick={() => setActiveTab('suggestions')}
        >
          <i className="fas fa-lightbulb"></i> Suggestions
        </button>
        <button 
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          <i className="fas fa-history"></i> History
        </button>
        <button 
          className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
          onClick={() => setActiveTab('favorites')}
        >
          <i className="fas fa-star"></i> Favorites
        </button>
        <button 
          className={`tab ${activeTab === 'goals' ? 'active' : ''}`}
          onClick={() => setActiveTab('goals')}
        >
          <i className="fas fa-bullseye"></i> Goals
        </button>
        <button 
          className={`tab ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setActiveTab('analysis')}
        >
          <i className="fas fa-chart-bar"></i> Analysis
        </button>
        <button 
          className={`tab ${activeTab === 'premium' ? 'active' : ''}`}
          onClick={() => setActiveTab('premium')}
        >
          <i className="fas fa-crown"></i> Premium
        </button>
        <button 
          className={`tab ${activeTab === 'outline' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('outline');
            if (inputText.length > 0) {
              generateOutline();
            }
          }}
        >
          <i className="fas fa-list-alt"></i> Outline
        </button>
        <button 
          className={`tab ${activeTab === 'ideas' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('ideas');
            if (inputText.length > 0 && contentIdeas.length === 0) {
              generateContentIdeas();
            }
          }}
        >
          <i className="fas fa-lightbulb"></i> Content Ideas
        </button>
        <button 
          className={`tab ${activeTab === 'content' ? 'active' : ''}`}
          onClick={() => setActiveTab('content')}
        >
          <i className="fas fa-feather-alt"></i> AI Content
        </button>
        <button 
          className={`tab ${activeTab === 'expansion' ? 'active' : ''}`}
          onClick={() => {
              setActiveTab('expansion');
              if (inputText.length > 0 && pointsToExpand.length === 0) {
                  extractPointsFromText();
              }
          }}
        >
            <i className="fas fa-expand-alt"></i> Expand Content
        </button>
        <button 
          className={`tab ${activeTab === 'condensation' ? 'active' : ''}`}
          onClick={() => setActiveTab('condensation')}
        >
           <i className="fas fa-compress-alt"></i> Condense Content
        </button>
        <button 
          className={`tab ${activeTab === 'repurpose' ? 'active' : ''}`}
          onClick={() => setActiveTab('repurpose')}
        >
          <i className="fas fa-retweet"></i> Repurpose Content
        </button>
      </div>
      
      <div className="app-container">
        {activeTab === 'rewriter' && (
          <>
            <div className="advanced-options">
              <div className="option-group">
                <label>Target Audience:</label>
                <select 
                  value={targetAudience} 
                  onChange={(e) => setTargetAudience(e.target.value)}
                >
                  {audiences.map(audience => (
                    <option key={audience.id} value={audience.id}>
                      {audience.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="option-group">
                <label>Complexity Level:</label>
                <select 
                  value={complexity} 
                  onChange={(e) => setComplexity(e.target.value)}
                >
                  {complexityLevels.map(level => (
                    <option key={level.id} value={level.id}>
                      {level.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="option-group">
                <label>Writing Style:</label>
                <select 
                  value={writingStyle} 
                  onChange={(e) => setWritingStyle(e.target.value)}
                >
                  {writingStyles.map(style => (
                    <option key={style.id} value={style.id}>
                      {style.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="option-group">
                <label>Language:</label>
                <select 
                  value={language} 
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  {languages.map(lang => (
                    <option key={lang.id} value={lang.id}>
                      {lang.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="option-group">
                <label>Export Format:</label>
                <select 
                  value={exportFormat} 
                  onChange={(e) => setExportFormat(e.target.value)}
                >
                  {exportFormats.map(format => (
                    <option key={format.id} value={format.id}>
                      {format.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="option-group">
                <label htmlFor="file-upload" className="file-upload-label">
                  <i className="fas fa-upload"></i> Upload Text File
                </label>
                <input 
                  id="file-upload"
                  type="file" 
                  accept=".txt,.text,.html,.htm,.json,.doc,.docx" 
                  onChange={handleFileUpload}
                  style={{display: 'none'}}
                />
              </div>

              <div className="option-group">
                <button className={`share-btn ${isShared ? 'shared' : ''}`}>
                  <i className={`fas ${isShared ? 'fa-user-friends' : 'fa-share'}`}></i>
                  {isShared ? 'Shared' : 'Share'}
                </button>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={autoImprove}
                    onChange={() => setAutoImprove(!autoImprove)}
                  />
                  Auto-Improve
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={focusMode}
                    onChange={toggleFocusMode}
                  />
                  Focus Mode
                </label>
              </div>

              <div className="option-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={aiAssist}
                    onChange={toggleAiAssist}
                  />
                  AI Assist
                </label>
              </div>
            </div>
            
            <div className="view-options">
              <button 
                className={`view-btn ${activeView === 'split' ? 'active' : ''}`}
                onClick={() => setActiveView('split')}
              >
                <i className="fas fa-columns"></i> Split View
              </button>
              <button 
                className={`view-btn ${activeView === 'focus' ? 'active' : ''}`}
                onClick={() => setActiveView('focus')}
              >
                <i className="fas fa-expand"></i> Focus Mode
              </button>
              <button 
                className={`view-btn ${activeView === 'diff' ? 'active' : ''}`}
                onClick={() => setActiveView('diff')}
              >
                <i className="fas fa-code-compare"></i> Compare
              </button>
            </div>
            
            {isShared && (
              <div className="collaboration-section">
                <label>Collaborators:</label>
                <div className="collaborators-input">
                  <input
                    type="email"
                    value={collaboratorEmail}
                    onChange={(e) => setCollaboratorEmail(e.target.value)}
                    placeholder="Enter email to collaborate"
                    onKeyPress={(e) => e.key === 'Enter' && addCollaborator()}
                  />
                  <button onClick={addCollaborator}>Add</button>
                </div>
                <div className="collaborators-list">
                  {collaborators.map((email, index) => (
                    <div key={index} className="collaborator-tag">
                      {email}
                      <button onClick={() => removeCollaborator(email)}>
                        <i className="fas fa-times"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="templates-section">
              <label>Templates:</label>
              <div className="templates-list">
                <select 
                  value={activeTemplate} 
                  onChange={(e) => applyTemplate(e.target.value)}
                >
                  <option value="">Select a template</option>
                  {templates.map(template => (
                    <option key={template.id} value={template.id}>
                      {template.name}
                    </option>
                  ))}
                </select>
                <button onClick={saveAsTemplate} className="save-template-btn">
                  <i className="fas fa-save"></i> Save as Template
                </button>
              </div>
            </div>

            <div className={`text-areas ${activeView} ${focusMode ? 'focus-mode' : ''}`}>
              {(activeView === 'split' || activeView === 'diff') && (
                <div className="input-section">
                  <div className="section-title">
                    <i className="fas fa-edit"></i>
                    <h2>Original Text</h2>
                    <div className="text-stats">
                      <span>{wordCount} words</span>
                      <span>{charCount} chars</span>
                      <span>{readingTime} min read</span>
                    </div>
                  </div>
                  <textarea 
                    ref={textareaRef}
                    value={inputText}
                    onChange={handleInputChange}
                    placeholder="Type or paste your text here..."
                    className={focusMode ? 'focus-mode' : ''}
                  />
                  <div className="grammar-stats">
                    <div className="grammar-stat">
                      <span className="stat-value">{grammarStats.sentences}</span>
                      <span className="stat-label">Sentences</span>
                    </div>
                    <div className="grammar-stat">
                      <span className="stat-value">{grammarStats.passive}</span>
                      <span className="stat-label">Passive Voice</span>
                    </div>
                    <div className="grammar-stat">
                      <span className="stat-value">{grammarStats.adverbs}</span>
                      <span className="stat-label">Adverbs</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="output-section">
                <div className="section-title">
                  <div className="output-title">
                    <i className="fas fa-magic"></i>
                    <h2>Improved Text</h2>
                    <button 
                      className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                      onClick={toggleFavorite}
                      title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                    >
                      <i className={`fas ${isFavorite ? 'fa-star' : 'fa-star'}`}></i>
                    </button>
                  </div>
                  <div className="output-actions">
                    <div className="speech-controls">
                      <button onClick={handleTextToSpeech} title={textToSpeech.isPlaying ? "Stop" : "Listen"}>
                        <i className={`fas ${textToSpeech.isPlaying ? 'fa-stop' : 'fa-volume-up'}`}></i>
                      </button>
                      <select 
                        value={textToSpeech.rate} 
                        onChange={(e) => handleSpeechRateChange(parseFloat(e.target.value))}
                        className="speech-rate"
                      >
                        <option value="0.5">0.5x</option>
                        <option value="0.75">0.75x</option>
                        <option value="1">1x</option>
                        <option value="1.25">1.25x</option>
                        <option value="1.5">1.5x</option>
                      </select>
                    </div>
                    <button onClick={handleCopyToClipboard} title="Copy">
                      <i className="fas fa-copy"></i>
                    </button>
                    <button onClick={handleExport} title="Export">
                      <i className="fas fa-download"></i>
                    </button>
                  </div>
                </div>
                <div className="output-content">
                  {isProcessing ? (
                    <div className="processing-indicator">
                      <i className="fas fa-spinner fa-spin"></i>
                      <p>AI is processing your text...</p>
                      <div className="progress-bar">
                        <div className="progress"></div>
                      </div>
                    </div>
                  ) : (
                    outputText ? (
                      <div>
                        {activeView === 'diff' ? (
                          <div className="diff-view">
                            {inputText.split(' ').map((word, index) => {
                              const outputWords = outputText.split(' ');
                              const changed = outputWords[index] !== word;
                              return (
                                <span key={index} className={changed ? 'diff-changed' : ''}>
                                  {outputWords[index] || word}{' '}
                                </span>
                              );
                            })}
                          </div>
                        ) : (
                          outputText.split('. ').map((sentence, index) => (
                            <p key={index} className="sentence">
                              {sentence.includes('believe') ? 
                                <span className="highlight">{sentence}</span> : 
                                sentence
                              }
                              {index < outputText.split('. ').length - 1 ? '.' : ''}
                            </p>
                          ))
                        )}
                      </div>
                    ) : (
                      <p className="placeholder-text">Your improved text will appear here</p>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="controls">
              <div className="tone-selectors">
                {tones.map(tone => (
                  <button
                    key={tone.id}
                    className={`tone-btn ${activeTone === tone.id ? 'active' : ''}`}
                    onClick={() => setActiveTone(tone.id)}
                  >
                    <i className={`fas ${tone.icon}`}></i>
                    {tone.name}
                  </button>
                ))}
              </div>
              
              <div className="action-buttons">
                <button className="btn btn-secondary" onClick={loadSample}>
                  <i className="fas fa-lightbulb"></i>
                  Sample Text
                </button>
                <button className="btn btn-secondary" onClick={handleClear}>
                  <i className="fas fa-trash-alt"></i>
                  Clear
                </button>
                <button 
                  className="btn btn-primary" 
                  onClick={processText}
                  disabled={isProcessing || inputText.trim().length === 0}
                >
                  <i className="fas fa-wand-magic-sparkles"></i>
                  Improve Text
                </button>
              </div>
            </div>

            <div className="shortcuts-section">
              <label>Text Shortcuts:</label>
              <div className="shortcuts-list">
                <button onClick={addTextShortcut} className="add-shortcut-btn">
                  <i className="fas fa-plus"></i> Add Shortcut
                </button>
                {textShortcuts.length > 0 && (
                  <div className="shortcuts-info">
                    {textShortcuts.map((shortcut, index) => (
                      <span key={index} className="shortcut-tag">
                        {shortcut.shortcut} → {shortcut.expansion.substring(0, 10)}...
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="text-enhancements">
              <label>Text Enhancements:</label>
              <div className="enhancement-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={textEnhancements.synonyms}
                    onChange={() => toggleTextEnhancement('synonyms')}
                  />
                  Synonym Suggestions
                </label>
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={textEnhancements.sentenceVariety}
                    onChange={() => toggleTextEnhancement('sentenceVariety')}
                  />
                  Sentence Variety
                </label>
              </div>
            </div>

            <div className="citation-section">
              <label>Citation Support:</label>
              <div className="citation-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={citationSupport.enabled}
                    onChange={toggleCitationSupport}
                  />
                  Enable Citations
                </label>
                {citationSupport.enabled && (
                  <select 
                    value={citationSupport.style} 
                    onChange={(e) => setCitationSupport({...citationSupport, style: e.target.value})}
                  >
                    {citationStyles.map(style => (
                      <option key={style.id} value={style.id}>
                        {style.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            <div className="translation-section">
              <label>Translation:</label>
              <div className="translation-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={translation.enabled}
                    onChange={toggleTranslation}
                  />
                  Enable Translation
                </label>
                {translation.enabled && (
                  <select 
                    value={translation.targetLanguage} 
                    onChange={(e) => setTranslation({...translation, targetLanguage: e.target.value})}
                  >
                    {languages.filter(l => l.id !== 'en').map(lang => (
                      <option key={lang.id} value={lang.id}>
                        {lang.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
            
            <div className="custom-instructions">
              <label>Custom Instructions (Optional):</label>
              <input
                type="text"
                value={customInstructions}
                onChange={(e) => setCustomInstructions(e.target.value)}
                placeholder="E.g., 'Make it more concise', 'Use simpler words', etc."
              />
            </div>
            
            <div className="output-metrics">
              <div className="metric">
                <span className="metric-value">{metrics.clarity}%</span>
                <span className="metric-label">Clarity</span>
              </div>
              <div className="metric">
                <span className="metric-value">{metrics.conciseness}%</span>
                <span className="metric-label">Conciseness</span>
              </div>
              <div className="metric">
                <span className="metric-value">{metrics.readability}%</span>
                <span className="metric-label">Readability</span>
              </div>
              <div className="metric">
                <span className="metric-value improvement">+24%</span>
                <span className="metric-label">Overall Improvement</span>
              </div>
              <div className="metric">
                <span className="metric-value">{plagiarismScore}%</span>
                <span className="metric-label">Originality</span>
              </div>
            </div>

            {aiSuggestions.length > 0 && (
              <div className="ai-suggestions">
                <h3>AI Writing Suggestions</h3>
                <div className="suggestions-grid">
                  {aiSuggestions.map((suggestion, index) => (
                    <div key={index} className={`suggestion-item ${suggestion.importance}`}>
                      <div className="suggestion-icon">
                        <i className={`fas fa-${suggestion.type === 'structure' ? 'project-diagram' : 
                                         suggestion.type === 'clarity' ? 'eye' : 'comment'}`}></i>
                      </div>
                      <div className="suggestion-content">
                        <p>{suggestion.text}</p>
                        <span className="importance">{suggestion.importance} priority</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {textSummarization.summary && (
              <div className="summary-section">
                <h3>Text Summary</h3>
                <div className="summary-content">
                  <p>{textSummarization.summary}</p>
                  <div className="summary-stats">
                    <span>Reduced from {textSummarization.originalLength} to {textSummarization.summaryLength} characters</span>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
        
        {activeTab === 'suggestions' && (
          <div className="suggestions-tab">
            <h3>Writing Suggestions</h3>
            {suggestions.length > 0 ? (
              <div className="suggestions-list">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className="suggestion-card">
                    <div className="suggestion-header">
                      <span className="original-phrase">"{suggestion.original}"</span>
                      <i className="fas fa-arrow-right"></i>
                      <span className="suggested-phrase">"{suggestion.suggestion}"</span>
                    </div>
                    <p className="suggestion-reason">{suggestion.reason}</p>
                    <button 
                      className="btn-apply"
                      onClick={() => handleSuggestionClick(suggestion)}
                    >
                      Apply This Change
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-suggestions">No suggestions available. Process some text to see suggestions.</p>
            )}
          </div>
        )}
        
        {activeTab === 'history' && (
          <div className="history-tab">
            <h3>Recent Documents</h3>
            {history.length > 0 ? (
              <div className="history-list">
                {history.map((item, index) => (
                  <div key={index} className="history-card">
                    <h4 className="history-title">{item.title}</h4>
                    <p className="history-text">{item.original.substring(0, 100)}...</p>
                    <div className="history-details">
                      <span className="history-tone">{item.tone}</span>
                      <span className="history-time">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </span>
                      <button 
                        className="btn-load"
                        onClick={() => loadFromHistory(item)}
                      >
                        Load
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-history">No history yet. Process some text to see it here.</p>
            )}

            {versionHistory.length > 0 && (
              <>
                <h3>Version History</h3>
                <div className="version-history">
                  {versionHistory.map((version, index) => (
                    <div key={index} className="version-card">
                      <h4 className="version-title">Version {version.version}</h4>
                      <p className="version-text">{version.content.substring(0, 80)}...</p>
                      <div className="version-details">
                        <span className="version-time">
                          {new Date(version.timestamp).toLocaleTimeString()}
                        </span>
                        <button 
                          className="btn-load"
                          onClick={() => loadVersion(version)}
                        >
                          Restore
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
        
        {activeTab === 'favorites' && (
          <div className="favorites-tab">
            <h3>Your Favorite Texts</h3>
            {favorites.length > 0 ? (
              <div className="favorites-list">
                {favorites.map((fav, index) => (
                  <div key={index} className="favorite-card">
                    <h4 className="favorite-title">{fav.title}</h4>
                    <p className="favorite-text">{fav.text.substring(0, 120)}...</p>
                    <div className="favorite-details">
                      <span className="favorite-tone">{fav.tone}</span>
                      <span className="favorite-time">
                        {new Date(fav.timestamp).toLocaleDateString()}
                      </span>
                      <button 
                        className="btn-load"
                        onClick={() => loadFromFavorites(fav)}
                      >
                        Load
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-favorites">No favorites yet. Click the star icon to save texts.</p>
            )}
          </div>
        )}
        
        {activeTab === 'goals' && (
          <div className="goals-tab">
            <h3>Writing Goals</h3>
            <div className="goals-input">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="Add a writing goal..."
                onKeyPress={(e) => e.key === 'Enter' && addGoal()}
              />
              <button onClick={addGoal}>Add Goal</button>
            </div>
            <div className="goals-list">
              {goals.map((goal, index) => (
                <div key={index} className="goal-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={goal.completed}
                      onChange={() => toggleGoal(index)}
                    />
                    <span className={goal.completed ? 'completed' : ''}>{goal.text}</span>
                  </label>
                  <button onClick={() => removeGoal(index)}>
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))}
            </div>

            <div className="word-goal">
              <h4>Word Count Goal</h4>
              <div className="word-goal-progress">
                <div className="progress-bar">
                  <div 
                    className="progress" 
                    style={{ width: `${Math.min(100, (writingGoals.currentWords / writingGoals.targetWords) * 100)}%` }}
                  ></div>
                </div>
                <div className="word-count-display">
                  <span>{writingGoals.currentWords} / {writingGoals.targetWords} words</span>
                </div>
                <div className="word-goal-input">
                  <label>Target words:</label>
                  <input
                    type="number"
                    value={writingGoals.targetWords}
                    onChange={handleWordGoalChange}
                    min="1"
                  />
                </div>
              </div>
            </div>
            
            {goals.length === 0 && (
              <p className="no-goals">No goals set yet. Add goals to track your writing progress.</p>
            )}
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="analysis-tab">
            <h3>Text Analysis</h3>
            <div className="analysis-grid">
              <div className="analysis-card">
                <h4>Sentiment Analysis</h4>
                <div className={`sentiment ${textAnalysis.sentiment}`}>
                  <i className={`fas fa-${textAnalysis.sentiment === 'positive' ? 'smile' : textAnalysis.sentiment === 'negative' ? 'frown' : 'meh'}`}></i>
                  <span>{textAnalysis.sentiment.charAt(0).toUpperCase() + textAnalysis.sentiment.slice(1)}</span>
                </div>
              </div>
              
              <div className="analysis-card">
                <h4>Keyword Analysis</h4>
                <div className="keywords-list">
                  {textAnalysis.keywords.length > 0 ? (
                    textAnalysis.keywords.map((keyword, index) => (
                      <span key={index} className="keyword-tag">{keyword}</span>
                    ))
                  ) : (
                    <p>No significant keywords found</p>
                  )}
                </div>
              </div>
              
              <div className="analysis-card">
                <h4>Readability Score</h4>
                <div className="readability-score">
                  <span className="score">{metrics.readability}</span>
                  <span className="label">/ 100</span>
                </div>
                <p>Higher scores indicate easier-to-read text</p>
              </div>
              
              <div className="analysis-card">
                <h4>Originality Check</h4>
                <div className="originality-score">
                  <span className="score">{100 - plagiarismScore}%</span>
                  <span className="label">Original</span>
                </div>
                <p>Estimated uniqueness of your content</p>
              </div>
              
              <div className="analysis-card">
                <h4>Grammar Statistics</h4>
                <div className="grammar-stats-analysis">
                  <div className="stat">
                    <span className="value">{grammarStats.sentences}</span>
                    <span className="label">Sentences</span>
                  </div>
                  <div className="stat">
                    <span className="value">{grammarStats.passive}</span>
                    <span className="label">Passive Voice</span>
                  </div>
                  <div className="stat">
                    <span className="value">{grammarStats.adverbs}</span>
                    <span className="label">Adverbs</span>
                  </div>
                </div>
              </div>
              
              <div className="analysis-card">
                <h4>Text Complexity</h4>
                <div className="complexity-level">
                  <span className="level">{complexity}</span>
                </div>
                <p>Based on word choice and sentence structure</p>
              </div>

              <div className="analysis-card">
                <h4>Document Statistics</h4>
                <div className="document-stats">
                  <div className="stat">
                    <span className="value">{documentStats.longSentences || 0}</span>
                    <span className="label">Long Sentences</span>
                  </div>
                  <div className="stat">
                    <span className="value">{documentStats.veryLongWords || 0}</span>
                    <span className="label">Complex Words</span>
                  </div>
                  <div className="stat">
                    <span className="value">{documentStats.averageSentenceLength || 0}</span>
                    <span className="label">Avg. Words/Sentence</span>
                  </div>
                </div>
              </div>

              <div className="analysis-card">
                <h4>SEO Analysis</h4>
                <div className="seo-score">
                  <span className="score">{seoAnalysis.score}</span>
                  <span className="label">/ 100</span>
                </div>
                <div className="seo-keywords">
                  {seoAnalysis.keywords.map((keyword, index) => (
                    <span key={index} className="keyword-tag">{keyword}</span>
                  ))}
                </div>
                <ul className="seo-suggestions">
                  {seoAnalysis.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>

              <div className="analysis-card">
                <h4>Accessibility</h4>
                <div className="accessibility-score">
                  <span className="score">{accessibility.readabilityScore}</span>
                  <span className="label">/ 100</span>
                </div>
                <ul className="accessibility-suggestions">
                  {accessibility.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>

              <div className="analysis-card">
                <h4>Brand Voice Consistency</h4>
                <div className="brand-voice-score">
                  <span className="score">{brandVoice.consistency}</span>
                  <span className="label">/ 100</span>
                </div>
                <ul className="brand-voice-suggestions">
                  {brandVoice.suggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            </div>

            {errorDetection.grammar.length > 0 && (
              <div className="error-detection">
                <h4>Grammar Issues</h4>
                <div className="error-list">
                  {errorDetection.grammar.map((error, index) => (
                    <div key={index} className="error-item">
                      <span className="error-type">{error.issue}</span>
                      <span className="error-count">{error.count} instances</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {errorDetection.spelling.length > 0 && (
              <div className="error-detection">
                <h4>Spelling Suggestions</h4>
                <div className="error-list">
                  {errorDetection.spelling.map((error, index) => (
                    <div key={index} className="error-item">
                      <span className="error-word">"{error.word}"</span>
                      <span className="error-suggestion">→ {error.suggestions.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {contentSuggestions.length > 0 && (
              <div className="content-suggestions">
                <h4>Content Suggestions</h4>
                <ul>
                  {contentSuggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeTab === 'premium' && (
          <div className="premium-tab">
            <div className="premium-header">
              <i className="fas fa-crown premium-icon"></i>
              <h3>Premium Features</h3>
              <p>Unlock advanced writing tools and capabilities</p>
            </div>

            <div className="premium-features">
              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-robot"></i>
                </div>
                <div className="feature-content">
                  <h4>Advanced AI Rewriting</h4>
                  <p>Get more sophisticated rewriting with context-aware AI</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={premiumFeatures.unlocked}
                    onChange={togglePremium}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-file-export"></i>
                </div>
                <div className="feature-content">
                  <h4>Advanced Export Options</h4>
                  <p>Export to PDF, Word, and other formats with custom styling</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={premiumFeatures.unlocked}
                    onChange={togglePremium}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-tachometer-alt"></i>
                </div>
                <div className="feature-content">
                  <h4>Performance Analytics</h4>
                  <p>Track your writing improvements over time with detailed analytics</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={premiumFeatures.unlocked}
                    onChange={togglePremium}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-plug"></i>
                </div>
                <div className="feature-content">
                  <h4>Integrations</h4>
                  <p>Connect with Google Docs, Microsoft Word, and other platforms</p>
                </div>
                <div className="integration-buttons">
                  <button 
                    className={`integration-btn ${integrationStatus.googleDocs ? 'connected' : ''}`}
                    onClick={() => handleIntegrationConnect('googleDocs')}
                  >
                    <i className="fab fa-google"></i>
                    {integrationStatus.googleDocs ? 'Connected' : 'Connect Google Docs'}
                  </button>
                  <button 
                    className={`integration-btn ${integrationStatus.word ? 'connected' : ''}`}
                    onClick={() => handleIntegrationConnect('word')}
                  >
                    <i className="fab fa-microsoft"></i>
                    {integrationStatus.word ? 'Connected' : 'Connect Word'}
                  </button>
                </div>
              </div>

              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-users"></i>
                </div>
                <div className="feature-content">
                  <h4>Team Collaboration</h4>
                  <p>Work together with your team in real-time</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={premiumFeatures.unlocked}
                    onChange={togglePremium}
                  />
                  <span className="slider"></span>
                </label>
              </div>

              <div className="premium-feature">
                <div className="feature-icon">
                  <i className="fas fa-graduation-cap"></i>
                </div>
                <div className="feature-content">
                  <h4>Writing Courses</h4>
                  <p>Access exclusive writing courses and tutorials</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={premiumFeatures.unlocked}
                    onChange={togglePremium}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>

            {!premiumFeatures.unlocked && (
              <div className="premium-cta">
                <h4>Upgrade to Premium</h4>
                <p>Get access to all premium features for just $9.99/month</p>
                <button className="btn btn-primary">
                  <i className="fas fa-lock-open"></i>
                  Upgrade Now
                </button>
              </div>
            )}
          </div>
        )}
{activeTab === 'outline' && (
  <div className="outline-tab">
    <div className="outline-controls">
      <div className="option-group">
        <label>Outline Detail Level:</label>
        <select 
          value={outlineLevel} 
          onChange={(e) => setOutlineLevel(e.target.value)}
        >
          {outlineLevels.map(level => (
            <option key={level.id} value={level.id}>
              {level.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="option-group">
        <label>Document Type:</label>
        <select 
          value={writingStyle} 
          onChange={(e) => setWritingStyle(e.target.value)}
        >
          {outlineTypes.map(type => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      </div>
      
      <button 
        className="btn btn-primary" 
        onClick={generateOutline}
        disabled={inputText.trim().length === 0}
      >
        <i className="fas fa-sync-alt"></i>
        Regenerate Outline
      </button>
      
      <div className="export-buttons">
        <button 
          className="btn btn-secondary"
          onClick={() => exportOutline('text')}
          disabled={outline.length === 0}
        >
          <i className="fas fa-file-alt"></i>
          Export as Text
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => exportOutline('markdown')}
          disabled={outline.length === 0}
        >
          <i className="fab fa-markdown"></i>
          Export as Markdown
        </button>
        <button 
          className="btn btn-secondary"
          onClick={() => exportOutline('html')}
          disabled={outline.length === 0}
        >
          <i className="fas fa-code"></i>
          Export as HTML
        </button>
      </div>
      
      <button 
        className="btn btn-primary"
        onClick={applyOutlineStructure}
        disabled={outline.length === 0}
      >
        <i className="fas fa-magic"></i>
        Apply to Document
      </button>
    </div>
    
    {inputText.trim().length === 0 ? (
      <div className="no-content-message">
        <i className="fas fa-lightbulb"></i>
        <h3>No text to analyze</h3>
        <p>Enter some text in the editor to generate an outline.</p>
        <button className="btn btn-secondary" onClick={loadSample}>
          Use Sample Text
        </button>
      </div>
    ) : outline.length === 0 ? (
      <div className="generating-outline">
        <i className="fas fa-spinner fa-spin"></i>
        <p>Generating outline...</p>
      </div>
    ) : (
      <div className="outline-preview">
        <h3>Generated Outline</h3>
        <div className="outline-content">
          {outline.map((item, index) => (
            <div 
              key={index} 
              className={`outline-item level-${item.level}`}
              style={{ marginLeft: `${(item.level - 1) * 20}px` }}
            >
              <div className="outline-marker">
                {item.level === 1 ? 'I' : 
                 item.level === 2 ? 'A' : 
                 item.level === 3 ? '1' : 
                 item.level === 4 ? 'a' : '•'}
              </div>
              <div className="outline-text">{item.text}</div>
            </div>
          ))}
        </div>
        
        <div className="outline-stats">
          <div className="stat">
            <span className="value">{outline.filter(item => item.level === 1).length}</span>
            <span className="label">Main Sections</span>
          </div>
          <div className="stat">
            <span className="value">{outline.filter(item => item.level === 2).length}</span>
            <span className="label">Subsections</span>
          </div>
          <div className="stat">
            <span className="value">{outline.filter(item => item.level >= 3).length}</span>
            <span className="label">Details</span>
          </div>
                </div>
              </div>
            )}
          </div>
        )}
         {activeTab === 'ideas' && (
  <div className="ideas-tab">
    <div className="ideas-header">
      <h3>AI Content Ideas Generator</h3>
      <p>Get inspired with topic suggestions based on your content</p>
    </div>
    
    <div className="ideas-controls">
      <div className="ideas-filters">
        <div className="filter-group">
          <label>Filter by Category:</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {ideaCategories.map(category => (
              <option key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </option>
            ))}
            <option value="saved">Saved Ideas</option>
          </select>
        </div>
        
        <div className="filter-group">
          <label>Idea Quality:</label>
          <div className="quality-buttons">
            {ideaQualities.map(quality => (
              <button
                key={quality.id}
                className={`quality-btn ${ideaQuality === quality.id ? 'active' : ''}`}
                onClick={() => setIdeaQuality(quality.id)}
              >
                <i className={`fas ${quality.icon}`}></i>
                {quality.name}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="ideas-actions">
        <button 
          className="btn btn-primary" 
          onClick={generateContentIdeas}
          disabled={isGeneratingIdeas || inputText.trim().length === 0}
        >
          <i className={`fas ${isGeneratingIdeas ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
          {isGeneratingIdeas ? 'Generating...' : 'Generate Ideas'}
        </button>
        
        <button 
          className="btn btn-secondary"
          onClick={loadSavedIdeas}
        >
          <i className="fas fa-bookmark"></i>
          Saved Ideas
        </button>
        
        <div className="export-ideas">
          <button 
            className="btn btn-secondary"
            onClick={() => exportIdeas('text')}
            disabled={contentIdeas.length === 0}
          >
            <i className="fas fa-download"></i>
            Export
          </button>
        </div>
      </div>
    </div>
    
    {inputText.trim().length === 0 ? (
      <div className="no-content-message">
        <i className="fas fa-lightbulb"></i>
        <h3>No text to analyze</h3>
        <p>Enter some text in the editor to generate content ideas.</p>
        <button className="btn btn-secondary" onClick={loadSample}>
          Use Sample Text
        </button>
      </div>
    ) : isGeneratingIdeas ? (
      <div className="generating-ideas">
        <i className="fas fa-spinner fa-spin"></i>
        <p>AI is brainstorming content ideas...</p>
        <div className="progress-bar">
          <div className="progress"></div>
        </div>
      </div>
    ) : contentIdeas.length === 0 ? (
      <div className="no-ideas-message">
        <i className="fas fa-lightbulb"></i>
        <h3>Ready to generate ideas</h3>
        <p>Click the "Generate Ideas" button to get content suggestions based on your text.</p>
      </div>
    ) : (
      <div className="ideas-grid">
        {contentIdeas
          .filter(idea => selectedCategory === 'all' || selectedCategory === 'saved' || 
                  idea.category === selectedCategory || 
                  (selectedCategory === 'saved' && idea.savedAt))
          .map((idea, index) => (
            <div key={index} className="idea-card">
              <div className="idea-header">
                <h4>{idea.title}</h4>
                <div className="idea-score">
                  <span className="score-value">{idea.score}</span>
                  <span className="score-label">/100</span>
                </div>
              </div>
              
              <div className="idea-meta">
                <span className={`idea-type ${idea.type}`}>
                  <i className={`fas fa-${getIdeaTypeIcon(idea.type)}`}></i>
                  {idea.type}
                </span>
                <span className="idea-category">
                  <i className="fas fa-tag"></i>
                  {idea.category}
                </span>
                <span className={`idea-effort ${idea.effort}`}>
                  <i className="fas fa-clock"></i>
                  {idea.effort} effort
                </span>
              </div>
              
              <p className="idea-description">{idea.description}</p>
              
              <div className="idea-audience">
                <span className="audience-label">Best for:</span>
                <span className="audience-value">{idea.audience}</span>
              </div>
              
              <div className="idea-actions">
                <button 
                  className="btn-idea-save"
                  onClick={() => saveIdea(idea)}
                >
                  <i className="fas fa-bookmark"></i>
                  Save
                </button>
                <button 
                  className="btn-idea-use"
                  onClick={() => {
                    setInputText(idea.title + '\n\n' + idea.description);
                    setActiveTab('rewriter');
                  }}
                >
                  <i className="fas fa-pencil-alt"></i>
                  Use This Idea
                </button>
              </div>
            </div>
          ))
        }
      </div>
    )}
    
    {contentIdeas.length > 0 && selectedCategory !== 'saved' && (
      <div className="ideas-summary">
        <h4>Ideas Summary</h4>
        <div className="summary-stats">
          <div className="summary-stat">
            <span className="stat-value">{contentIdeas.length}</span>
            <span className="stat-label">Total Ideas</span>
          </div>
          <div className="summary-stat">
            <span className="stat-value">
              {Math.round(contentIdeas.reduce((sum, idea) => sum + idea.score, 0) / contentIdeas.length)}
            </span>
            <span className="stat-label">Avg. Quality</span>
          </div>
          <div className="summary-stat">
            <span className="stat-value">
              {new Set(contentIdeas.map(idea => idea.type)).size}
            </span>
            <span className="stat-label">Content Types</span>
                  </div>
                 </div>
                </div>
              )}
            </div>
          )}
        {activeTab === 'content' && (
  <div className="content-tab">
    <div className="content-header">
      <h3>AI Content Generation</h3>
      <p>Create original content from scratch based on your prompts</p>
    </div>
    
    <div className="content-controls">
      <div className="content-options">
        <div className="option-group">
          <label>Content Type:</label>
          <select 
            value={contentType} 
            onChange={(e) => setContentType(e.target.value)}
          >
            {contentTypes.map(type => (
              <option key={type.id} value={type.id}>
                {type.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="option-group">
          <label>Content Length:</label>
          <select 
            value={contentLength} 
            onChange={(e) => setContentLength(e.target.value)}
          >
            {contentLengths.map(length => (
              <option key={length.id} value={length.id}>
                {length.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="option-group">
          <label>Tone:</label>
          <select 
            value={contentTone} 
            onChange={(e) => setContentTone(e.target.value)}
          >
            {contentTones.map(tone => (
              <option key={tone.id} value={tone.id}>
                {tone.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="option-group">
          <label>Style:</label>
          <select 
            value={contentStyle} 
            onChange={(e) => setContentStyle(e.target.value)}
          >
            {contentStyles.map(style => (
              <option key={style.id} value={style.id}>
                {style.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="templates-section">
        <label>Content Templates:</label>
        <select 
          value={selectedTemplate} 
          onChange={(e) => applyContentTemplate(e.target.value)}
        >
          <option value="">Select a template</option>
          {contentTemplates.map(template => (
            <option key={template.id} value={template.id}>
              {template.name}
            </option>
          ))}
        </select>
      </div>
    </div>
    
    <div className="content-input">
      <label>What would you like to create?</label>
      <textarea
        value={contentPrompt}
        onChange={(e) => setContentPrompt(e.target.value)}
        placeholder="Describe the content you want to generate (e.g., 'A blog post about artificial intelligence in healthcare')"
        rows="3"
      />
      
      <div className="keywords-input">
        <label>Keywords (optional, comma-separated):</label>
        <input
          type="text"
          value={contentKeywords}
          onChange={(e) => setContentKeywords(e.target.value)}
          placeholder="technology, innovation, future"
        />
      </div>
      
      <button 
        className="btn btn-primary generate-btn" 
        onClick={generateContentFromPrompt}
        disabled={isGeneratingContent || contentPrompt.trim().length === 0}
      >
        <i className={`fas ${isGeneratingContent ? 'fa-spinner fa-spin' : 'fa-magic'}`}></i>
        {isGeneratingContent ? 'Generating Content...' : 'Generate Content'}
      </button>
    </div>
    
    {isGeneratingContent ? (
      <div className="content-generating">
        <div className="generating-animation">
          <i className="fas fa-robot"></i>
          <div className="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
        <p>AI is creating your content...</p>
        <div className="progress-bar">
          <div className="progress"></div>
        </div>
      </div>
    ) : generatedContent ? (
      <div className="content-result">
        <div className="result-header">
          <h4>Generated Content</h4>
          <div className="result-actions">
            <button 
              className="btn btn-secondary"
              onClick={useGeneratedContent}
            >
              <i className="fas fa-pencil-alt"></i>
              Use in Editor
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigator.clipboard.writeText(generatedContent)}
            >
              <i className="fas fa-copy"></i>
              Copy Content
            </button>
            <button 
              className="btn btn-secondary"
              onClick={saveContentAsTemplate}
            >
              <i className="fas fa-save"></i>
              Save as Template
            </button>
          </div>
        </div>
        
        <div className="generated-content">
          <pre>{generatedContent}</pre>
        </div>
        
        <div className="content-stats">
          <div className="stat">
            <span className="value">{generatedContent.split(' ').length}</span>
            <span className="label">Words</span>
          </div>
          <div className="stat">
            <span className="value">{generatedContent.split('\n').length}</span>
            <span className="label">Paragraphs</span>
          </div>
          <div className="stat">
            <span className="value">{contentType}</span>
            <span className="label">Type</span>
          </div>
          <div className="stat">
            <span className="value">{contentTone}</span>
            <span className="label">Tone</span>
          </div>
        </div>
      </div>
    ) : (
      <div className="content-placeholder">
        <i className="fas fa-feather-alt"></i>
        <h4>Ready to Create</h4>
        <p>Enter a prompt above to generate original content</p>
      </div>
    )}
    
    {contentHistory.length > 0 && (
      <div className="content-history">
        <h4>Recent Generations</h4>
        <div className="history-list">
          {contentHistory.map((item, index) => (
            <div 
              key={index} 
              className={`history-item ${selectedHistoryItem === item.timestamp ? 'selected' : ''}`}
              onClick={() => loadContentFromHistory(item)}
            >
              <div className="history-prompt">{item.prompt.substring(0, 60)}...</div>
              <div className="history-details">
                <span className="history-type">{item.type}</span>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
            </div>
          ))}
        </div>
              </div>
            )}
          </div>
        )}
        {activeTab === 'expansion' && (
  <div className="expansion-tab">
    <div className="expansion-header">
      <h3>Content Expansion</h3>
      <p>Transform brief points into fully developed content</p>
    </div>
    
    <div className="expansion-controls">
      <div className="expansion-options">
        <div className="option-group">
          <label>Expansion Level:</label>
          <select 
            value={expansionLevel} 
            onChange={(e) => setExpansionLevel(e.target.value)}
          >
            {expansionLevels.map(level => (
              <option key={level.id} value={level.id} title={level.description}>
                {level.name}
              </option>
            ))}
          </select>
        </div>
        
        <div className="option-group">
          <label>Expansion Style:</label>
          <select 
            value={expansionStyle} 
            onChange={(e) => setExpansionStyle(e.target.value)}
          >
            {expansionStyles.map(style => (
              <option key={style.id} value={style.id}>
                <i className={`fas ${style.icon}`}></i>
                {style.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="expansion-actions">
        <button 
          className="btn btn-secondary"
          onClick={extractPointsFromText}
          disabled={inputText.trim().length === 0}
        >
          <i className="fas fa-extract"></i>
          Extract from Text
        </button>
        
        <button 
          className="btn btn-primary" 
          onClick={expandContent}
          disabled={isExpandingContent || pointsToExpand.trim().length === 0}
        >
          <i className={`fas ${isExpandingContent ? 'fa-spinner fa-spin' : 'fa-expand-alt'}`}></i>
          {isExpandingContent ? 'Expanding...' : 'Expand Content'}
        </button>
      </div>
    </div>
    
    <div className="expansion-content">
      <div className="points-section">
        <label>Points to Expand (one per line):</label>
        <textarea
          value={pointsToExpand}
          onChange={(e) => setPointsToExpand(e.target.value)}
          placeholder="Enter brief points or bullet items to expand...
Example:
- Customer satisfaction
- Team collaboration
- Productivity improvements"
          rows="8"
        />
        <div className="points-count">
          {pointsToExpand.split('\n').filter(line => line.trim().length > 0).length} points
        </div>
      </div>
      
      <div className="expansion-result">
        {isExpandingContent ? (
          <div className="expanding-indicator">
            <div className="expanding-animation">
              <i className="fas fa-expand-alt"></i>
              <div className="wave-animation">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
            <p>Expanding your content...</p>
          </div>
        ) : expandedContent ? (
          <div className="expanded-content">
            <div className="result-header">
              <h4>Expanded Content</h4>
              <div className="result-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={useExpandedContent}
                >
                  <i className="fas fa-pencil-alt"></i>
                  Use in Editor
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={() => navigator.clipboard.writeText(expandedContent)}
                >
                  <i className="fas fa-copy"></i>
                  Copy Content
                </button>
              </div>
            </div>
            
            <div className="expanded-text">
              <pre>{expandedContent}</pre>
            </div>
            
            <div className="expansion-stats">
              <div className="stat">
                <span className="value">{expandedContent.split(' ').length}</span>
                <span className="label">Words</span>
              </div>
              <div className="stat">
                <span className="value">{expandedContent.split('\n').filter(line => line.trim().length > 0).length}</span>
                <span className="label">Points Expanded</span>
              </div>
              <div className="stat">
                <span className="value">{expansionLevel}</span>
                <span className="label">Level</span>
              </div>
              <div className="stat">
                <span className="value">{expansionStyle}</span>
                <span className="label">Style</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="expansion-placeholder">
            <i className="fas fa-expand-alt"></i>
            <h4>Ready to Expand</h4>
            <p>Enter points above to generate expanded content</p>
            <div className="expansion-tips">
              <h5>Tips for Best Results:</h5>
              <ul>
                <li>Use clear, concise points or bullet items</li>
                <li>Each line will be expanded separately</li>
                <li>Choose the appropriate expansion style for your needs</li>
                <li>Adjust the expansion level based on how much detail you need</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
    
    {expansionHistory.length > 0 && (
      <div className="expansion-history">
        <h4>Recent Expansions</h4>
        <div className="history-list">
          {expansionHistory.map((item, index) => (
            <div 
              key={index} 
              className={`history-item ${selectedExpansion === item.timestamp ? 'selected' : ''}`}
              onClick={() => loadExpansionFromHistory(item)}
            >
              <div className="history-original">
                {item.original.split('\n')[0].substring(0, 60)}...
              </div>
              <div className="history-details">
                <span className="history-style">{item.style}</span>
                <span className="history-level">{item.level}</span>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
                </div>
              </div>
              ))}
              </div>
            </div>
            )}
          </div>
        )}
        {activeTab === 'condensation' && (
  <div className="condensation-tab">
    <div className="condensation-header">
      <h3>Content Condensation</h3>
      <p>Summarize long-form content into concise, focused text</p>
    </div>
    
    <div className="condensation-controls">
      <div className="condensation-options">
        <div className="option-group">
          <label>Condensation Level:</label>
          <select 
            value={condensationLevel} 
            onChange={(e) => setCondensationLevel(e.target.value)}
          >
            {condensationLevels.map(level => (
              <option key={level.id} value={level.id} title={level.description}>
                {level.name} (~{level.percent}%)
              </option>
            ))}
          </select>
        </div>
        
        <div className="option-group">
          <label>Summary Focus:</label>
          <select 
            value={summaryFocus} 
            onChange={(e) => setSummaryFocus(e.target.value)}
          >
            {summaryFocusOptions.map(option => (
              <option key={option.id} value={option.id}>
                <i className={`fas ${option.icon}`}></i>
                {option.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="condensation-actions">
        <button 
          className="btn btn-primary" 
          onClick={condenseContent}
          disabled={isCondensingContent || inputText.trim().length === 0}
        >
          <i className={`fas ${isCondensingContent ? 'fa-spinner fa-spin' : 'fa-compress-alt'}`}></i>
          {isCondensingContent ? 'Condensing...' : 'Condense Content'}
        </button>
      </div>
    </div>
    
    <div className="content-stats-bar">
      <div className="stat-item">
        <span className="stat-label">Original Text:</span>
        <span className="stat-value">{inputText.split(/\s+/).length} words</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Target Length:</span>
        <span className="stat-value">
          ~{condensationLevels.find(l => l.id === condensationLevel)?.percent || 30}%
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Focus:</span>
        <span className="stat-value">
          {summaryFocusOptions.find(f => f.id === summaryFocus)?.name}
        </span>
      </div>
    </div>
    
    {isCondensingContent ? (
      <div className="condensing-indicator">
        <div className="condensing-animation">
          <i className="fas fa-compress-alt"></i>
          <div className="shrink-animation">
            <div className="document-icon">
              <i className="fas fa-file-alt"></i>
            </div>
            <i className="fas fa-arrow-right"></i>
            <div className="document-icon small">
              <i className="fas fa-file-alt"></i>
            </div>
          </div>
        </div>
        <p>Condensing your content...</p>
        <div className="progress-bar">
          <div className="progress"></div>
        </div>
      </div>
    ) : condensedContent ? (
      <div className="condensation-result">
        <div className="result-header">
          <h4>Condensed Content</h4>
          <div className="result-actions">
            <button 
              className="btn btn-secondary"
              onClick={useCondensedContent}
            >
              <i className="fas fa-pencil-alt"></i>
              Use in Editor
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigator.clipboard.writeText(condensedContent)}
            >
              <i className="fas fa-copy"></i>
              Copy Content
            </button>
          </div>
        </div>
        
        <div className="condensed-text">
          <pre>{condensedContent}</pre>
        </div>
        
        {calculateCompressionRatio() && (
          <div className="compression-stats">
            <div className="compression-meter">
              <div className="meter-label">Compression Ratio</div>
              <div className="meter-bar">
                <div 
                  className="meter-fill" 
                  style={{ width: `${calculateCompressionRatio().percent}%` }}
                ></div>
              </div>
              <div className="meter-numbers">
                <span>{calculateCompressionRatio().condensed} words</span>
                <span>{calculateCompressionRatio().ratio}% reduction</span>
                <span>{calculateCompressionRatio().original} words</span>
              </div>
            </div>
            
            <div className="stats-grid">
              <div className="stat">
                <span className="stat-value">{calculateCompressionRatio().original}</span>
                <span className="stat-label">Original Words</span>
              </div>
              <div className="stat">
                <span className="stat-value">{calculateCompressionRatio().condensed}</span>
                <span className="stat-label">Condensed Words</span>
              </div>
              <div className="stat">
                <span className="stat-value">{calculateCompressionRatio().ratio}%</span>
                <span className="stat-label">Reduction</span>
              </div>
              <div className="stat">
                <span className="stat-value">{Math.round(calculateCompressionRatio().original / 200)}min</span>
                <span className="stat-label">Original Read Time</span>
              </div>
              <div className="stat">
                <span className="stat-value">{Math.round(calculateCompressionRatio().condensed / 200)}min</span>
                <span className="stat-label">Condensed Read Time</span>
              </div>
            </div>
          </div>
        )}
      </div>
    ) : (
      <div className="condensation-placeholder">
        <i className="fas fa-compress-alt"></i>
        <h4>Ready to Condense</h4>
        <p>Enter text in the editor or paste content to create a concise summary</p>
        <div className="condensation-tips">
          <h5>Tips for Effective Condensation:</h5>
          <ul>
            <li>Use higher condensation levels for extremely concise summaries</li>
            <li>Choose the focus that matches your content type</li>
            <li>For technical documents, use the "Technical Details" focus</li>
            <li>For meeting notes, use "Action Items" or "Decisions" focus</li>
            <li>Adjust the level based on how much detail you need to preserve</li>
          </ul>
        </div>
      </div>
    )}
    
    {condensationHistory.length > 0 && (
      <div className="condensation-history">
        <h4>Recent Condensations</h4>
        <div className="history-list">
          {condensationHistory.map((item, index) => (
            <div 
              key={index} 
              className={`history-item ${selectedCondensation === item.timestamp ? 'selected' : ''}`}
              onClick={() => loadCondensationFromHistory(item)}
            >
              <div className="history-preview">
                {item.content.split('\n')[0].substring(0, 70)}...
              </div>
              <div className="history-details">
                <span className="history-focus">{item.focus}</span>
                <span className="history-level">{item.level}</span>
                <span className="history-stats">
                  {item.condensedLength}/{item.originalLength} words
                </span>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {activeTab === 'repurpose' && (
  <div className="repurpose-tab">
    <div className="repurpose-header">
      <h3>Content Repurposing</h3>
      <p>Adapt your content for different formats and platforms</p>
    </div>
    
    <div className="repurpose-controls">
      <div className="repurpose-options">
        <div className="option-group">
          <label>Target Format:</label>
          <select 
            value={repurposeFormat} 
            onChange={(e) => setRepurposeFormat(e.target.value)}
          >
            {repurposeFormats.map(format => (
              <option key={format.id} value={format.id}>
                <i className={`fas ${format.icon}`}></i>
                {format.name}
              </option>
            ))}
          </select>
        </div>
        
        {repurposeFormat === 'social-media' && (
          <div className="option-group">
            <label>Platform:</label>
            <select 
              value={repurposePlatform} 
              onChange={(e) => setRepurposePlatform(e.target.value)}
            >
              {socialPlatforms.map(platform => (
                <option key={platform.id} value={platform.id}>
                  <i className={`fab ${platform.icon}`}></i>
                  {platform.name} ({platform.charLimit} chars)
                </option>
              ))}
            </select>
          </div>
        )}
        
        <div className="option-group">
          <label>Tone:</label>
          <select 
            value={repurposeTone} 
            onChange={(e) => setRepurposeTone(e.target.value)}
          >
            {repurposeTones.map(tone => (
              <option key={tone.id} value={tone.id}>
                {tone.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="repurpose-actions">
        <button 
          className="btn btn-primary" 
          onClick={repurposeContent}
          disabled={isRepurposingContent || inputText.trim().length === 0}
        >
          <i className={`fas ${isRepurposingContent ? 'fa-spinner fa-spin' : 'fa-retweet'}`}></i>
          {isRepurposingContent ? 'Repurposing...' : 'Repurpose Content'}
        </button>
      </div>
    </div>
    
    <div className="content-stats-bar">
      <div className="stat-item">
        <span className="stat-label">Original Text:</span>
        <span className="stat-value">{inputText.split(/\s+/).length} words</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Target Format:</span>
        <span className="stat-value">
          {repurposeFormats.find(f => f.id === repurposeFormat)?.name}
          {repurposeFormat === 'social-media' && ` (${socialPlatforms.find(p => p.id === repurposePlatform)?.name})`}
        </span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Tone:</span>
        <span className="stat-value">
          {repurposeTones.find(t => t.id === repurposeTone)?.name}
        </span>
      </div>
    </div>
    
    {isRepurposingContent ? (
      <div className="repurposing-indicator">
        <div className="repurposing-animation">
          <i className="fas fa-retweet"></i>
          <div className="format-transition">
            <div className="original-format">
              <i className="fas fa-file-alt"></i>
            </div>
            <i className="fas fa-arrow-right"></i>
            <div className="new-format">
              <i className={`fas ${repurposeFormats.find(f => f.id === repurposeFormat)?.icon}`}></i>
            </div>
          </div>
        </div>
        <p>Repurposing your content for {repurposeFormats.find(f => f.id === repurposeFormat)?.name}...</p>
        <div className="progress-bar">
          <div className="progress"></div>
        </div>
      </div>
    ) : repurposedContent ? (
      <div className="repurpose-result">
        <div className="result-header">
          <h4>Repurposed Content</h4>
          <div className="result-actions">
            <button 
              className="btn btn-secondary"
              onClick={useRepurposedContent}
            >
              <i className="fas fa-pencil-alt"></i>
              Use in Editor
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => navigator.clipboard.writeText(repurposedContent)}
            >
              <i className="fas fa-copy"></i>
              Copy Content
            </button>
          </div>
        </div>
        
        <div className="repurposed-text">
          <pre>{repurposedContent}</pre>
        </div>
        
        {repurposeFormat === 'social-media' && (
          <div className="platform-stats">
            <div className="char-count-meter">
              <div className="meter-label">Character Count</div>
              <div className="meter-bar">
                <div 
                  className="meter-fill" 
                  style={{ 
                    width: `${Math.min(100, (getCurrentCharCount() / getPlatformCharCount()) * 100)}%`,
                    backgroundColor: getCurrentCharCount() > getPlatformCharCount() ? '#e53e3e' : '#4a6cf7'
                  }}
                ></div>
              </div>
              <div className="meter-numbers">
                <span>{getCurrentCharCount()} characters</span>
                <span>{getPlatformCharCount()} limit</span>
                <span>{getCurrentCharCount() > getPlatformCharCount() ? 'OVER LIMIT' : 'Within limit'}</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="repurpose-stats">
          <div className="stat">
            <span className="stat-value">{repurposedContent.split(/\s+/).length}</span>
            <span className="stat-label">Words</span>
          </div>
          <div className="stat">
            <span className="stat-value">{repurposedContent.split('\n').length}</span>
            <span className="stat-label">Lines</span>
          </div>
          <div className="stat">
            <span className="stat-value">{repurposeFormat}</span>
            <span className="stat-label">Format</span>
          </div>
          <div className="stat">
            <span className="stat-value">{repurposeTone}</span>
            <span className="stat-label">Tone</span>
          </div>
        </div>
      </div>
    ) : (
      <div className="repurpose-placeholder">
        <i className="fas fa-retweet"></i>
        <h4>Ready to Repurpose</h4>
        <p>Enter text in the editor or paste content to adapt it for different formats</p>
        <div className="repurpose-tips">
          <h5>Repurposing Tips:</h5>
          <ul>
            <li>Social media content should be concise and engaging</li>
            <li>Blog posts work well with clear structure and headings</li>
            <li>Emails should have a clear subject and call to action</li>
            <li>Adjust tone based on your target audience</li>
            <li>Consider platform-specific requirements (character limits, formatting)</li>
          </ul>
        </div>
      </div>
    )}
    
    {repurposeHistory.length > 0 && (
      <div className="repurpose-history">
        <h4>Recent Repurposing</h4>
        <div className="history-list">
          {repurposeHistory.map((item, index) => (
            <div 
              key={index} 
              className={`history-item ${selectedRepurpose === item.timestamp ? 'selected' : ''}`}
              onClick={() => loadRepurposeFromHistory(item)}
            >
              <div className="history-preview">
                {item.repurposed.split('\n')[0].substring(0, 70)}...
              </div>
              <div className="history-details">
                <span className="history-format">{item.format}</span>
                {item.format === 'social-media' && (
                  <span className="history-platform">{item.platform}</span>
                )}
                <span className="history-tone">{item.tone}</span>
                <span className="history-time">
                  {new Date(item.timestamp).toLocaleTimeString()}
                </span>
              </div>
                     </div>
                  ))}
               </div>
              </div>
            )}
         </div>
        )}
      </div>
      
      <footer>
        <p>Powered by AI Grammar & Tone Rewriter • Perfect for emails, documents, and professional communication</p>
        <p>© 2025 Grammar & Tone Rewriter. All rights reserved.</p>
      </footer>
    </div>
  );
};

const getIdeaTypeIcon = (type) => {
  const typeIcons = {
    'article': 'newspaper',
    'list': 'list-ol',
    'opinion': 'comment',
    'tutorial': 'graduation-cap',
    'guide': 'book',
    'resource': 'toolbox',
    'case-study': 'chart-line',
    'analysis': 'search',
    'comparison': 'balance-scale'
  };
  return typeIcons[type] || 'lightbulb';
};

export default GrammarToneRewriter;