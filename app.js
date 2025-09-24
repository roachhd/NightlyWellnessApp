// Wellness content data
const wellnessData = {
  quotes: [
    "\"Sleep is the best meditation.\" - Dalai Lama",
    "\"The night is the balm that soothes my weary soul.\"",
    "\"Stars can't shine without darkness. Embrace the night and let your dreams sparkle.\"",
    "\"May your dreams be sweet, your worries be few, and your sleep peaceful.\"",
    "\"The moon whispers a lullaby, and the stars dance to its tune.\"",
    "\"As the night blankets the world, let your worries fade and your dreams take flight.\"",
    "\"In this silent night, let peace flow through your mind and lull you into gentle dreams.\"",
    "\"Embrace the beauty of the night; let its tranquility wash over your soul.\"",
    "\"Send your worries to the moon and let the night's silence inspire.\"",
    "\"Let the darkness be your cushion to rest, and let your dreams lead you to morning light.\"",
    "\"The starry sky knows the way to serenity. Follow it.\"",
    "\"Let the night embrace you with its gentle arms and soothe your midnight soul.\"",
    "\"Every night is a silent page for your dreams to write their stories.\"",
    "\"The universe sings your lullaby tonight. Listen to its melody.\"",
    "\"Clear your mind and let your soul be delivered to the dream realm.\"",
    "\"Dreams are whispers from your soul. Listen closely.\"",
    "\"The night carries more wisdom than the day.\"",
    "\"Inhale the peace, exhale the stress, and let the night guide your rest.\"",
    "\"Close your eyes to the world and open your heart to the universe.\"",
    "\"Let night's whisper lull your mind to serenity.\"",
    "\"A night full of stars is like a thousand dreams waiting for you.\"",
    "\"Surrender to the night and awaken renewed.\"",
    "\"The night is a treasure chest of dreams.\"",
    "\"May the lull of the night nourish your soul.\"",
    "\"The stars are proof that the darkest times can produce light.\"",
    "\"Release today with a peaceful night's sleep.\"",
    "\"The night offers solace for weary hearts.\"",
    "\"Lay your burdens down and listen to your soul's soft song.\"",
    "\"Night is nature's way of helping you recharge.\"",
    "\"Close your eyes, and allow peace to drift into your soul.\"",
    "\"Rest and be thankful.\" - William Wordsworth",
    "\"The best bridge between despair and hope is a good night's sleep.\" - E. Joseph Cossman",
    "\"Your future depends on your dreams, so go to sleep.\" - Mesut Barazany"
  ],
  
  journalPrompts: [
    "What moment from today brought you the most genuine joy, and how can you create more moments like this?",
    "Write about a challenge you faced today. What strengths did you discover within yourself?",
    "Describe how your body felt throughout the day. What is it telling you about what it needs?",
    "What conversation or interaction today left the biggest impact on you, and why?",
    "If today were a color, what would it be and what does that reveal about your inner state?",
    "What worry from today can you release to the night sky, trusting it will be resolved in time?",
    "Write about someone who made your day better. How did their presence affect you?",
    "What pattern in your thoughts today would you like to shift tomorrow?",
    "Describe a moment today when you felt most like your authentic self.",
    "What did you learn about yourself today that you didn't know this morning?",
    "If you could send a message to tomorrow's version of yourself, what would it be?",
    "What emotion did you experience most today, and what was it trying to tell you?",
    "Write about a small act of kindness you witnessed or performed today.",
    "What aspect of your day are you most proud of, regardless of how others might see it?",
    "Describe how the evening light or darkness makes you feel right now.",
    "What question has been on your mind today that you'd like to explore?",
    "Write about a time today when you felt truly present and engaged.",
    "What would you like to forgive yourself for from today?",
    "Describe the most peaceful moment of your day and what made it special.",
    "What creative thought or idea emerged for you today?",
    "How did you show care for yourself today, or how would you like to tomorrow?",
    "What story from your past feels connected to something that happened today?",
    "Write about a decision you made today. What values guided that choice?",
    "What would you like to carry forward from today into tomorrow?",
    "Describe how your relationships felt today. What do you appreciate about them?",
    "What part of today felt most aligned with who you want to become?",
    "Write about a sensory experience today that brought you comfort or joy.",
    "What boundary did you honor or wish you had honored today?",
    "Describe a moment today when you felt grateful without having to think about it.",
    "What would you tell a close friend if they had experienced your exact day?",
    "How did you grow or stretch beyond your comfort zone today?",
    "What intention would you like to set for your dreams tonight?"
  ],
  
  wellnessTips: [
    "Keep your bedroom temperature between 60-67°F (15-19°C) for optimal sleep. Your body naturally drops in temperature as you fall asleep, and a cool room supports this process.",
    "Practice the 4-7-8 breathing technique: Inhale for 4 counts, hold for 7, exhale for 8. This activates your body's relaxation response and calms racing thoughts.",
    "Create a technology curfew 1 hour before bed. Blue light suppresses melatonin production, making it harder to fall asleep naturally.",
    "Keep a small notebook by your bed for a 'worry dump.' Write down tomorrow's tasks or concerns to clear your mind for sleep.",
    "Try progressive muscle relaxation: tense each muscle group for 5 seconds, then release. Start with your toes and work up to your head.",
    "Use lavender essential oil on your pillow or in a diffuser. Research shows it can reduce anxiety and improve sleep quality.",
    "Establish a consistent bedtime routine, even on weekends. Your body's internal clock thrives on predictability.",
    "If you can't fall asleep within 20 minutes, get up and do a quiet activity until you feel sleepy. This prevents your brain from associating bed with wakefulness.",
    "Invest in blackout curtains or an eye mask. Even small amounts of light can disrupt your sleep cycles.",
    "Try the body scan meditation: mentally check in with each part of your body from head to toe, releasing tension as you go.",
    "Drink chamomile tea 30 minutes before bed. It contains apigenin, which binds to brain receptors that promote sleepiness.",
    "Place a warm rice sock or heating pad on your feet. Warming your extremities helps trigger the body's sleep response.",
    "Practice gratitude by thinking of three good things that happened today. This shifts your brain toward positive thoughts before sleep.",
    "Use white noise or earplugs if you live in a noisy environment. Consistent, gentle sounds can mask disruptive noises.",
    "Try gentle yoga stretches or light stretching before bed to release physical tension from the day.",
    "Visualize a peaceful place in detail, engaging all your senses. This mental imagery can distract from worries and promote relaxation.",
    "Keep your bedroom for sleep and intimacy only. This helps your brain associate the space with rest.",
    "Avoid large meals, caffeine, and alcohol 2-3 hours before bedtime. These can interfere with your body's natural sleep processes.",
    "Take a warm bath or shower before bed. The drop in body temperature afterward signals to your brain that it's time to sleep.",
    "Try journaling for 10 minutes before bed to process the day's events and clear your mind.",
    "Use a weighted blanket if you feel anxious. The gentle pressure can reduce cortisol levels and increase serotonin production.",
    "Practice the 'military method': relax your face, shoulders, arms, chest, legs, and feet in sequence while clearing your mind.",
    "Set your phone to 'Do Not Disturb' mode and place it across the room to avoid the temptation to check it during the night.",
    "Try herbal teas like passionflower, lemon balm, or valerian root, which have natural calming properties.",
    "Create a bedtime playlist of soft, slow music (60-80 beats per minute) to help your heart rate sync to a restful rhythm.",
    "Practice the 'alphabet game': think of something you're grateful for starting with each letter A-Z to occupy your mind positively.",
    "Use meditation apps or guided sleep stories to help focus your mind away from daily stresses.",
    "Try alternate nostril breathing: block one nostril, breathe in, switch, breathe out. This balances your nervous system.",
    "Keep a consistent wake-up time, even if you went to bed late. This maintains your circadian rhythm.",
    "Practice mindfulness by focusing on the physical sensations of lying in bed - the weight of blankets, the texture of sheets, the support of your mattress."
  ],
  
  mindClearingTechniques: [
    "The 5-4-3-2-1 Grounding Technique: Notice 5 things you can see, 4 you can touch, 3 you can hear, 2 you can smell, and 1 you can taste. This brings you into the present moment.",
    "Mental Decluttering: Imagine your thoughts as clouds passing through the sky. Watch them drift by without engaging or judging them, simply observing their movement.",
    "The Golden Light Visualization: Imagine warm, golden light entering through the top of your head with each breath, filling your body with peace and pushing out tension and worry.",
    "Progressive Thought Release: Starting with your toes, imagine releasing all thoughts and tensions from each part of your body as you mentally scan upward to your head.",
    "The Peaceful Garden: Visualize yourself in a serene garden. Notice the colors, sounds, and scents. Walk through this space slowly, letting each step release the day's stress.",
    "Breath Counting: Count your breaths from 1 to 10, then start over. If your mind wanders and you lose count, gently return to 1 without judgment.",
    "The Worry Container: Visualize a strong container beside your bed. Place all your worries, tasks, and concerns inside it, knowing they'll be there tomorrow if needed.",
    "Mantra Repetition: Choose a calming phrase like 'I am at peace' or 'Let go and rest' and repeat it silently with each breath, letting it become your only focus.",
    "The Melting Technique: Imagine your body melting into the mattress like warm honey, starting from your head and flowing down through every muscle and joint.",
    "Ocean Wave Breathing: Visualize your breath as gentle ocean waves - inhaling as the wave builds, exhaling as it recedes back to sea, taking stress with it.",
    "The Empty Mind Practice: Imagine your mind as a clear blue sky. When thoughts appear like clouds, simply acknowledge them and watch them dissolve back into the blue.",
    "Gratitude Flow: Let your mind gently flow through moments of appreciation from your day, not forcing or analyzing, just letting positive memories drift through naturally.",
    "The Warm Blanket Visualization: Imagine being wrapped in the softest, warmest blanket that absorbs all your worries and tensions, leaving only comfort behind.",
    "Syllable Breathing: On each inhale think 'Let,' on each exhale think 'Go.' This gives your mind something simple and rhythmic to focus on.",
    "The Sanctuary Meditation: Create a mental sanctuary - a place of complete safety and peace. Visit this place each night, adding comforting details over time.",
    "Tension and Release: Tense all your muscles for 5 seconds, then release completely. Feel the contrast between tension and relaxation, letting your body remember how to let go.",
    "The Loving-Kindness Practice: Send kind thoughts to yourself, then to loved ones, then to all beings everywhere. This shifts your mind toward compassion and connection.",
    "Stream of Consciousness Release: Let your thoughts flow like a stream, carrying away the day's events. Don't try to direct the stream, just let it flow naturally toward sleep.",
    "The Gentle Observer: Become a kind observer of your own mind, watching thoughts come and go with curious compassion rather than judgment or engagement.",
    "Body Temperature Awareness: Notice areas of warmth and coolness in your body, breathing warmth into any tense spots and allowing coolness to soothe active areas."
  ]
};

// App state
let currentContentIndices = {
  quote: 0,
  prompt: 0,
  tip: 0,
  technique: 0
};

let timerState = {
  minutes: 5,
  seconds: 0,
  isRunning: false,
  intervalId: null
};

// DOM elements
const elements = {
  quote: document.getElementById('daily-quote'),
  prompt: document.getElementById('journal-prompt'),
  tip: document.getElementById('wellness-tip'),
  technique: document.getElementById('mind-technique'),
  refreshBtn: document.getElementById('refresh-content'),
  startRoutineBtn: document.getElementById('start-routine'),
  journalInput: document.getElementById('journal-input'),
  showTimerBtn: document.getElementById('show-timer'),
  techniqueTimer: document.getElementById('technique-timer'),
  timerMinutes: document.getElementById('timer-minutes'),
  timerSeconds: document.getElementById('timer-seconds'),
  startTimerBtn: document.getElementById('start-timer'),
  pauseTimerBtn: document.getElementById('pause-timer'),
  resetTimerBtn: document.getElementById('reset-timer'),
  goodnightMessage: document.getElementById('goodnight-message'),
  closeMessageBtn: document.getElementById('close-message')
};

// Utility functions
function getRandomIndex(array) {
  return Math.floor(Math.random() * array.length);
}

function fadeOutAndIn(element, newContent, duration = 300) {
  element.style.opacity = '0';
  element.style.transform = 'translateY(10px)';
  
  setTimeout(() => {
    element.textContent = newContent;
    element.style.opacity = '1';
    element.style.transform = 'translateY(0)';
  }, duration);
}

function updateTimerDisplay() {
  const minutes = String(timerState.minutes).padStart(2, '0');
  const seconds = String(timerState.seconds).padStart(2, '0');
  elements.timerMinutes.textContent = minutes;
  elements.timerSeconds.textContent = seconds;
}

function startTimer() {
  if (timerState.isRunning) return;
  
  timerState.isRunning = true;
  elements.startTimerBtn.classList.add('hidden');
  elements.pauseTimerBtn.classList.remove('hidden');
  
  timerState.intervalId = setInterval(() => {
    if (timerState.seconds > 0) {
      timerState.seconds--;
    } else if (timerState.minutes > 0) {
      timerState.minutes--;
      timerState.seconds = 59;
    } else {
      // Timer finished
      clearInterval(timerState.intervalId);
      timerState.isRunning = false;
      elements.startTimerBtn.classList.remove('hidden');
      elements.pauseTimerBtn.classList.add('hidden');
      
      // Show completion message
      showNotification('🧘 Meditation complete! Take a deep breath.');
      resetTimer();
      return;
    }
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerState.intervalId);
  timerState.isRunning = false;
  elements.startTimerBtn.classList.remove('hidden');
  elements.pauseTimerBtn.classList.add('hidden');
}

function resetTimer() {
  clearInterval(timerState.intervalId);
  timerState.isRunning = false;
  timerState.minutes = 5;
  timerState.seconds = 0;
  updateTimerDisplay();
  elements.startTimerBtn.classList.remove('hidden');
  elements.pauseTimerBtn.classList.add('hidden');
}

function showNotification(message) {
  const notification = document.createElement('div');
  notification.className = 'notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--color-primary);
    color: var(--color-background);
    padding: 12px 20px;
    border-radius: 8px;
    z-index: 1001;
    opacity: 0;
    transform: translateX(100px);
    transition: all 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '1';
    notification.style.transform = 'translateX(0)';
  }, 100);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100px)';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Content management
function refreshContent() {
  // Get new random indices for each content type
  currentContentIndices.quote = getRandomIndex(wellnessData.quotes);
  currentContentIndices.prompt = getRandomIndex(wellnessData.journalPrompts);
  currentContentIndices.tip = getRandomIndex(wellnessData.wellnessTips);
  currentContentIndices.technique = getRandomIndex(wellnessData.mindClearingTechniques);
  
  // Update content with fade effect
  fadeOutAndIn(elements.quote, wellnessData.quotes[currentContentIndices.quote]);
  fadeOutAndIn(elements.prompt, wellnessData.journalPrompts[currentContentIndices.prompt]);
  fadeOutAndIn(elements.tip, wellnessData.wellnessTips[currentContentIndices.tip]);
  fadeOutAndIn(elements.technique, wellnessData.mindClearingTechniques[currentContentIndices.technique]);
  
  // Clear journal input
  elements.journalInput.value = '';
  
  // Hide timer if showing
  elements.techniqueTimer.classList.add('hidden');
  elements.showTimerBtn.textContent = 'Add Timer';
  
  showNotification('✨ Fresh content loaded for tonight');
}

function startBedtimeRoutine() {
  // Scroll to top smoothly
  window.scrollTo({ top: 0, behavior: 'smooth' });
  
  // Add a gentle pulse animation to routine steps
  const routineSteps = document.querySelectorAll('.routine-step');
  routineSteps.forEach((step, index) => {
    setTimeout(() => {
      step.style.animation = 'pulse 0.6s ease-out';
      setTimeout(() => {
        step.style.animation = '';
      }, 600);
    }, index * 200);
  });
  
  // Show good night message after a delay
  setTimeout(() => {
    elements.goodnightMessage.classList.remove('hidden');
    elements.goodnightMessage.style.animation = 'fadeIn 0.5s ease-out';
  }, 3000);
  
  showNotification('🌙 Beginning your bedtime routine...');
}

function initializeContent() {
  // Use the date to create consistent daily content
  const today = new Date();
  const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
  
  // Set initial content based on day of year for consistency
  currentContentIndices.quote = dayOfYear % wellnessData.quotes.length;
  currentContentIndices.prompt = dayOfYear % wellnessData.journalPrompts.length;
  currentContentIndices.tip = dayOfYear % wellnessData.wellnessTips.length;
  currentContentIndices.technique = dayOfYear % wellnessData.mindClearingTechniques.length;
  
  // Set initial content
  elements.quote.textContent = wellnessData.quotes[currentContentIndices.quote];
  elements.prompt.textContent = wellnessData.journalPrompts[currentContentIndices.prompt];
  elements.tip.textContent = wellnessData.wellnessTips[currentContentIndices.tip];
  elements.technique.textContent = wellnessData.mindClearingTechniques[currentContentIndices.technique];
}

// Event listeners
function setupEventListeners() {
  // Content refresh
  elements.refreshBtn.addEventListener('click', refreshContent);
  
  // Start bedtime routine
  elements.startRoutineBtn.addEventListener('click', startBedtimeRoutine);
  
  // Timer functionality
  elements.showTimerBtn.addEventListener('click', () => {
    const isHidden = elements.techniqueTimer.classList.contains('hidden');
    if (isHidden) {
      elements.techniqueTimer.classList.remove('hidden');
      elements.showTimerBtn.textContent = 'Hide Timer';
    } else {
      elements.techniqueTimer.classList.add('hidden');
      elements.showTimerBtn.textContent = 'Add Timer';
      pauseTimer();
    }
  });
  
  elements.startTimerBtn.addEventListener('click', startTimer);
  elements.pauseTimerBtn.addEventListener('click', pauseTimer);
  elements.resetTimerBtn.addEventListener('click', resetTimer);
  
  // Good night message
  elements.closeMessageBtn.addEventListener('click', () => {
    elements.goodnightMessage.classList.add('hidden');
  });
  
  elements.goodnightMessage.addEventListener('click', (e) => {
    if (e.target === elements.goodnightMessage) {
      elements.goodnightMessage.classList.add('hidden');
    }
  });
  
  // Journal input auto-resize
  elements.journalInput.addEventListener('input', function() {
    this.style.height = 'auto';
    this.style.height = this.scrollHeight + 'px';
  });
  
  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      elements.goodnightMessage.classList.add('hidden');
      if (!elements.techniqueTimer.classList.contains('hidden')) {
        elements.techniqueTimer.classList.add('hidden');
        elements.showTimerBtn.textContent = 'Add Timer';
        pauseTimer();
      }
    }
  });
}

// Add pulse animation CSS dynamically
function addAnimations() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.02); }
      100% { transform: scale(1); }
    }
    
    .wellness-card {
      transition: all 0.3s ease;
    }
    
    .quote-text, .prompt-text, .tip-text, .technique-text {
      transition: all 0.3s ease;
    }
  `;
  document.head.appendChild(style);
}

// Initialize app
function init() {
  initializeContent();
  setupEventListeners();
  addAnimations();
  updateTimerDisplay();
  
  // Add a welcome fade-in effect
  setTimeout(() => {
    document.body.style.opacity = '1';
  }, 100);
}

// Start the app when DOM is loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

// Set initial body opacity for fade-in effect
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease-out';