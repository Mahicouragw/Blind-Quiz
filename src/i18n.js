// Interface languages for Blind Quiz. English is the source language; Telugu is a full
// interface translation, and Telugu question text lives in src/questions-te.js.
// Everything the player hears or reads during a round comes from here, so switching the
// language in Settings changes the buttons, the spoken narration and the question text.
export const LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', speech: 'en-IN', short: 'EN' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', speech: 'te-IN', short: 'తె' },
];

const STRINGS = {
  en: {
    'app.tagline': 'Play by ear or by eye',
    'app.ready': 'Blind Quiz is ready. Choose a category, or start a round.',
    'settings.voiceReady': 'A voice for this language is installed on this device, so the game can speak by itself.',
    'settings.voiceMissing': 'This device has no voice for this language yet. The game still speaks with the closest voice it has, and your screen reader reads every message.',
    'nav.settings': 'Settings',
    'nav.home': 'Home',
    'settings.title': 'Settings',
    'settings.eyebrow': 'MAKE IT YOURS',
    'settings.language': 'Language',
    'settings.languageHelp': 'Questions, buttons and spoken narration use this language.',
    'settings.voice': 'Voice narration (speaks the game aloud)',
    'settings.voiceAuto': 'Automatic',
    'settings.voiceAlways': 'Always on',
    'settings.voiceOff': 'Off',
    'settings.voiceHelp': 'Automatic speaks with the game voice and falls back to the screen reader. Always on keeps speaking even when the phone has no voice for this language. Off leaves announcements to TalkBack or your screen reader.',
    'settings.voiceRate': 'Speaking speed',
    'settings.rateSlow': 'Slower',
    'settings.rateNormal': 'Normal',
    'settings.rateFast': 'Faster',
    'settings.testVoice': 'Test the voice',
    'settings.voiceTestText': 'Blind Quiz speaks the question, the four answers, and the result. Use keys A to D to answer.',
    'settings.largeText': 'Large text',
    'settings.highContrast': 'High contrast',
    'settings.reducedMotion': 'Reduce motion',
    'settings.speech': 'Screen-reader game announcements',
    'settings.sfx': 'Sound effects',
    'settings.music': 'Background music',
    'settings.musicVolume': 'Music volume',
    'settings.timer': 'Timer',
    'settings.timerOff': 'Off',
    'settings.timer15': '15 seconds',
    'settings.timer30': '30 seconds',
    'settings.timerTick': 'Timer tick sound',
    'settings.timerTickHelp': 'Off by default. When on, a tick plays each second and stops the moment you answer or the time runs out.',
    'settings.save': 'Save settings',
    'settings.saved': 'Settings saved.',
    'settings.sfxTest': 'Sound effects',
    'settings.sfxTestHelp': 'Press a sound to hear it. These play during the game.',
    'volume.quiet': 'Quiet',
    'volume.medium': 'Medium',
    'volume.loud': 'Loud',
    'sound.correct': 'Correct answer',
    'sound.wrong': 'Wrong answer',
    'sound.tick': 'Timer tick',
    'sound.go': 'Start',
    'sound.timeup': 'Time up',
    'sound.applause': 'Applause',
    'sound.cheer': 'Cheer',
    'sound.click': 'Click',
    'sound.levelup': 'Level up',
    'sound.coin': 'Coin',
    'sound.notify': 'Soft alert',
    'home.eyebrow': 'PLAY BY EAR · PLAY BY EYE',
    'home.title': 'Hear it. Tap it. Win it.',
    'home.lead': '25 quiz worlds, a word puzzle with 20 levels, and coins to collect. Play with a screen reader, by touch, with a mouse, or with keys A to D.',
    'home.play': 'Play now',
    'home.categories': 'Explore by category',
    'home.modes': 'Game modes',
    'home.surprise': 'Surprise me',
    'home.title1': 'Hear it.',
    'home.title2': 'Tap it. Win it.',
    'home.account': 'Sign in or create account',
    'home.stripCategories': 'categories',
    'home.stripLevels': 'difficulty levels',
    'home.stripAudio': 'Audio-first',
    'home.stripAudioPlay': 'play',
    'home.stripKeys': 'or screen reader',
    'home.categoriesEyebrow': 'CHOOSE YOUR WORLD',
    'home.modesEyebrow': 'PICK A CHALLENGE',
    'home.lettersEyebrow': 'WORD PUZZLE · 20 LEVELS',
    'home.lettersTitle': 'Letters to Words',
    'home.lettersCopy': 'Build words from the letters you hear or see. Tap letter tiles; no typing needed. Every level gets tougher.',
    'home.lettersPlay': 'Play Letters to Words',
    'home.smEyebrow': 'SOUND MEMORY · 3 LEVELS',
    'home.smTitle': 'Sound Match',
    'home.smCopy': 'Every number hides a sound: funny, mysterious or cinematic. Press the numbers and find the two that sound the same.',
    'home.smPlay': 'Play Sound Match',
    'home.mpEyebrow': 'PLAY TOGETHER',
    'home.mpTitle': 'Multiplayer',
    'home.mpCopy': 'See who is online, open player cards, add friends and answer friend requests.',
    'home.mpPlay': 'Open Multiplayer',
    'home.appEyebrow': 'TAKE IT WITH YOU',
    'home.appTitle': 'Get the Android app',
    'home.appCopy': 'Free download for Android phones and tablets. The app always opens the newest version of the game, so new games and questions arrive by themselves.',
    'home.appDownload': 'Download the app',
    'home.brailleEyebrow': 'SIX DOTS, ONE PATTERN',
    'home.brailleTitle': 'Braille, one pattern at a time.',
    'home.brailleCopy': 'Practice six-dot cells with spoken dot-number descriptions and real letter answers.',
    'home.braillePlay': 'Enter Braille',
    'nav.skip': 'Skip to main content',
    'nav.settingsAria': 'Open settings: accessibility, sound, and music',
    'footer.tagline': 'Play by listening. Play your way.',
    'footer.reload': 'Reload',
    'game.play': 'Play Quiz',
    'game.ready': 'READY WHEN YOU ARE',
    'game.readyTitle': 'Make some room for a new question.',
    'game.readyCopy': 'When you start, listen for the countdown. The first question begins after GO.',
    'game.getReady': 'Get ready!',
    'game.aboutToBegin': 'Your round is about to begin.',
    'game.starting': 'Starting…',
    'game.go': 'GO!',
    'game.repeat': 'Repeat question',
    'game.readStatus': 'Read status',
    'game.answers': 'Answer choices',
    'game.next': 'Next question',
    'game.results': 'View results',
    'game.questions': '{n} questions',
    'game.questionOf': 'Question {n} of {total}',
    'game.option': 'Option {letter}: {answer}',
    'game.seconds': '{n} seconds remaining.',
    'game.correct': 'Correct!',
    'game.incorrect': 'Incorrect.',
    'game.timeUp': "Time's up.",
    'game.answerIs': 'The correct answer is {answer}.',
    'game.youChose': 'You chose {answer}.',
    'game.streak': 'Streak: {n} in a row.',
    'game.streakReset': 'Streak reset.',
    'game.signInReward': 'Sign in to earn XP and coins.',
    'game.signInRewardPlay': 'Sign in to earn XP and coins; you can still play.',
    'game.earnedXp': 'You earned {xp} XP and {coins} coins.',
    'game.alreadyEarned': 'You already earned the reward for this question in an earlier round.',
    'game.lockedCorrect': '{option}, correct answer',
    'game.lockedCorrectYours': '{option}, correct answer, your answer',
    'game.lockedWrong': '{option}, your answer, incorrect',
    'game.status': 'Question {n} of {total}. Score {score}.',
    'game.notEnough': 'There are not enough questions in this category yet.',
    'game.englishQuestion': 'This question is not translated into Telugu yet, so it is read in English.',
    'results.perfect': 'A perfect round. Every answer landed.',
    'results.strong': 'Strong round. Keep that rhythm.',
    'results.keepGoing': 'Every question is another clue for next time.',
    'results.score': '{score} correct out of {total}',
    'results.earned': 'You earned {xp} XP and {coins} coins this round.',
    'results.level': 'Level up this round: you are now Level {level}.',
    'results.roundComplete': 'Round complete. {score} correct out of {total}.',
    'ready': 'Blind Quiz ready. Choose a category or start a round.',
    'difficulty.easy': 'easy',
    'difficulty.medium': 'medium',
    'difficulty.hard': 'hard',
    'difficulty.expert': 'expert',
    'mixed': 'mixed',
  },
  te: {
    'app.tagline': 'చెవితో ఆడండి, కంటితో ఆడండి',
    'app.ready': 'బ్లైండ్ క్విజ్ సిద్ధంగా ఉంది. ఒక వర్గాన్ని ఎంచుకోండి లేదా ఆట ప్రారంభించండి.',
    'settings.voiceReady': 'ఈ భాషకు వాయిస్ ఈ పరికరంలో ఉంది, కాబట్టి ఆట తనే బిగ్గరగా చెబుతుంది.',
    'settings.voiceMissing': 'ఈ భాషకు ఇంకా వాయిస్ లేదు. ఆట దొరికిన దగ్గరి వాయిస్‌తో చెబుతుంది, అలాగే మీ స్క్రీన్ రీడర్ ప్రతి సందేశాన్ని చదువుతుంది.',
    'nav.settings': 'సెట్టింగ్‌లు',
    'nav.home': 'హోమ్',
    'settings.title': 'సెట్టింగ్‌లు',
    'settings.eyebrow': 'మీకు నచ్చినట్టు మార్చుకోండి',
    'settings.language': 'భాష',
    'settings.languageHelp': 'ప్రశ్నలు, బటన్లు మరియు వాయిస్ ఈ భాషలో ఉంటాయి.',
    'settings.voice': 'వాయిస్ వివరణ (ఆటను బిగ్గరగా చెబుతుంది)',
    'settings.voiceAuto': 'ఆటోమేటిక్',
    'settings.voiceAlways': 'ఎప్పుడూ ఆన్',
    'settings.voiceOff': 'ఆఫ్',
    'settings.voiceHelp': 'ఆటోమేటిక్: ఆట వాయిస్‌తో చెబుతుంది, వాయిస్ లేకపోతే స్క్రీన్ రీడర్‌కు అప్పగిస్తుంది. ఎప్పుడూ ఆన్: ఈ భాషకు వాయిస్ లేకపోయినా చెబుతూనే ఉంటుంది. ఆఫ్: ప్రకటనలు టాక్‌బ్యాక్ లేదా మీ స్క్రీన్ రీడర్‌కు వదిలేస్తుంది.',
    'settings.voiceRate': 'మాట్లాడే వేగం',
    'settings.rateSlow': 'నెమ్మదిగా',
    'settings.rateNormal': 'సాధారణం',
    'settings.rateFast': 'వేగంగా',
    'settings.testVoice': 'వాయిస్ పరీక్షించండి',
    'settings.voiceTestText': 'బ్లైండ్ క్విజ్ ప్రశ్నను, నాలుగు సమాధానాలను, ఫలితాన్ని చెబుతుంది. సమాధానం చెప్పడానికి A నుండి D కీలు నొక్కండి.',
    'settings.largeText': 'పెద్ద అక్షరాలు',
    'settings.highContrast': 'అధిక కాంట్రాస్ట్',
    'settings.reducedMotion': 'కదలికలు తగ్గించు',
    'settings.speech': 'స్క్రీన్ రీడర్ ప్రకటనలు',
    'settings.sfx': 'శబ్ద ప్రభావాలు',
    'settings.music': 'నేపథ్య సంగీతం',
    'settings.musicVolume': 'సంగీతం శబ్దం',
    'settings.timer': 'టైమర్',
    'settings.timerOff': 'ఆఫ్',
    'settings.timer15': '15 సెకన్లు',
    'settings.timer30': '30 సెకన్లు',
    'settings.timerTick': 'టైమర్ టిక్ శబ్దం',
    'settings.timerTickHelp': 'మొదటి నుంచి ఆఫ్‌లో ఉంటుంది. ఆన్ చేస్తే ప్రతి సెకనుకు టిక్ వస్తుంది; మీరు సమాధానం ఇచ్చిన వెంటనే లేదా సమయం ముగిసిన వెంటనే ఆగిపోతుంది.',
    'settings.save': 'సెట్టింగ్‌లు సేవ్ చేయండి',
    'settings.saved': 'సెట్టింగ్‌లు సేవ్ అయ్యాయి.',
    'settings.sfxTest': 'శబ్ద ప్రభావాలు',
    'settings.sfxTestHelp': 'శబ్దాన్ని నొక్కి వినండి. ఇవి ఆటలో వస్తాయి.',
    'volume.quiet': 'మెల్లగా',
    'volume.medium': 'మధ్యస్థం',
    'volume.loud': 'బిగ్గరగా',
    'sound.correct': 'సరైన సమాధానం',
    'sound.wrong': 'తప్పు సమాధానం',
    'sound.tick': 'టైమర్ టిక్',
    'sound.go': 'ప్రారంభం',
    'sound.timeup': 'సమయం ముగిసింది',
    'sound.applause': 'చప్పట్లు',
    'sound.cheer': 'హర్షధ్వని',
    'sound.click': 'క్లిక్',
    'sound.levelup': 'స్థాయి పెరిగింది',
    'sound.coin': 'నాణెం',
    'sound.notify': 'మెల్లని హెచ్చరిక',
    'home.eyebrow': 'చెవితో ఆడండి · కంటితో ఆడండి',
    'home.title': 'వినండి. నొక్కండి. గెలవండి.',
    'home.lead': '25 క్విజ్ ప్రపంచాలు, 20 స్థాయిల పద పజిల్, సేకరించాల్సిన నాణేలు. స్క్రీన్ రీడర్‌తో, తాకడంతో, మౌస్‌తో లేదా A నుండి D కీలతో ఆడండి.',
    'home.play': 'ఇప్పుడే ఆడండి',
    'home.categories': 'వర్గాలను చూడండి',
    'home.modes': 'ఆట విధానాలు',
    'home.surprise': 'అదృచ్ఛికంగా ఎంచుకో',
    'home.title1': 'వినండి.',
    'home.title2': 'నొక్కండి. గెలవండి.',
    'home.account': 'సైన్ ఇన్ అవ్వండి లేదా ఖాతా సృష్టించండి',
    'home.stripCategories': 'వర్గాలు',
    'home.stripLevels': 'కఠినత స్థాయిలు',
    'home.stripAudio': 'ఆడియోకు ప్రధాన్యం',
    'home.stripAudioPlay': 'ఆట',
    'home.stripKeys': 'లేదా స్క్రీన్ రీడర్',
    'home.categoriesEyebrow': 'మీ ప్రపంచాన్ని ఎంచుకోండి',
    'home.modesEyebrow': 'ఒక సవాలును ఎంచుకోండి',
    'home.lettersEyebrow': 'పద పజిల్ · 20 స్థాయిలు',
    'home.lettersTitle': 'అక్షరాలతో పదాలు',
    'home.lettersCopy': 'మీరు విన్న లేదా చూసిన అక్షరాలతో పదాలు కట్టండి. అక్షరాలను నొక్కండి; టైప్ చేయాల్సిన అవసరం లేదు. ప్రతి స్థాయి కఠినమవుతుంది.',
    'home.lettersPlay': 'అక్షరాలతో పదాలు ఆడండి',
    'home.smEyebrow': 'శబ్ద జ్ఞాపకం · 3 స్థాయిలు',
    'home.smTitle': 'శబ్ద జత',
    'home.smCopy': 'ప్రతి సంఖ్య ఒక శబ్దాన్ని దాచుకుంది: సరదా, రహస్యం లేదా సినిమాటిక్. సంఖ్యలను నొక్కి, ఒకే శబ్దం ఉన్న రెండింటిని కనుగొనండి.',
    'home.smPlay': 'శబ్ద జత ఆడండి',
    'home.mpEyebrow': 'కలిసి ఆడండి',
    'home.mpTitle': 'బహుళ ఆటగాళ్లు',
    'home.mpCopy': 'ఎవరు ఆన్‌లైన్‌లో ఉన్నారో చూడండి, ఆటగాళ్ల కార్డులు తెరవండి, స్నేహితులను చేర్చుకోండి మరియు స్నేహితుల అభ్యర్థనలకు సమాధానం ఇవ్వండి.',
    'home.mpPlay': 'బహుళ ఆటగాళ్లను తెరవండి',
    'home.appEyebrow': 'మీతో తీసుకెళ్లండి',
    'home.appTitle': 'Android యాప్ పొందండి',
    'home.appCopy': 'Android ఫోన్లు, టాబ్లెట్ల కోసం ఉచిత డౌన్‌లోడ్. యాప్ ఎప్పుడూ ఆట యొక్క కొత్త వెర్షన్‌ను తెరుస్తుంది, కాబట్టి కొత్త ఆటలు, ప్రశ్నలు వాటంతట అవే వస్తాయి.',
    'home.appDownload': 'యాప్ డౌన్‌లోడ్ చేయండి',
    'home.brailleEyebrow': 'ఆరు చుక్కలు, ఒక నమూనా',
    'home.brailleTitle': 'బ్రెయిలీ, ఒక నమూనా చొప్పున.',
    'home.brailleCopy': 'మాట్లాడే చుక్కల సంఖ్యల వివరణలతో, నిజమైన అక్షర సమాధానాలతో ఆరు-చుక్కల గడులు సాధన చేయండి.',
    'home.braillePlay': 'బ్రెయిలీలోకి వెళ్లండి',
    'nav.skip': 'ప్రధాన విషయానికి వెళ్లండి',
    'nav.settingsAria': 'సెట్టింగ్‌లు తెరవండి: యాక్సెసిబిలిటీ, శబ్దం, సంగీతం',
    'footer.tagline': 'వినడం ద్వారా ఆడండి. మీ ఇష్టంగా ఆడండి.',
    'footer.reload': 'మళ్లీ లోడ్ చేయండి',
    'game.play': 'క్విజ్ ఆడండి',
    'game.ready': 'మీరు సిద్ధమైనప్పుడు ప్రారంభించండి',
    'game.readyTitle': 'కొత్త ప్రశ్నకు స్థలం చేయండి.',
    'game.readyCopy': 'ప్రారంభించినప్పుడు కౌంట్‌డౌన్ వినండి. GO తర్వాత మొదటి ప్రశ్న మొదలవుతుంది.',
    'game.getReady': 'సిద్ధంగా ఉండండి!',
    'game.aboutToBegin': 'మీ రౌండ్ ఇప్పుడే ప్రారంభమవుతుంది.',
    'game.starting': 'ప్రారంభమవుతోంది…',
    'game.go': 'వెళ్ళండి!',
    'game.repeat': 'ప్రశ్నను మళ్లీ వినండి',
    'game.readStatus': 'స్థితి చెప్పు',
    'game.answers': 'సమాధాన ఎంపికలు',
    'game.next': 'తదుపరి ప్రశ్న',
    'game.results': 'ఫలితాలు చూడండి',
    'game.questions': '{n} ప్రశ్నలు',
    'game.questionOf': 'ప్రశ్న {n} / {total}',
    'game.option': 'ఎంపిక {letter}: {answer}',
    'game.seconds': '{n} సెకన్లు మిగిలాయి.',
    'game.correct': 'సరైనది!',
    'game.incorrect': 'తప్పు.',
    'game.timeUp': 'సమయం ముగిసింది.',
    'game.answerIs': 'సరైన సమాధానం {answer}.',
    'game.youChose': 'మీరు {answer} ఎంచుకున్నారు.',
    'game.streak': 'వరుసగా {n} సరైన సమాధానాలు.',
    'game.streakReset': 'స్ట్రీక్ రీసెట్ అయింది.',
    'game.signInReward': 'XP మరియు నాణేలు సంపాదించడానికి సైన్ ఇన్ అవ్వండి.',
    'game.signInRewardPlay': 'XP మరియు నాణేలు సంపాదించడానికి సైన్ ఇన్ అవ్వండి; మీరు ఇప్పటికీ ఆడవచ్చు.',
    'game.earnedXp': 'మీరు {xp} XP మరియు {coins} నాణేలు సంపాదించారు.',
    'game.alreadyEarned': 'ఈ ప్రశ్నకు బహుమతిని మీరు ఇంతకుముందే పొందారు.',
    'game.lockedCorrect': '{option}, సరైన సమాధానం',
    'game.lockedCorrectYours': '{option}, సరైన సమాధానం, మీ సమాధానం',
    'game.lockedWrong': '{option}, మీ సమాధానం, తప్పు',
    'game.status': 'ప్రశ్న {n} / {total}. స్కోరు {score}.',
    'game.notEnough': 'ఈ వర్గంలో ఇంకా సరిపడా ప్రశ్నలు లేవు.',
    'game.englishQuestion': 'ఈ ప్రశ్న ఇంకా తెలుగులోకి అనువదించబడలేదు, కాబట్టి ఇంగ్లీషులో చదవబడుతుంది.',
    'results.perfect': 'అద్భుత రౌండ్! అన్ని సమాధానాలు సరైనవి.',
    'results.strong': 'మంచి రౌండ్. ఇదే జోరు కొనసాగించండి.',
    'results.keepGoing': 'ప్రతి ప్రశ్న తదుపరిసారికి ఒక సూచన.',
    'results.score': '{total} ప్రశ్నలలో {score} సరైనవి',
    'results.earned': 'ఈ రౌండ్‌లో మీరు {xp} XP మరియు {coins} నాణేలు సంపాదించారు.',
    'results.level': 'ఈ రౌండ్‌లో స్థాయి పెరిగింది: ఇప్పుడు మీరు స్థాయి {level}.',
    'results.roundComplete': 'రౌండ్ పూర్తయింది. {total} ప్రశ్నలలో {score} సరైనవి.',
    'ready': 'బ్లైండ్ క్విజ్ సిద్ధంగా ఉంది. ఒక వర్గాన్ని ఎంచుకోండి లేదా రౌండ్ ప్రారంభించండి.',
    'difficulty.easy': 'సులభం',
    'difficulty.medium': 'మధ్యస్థం',
    'difficulty.hard': 'కఠినం',
    'difficulty.expert': 'నిపుణుడు',
    'mixed': 'మిశ్రమం',
  },
};

const CATEGORY_NAMES_TE = {
  animals: 'జంతువులు', birds: 'పక్షులు', nature: 'ప్రకృతి', instruments: 'సంగీత వాయిద్యాలు',
  science: 'విజ్ఞానం', geography: 'భూగోళశాస్త్రం', india: 'భారతదేశం', history: 'చరిత్ర',
  technology: 'సాంకేతికత', sports: 'క్రీడలు', civics: 'పౌరశాస్త్రం', economics: 'ఆర్థికశాస్త్రం',
  music: 'సంగీతం', abbreviations: 'సంక్షిప్త పదాలు', vocabulary: 'పదజాలం', braille: 'బ్రెయిలీ',
  management: 'నిర్వహణ', business: 'వ్యాపారం', accounting: 'అకౌంటింగ్', commerce: 'వాణిజ్యం',
  medical: 'వైద్యం', math: 'గణితం', physics: 'భౌతికశాస్త్రం', chemistry: 'రసాయనశాస్త్రం', biology: 'జీవశాస్త్రం',
};

const MODE_NAMES_TE = {
  classic: 'క్లాసిక్ క్విజ్', rapid: 'రాపిడ్ ఫైర్', random: 'ర్యాండమ్ మిక్స్', vocabulary: 'పదజాలం',
  abbreviations: 'సంక్షిప్తాలు', braille: 'బ్రెయిలీ', letters: 'అక్షరాలతో పదాలు',
};

let language = 'en';

export function getLanguage() { return language; }

/** Sets the interface language and keeps <html lang> correct for screen readers and speech. */
export function setLanguage(code) {
  language = LANGUAGES.some(l => l.code === code) ? code : 'en';
  if (typeof document !== 'undefined') document.documentElement.setAttribute('lang', language);
  return language;
}

export function speechLocale(code = language) {
  return (LANGUAGES.find(l => l.code === code) || LANGUAGES[0]).speech;
}

export function languageLabel(code = language) {
  return (LANGUAGES.find(l => l.code === code) || LANGUAGES[0]).nativeLabel;
}

/** Looks up an interface string, filling {placeholders}. Falls back to English, then to the key. */
export function t(key, vars) {
  return tIn(language, key, vars);
}

/**
 * Same lookup in a named language. The speech engine uses tIn('en', …) to read a message in English
 * when the device has no voice for the chosen language, instead of reading Telugu text with an
 * English voice (which comes out garbled).
 */
export function tIn(code, key, vars) {
  const pack = STRINGS[code] || STRINGS.en;
  const raw = pack[key] ?? STRINGS.en[key] ?? key;
  return vars ? raw.replace(/\{(\w+)\}/g, (m, k) => (vars[k] ?? m)) : raw;
}

export function categoryName(id, fallback) {
  return (language === 'te' && CATEGORY_NAMES_TE[id]) || fallback || id;
}

export function modeName(id, fallback) {
  return (language === 'te' && MODE_NAMES_TE[id]) || fallback || id;
}

export function difficultyName(id) {
  return t(`difficulty.${id}`);
}

/** Translates elements marked with data-i18n / data-i18n-aria / data-i18n-placeholder. */
export function applyStaticText(root = typeof document !== 'undefined' ? document : null) {
  if (!root) return;
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  root.querySelectorAll('[data-i18n-placeholder]').forEach(el => el.setAttribute('placeholder', t(el.dataset.i18nPlaceholder)));
}
