import { useEffect, useState } from "react";
import "./App.css";

// ==========================================
// SCAM SIMULATOR 2.0
// ==========================================

const scenarios = [
  {
    title: "Scholarship opportunity",
    category: "EDUCATION",
    difficulty: "Easy",
    message:
      "Congratulations! You have been selected for a fully funded international scholarship. Pay a registration fee today to secure your place. Limited spots available!",
    sender: "International Scholarship Office",
    senderAddress: "awards@scholarship-awards.example",
    linkPreview: "scholarship-awards.example/claim",
    manipulation: "Excitement + urgency",
    investigationNote: "The sender uses a generic organisation name and an unfamiliar domain. The message also asks for money before providing verifiable scholarship details.",
    clues: [
      "Unexpected selection without an application",
      "Requests an advance payment",
      "Creates urgency with limited spots",
    ],
    answer: "scam",
    explanation:
      "Unexpected scholarship offers that demand payment to secure an award are suspicious. Check the scholarship on the institution's official website.",
  },
  {
    title: "University library notice",
    category: "UNIVERSITY",
    difficulty: "Easy",
    message:
      "Reminder: The university library will close at 18:00 on Friday due to scheduled maintenance. Please check the student portal for updates.",
    sender: "University Student Services",
    senderAddress: "student-services@university.example",
    linkPreview: "No link included — check the usual student portal independently.",
    manipulation: "No obvious pressure tactic",
    investigationNote: "The message gives routine information and does not ask for passwords, payment or sensitive documents. Still, confirm announcements through the university’s normal channels.",
    clues: [
      "Provides ordinary campus information",
      "Does not request passwords or money",
      "Directs students to the usual student portal",
    ],
    answer: "safe",
    explanation:
      "This message has no obvious scam indicators. However, always verify university announcements through official communication channels.",
  },
  {
    title: "Fake internship offer",
    category: "EMPLOYMENT",
    difficulty: "Medium",
    message:
      "You have been selected for a remote international internship! To receive your employment contract, send a copy of your passport and pay a refundable processing fee today.",
    sender: "Global Careers Recruitment",
    senderAddress: "recruitment@global-careers.example",
    linkPreview: "global-careers.example/contract",
    manipulation: "Excitement + urgency + financial pressure",
    investigationNote: "The sender identity is not independently verified. A request for a passport copy and a processing fee before a confirmed hiring process is a serious warning sign.",
    clues: [
      "Requests sensitive identity documents too early",
      "Demands a processing fee",
      "Uses an unverified recruitment identity",
    ],
    answer: "scam",
    explanation:
      "Be cautious of recruiters who demand money or sensitive documents before a verified hiring process. Confirm the company and vacancy using its official website.",
  },
  {
    title: "Suspicious bank alert",
    category: "BANKING",
    difficulty: "Hard",
    message:
      "SECURITY ALERT: Unusual activity detected. Your card will be blocked. Call our security team using the number in this message and provide your one-time verification code.",
    sender: "Bank Security Department",
    senderAddress: "security-alert@bank-support.example",
    linkPreview: "No link — the message tells you to call a number it provides.",
    manipulation: "Fear + urgency + impersonated authority",
    investigationNote: "The display name does not prove that the sender works for your bank. Never share a one-time code, and do not use contact details supplied in an unexpected alert.",
    clues: [
      "Creates panic with a threat of card blocking",
      "Asks for a one-time verification code",
      "Encourages you to use contact details supplied in the message",
    ],
    answer: "scam",
    explanation:
      "Never disclose one-time codes or banking credentials. Contact your bank using the phone number on your bank card or its official website.",
  },
  {
    title: "Social media prize",
    category: "SOCIAL MEDIA",
    difficulty: "Medium",
    message:
      "Amazing news! Your account has won a new smartphone in our student giveaway. Pay a small delivery charge and send your account login details to claim your prize.",
    sender: "Student Giveaway Team",
    senderAddress: "winner@student-prizes.example",
    linkPreview: "student-prizes.example/claim-prize",
    manipulation: "Excitement + greed + urgency",
    investigationNote: "The sender is not a verified account, and the message asks for both a delivery payment and login details. A real giveaway should not need your password.",
    clues: [
      "Unexpected prize notification",
      "Requests a payment to claim the prize",
      "Asks for account login details",
    ],
    answer: "scam",
    explanation:
      "Fake giveaways often use prizes to attract victims. Never share login details or pay unexpected fees. Check promotions through the organisation's verified account.",
  },
];

// ==========================================
// CYBER QUIZ — 9 QUESTIONS
// ==========================================

const questions = [
  {
    question:
      "You receive an email asking you to confirm your password. What should you do?",
    options: [
      "Reply with your password",
      "Ignore the request and verify through the official website",
      "Forward it to your classmates",
    ],
    correct: 1,
    explanation:
      "Never share your password through email or messages. Access the service through its official website.",
  },
  {
    question: "Which is a common sign of a phishing message?",
    options: [
      "A clear announcement with no suspicious request",
      "Urgent threats and suspicious links",
      "A normal university timetable",
    ],
    correct: 1,
    explanation:
      "Scammers often create urgency to make people act before thinking.",
  },
  {
    question: "What makes a strong password?",
    options: [
      "Your name and birth year",
      "The word password123",
      "A long, unique password or passphrase",
    ],
    correct: 2,
    explanation:
      "Long, unique passwords are harder to guess. A password manager can help you manage them.",
  },
  {
    question:
      "You find a suspicious scholarship offer on social media. What is the safest first step?",
    options: [
      "Pay the registration fee",
      "Verify it using the institution's official website",
      "Send your identity documents",
    ],
    correct: 1,
    explanation:
      "Always verify scholarships and job opportunities through trusted official sources.",
  },
  {
    question: "What is social engineering?",
    options: [
      "A method of manipulating people into revealing information or taking unsafe actions",
      "A way to improve computer hardware",
      "A type of antivirus software",
    ],
    correct: 0,
    explanation:
      "Social engineering uses psychological manipulation to trick people. Scammers may pretend to be trusted individuals or organisations.",
  },
  {
    question:
      "A person calls claiming to be from your university IT department and asks for your password to fix an account problem. What should you do?",
    options: [
      "Give them your password because they work at the university",
      "Refuse and contact university IT support through an official channel",
      "Send your password later by email",
    ],
    correct: 1,
    explanation:
      "A legitimate support representative should not need your password. Verify unexpected requests using independently obtained official contact details.",
  },
  {
    question:
      "Which psychological technique is used when a scammer says your account will be deleted in five minutes unless you act?",
    options: ["Curiosity", "Urgency and fear", "Entertainment"],
    correct: 1,
    explanation:
      "Scammers create urgency and fear to make people act quickly without checking whether a request is genuine.",
  },
  {
    question:
      "Someone sends you a message pretending to be your friend and urgently asks you to transfer money. What is the safest response?",
    options: [
      "Transfer the money immediately",
      "Ask them to send their bank details",
      "Contact your friend through another trusted channel to verify",
    ],
    correct: 2,
    explanation:
      "Accounts can be impersonated or compromised. Verify unusual requests directly with the person using a different communication channel.",
  },
  {
    question: "Which is an example of impersonation?",
    options: [
      "A genuine university timetable announcement",
      "A stranger pretending to be a bank employee to obtain your verification code",
      "A public weather forecast",
    ],
    correct: 1,
    explanation:
      "Impersonation occurs when someone pretends to be a trusted person or organisation to gain your confidence and information.",
  },
];

// ==========================================
// SAFETY ACADEMY 2.0 — 4 LESSONS
// ==========================================

const lessons = [
  {
    title: "Recognizing phishing",
    category: "EMAIL & MESSAGES",
    duration: "5 min",
    description:
      "Learn to identify suspicious messages, fake senders, urgent demands and misleading links.",
    sections: [
      {
        heading: "What is phishing?",
        text:
          "Phishing is a type of online fraud in which someone pretends to be a trusted person or organisation to trick you into revealing information or taking an unsafe action.",
        points: [
          "A fake bank message asking you to verify your account.",
          "An email pretending to come from your university.",
          "A social media message promising a prize in exchange for your login details.",
        ],
        example:
          "Imagine receiving a message saying your student account will be deleted unless you click a link immediately. This could be an attempt to steal your login details.",
      },
      {
        heading: "Recognize the warning signs",
        text:
          "Phishing messages often try to make you act quickly without checking whether the request is genuine.",
        points: [
          "Unexpected messages asking for passwords or personal details.",
          "Threats, pressure or unrealistic promises.",
          "Suspicious links or unusual sender addresses.",
          "Requests for money, one-time codes or confidential information.",
        ],
        example:
          "A message from 'University Support' asks you to enter your password on an unfamiliar website. Do not use the link. Open your university portal independently and check your account.",
      },
      {
        heading: "Check before you click",
        text:
          "A familiar logo or organisation name does not prove that a message is genuine. Scammers can imitate the appearance of trusted services.",
        points: [
          "Check the full sender address, not just the display name.",
          "Look carefully at the destination of a link before opening it.",
          "Contact the organisation using details from its official website.",
          "Report suspicious messages and delete them when appropriate.",
        ],
        example:
          "If an email claims to come from your bank, open the bank's official app or type its known website address yourself. Never rely on contact details supplied in a suspicious message.",
      },
    ],
    question:
      "You receive a message saying your university account will be blocked unless you follow an unfamiliar link and enter your password. What should you do?",
    options: [
      "Click the link quickly to protect your account",
      "Reply with your password",
      "Open the official university portal independently and verify the warning",
    ],
    correct: 2,
    explanation:
      "Correct! Do not use suspicious links or share passwords. Check your account through the official university website or contact its IT support.",
  },
  {
    title: "Building stronger passwords",
    category: "ACCOUNT SECURITY",
    duration: "4 min",
    description:
      "Understand password strength, uniqueness, password managers and multi-factor authentication.",
    sections: [
      {
        heading: "Why passwords matter",
        text:
          "Your password helps protect your digital identity. If someone gains access to one account, they may try to access your other accounts too, especially if you reuse passwords.",
        points: [
          "Use a different password for every important account.",
          "Avoid names, birthdays and predictable combinations.",
          "Never share passwords with friends or strangers.",
          "Change a password if you believe it has been exposed.",
        ],
        example:
          "Using the same password for your email, university portal and social media creates unnecessary risk. If one service is compromised, your other accounts may also be exposed.",
      },
      {
        heading: "Create stronger passwords",
        text:
          "A strong password should be difficult to guess. A long passphrase made from several unrelated words can be easier to remember than a short, complicated-looking password.",
        points: [
          "Choose a long and unique password.",
          "Avoid information that other people can easily find about you.",
          "Do not use common patterns such as 123456 or password.",
          "Consider using a reputable password manager.",
        ],
        example:
          "A password based on your name and birth year is easy to guess. A long, unique passphrase is generally a safer choice. Do not use the examples in this lesson as your actual password.",
      },
      {
        heading: "Add another layer of security",
        text:
          "Multi-factor authentication (MFA) adds another verification step when you sign in. This can help protect an account even if someone discovers your password.",
        points: [
          "Enable MFA on your email and important accounts.",
          "Use an authenticator app or another supported secure method.",
          "Never share one-time verification codes.",
          "Review account recovery options and active sessions.",
        ],
        example:
          "If someone knows your password but cannot complete the additional verification step, MFA can help prevent them from accessing your account. Never give a verification code to someone who contacts you unexpectedly.",
      },
    ],
    question:
      "Which approach provides the strongest everyday password protection?",
    options: [
      "Use one password for every account",
      "Use unique, long passwords and enable MFA",
      "Use your birthday so you never forget it",
    ],
    correct: 1,
    explanation:
      "Exactly! Unique passwords reduce the risk of password reuse, while MFA adds another layer of account protection.",
  },
  {
    title: "Protecting your privacy",
    category: "DIGITAL PRIVACY",
    duration: "6 min",
    description:
      "Learn how to protect personal information, manage permissions and stay safer on social media.",
    sections: [
      {
        heading: "Understand personal information",
        text:
          "Personal information is information that identifies you or reveals details about your life. Sharing too much can make it easier for strangers to target or impersonate you.",
        points: [
          "Your home address and phone number.",
          "Identity documents and financial information.",
          "Passwords and account recovery details.",
          "Your daily routine, location and travel plans.",
        ],
        example:
          "A public photograph showing your student ID card might reveal your full name or student number. Check what is visible before posting photographs online.",
      },
      {
        heading: "Think before sharing",
        text:
          "Information shared online can be copied, saved or redistributed. Even a post intended for friends may reach a much wider audience.",
        points: [
          "Review who can see your posts and stories.",
          "Avoid publishing your live location or daily routine.",
          "Be careful when accepting requests from unfamiliar accounts.",
          "Do not share private information about other people without permission.",
        ],
        example:
          "Posting that you are away from home for a week may reveal more about your location and routine than you intended. Consider sharing travel photographs after returning.",
      },
      {
        heading: "Review app permissions",
        text:
          "Apps may request access to your camera, microphone, contacts or location. Some permissions are necessary for an app to work, but others may not be.",
        points: [
          "Check permissions in your phone's settings.",
          "Allow access only when it is needed.",
          "Review location access and background activity.",
          "Remove apps you no longer use.",
        ],
        example:
          "A simple calculator app may not need access to your contacts or microphone. Review the request and deny permissions that are not necessary for its function.",
      },
    ],
    question:
      "A simple photo-editing app asks for access to your contacts and microphone, even though you do not need those features. What is the safest response?",
    options: [
      "Allow every permission automatically",
      "Review the permissions and deny unnecessary access",
      "Share your account password with the app",
    ],
    correct: 1,
    explanation:
      "Correct! Give apps only the permissions they genuinely need. You can review and change many app permissions in your device settings.",
  },
  {
    title: "Understanding social engineering",
    category: "SOCIAL ENGINEERING",
    duration: "7 min",
    description:
      "Discover how scammers manipulate emotions, impersonate trusted people and influence online decisions.",
    sections: [
      {
        heading: "What is social engineering?",
        text:
          "Social engineering is a form of manipulation in which someone tricks another person into revealing confidential information, sending money or performing an unsafe action. Instead of attacking technology directly, scammers exploit human trust, emotions and everyday behaviour.",
        points: [
          "Scammers may pretend to be university employees, recruiters or bank representatives.",
          "They may use fake emergencies to make people act quickly.",
          "They often request passwords, verification codes, personal documents or money.",
          "They may use information found on social media to make their stories convincing.",
        ],
        example:
          "Imagine receiving a message from someone claiming to be a university administrator. They say there is a problem with your student account and ask you to send your password. Even if the message looks official, verify the request through your university's real communication channels.",
      },
      {
        heading: "Recognize manipulation techniques",
        text:
          "Social engineering attacks often rely on predictable psychological techniques. Understanding these techniques can help you pause and make a safer decision.",
        points: [
          "Urgency: 'You must act within five minutes!'",
          "Fear: 'Your bank account will be blocked immediately!'",
          "Authority: 'I am calling from the university administration.'",
          "Curiosity: 'You have received a secret reward. Open this link to discover it.'",
          "Trust and familiarity: Someone pretends to be your friend, teacher or colleague.",
          "Greed or excitement: 'You have won an expensive smartphone!'",
        ],
        example:
          "A recruiter contacts you about an amazing international internship. They say you must pay a processing fee today or lose the opportunity. The combination of excitement, urgency and a request for money should make you suspicious.",
      },
      {
        heading: "How to respond safely",
        text:
          "You do not need to make a decision immediately just because someone pressures you. Take control of the situation, verify the person's identity and use trusted communication channels.",
        points: [
          "Pause before responding to unexpected or emotional requests.",
          "Never share passwords or one-time verification codes.",
          "Verify the person's identity independently.",
          "Contact organisations using information from their official websites or applications.",
          "Do not send money or identity documents to unverified contacts.",
          "Report suspicious messages and ask a trusted person for help when necessary.",
        ],
        example:
          "Someone claiming to be your friend sends an urgent message asking you to transfer money. Instead of replying or paying, call your friend using their usual phone number. Their account may have been compromised.",
      },
    ],
    question:
      "A person claiming to be a university administrator calls you and says your student account will be suspended unless you immediately provide your password. What should you do?",
    options: [
      "Give them your password because they sound official",
      "End the conversation and verify the request through official university channels",
      "Send your password through a messaging application instead",
    ],
    correct: 1,
    explanation:
      "Excellent! This is a possible social engineering attempt. Scammers use authority and urgency to influence decisions. Never share your password, and verify unexpected requests independently.",
  },
];

// ==========================================
// DAILY SAFETY CHALLENGES
// ==========================================

const dailyChallenges = [
  {
    category: "PHISHING EMAIL",
    title: "A scholarship that sounds too good to be true",
    message: "You receive an unexpected email saying you have won a fully funded scholarship. It asks you to pay a small processing fee within two hours.",
    options: ["Pay the fee before the deadline", "Verify the scholarship through the institution's official website", "Reply with your passport details"],
    correct: 1,
    explanation: "Correct. Verify unexpected scholarship offers independently. A demand for an advance fee and an artificial deadline are warning signs.",
    takeaway: "Never pay or share identity documents just to claim an unexpected award."
  },
  {
    category: "ACCOUNT SECURITY",
    title: "A friend asks for your verification code",
    message: "A friend messages you: 'I'm locked out. Send me the six-digit code you just received so I can get back into my account.'",
    options: ["Send the code because you know the person", "Ask them to explain, then send the code", "Do not share the code; contact your friend through another trusted channel"],
    correct: 2,
    explanation: "Correct. Verification codes are meant only for you. A friend's account may have been compromised, so verify the request another way.",
    takeaway: "Never share one-time passwords or verification codes with anyone."
  },
  {
    category: "ONLINE SHOPPING",
    title: "A seller wants payment outside the platform",
    message: "A seller offers a very cheap laptop but says you must transfer money directly to a personal card to get the discount.",
    options: ["Pay directly to secure the bargain", "Keep payment inside the platform's protected checkout and check seller reviews", "Send a photo of your bank card first"],
    correct: 1,
    explanation: "Correct. Moving payment away from a platform can remove buyer protections. Check the seller and use the platform's official payment process.",
    takeaway: "Unusually low prices and pressure to pay outside a platform deserve extra caution."
  },
  {
    category: "SOCIAL ENGINEERING",
    title: "An urgent call from 'IT support'",
    message: "A caller claims to be from your university IT department and says your account will be deleted unless you tell them your password immediately.",
    options: ["Give the password to prevent account loss", "End the call and contact university IT using its published contact details", "Install the remote-access app they recommend"],
    correct: 1,
    explanation: "Correct. Threats and urgency are common pressure tactics. Contact the university through a trusted, independently found channel.",
    takeaway: "Legitimate support staff should not need your password."
  }
];

// ==========================================
// NAVIGATION
// ==========================================

const navItems = [
  { id: "dashboard", icon: "⌂", label: "Dashboard" },
  { id: "daily", icon: "✦", label: "Daily challenge" },
  { id: "simulator", icon: "⌕", label: "Scam simulator" },
  { id: "response", icon: "✚", label: "If something happened" },
  { id: "report", icon: "▧", label: "Scam report builder" },
  { id: "quiz", icon: "✎", label: "Cyber quiz" },
  { id: "academy", icon: "▤", label: "Safety academy" },
  { id: "progress", icon: "▥", label: "My progress" },
  { id: "points", icon: "★", label: "Points & rewards" },
  { id: "certificate", icon: "✧", label: "Certificate" },
];

function App() {
  const [theme, setTheme] = useState("light");
  const [page, setPage] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const todayKey = (() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  })();
  const [dailyAnswer, setDailyAnswer] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("safeclick-daily-challenge") || "null");
      return saved?.date === todayKey ? saved.answer : null;
    } catch { return null; }
  });
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [reportPlatform, setReportPlatform] = useState("Email");
  const [reportSender, setReportSender] = useState("");
  const [reportDate, setReportDate] = useState("");
  const [reportSummary, setReportSummary] = useState("");
  const [reportEvidence, setReportEvidence] = useState("");
  const [reportGenerated, setReportGenerated] = useState(false);
  const [reportCopyStatus, setReportCopyStatus] = useState("");
  const [certificateName, setCertificateName] = useState(() =>
    localStorage.getItem("safeclick-certificate-name") || "Student"
  );

  // Simulator state
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [scenarioAnswer, setScenarioAnswer] = useState("");
  const [showInvestigation, setShowInvestigation] = useState(false);
  const [simulatorFinished, setSimulatorFinished] = useState(false);
  const [sessionCorrect, setSessionCorrect] = useState(0);

  const [simulatorCompleted, setSimulatorCompleted] = useState(() =>
    Number(localStorage.getItem("safeclick-simulator") || 0)
  );

  const [simulatorCorrect, setSimulatorCorrect] = useState(() =>
    Number(localStorage.getItem("safeclick-correct") || 0)
  );

  // Quiz state
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // Academy state
  const [completedLessons, setCompletedLessons] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("safeclick-lessons") || "[]"
      );
      return Array.isArray(saved)
        ? saved.filter(
            (index) =>
              Number.isInteger(index) &&
              index >= 0 &&
              index < lessons.length
          )
        : [];
    } catch {
      return [];
    }
  });

  const [activeLesson, setActiveLesson] = useState(null);
  const [lessonStep, setLessonStep] = useState(0);
  const [lessonAnswer, setLessonAnswer] = useState(null);
  const [lessonFeedback, setLessonFeedback] = useState(false);

  // General progress
  const [bestScore, setBestScore] = useState(() =>
    Number(localStorage.getItem("safeclick-best") || 0)
  );

  // ==========================================
  // SAVE PROGRESS
  // ==========================================

  useEffect(() => {
    localStorage.setItem(
      "safeclick-lessons",
      JSON.stringify(completedLessons)
    );
  }, [completedLessons]);

  useEffect(() => {
    localStorage.setItem("safeclick-best", String(bestScore));
  }, [bestScore]);

  useEffect(() => {
    localStorage.setItem(
      "safeclick-simulator",
      String(simulatorCompleted)
    );
  }, [simulatorCompleted]);

  useEffect(() => {
    localStorage.setItem(
      "safeclick-correct",
      String(simulatorCorrect)
    );
  }, [simulatorCorrect]);

  // ==========================================
  // CALCULATIONS
  // ==========================================

  const dailyChallengeIndex = Math.floor(new Date(`${todayKey}T12:00:00`).getTime() / 86400000) % dailyChallenges.length;
  const todaysChallenge = dailyChallenges[dailyChallengeIndex];

  const currentScenario = scenarios[scenarioIndex];
  const currentQuestion = questions[quizIndex];

  const lessonProgress = Math.round(
    (completedLessons.length / lessons.length) * 100
  );

  const simulatorAccuracy =
    simulatorCompleted === 0
      ? 0
      : Math.round((simulatorCorrect / simulatorCompleted) * 100);

  // Points are calculated from existing saved learning progress.
  const dailyChallengePoints = dailyAnswer === todaysChallenge.correct ? 25 : 0;
  const pointsBreakdown = {
    lessons: completedLessons.length * 100,
    simulator: simulatorCompleted * 10,
    quiz: bestScore * 10,
    daily: dailyChallengePoints,
  };
  const totalPoints = Object.values(pointsBreakdown).reduce((sum, value) => sum + value, 0);
  const selectedLesson =
    activeLesson !== null ? lessons[activeLesson] : null;

  // ==========================================
  // SIMULATOR FUNCTIONS
  // ==========================================

  function answerScenario(choice) {
    if (scenarioAnswer || simulatorFinished) return;

    setScenarioAnswer(choice);
    setSimulatorCompleted((value) => value + 1);

    if (choice === currentScenario.answer) {
      setSimulatorCorrect((value) => value + 1);
      setSessionCorrect((value) => value + 1);
    }
  }

  function nextScenario() {
    if (scenarioIndex === scenarios.length - 1) {
      setSimulatorFinished(true);
      return;
    }

    setScenarioIndex((value) => value + 1);
    setScenarioAnswer("");
    setShowInvestigation(false);
  }

  function restartSimulator() {
    setScenarioIndex(0);
    setScenarioAnswer("");
    setShowInvestigation(false);
    setSessionCorrect(0);
    setSimulatorFinished(false);
  }

  // ==========================================
  // QUIZ FUNCTIONS
  // ==========================================

  function answerQuiz(choice) {
    if (quizAnswer !== null) return;

    setQuizAnswer(choice);

    if (choice === currentQuestion.correct) {
      setQuizScore((value) => value + 1);
    }
  }

  function nextQuestion() {
    if (quizIndex === questions.length - 1) {
      // quizScore already includes the final answer after the state update.
      // Do not add the final answer again.
      const finalScore = quizScore;

      setBestScore((value) => Math.max(value, finalScore));
      setQuizFinished(true);
      return;
    }

    setQuizIndex((value) => value + 1);
    setQuizAnswer(null);
  }

  function restartQuiz() {
    setQuizIndex(0);
    setQuizAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  }

  // ==========================================
  // ACADEMY FUNCTIONS
  // ==========================================

  function openLesson(index) {
    setActiveLesson(index);
    setLessonStep(0);
    setLessonAnswer(null);
    setLessonFeedback(false);
  }

  function closeLesson() {
    setActiveLesson(null);
    setLessonStep(0);
    setLessonAnswer(null);
    setLessonFeedback(false);
  }

  function nextLessonStep() {
    setLessonStep((value) => value + 1);
    setLessonAnswer(null);
    setLessonFeedback(false);
  }

  function answerLesson(choice) {
    if (lessonAnswer !== null) return;

    setLessonAnswer(choice);
    setLessonFeedback(true);

    if (choice === selectedLesson.correct) {
      setCompletedLessons((current) =>
        current.includes(activeLesson)
          ? current
          : [...current, activeLesson]
      );
    }
  }

  // ==========================================
  // DASHBOARD
  // ==========================================

  function renderDashboard() {
    return (
      <>
        <section className="welcome-banner">
          <div>
            <span className="eyebrow">YOUR DIGITAL SAFETY SPACE</span>
            <h2>Think before you click.</h2>
            <p>
              Build smarter digital habits, recognize online threats and
              protect your digital identity.
            </p>
            <button
              className="primary-button"
              onClick={() => setPage("simulator")}
            >
              Start learning <span>→</span>
            </button>
          </div>

          <div className="shield-art" aria-hidden="true">
            <div className="shield-glow"></div>
            <div className="shield">✓</div>
            <span className="orbit orbit-one"></span>
            <span className="orbit orbit-two"></span>
            <span className="orbit-dot">✦</span>
          </div>
        </section>

        <div className="section-heading">
          <div>
            <span className="eyebrow">YOUR OVERVIEW</span>
            <h2>Learning dashboard</h2>
          </div>
          <span className="date-label">STUDENT EDITION · 2026</span>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon blue">◎</span>
            <span className="stat-label">SIMULATIONS</span>
            <strong>{simulatorCompleted}</strong>
            <small>{simulatorCorrect} correctly identified</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon purple">✎</span>
            <span className="stat-label">BEST QUIZ SCORE</span>
            <strong>{bestScore}/{questions.length}</strong>
            <small>Your highest result</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">▤</span>
            <span className="stat-label">LESSONS COMPLETED</span>
            <strong>{completedLessons.length}/{lessons.length}</strong>
            <small>Academy progress</small>
          </div>
        </div>

        <div className="section-heading">
          <div>
            <span className="eyebrow">PRACTICE MAKES PROGRESS</span>
            <h2>Continue learning</h2>
          </div>
        </div>

        <div className="feature-grid">
          <button
            className="feature-card"
            onClick={() => {
              setPage("simulator");
              if (simulatorFinished) restartSimulator();
            }}
          >
            <span className="feature-icon blue">⌕</span>
            <span className="feature-tag">INTERACTIVE PRACTICE</span>
            <strong>Scam simulator 3.0</strong>
            <p>
              Investigate five fictional messages and discover suspicious clues.
            </p>
            <span className="feature-link">Explore scenarios →</span>
          </button>

          <button
            className="feature-card"
            onClick={() => setPage("quiz")}
          >
            <span className="feature-icon purple">✎</span>
            <span className="feature-tag">TEST YOUR KNOWLEDGE</span>
            <strong>Cyber quiz</strong>
            <p>
              Challenge yourself with practical digital safety questions.
            </p>
            <span className="feature-link">Take the quiz →</span>
          </button>

          <button
            className="feature-card"
            onClick={() => setPage("academy")}
          >
            <span className="feature-icon green">▤</span>
            <span className="feature-tag">SHORT LESSONS</span>
            <strong>Safety academy</strong>
            <p>
              Learn simple habits that make your online life safer.
            </p>
            <span className="feature-link">View lessons →</span>
          </button>
        </div>

        <div className="section-heading" style={{ marginTop: "34px" }}>
          <div>
            <span className="eyebrow">TOOLS FOR REAL-LIFE SITUATIONS</span>
            <h2>Your safety toolkit</h2>
          </div>
        </div>

        <div className="feature-grid">
          <button className="feature-card" onClick={() => setPage("response")}>
            <span className="feature-icon blue">✚</span>
            <span className="feature-tag">QUICK RESPONSE GUIDE</span>
            <strong>Something went wrong?</strong>
            <p>Find practical next steps if you clicked a suspicious link or shared sensitive information.</p>
            <span className="feature-link">Get help →</span>
          </button>

          <button className="feature-card" onClick={() => setPage("report")}>
            <span className="feature-icon purple">▧</span>
            <span className="feature-tag">REPORT PREPARATION</span>
            <strong>Build a scam report</strong>
            <p>Organise the details of a suspicious message into a report you can copy and submit.</p>
            <span className="feature-link">Create a report →</span>
          </button>
        </div>

        <section className="content-section" style={{ marginTop: "28px" }}>
          <span className="eyebrow">HOW SAFECLICK WORKS</span>
          <h2>Learn it. Practise it. Use it.</h2>
          <div className="stats-grid" style={{ marginTop: "18px" }}>
            <div className="stat-card">
              <span className="stat-icon blue">01</span>
              <strong style={{ fontSize: "17px" }}>Recognise</strong>
              <small>Learn common scam signals through short lessons.</small>
            </div>
            <div className="stat-card">
              <span className="stat-icon purple">02</span>
              <strong style={{ fontSize: "17px" }}>Practise</strong>
              <small>Investigate fictional examples and test your knowledge.</small>
            </div>
            <div className="stat-card">
              <span className="stat-icon green">03</span>
              <strong style={{ fontSize: "17px" }}>Respond</strong>
              <small>Use practical checklists and prepare a clear report.</small>
            </div>
          </div>
          <p style={{ marginTop: "18px", color: "var(--muted, #9aa4b8)", fontSize: "13px", lineHeight: 1.6 }}>
            SafeClick is an educational tool. It does not verify real messages, contact banks or authorities, or submit reports on your behalf.
          </p>
        </section>
      </>
    );
  }

  // ==========================================
  // SCAM SIMULATOR
  // ==========================================

  function renderSimulator() {
    if (simulatorFinished) {
      const accuracy = Math.round(
        (sessionCorrect / scenarios.length) * 100
      );

      return (
        <section className="content-section quiz-panel">
          <span className="eyebrow">SIMULATION COMPLETED</span>
          <div className="result-icon">★</div>
          <h2>Your investigation results</h2>
          <div className="result-score">
            {sessionCorrect}/{scenarios.length}
          </div>
          <p>
            You correctly identified {sessionCorrect} out of{" "}
            {scenarios.length} messages.
          </p>

          <div className="academy-progress">
            <div className="progress-heading">
              <strong>Your accuracy</strong>
              <strong>{accuracy}%</strong>
            </div>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${accuracy}%` }}
              ></div>
            </div>
          </div>

          <p>
            {accuracy === 100
              ? "Excellent! You identified every message correctly."
              : accuracy >= 60
                ? "Good work! Keep practising to improve your scam detection skills."
                : "Keep learning! Review the warning clues and try the simulation again."}
          </p>

          <button className="primary-button" onClick={restartSimulator}>
            Try again ↻
          </button>
        </section>
      );
    }

    const isCorrect = scenarioAnswer === currentScenario.answer;

    return (
      <section className="content-section">
        <span className="eyebrow">INTERACTIVE TRAINING · VERSION 3.0</span>
        <h2>Scam simulator</h2>
        <p className="page-description">
          Investigate fictional messages from everyday student life. Inspect sender
          details, examine link previews, recognize manipulation techniques
          and decide whether each message is safe or suspicious.
        </p>

        <div className="scenario-progress">
          <span>
            SCENARIO {scenarioIndex + 1} OF {scenarios.length}
          </span>
          <span>
            Correct: {simulatorCorrect}/{simulatorCompleted}
          </span>
          <span>Difficulty: {currentScenario.difficulty}</span>
        </div>

        <div className="message-card">
          <div className="message-top">
            <span className="message-icon">✉</span>
            <div>
              <strong>{currentScenario.sender}</strong>
              <small>Example message · Not a real email</small>
            </div>
            <span className="category-pill">{currentScenario.category}</span>
          </div>

          <div className="message-body">{currentScenario.message}</div>

          <div style={{ marginTop: "18px", marginBottom: "22px" }}>
            <button
              className="secondary-button"
              type="button"
              onClick={() => setShowInvestigation((value) => !value)}
              aria-expanded={showInvestigation}
            >
              {showInvestigation ? "Hide investigation details ↑" : "🔎 Inspect sender & link ↓"}
            </button>

            {showInvestigation && (
              <div
                style={{
                  marginTop: "14px",
                  padding: "18px",
                  borderRadius: "14px",
                  border: "1px solid rgba(120, 130, 160, 0.22)",
                  background: "rgba(120, 130, 160, 0.055)",
                  display: "grid",
                  gap: "14px",
                }}
              >
                <div>
                  <small className="eyebrow">SENDER ADDRESS</small>
                  <p style={{ margin: "5px 0 0", overflowWrap: "anywhere" }}>
                    {currentScenario.senderAddress}
                  </p>
                </div>
                <div>
                  <small className="eyebrow">LINK PREVIEW</small>
                  <p style={{ margin: "5px 0 0", overflowWrap: "anywhere" }}>
                    {currentScenario.linkPreview}
                  </p>
                </div>
                <div>
                  <small className="eyebrow">POSSIBLE MANIPULATION TECHNIQUE</small>
                  <p style={{ margin: "5px 0 0" }}>
                    {currentScenario.manipulation}
                  </p>
                </div>
                <div>
                  <small className="eyebrow">INVESTIGATION NOTE</small>
                  <p style={{ margin: "5px 0 0", lineHeight: 1.7 }}>
                    {currentScenario.investigationNote}
                  </p>
                </div>
                <small className="disclaimer" style={{ margin: 0 }}>
                  All addresses and domains in this simulator are fictional training examples. Do not open them.
                </small>
              </div>
            )}
          </div>

          <span className="eyebrow">WHAT DO YOU THINK?</span>

          <div className="answer-buttons">
            <button
              className={`answer-button safe ${
                scenarioAnswer === "safe" ? "selected" : ""
              }`}
              disabled={!!scenarioAnswer}
              onClick={() => answerScenario("safe")}
            >
              <span>✓</span> Looks safe
            </button>

            <button
              className={`answer-button danger ${
                scenarioAnswer === "scam" ? "selected" : ""
              }`}
              disabled={!!scenarioAnswer}
              onClick={() => answerScenario("scam")}
            >
              <span>!</span> Suspicious / scam
            </button>
          </div>

          {scenarioAnswer && (
            <div
              className={`feedback-box ${
                isCorrect ? "correct" : "incorrect"
              }`}
            >
              <strong>
                {isCorrect
                  ? "Correct assessment!"
                  : "Not quite. Let's learn why."}
              </strong>
              <p>{currentScenario.explanation}</p>
              <strong>Warning clues to notice:</strong>
              <ul>
                {currentScenario.clues.map((clue) => (
                  <li key={clue}>{clue}</li>
                ))}
              </ul>
              <button className="primary-button" onClick={nextScenario}>
                {scenarioIndex === scenarios.length - 1
                  ? "View my results →"
                  : "Next scenario →"}
              </button>
            </div>
          )}
        </div>

        <p className="disclaimer">
          Educational examples only. Never click unknown links or share
          real passwords while practising.
        </p>
      </section>
    );
  }

  // ==========================================
  // CYBER QUIZ
  // ==========================================

  function renderQuiz() {
    if (quizFinished) {
      return (
        <section className="content-section quiz-panel">
          <span className="eyebrow">QUIZ COMPLETED</span>
          <div className="result-icon">★</div>
          <h2>Your result</h2>
          <div className="result-score">
            {quizScore}/{questions.length}
          </div>
          <p>
            {quizScore === questions.length
              ? "Excellent work! You have a strong understanding of these safety basics."
              : "Good effort! Review the explanations and keep practising."}
          </p>
          <button className="primary-button" onClick={restartQuiz}>
            Try again ↻
          </button>
        </section>
      );
    }

    return (
      <section className="content-section quiz-panel">
        <span className="eyebrow">KNOWLEDGE CHECK</span>
        <h2>Cyber safety quiz</h2>

        <div className="quiz-meta">
          <span>
            QUESTION {quizIndex + 1} OF {questions.length}
          </span>
          <span>Score: {quizScore}</span>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{
              width: `${((quizIndex + 1) / questions.length) * 100}%`,
            }}
          ></div>
        </div>

        <h3 className="question-text">{currentQuestion.question}</h3>

        <div className="quiz-options">
          {currentQuestion.options.map((option, index) => (
            <button
              key={option}
              className={`quiz-option ${
                quizAnswer !== null &&
                index === currentQuestion.correct
                  ? "correct-option"
                  : quizAnswer === index
                    ? "wrong-option"
                    : ""
              }`}
              onClick={() => answerQuiz(index)}
              disabled={quizAnswer !== null}
            >
              <span>{String.fromCharCode(65 + index)}</span>
              {option}
            </button>
          ))}
        </div>

        {quizAnswer !== null && (
          <div
            className={`feedback-box ${
              quizAnswer === currentQuestion.correct
                ? "correct"
                : "incorrect"
            }`}
          >
            <strong>
              {quizAnswer === currentQuestion.correct
                ? "Well done!"
                : "Keep learning!"}
            </strong>
            <p>{currentQuestion.explanation}</p>
            <button className="primary-button" onClick={nextQuestion}>
              {quizIndex === questions.length - 1
                ? "See results"
                : "Next question →"}
            </button>
          </div>
        )}
      </section>
    );
  }

  // ==========================================
  // SAFETY ACADEMY
  // ==========================================

  function renderAcademy() {
    if (selectedLesson) {
      const isKnowledgeCheck =
        lessonStep === selectedLesson.sections.length;

      return (
        <section className="content-section">
          <button className="secondary-button" onClick={closeLesson}>
            ← Back to all lessons
          </button>

          <div style={{ marginTop: "24px" }}>
            <span className="eyebrow">
              {selectedLesson.category} · {selectedLesson.duration}
            </span>
            <h2>{selectedLesson.title}</h2>
            <p className="page-description">
              {selectedLesson.description}
            </p>
          </div>

          <div className="academy-progress">
            <div className="progress-heading">
              <strong>
                {isKnowledgeCheck
                  ? "Knowledge check"
                  : `Lesson section ${lessonStep + 1} of ${selectedLesson.sections.length}`}
              </strong>
              <strong>
                {Math.round(
                  (lessonStep / (selectedLesson.sections.length + 1)) * 100
                )}%
              </strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{
                  width: `${
                    (lessonStep / (selectedLesson.sections.length + 1)) * 100
                  }%`,
                }}
              ></div>
            </div>
          </div>

          {!isKnowledgeCheck ? (
            <div className="message-card" style={{ marginTop: "24px" }}>
              <span className="eyebrow">
                LEARNING MATERIAL · 0{lessonStep + 1}
              </span>

              <h3
                style={{
                  fontSize: "22px",
                  marginTop: "14px",
                  marginBottom: "14px",
                }}
              >
                {selectedLesson.sections[lessonStep].heading}
              </h3>

              <p style={{ lineHeight: 1.8 }}>
                {selectedLesson.sections[lessonStep].text}
              </p>

              <div style={{ marginTop: "22px" }}>
                <strong>Key things to remember</strong>
                <ul style={{ lineHeight: 1.9, paddingLeft: "22px" }}>
                  {selectedLesson.sections[lessonStep].points.map(
                    (point) => (
                      <li key={point}>{point}</li>
                    )
                  )}
                </ul>
              </div>

              <div
                style={{
                  marginTop: "22px",
                  padding: "18px",
                  borderRadius: "12px",
                  background: "rgba(100, 120, 180, 0.09)",
                }}
              >
                <strong>Real-life example</strong>
                <p style={{ lineHeight: 1.8, marginBottom: 0 }}>
                  {selectedLesson.sections[lessonStep].example}
                </p>
              </div>

              <div style={{ marginTop: "24px" }}>
                <button className="primary-button" onClick={nextLessonStep}>
                  {lessonStep === selectedLesson.sections.length - 1
                    ? "Take knowledge check →"
                    : "Next section →"}
                </button>
              </div>
            </div>
          ) : (
            <div className="message-card" style={{ marginTop: "24px" }}>
              <span className="eyebrow">TEST YOUR UNDERSTANDING</span>

              <h3
                style={{
                  fontSize: "20px",
                  lineHeight: 1.5,
                  marginTop: "14px",
                }}
              >
                {selectedLesson.question}
              </h3>

              <div className="quiz-options">
                {selectedLesson.options.map((option, index) => (
                  <button
                    key={option}
                    className={`quiz-option ${
                      lessonAnswer !== null &&
                      index === selectedLesson.correct
                        ? "correct-option"
                        : lessonAnswer === index
                          ? "wrong-option"
                          : ""
                    }`}
                    disabled={lessonAnswer !== null}
                    onClick={() => answerLesson(index)}
                  >
                    <span>{String.fromCharCode(65 + index)}</span>
                    {option}
                  </button>
                ))}
              </div>

              {lessonFeedback && (
                <div
                  className={`feedback-box ${
                    lessonAnswer === selectedLesson.correct
                      ? "correct"
                      : "incorrect"
                  }`}
                >
                  <strong>
                    {lessonAnswer === selectedLesson.correct
                      ? "Excellent! Lesson completed."
                      : "Not quite. Try again!"}
                  </strong>

                  <p>{selectedLesson.explanation}</p>

                  {lessonAnswer === selectedLesson.correct ? (
                    <>
                      <p>
                        <strong>Achievement unlocked:</strong>{" "}
                        {selectedLesson.title}
                      </p>
                      <button className="primary-button" onClick={closeLesson}>
                        Back to academy →
                      </button>
                    </>
                  ) : (
                    <button
                      className="secondary-button"
                      onClick={() => {
                        setLessonAnswer(null);
                        setLessonFeedback(false);
                      }}
                    >
                      Try again ↻
                    </button>
                  )}
                </div>
              )}

              {completedLessons.includes(activeLesson) &&
                !lessonFeedback && (
                  <p className="disclaimer">
                    You have already completed this lesson. You can review it
                    or take the knowledge check again.
                  </p>
                )}
            </div>
          )}

          <p className="disclaimer">
            SafeClick learning material · For educational purposes.
          </p>
        </section>
      );
    }

    return (
      <section className="content-section">
        <span className="eyebrow">LEARN AT YOUR OWN PACE</span>
        <h2>Safety academy</h2>
        <p className="page-description">
          Explore practical lessons designed to help you make safer decisions
          in your everyday digital life.
        </p>

        <div className="academy-progress">
          <div className="progress-heading">
            <strong>Your learning progress</strong>
            <strong>{lessonProgress}%</strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${lessonProgress}%` }}
            ></div>
          </div>
          <small>
            {completedLessons.length} of {lessons.length} lessons completed
          </small>
        </div>

        <div className="lesson-list">
          {lessons.map((lesson, index) => {
            const done = completedLessons.includes(index);

            return (
              <article className="lesson-card" key={lesson.title}>
                <div className="lesson-number">
                  {done ? "✓" : `0${index + 1}`}
                </div>

                <div className="lesson-info">
                  <span className="eyebrow">
                    {lesson.category} · {lesson.duration}
                  </span>
                  <h3>{lesson.title}</h3>
                  <p>{lesson.description}</p>
                  <small>
                    3 learning sections · 1 knowledge check
                  </small>
                </div>

                <button
                  className={
                    done ? "completed-button" : "secondary-button"
                  }
                  onClick={() => openLesson(index)}
                >
                  {done ? "Review lesson ↗" : "Start lesson →"}
                </button>
              </article>
            );
          })}
        </div>
      </section>
    );
  }

  // ==========================================
  // MY PROGRESS 2.0
  // ==========================================

  function renderProgress() {
    const achievements = [
      {
        title: "First Investigation",
        icon: "🔎",
        description: "Investigate your first suspicious message.",
        unlocked: simulatorCompleted >= 1,
      },
      {
        title: "Phishing Detective",
        icon: "🕵️",
        description: "Investigate at least five messages.",
        unlocked: simulatorCompleted >= 5,
      },
      {
        title: "Curious Learner",
        icon: "📚",
        description: "Complete your first Academy lesson.",
        unlocked: completedLessons.length >= 1,
      },
      {
        title: "Safety Guardian",
        icon: "🛡️",
        description: "Complete every Academy lesson.",
        unlocked: completedLessons.length === lessons.length,
      },
      {
        title: "Quiz Champion",
        icon: "🏆",
        description: "Achieve a perfect score in the Cyber Quiz.",
        unlocked: bestScore === questions.length,
      },
    ];

    const unlockedCount = achievements.filter(
      (achievement) => achievement.unlocked
    ).length;

    const simulatorProgress = Math.min(
      (simulatorCompleted / 5) * 100,
      100
    );

    const quizProgress = (bestScore / questions.length) * 100;

    const progressItems = [
      {
        title: "Safety Academy",
        description: "Complete all learning lessons.",
        value: completedLessons.length,
        total: lessons.length,
        percentage: lessonProgress,
        color: "#8b72e8",
      },
      {
        title: "Scam Simulator",
        description: "Investigate five practice messages.",
        value: Math.min(simulatorCompleted, 5),
        total: 5,
        percentage: simulatorProgress,
        color: "#5797ef",
      },
      {
        title: "Cyber Quiz",
        description: "Reach the maximum quiz score.",
        value: bestScore,
        total: questions.length,
        percentage: quizProgress,
        color: "#45b994",
      },
    ];

    return (
      <section className="content-section">
        <span className="eyebrow">YOUR JOURNEY</span>
        <h2>My progress</h2>
        <p className="page-description">
          Every activity brings you closer to becoming a smarter and safer
          digital citizen. Keep learning and unlock new achievements!
        </p>

        {/* OVERVIEW STATISTICS */}
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">SCENARIOS INVESTIGATED</span>
            <strong>{simulatorCompleted}</strong>
            <small>
              {simulatorCorrect} correct · {simulatorAccuracy}% accuracy
            </small>
          </div>

          <div className="stat-card">
            <span className="stat-label">BEST QUIZ SCORE</span>
            <strong>
              {bestScore}/{questions.length}
            </strong>
            <small>Your personal best</small>
          </div>

          <div className="stat-card">
            <span className="stat-label">LESSONS COMPLETED</span>
            <strong>
              {completedLessons.length}/{lessons.length}
            </strong>
            <small>Academy achievements</small>
          </div>
        </div>

        {/* LEARNING PROGRESS */}
        <div style={{ marginTop: "36px" }}>
          <span className="eyebrow">KEEP MOVING FORWARD</span>
          <h3 style={{ marginTop: "8px", marginBottom: "20px" }}>
            Your learning progress
          </h3>

          <div style={{ display: "grid", gap: "20px" }}>
            {progressItems.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: "20px",
                  border: "1px solid rgba(120, 130, 160, 0.18)",
                  borderRadius: "14px",
                  background: "rgba(120, 130, 160, 0.035)",
                }}
              >
                <div className="progress-heading">
                  <strong>{item.title}</strong>
                  <strong>
                    {item.value}/{item.total}
                  </strong>
                </div>

                <p style={{ margin: "7px 0 14px", fontSize: "13px" }}>
                  {item.description}
                </p>

                <div
                  className="progress-track"
                  style={{ height: "9px" }}
                >
                  <div
                    className="progress-fill"
                    style={{
                      width: `${item.percentage}%`,
                      background: item.color,
                    }}
                  ></div>
                </div>

                <small
                  style={{
                    display: "block",
                    marginTop: "9px",
                    textAlign: "right",
                  }}
                >
                  {Math.round(item.percentage)}% completed
                </small>
              </div>
            ))}
          </div>
        </div>

        {/* ACHIEVEMENTS */}
        <div style={{ marginTop: "42px" }}>
          <span className="eyebrow">REWARDS & MILESTONES</span>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginTop: "8px",
              marginBottom: "20px",
            }}
          >
            <h3 style={{ margin: 0 }}>Your achievements</h3>

            <span
              style={{
                padding: "8px 13px",
                borderRadius: "20px",
                background: "rgba(139, 114, 232, 0.12)",
                color: "#9279ec",
                fontSize: "13px",
                fontWeight: 700,
              }}
            >
              {unlockedCount}/{achievements.length} unlocked
            </span>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "15px",
            }}
          >
            {achievements.map((achievement) => (
              <article
                key={achievement.title}
                style={{
                  padding: "22px 17px",
                  borderRadius: "15px",
                  border: achievement.unlocked
                    ? "1px solid rgba(139, 114, 232, 0.35)"
                    : "1px solid rgba(120, 130, 160, 0.15)",
                  background: achievement.unlocked
                    ? "rgba(139, 114, 232, 0.07)"
                    : "rgba(120, 130, 160, 0.035)",
                  opacity: achievement.unlocked ? 1 : 0.62,
                }}
              >
                <div
                  style={{
                    fontSize: "32px",
                    marginBottom: "13px",
                    filter: achievement.unlocked
                      ? "none"
                      : "grayscale(1)",
                  }}
                >
                  {achievement.icon}
                </div>

                <strong style={{ display: "block", marginBottom: "7px" }}>
                  {achievement.title}
                </strong>

                <p
                  style={{
                    fontSize: "13px",
                    lineHeight: 1.6,
                    margin: "0 0 14px",
                  }}
                >
                  {achievement.description}
                </p>

                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    letterSpacing: "0.7px",
                    color: achievement.unlocked ? "#45b994" : "#999",
                  }}
                >
                  {achievement.unlocked ? "✓ UNLOCKED" : "🔒 LOCKED"}
                </span>
              </article>
            ))}
          </div>
        </div>

        {/* SIMULATOR ACCURACY */}
        <div style={{ marginTop: "36px" }}>
          <span className="eyebrow">YOUR PERFORMANCE</span>
          <h3 style={{ marginTop: "8px" }}>Scam detection accuracy</h3>

          <div className="academy-progress">
            <div className="progress-heading">
              <strong>Correct identifications</strong>
              <strong>{simulatorAccuracy}%</strong>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${simulatorAccuracy}%` }}
              />
            </div>

            <small>
              {simulatorCorrect} correct answers out of{" "}
              {simulatorCompleted} investigated messages.
            </small>
          </div>
        </div>

        <p className="disclaimer" style={{ marginTop: "30px" }}>
          Your achievements and learning progress are saved locally in
          this browser. They are not connected to a student account or
          online server.
        </p>
      </section>
    );
  }

  // ==========================================
  // CERTIFICATE OF COMPLETION
  // ==========================================

  const certificateQuizTarget = Math.ceil(questions.length * 0.8);
  const certificateUnlocked =
    completedLessons.length === lessons.length &&
    simulatorCompleted >= 5 &&
    bestScore >= certificateQuizTarget;

  function updateCertificateName(value) {
    setCertificateName(value);
    localStorage.setItem("safeclick-certificate-name", value);
  }

  function renderCertificate() {
    return (
      <section className="certificate-print-area content-section">
        <span className="eyebrow">LEARNING MILESTONE</span>
        <h2>SafeClick certificate</h2>
        <p className="page-description">
          Complete the learning activities to earn a certificate recognising
          your commitment to safer digital habits.
        </p>

        <div style={{ display: "grid", gap: "12px", maxWidth: "520px", margin: "22px 0" }}>
          <label htmlFor="certificate-name" style={{ fontWeight: 700, fontSize: "13px" }}>Name to appear on your certificate</label>
          <input id="certificate-name" value={certificateName} onChange={(event) => updateCertificateName(event.target.value)} placeholder="Enter your name" style={{ width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(120,130,160,.3)", background: "transparent", color: "inherit", font: "inherit" }} />
        </div>

        <div style={{ maxWidth: "820px", padding: "clamp(24px, 5vw, 54px)", margin: "28px auto", textAlign: "center", border: "3px double #9a83e8", borderRadius: "18px", background: "linear-gradient(135deg, rgba(139,114,232,.10), rgba(87,151,239,.07))", color: "inherit" }}>
          <div style={{ fontSize: "13px", letterSpacing: "4px", fontWeight: 800, color: "#9a83e8" }}>SAFECLICK · STUDENT SAFETY HUB</div>
          <div style={{ fontSize: "42px", margin: "18px 0 8px" }}>✧</div>
          <h2 style={{ fontSize: "clamp(27px, 5vw, 42px)", margin: "0 0 12px" }}>Certificate of Completion</h2>
          <p style={{ margin: "0 0 12px", opacity: .8 }}>This certificate is presented to</p>
          <div style={{ fontFamily: "Georgia, serif", fontSize: "clamp(25px, 4vw, 36px)", fontWeight: 700, color: "#9a83e8", borderBottom: "1px solid rgba(154,131,232,.6)", padding: "8px 0 14px", overflowWrap: "anywhere" }}>{certificateName.trim() || "Student"}</div>
          <p style={{ maxWidth: "560px", margin: "18px auto", lineHeight: 1.7 }}>for completing the SafeClick digital safety learning programme and demonstrating knowledge of phishing awareness, scam detection, and safer online behaviour.</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "30px", flexWrap: "wrap", marginTop: "30px", fontSize: "12px" }}>
            <span><strong>PROGRAMME</strong><br />SafeClick</span>
            <span><strong>ISSUED</strong><br />{new Date().toLocaleDateString()}</span>
            <span><strong>ACHIEVEMENT</strong><br />Digital Safety Learner</span>
          </div>
          <p style={{ fontSize: "10px", opacity: .65, marginTop: "28px" }}>Educational project certificate · Progress is stored locally in this browser.</p>
        </div>

        {certificateUnlocked ? (
          <div style={{ display: "flex", gap: "12px", alignItems: "center", flexWrap: "wrap" }}>
            <button onClick={() => window.print()} style={{ border: 0, borderRadius: "10px", padding: "12px 18px", background: "#8b72e8", color: "white", fontWeight: 800, cursor: "pointer" }}>Print / Save as PDF</button>
            <span style={{ fontSize: "13px", color: "#45b994" }}>✓ All completion requirements met</span>
          </div>
        ) : (
          <div style={{ padding: "18px", borderRadius: "12px", border: "1px solid rgba(120,130,160,.2)", background: "rgba(120,130,160,.05)" }}>
            <strong>Complete these requirements to unlock your certificate:</strong>
            <ul style={{ lineHeight: 1.9, marginBottom: 0 }}>
              <li>{completedLessons.length === lessons.length ? "✓" : "○"} Complete all {lessons.length} Safety Academy lessons ({completedLessons.length}/{lessons.length}).</li>
              <li>{simulatorCompleted >= 5 ? "✓" : "○"} Investigate at least 5 simulator messages ({Math.min(simulatorCompleted, 5)}/5).</li>
              <li>{bestScore >= certificateQuizTarget ? "✓" : "○"} Score at least {certificateQuizTarget}/{questions.length} in the Cyber Quiz (best: {bestScore}/{questions.length}).</li>
            </ul>
          </div>
        )}
      </section>
    );
  }

  // ==========================================
  // INCIDENT RESPONSE GUIDE
  // ==========================================

  const incidentOptions = [
    {
      id: "clicked",
      title: "I clicked a suspicious link, but entered nothing",
      subtitle: "You opened a page or downloaded something by accident.",
      urgency: "Act promptly",
      steps: [
        "Close the suspicious page. Do not click its buttons, allow notifications, or enter any information.",
        "If a file downloaded, do not open it. Delete it and empty the downloads folder if you are sure it is suspicious.",
        "Update your browser and device. Run a scan with your trusted, built-in or reputable security software.",
        "If you installed an app or browser extension, remove it and review the permissions you granted.",
        "If you notice unusual account activity, move to the password or account-compromise steps as well.",
      ],
      remember: "Opening a link does not automatically mean your accounts are compromised. Do not panic, but do not interact with the page further.",
    },
    {
      id: "password",
      title: "I entered my password or login details",
      subtitle: "A website or message may have captured your credentials.",
      urgency: "Secure the account now",
      steps: [
        "Using the official app or a website address you type yourself, change that password immediately. Do not use the link from the message.",
        "If you reused that password elsewhere, change it on every affected account, starting with your email account.",
        "Sign out of other sessions or devices in the account's security settings, if that option is available.",
        "Turn on multi-factor authentication (MFA), preferably with an authenticator app or passkey.",
        "Check recovery email addresses, phone numbers, forwarding rules, and recent sign-in activity for changes you did not make.",
      ],
      remember: "If you can no longer sign in, use the service's official account-recovery process and contact its support team.",
    },
    {
      id: "otp",
      title: "I shared a one-time password (OTP) or verification code",
      subtitle: "Someone may be able to approve a login, payment, or account change.",
      urgency: "Contact the service immediately",
      steps: [
        "Contact the bank or service immediately using its official app, the number on your bank card, or its verified website.",
        "If it relates to banking or a payment, ask the bank to block suspicious transactions and secure the card or account.",
        "Change the account password through the official service and review active sessions and recent activity.",
        "If your mobile number or SIM suddenly stops working, contact your mobile operator through its official channel.",
        "Do not share any further codes, even with someone claiming to be support staff.",
      ],
      remember: "A legitimate support agent should not ask you to read out a one-time code to prove your identity.",
    },
    {
      id: "money",
      title: "I sent money or entered my card details",
      subtitle: "A payment, transfer, or card detail may be at risk.",
      urgency: "Contact your bank or payment provider immediately",
      steps: [
        "Call your bank or payment provider using the official number or app. Explain that the payment may be fraudulent.",
        "Ask whether the transaction can be stopped, recalled, disputed, or whether your card should be frozen or replaced.",
        "If you entered card details, ask the bank to secure the card and monitor or block unauthorised transactions.",
        "Save receipts, transaction IDs, messages, usernames, phone numbers, and screenshots. Do not delete the evidence.",
        "Report the incident to the relevant platform and local law-enforcement or cybercrime reporting channel.",
      ],
      remember: "Act quickly. Recovery is not guaranteed, and anyone promising to recover your money for an upfront fee may be running a second scam.",
    },
    {
      id: "identity",
      title: "I shared my passport, ID, or other personal documents",
      subtitle: "Your identity information could be misused.",
      urgency: "Protect your identity",
      steps: [
        "Stop communicating with the sender. Do not send more documents, selfies, signatures, or verification codes.",
        "Contact the organisation that issued the document and ask whether there are protective steps or alerts available.",
        "Inform your bank if the documents included financial information or could be used to impersonate you.",
        "Watch for unfamiliar account applications, messages, loans, SIM changes, or other activity using your identity.",
        "Keep copies of the messages and report the incident to the relevant platform and local authorities.",
      ],
      remember: "Do not post the documents publicly when asking for help. Share them only through verified official channels when necessary.",
    },
  ];

  function renderIncidentResponse() {
    const selected = incidentOptions.find((item) => item.id === selectedIncident);

    return (
      <section className="page-section">
        <span className="eyebrow">REAL-WORLD SAFETY · QUICK RESPONSE</span>
        <h1 style={{ marginBottom: "10px" }}>If something happened</h1>
        <p style={{ maxWidth: "720px", lineHeight: 1.7, color: "var(--muted, #9ba6bd)" }}>
          Made a mistake or think you may have been scammed? Take a breath. Choose what happened to see practical steps you can take next.
        </p>

        <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "16px 18px", margin: "22px 0", borderRadius: "14px", background: "rgba(235, 171, 74, 0.10)", border: "1px solid rgba(235, 171, 74, 0.28)" }}>
          <span style={{ fontSize: "20px" }}>ⓘ</span>
          <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.65 }}><strong>Important:</strong> This guide provides general educational steps. If money, banking access, or immediate personal safety is at risk, contact the relevant official institution or emergency service directly.</p>
        </div>

        {!selected ? (
          <>
            <h3 style={{ margin: "26px 0 15px" }}>What happened?</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))", gap: "14px" }}>
              {incidentOptions.map((item, index) => (
                <button key={item.id} onClick={() => setSelectedIncident(item.id)} style={{ textAlign: "left", padding: "20px", minHeight: "145px", borderRadius: "15px", border: "1px solid rgba(139, 114, 232, 0.24)", background: "rgba(139, 114, 232, 0.055)", color: "inherit", cursor: "pointer" }}>
                  <span style={{ display: "block", color: "#9b86f2", fontSize: "12px", fontWeight: 800, letterSpacing: "1px", marginBottom: "12px" }}>0{index + 1} · SELECT</span>
                  <strong style={{ display: "block", lineHeight: 1.45, marginBottom: "8px" }}>{item.title}</strong>
                  <span style={{ display: "block", fontSize: "13px", lineHeight: 1.5, opacity: 0.72 }}>{item.subtitle}</span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div style={{ marginTop: "25px", padding: "clamp(18px, 4vw, 30px)", borderRadius: "18px", border: "1px solid rgba(139, 114, 232, 0.28)", background: "rgba(139, 114, 232, 0.045)" }}>
            <button onClick={() => setSelectedIncident(null)} style={{ border: 0, background: "transparent", color: "#a18cf5", cursor: "pointer", padding: 0, marginBottom: "20px", fontWeight: 700 }}>← Choose a different situation</button>
            <span className="eyebrow">YOUR NEXT STEPS</span>
            <h2 style={{ margin: "8px 0 12px", lineHeight: 1.35 }}>{selected.title}</h2>
            <p style={{ margin: "0 0 18px", lineHeight: 1.6, opacity: 0.75 }}>{selected.subtitle}</p>
            <div style={{ display: "inline-block", padding: "8px 12px", borderRadius: "20px", background: "rgba(235, 171, 74, 0.12)", color: "#e8b45e", fontSize: "12px", fontWeight: 800, marginBottom: "20px" }}>{selected.urgency}</div>
            <ol style={{ paddingLeft: "22px", margin: 0 }}>
              {selected.steps.map((step, index) => (
                <li key={index} style={{ paddingLeft: "7px", marginBottom: "15px", lineHeight: 1.7 }}><strong style={{ color: "#a18cf5", marginRight: "7px" }}>{index + 1}.</strong>{step}</li>
              ))}
            </ol>
            <div style={{ marginTop: "22px", padding: "16px", borderRadius: "12px", background: "rgba(69, 185, 148, 0.09)", border: "1px solid rgba(69, 185, 148, 0.22)" }}>
              <strong style={{ display: "block", marginBottom: "6px", color: "#55c49e" }}>Keep in mind</strong>
              <p style={{ margin: 0, fontSize: "13px", lineHeight: 1.65 }}>{selected.remember}</p>
            </div>
          </div>
        )}
      </section>
    );
  }

  // ==========================================
  // SCAM REPORT BUILDER
  // ==========================================

  function buildScamReport() {
    return [
      "SAFECLICK — SUSPICIOUS MESSAGE REPORT",
      "",
      `Platform or channel: ${reportPlatform}`,
      `Sender or account name: ${reportSender.trim() || "Not provided"}`,
      `Date received: ${reportDate || "Not provided"}`,
      "",
      "What happened:",
      reportSummary.trim() || "No description provided.",
      "",
      "Available evidence:",
      reportEvidence.trim() || "No evidence details provided.",
      "",
      "Note: This is a draft for the user to review and submit through an official reporting channel. It has not been sent by SafeClick."
    ].join("\n");
  }

  async function copyScamReport() {
    try {
      await navigator.clipboard.writeText(buildScamReport());
      setReportCopyStatus("Report copied. You can paste it into an official reporting form.");
    } catch (error) {
      setReportCopyStatus("Copy was unavailable. Select and copy the report text manually.");
    }
  }

  function renderScamReportBuilder() {
    const fieldStyle = { width: "100%", boxSizing: "border-box", padding: "12px 14px", borderRadius: "10px", border: "1px solid rgba(139, 114, 232, 0.28)", background: "rgba(255,255,255,0.035)", color: "inherit", font: "inherit", marginTop: "7px" };
    const labelStyle = { display: "block", fontSize: "13px", fontWeight: 700, marginBottom: "17px" };
    return (
      <section className="page-section">
        <span className="eyebrow">DOCUMENT · ORGANISE · REPORT</span>
        <h1 style={{ marginBottom: "10px" }}>Scam report builder</h1>
        <p style={{ maxWidth: "720px", lineHeight: 1.7, color: "var(--muted, #9ba6bd)" }}>
          Organise the details of a suspicious message into a clear report. SafeClick creates a draft for you to copy; it does not submit anything or contact an organisation.
        </p>
        <div style={{ margin: "20px 0", padding: "15px 17px", borderRadius: "12px", background: "rgba(235, 171, 74, 0.09)", border: "1px solid rgba(235, 171, 74, 0.25)", fontSize: "13px", lineHeight: 1.65 }}>
          <strong>Privacy reminder:</strong> Never include passwords, one-time codes, full card numbers, PINs, or private identity numbers in this report. Keep original evidence somewhere safe.
        </div>
        <div style={{ maxWidth: "760px", padding: "clamp(18px, 4vw, 28px)", borderRadius: "17px", border: "1px solid rgba(139, 114, 232, 0.23)", background: "rgba(139, 114, 232, 0.045)" }}>
          <label style={labelStyle}>Where did you receive it?
            <select value={reportPlatform} onChange={(event) => { setReportPlatform(event.target.value); setReportGenerated(false); }} style={fieldStyle}>
              <option>Email</option><option>SMS / text message</option><option>WhatsApp or messaging app</option><option>Social media</option><option>Website</option><option>Phone call</option><option>Other</option>
            </select>
          </label>
          <label style={labelStyle}>Sender, phone number, email, or account name (if safe to record)
            <input value={reportSender} onChange={(event) => { setReportSender(event.target.value); setReportGenerated(false); }} placeholder="Example: unknown.sender@example.com" style={fieldStyle} />
          </label>
          <label style={labelStyle}>Date received (optional)
            <input type="date" value={reportDate} onChange={(event) => { setReportDate(event.target.value); setReportGenerated(false); }} style={fieldStyle} />
          </label>
          <label style={labelStyle}>What happened?
            <textarea value={reportSummary} onChange={(event) => { setReportSummary(event.target.value); setReportGenerated(false); }} rows={4} placeholder="Describe what the message said, what it asked you to do, and whether you interacted with it. Do not include secrets." style={{ ...fieldStyle, resize: "vertical" }} />
          </label>
          <label style={labelStyle}>Evidence you have (optional)
            <textarea value={reportEvidence} onChange={(event) => { setReportEvidence(event.target.value); setReportGenerated(false); }} rows={3} placeholder="For example: screenshot saved, message link preserved, transaction reference (avoid full card/account numbers)." style={{ ...fieldStyle, resize: "vertical" }} />
          </label>
          <button onClick={() => { setReportGenerated(true); setReportCopyStatus(""); }} style={{ border: 0, borderRadius: "10px", padding: "12px 18px", background: "#8067df", color: "white", fontWeight: 800, cursor: "pointer" }}>Create report draft</button>
        </div>
        {reportGenerated && (
          <div style={{ maxWidth: "760px", marginTop: "22px", padding: "20px", borderRadius: "15px", border: "1px solid rgba(69, 185, 148, 0.25)", background: "rgba(69, 185, 148, 0.055)" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", marginBottom: "12px" }}>
              <h3 style={{ margin: 0 }}>Your report draft</h3>
              <button onClick={copyScamReport} style={{ border: 0, borderRadius: "9px", padding: "10px 14px", background: "rgba(69, 185, 148, 0.16)", color: "#62d0aa", fontWeight: 800, cursor: "pointer" }}>Copy report</button>
            </div>
            <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", font: "inherit", fontSize: "13px", lineHeight: 1.7, margin: 0 }}>{buildScamReport()}</pre>
            {reportCopyStatus && <p role="status" style={{ margin: "14px 0 0", color: "#62d0aa", fontSize: "13px" }}>{reportCopyStatus}</p>}
            <p style={{ margin: "14px 0 0", fontSize: "12px", opacity: 0.7 }}>Review the details before sharing. Submit it yourself through the platform’s official report function or an appropriate official authority.</p>
          </div>
        )}
      </section>
    );
  }

  // ==========================================
  // DAILY CHALLENGE PAGE
  // ==========================================


  function submitDailyAnswer(index) {
    if (dailyAnswer !== null) return;
    setDailyAnswer(index);
    localStorage.setItem("safeclick-daily-challenge", JSON.stringify({ date: todayKey, answer: index }));
  }

  function renderDailyChallenge() {
    const answered = dailyAnswer !== null;
    const isCorrect = answered && dailyAnswer === todaysChallenge.correct;
    return (
      <section className="content-section">
        <div className="section-heading">
          <div><span className="eyebrow">ONE MINUTE · ONE SAFER HABIT</span><h2>Daily safety challenge</h2></div>
          <span className="date-label">{new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</span>
        </div>
        <div style={{ maxWidth: "820px", padding: "26px", borderRadius: "18px", border: "1px solid rgba(139,114,232,.28)", background: "linear-gradient(135deg, rgba(72,91,160,.13), rgba(139,114,232,.09))" }}>
          <span className="eyebrow">{todaysChallenge.category}</span>
          <h2 style={{ margin: "10px 0", fontSize: "clamp(22px, 3vw, 30px)" }}>{todaysChallenge.title}</h2>
          <p style={{ lineHeight: 1.75, opacity: .88 }}>{todaysChallenge.message}</p>
          <h3 style={{ marginTop: "24px" }}>What is the safest response?</h3>
          <div style={{ display: "grid", gap: "10px", marginTop: "14px" }}>
            {todaysChallenge.options.map((option, index) => (
              <button key={index} onClick={() => submitDailyAnswer(index)} disabled={answered} style={{ textAlign: "left", padding: "15px 17px", borderRadius: "12px", border: answered && index === todaysChallenge.correct ? "1px solid #45b994" : answered && index === dailyAnswer ? "1px solid #e49b55" : "1px solid rgba(140,150,180,.25)", background: answered && index === todaysChallenge.correct ? "rgba(69,185,148,.12)" : answered && index === dailyAnswer ? "rgba(228,155,85,.12)" : "rgba(120,130,160,.06)", color: "inherit", cursor: answered ? "default" : "pointer", font: "inherit", lineHeight: 1.55 }}>
                <strong style={{ marginRight: "10px" }}>{String.fromCharCode(65 + index)}.</strong>{option}
                {answered && index === todaysChallenge.correct && <span style={{ float: "right" }}>✓</span>}
              </button>
            ))}
          </div>
          {answered && (
            <div role="status" style={{ marginTop: "20px", padding: "18px", borderRadius: "12px", background: isCorrect ? "rgba(69,185,148,.12)" : "rgba(228,155,85,.12)", border: `1px solid ${isCorrect ? "rgba(69,185,148,.35)" : "rgba(228,155,85,.35)"}` }}>
              <strong>{isCorrect ? "Well done — that's the safest choice!" : "Good practice. Here's the safest response."}</strong>
              <p style={{ lineHeight: 1.65, margin: "9px 0" }}>{todaysChallenge.explanation}</p>
              <p style={{ margin: 0 }}><strong>Remember:</strong> {todaysChallenge.takeaway}</p>
              <small style={{ display: "block", marginTop: "12px", opacity: .7 }}>Your answer is saved in this browser for today. A new challenge appears tomorrow.</small>
            </div>
          )}
          {!answered && <p style={{ fontSize: "12px", opacity: .65, marginTop: "18px" }}>Choose one answer. You can try again with a new challenge tomorrow.</p>}
        </div>
      </section>
    );
  }

  // ==========================================
  // POINTS & REWARDS
  // ==========================================

  function renderPoints() {
    const level = totalPoints >= 600 ? "Digital Safety Champion" : totalPoints >= 350 ? "Security Guardian" : totalPoints >= 150 ? "Careful Clicker" : "Safety Beginner";
    const nextMilestone = totalPoints < 150 ? 150 : totalPoints < 350 ? 350 : totalPoints < 600 ? 600 : 1000;
    const progressToNext = Math.min(100, Math.round((totalPoints / nextMilestone) * 100));
    const rows = [
      { label: "Safety Academy", detail: `${completedLessons.length} of ${lessons.length} lessons completed`, points: pointsBreakdown.lessons },
      { label: "Scam Simulator", detail: `${simulatorCompleted} messages investigated`, points: pointsBreakdown.simulator },
      { label: "Cyber Quiz", detail: `Personal best: ${bestScore} of ${questions.length}`, points: pointsBreakdown.quiz },
      { label: "Daily Challenge", detail: dailyChallengePoints ? "Today's challenge answered correctly" : "Answer today's challenge correctly to earn points", points: pointsBreakdown.daily },
    ];

    return (
      <section className="content-section">
        <span className="eyebrow">LEARN · PRACTISE · EARN</span>
        <h2>Points & rewards</h2>
        <p className="page-description">Earn points as you build safer digital habits. Your score is saved in this browser and reflects your SafeClick learning progress.</p>
        <div style={{ maxWidth: "820px", padding: "26px", borderRadius: "18px", border: "1px solid rgba(139,114,232,.3)", background: "linear-gradient(135deg, rgba(72,91,160,.16), rgba(139,114,232,.1))" }}>
          <span className="eyebrow">YOUR TOTAL</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: "10px", flexWrap: "wrap", margin: "8px 0" }}>
            <strong style={{ fontSize: "clamp(42px, 8vw, 64px)", lineHeight: 1.1 }}>{totalPoints.toLocaleString()}</strong>
            <span style={{ opacity: .75 }}>points</span>
          </div>
          <h3 style={{ margin: "8px 0 14px" }}>{level}</h3>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${progressToNext}%` }} /></div>
          <small style={{ display: "block", marginTop: "9px", opacity: .72 }}>{totalPoints >= 600 ? "You've reached the current champion milestone. Keep learning to grow your score." : `${Math.max(0, nextMilestone - totalPoints)} points to the next milestone (${nextMilestone}).`}</small>
        </div>
        <div style={{ maxWidth: "820px", marginTop: "22px", display: "grid", gap: "12px" }}>
          <h3 style={{ margin: "4px 0" }}>Your points breakdown</h3>
          {rows.map((row) => (
            <div key={row.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap", padding: "16px 18px", borderRadius: "12px", border: "1px solid rgba(140,150,180,.2)", background: "rgba(120,130,160,.045)" }}>
              <div><strong>{row.label}</strong><small style={{ display: "block", marginTop: "5px", opacity: .68 }}>{row.detail}</small></div>
              <strong style={{ whiteSpace: "nowrap" }}>+{row.points} pts</strong>
            </div>
          ))}
        </div>
        <div style={{ maxWidth: "820px", marginTop: "20px", padding: "16px 18px", borderRadius: "12px", background: "rgba(120,130,160,.07)", fontSize: "13px", lineHeight: 1.7 }}>
          <strong>About the leaderboard</strong>
          <p style={{ margin: "6px 0 0", opacity: .8 }}>This version shows your personal score only. It does not compare students or publish rankings. A real shared leaderboard would require user accounts, a secure database and anti-cheating controls.</p>
        </div>
      </section>
    );
  }

  // ==========================================
  // PAGE TITLES
  // ==========================================

  const pageTitles = {
    dashboard: "Dashboard",
    daily: "Daily safety challenge",
    simulator: "Scam simulator",
    response: "If something happened",
    report: "Scam report builder",
    quiz: "Cyber quiz",
    academy: "Safety academy",
    progress: "My progress",
    points: "Points & rewards",
    certificate: "Certificate",
  };

  // ==========================================
  // MAIN APPLICATION LAYOUT
  // ==========================================

  return (
    <>
    <style>{`@media print { body { background: white !important; color: #172033 !important; } .app-shell.certificate-mode { display: block !important; min-height: 0 !important; } .app-shell.certificate-mode .sidebar, .app-shell.certificate-mode .topbar, .app-shell.certificate-mode .footer { display: none !important; } .app-shell.certificate-mode .main-area { display: block !important; width: 100% !important; margin: 0 !important; } .app-shell.certificate-mode .page-content { padding: 0 !important; } .app-shell.certificate-mode .page-content > :not(.certificate-print-area) { display: none !important; } .certificate-print-area { display: block !important; padding: 0 !important; } .certificate-print-area > :not(div) { display: none !important; } .certificate-print-area > div:nth-of-type(2) { display: block !important; max-width: none !important; margin: 0 !important; min-height: 90vh; } }
@media (max-width: 760px) {
  .app-shell { display: block !important; width: 100% !important; min-width: 0 !important; }
  .app-shell .sidebar {
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    bottom: 0 !important;
    width: min(300px, 86vw) !important;
    max-width: 86vw !important;
    height: 100dvh !important;
    overflow-y: auto !important;
    z-index: 1001 !important;
    transform: translateX(-105%) !important;
    transition: transform .25s ease !important;
    box-shadow: 18px 0 45px rgba(0,0,0,.25) !important;
  }
  .app-shell .sidebar.mobile-open { transform: translateX(0) !important; }
  .app-shell .navigation {
    display: flex !important;
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 7px !important;
  }
  .app-shell .navigation .nav-item {
    display: flex !important;
    width: 100% !important;
    min-height: 46px !important;
    text-align: left !important;
  }
  .app-shell .main-area {
    width: 100% !important;
    min-width: 0 !important;
    margin: 0 !important;
  }
  .app-shell .topbar {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    gap: 10px !important;
    padding: 12px 14px !important;
    min-height: 64px !important;
  }
  .app-shell .topbar > div:first-child {
    display: flex !important;
    align-items: center !important;
    gap: 9px !important;
    min-width: 0 !important;
  }
  .app-shell .topbar > div:first-child strong {
    overflow-wrap: anywhere !important;
  }
  .app-shell .topbar-right { gap: 8px !important; }
  .app-shell .secure-status { display: none !important; }
  .app-shell .page-content {
    width: 100% !important;
    min-width: 0 !important;
    padding: 18px 14px 28px !important;
    box-sizing: border-box !important;
  }
  .app-shell .mobile-menu-button {
    display: inline-flex !important;
    flex: 0 0 40px !important;
    width: 40px !important;
    height: 40px !important;
    align-items: center !important;
    justify-content: center !important;
    border: 1px solid rgba(120,140,180,.25) !important;
    border-radius: 11px !important;
    background: rgba(255,255,255,.88) !important;
    color: #172033 !important;
    font-size: 23px !important;
    line-height: 1 !important;
    cursor: pointer !important;
  }
  .app-shell .mobile-menu-backdrop {
    position: fixed !important;
    inset: 0 !important;
    z-index: 1000 !important;
    border: 0 !important;
    background: rgba(5,12,25,.55) !important;
    cursor: pointer !important;
  }
}
@media (min-width: 761px) {
  .app-shell .mobile-menu-button,
  .app-shell .mobile-menu-backdrop { display: none !important; }
}`}</style>
    <div
  className={`app-shell ${page === "certificate" ? "certificate-mode" : ""}`}
  data-theme={theme}
  >
      <aside className={`sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <strong>
              SafeClick<span>.</span>
            </strong>
            <small>STUDENT SAFETY HUB</small>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${
                page === item.id ? "active" : ""
              }`}
              onClick={() => { setPage(item.id); setMobileMenuOpen(false); }}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
              {page === item.id && (
                <span className="nav-indicator"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span>✦ SAFETY TIP</span>
            <p>Pause. Check the sender. Think before you click.</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">S</div>
            <div>
              <strong>Student</strong>
              <small>Learning account</small>
            </div>
          </div>
        </div>
      </aside>

      {mobileMenuOpen && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <div>
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              ☰
            </button>
            <span className="breadcrumb">SafeClick /</span>
            <strong>
              {activeLesson !== null && page === "academy"
                ? selectedLesson.title
                : pageTitles[page]}
            </strong>
          </div>

          <div className="topbar-right">
            <span className="secure-status">
              <button
  className="theme-toggle"
  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
  aria-label="Toggle theme"
>
  {theme === "light" ? "🌙 Dark mode" : "☀️ Light mode"}
</button>
              <span></span> Learning mode active
            </span>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="page-content">
          {page === "dashboard" && renderDashboard()}
          {page === "daily" && renderDailyChallenge()}
          {page === "simulator" && renderSimulator()}
          {page === "response" && renderIncidentResponse()}
          {page === "report" && renderScamReportBuilder()}
          {page === "quiz" && renderQuiz()}
          {page === "academy" && renderAcademy()}
          {page === "progress" && renderProgress()}
          {page === "points" && renderPoints()}
          {page === "certificate" && renderCertificate()}

          <footer className="footer">
            SafeClick · A student-focused digital safety learning project.
          </footer>
        </div>
      </main>
    </div>
    </>
  );
}

export default App;
