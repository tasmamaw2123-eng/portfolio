export const name = "Tigst Asmamaw";
export const email = "tasmamaw2123@gmail.com";
export const phone = "0907827199";
export const github = "https://github.com/tasmamaw2123-eng";
export const telegram = "https://t.me/tgtgt_1616";
export const telegramSecondary = "https://t.me/tg_tg21";
export const tiktok = "https://www.tiktok.com/@tt_tg16";
export const youtube = "";
export const whatsapp = "https://wa.me/251907827199";
export const university = "Mekdela Amba University";
export const education = "Fourth-year Software Engineering student";
export const expectedGraduation = "2028";
export const languages = ["Amharic — Basic", "English — Very limited"];

export const portraitImages = {
  hero: "/images/tigst-avatar.png",
  about: "/images/tigst-avatar.png",
  cv: "/images/tigst-avatar.png",
  monochrome: "/images/tigst-avatar.png",
};

export const skills = [
  ["Languages", "Java", "JavaScript", "PHP", "Python (basic)", "HTML5", "CSS3"],
  ["Frameworks & web", "React", "Laravel (learning)", "Vite"],
  ["Mobile development", "Android", "Java", "XML"],
  ["Databases & backend", "MySQL", "XAMPP", "JDBC", "REST API fundamentals"],
  ["Developer tools", "Git & GitHub", "VS Code", "NetBeans", "Android Studio"],
  ["Quality & security", "Software testing fundamentals", "Web security fundamentals"],
];

export const projects = [
  {
    id: "voting", name: "Online Department Voting Management System", category: "Advanced Java",
    subtitle: "A transparent digital voting workflow for a department.",
    description: "An Advanced Java project designed to support student authentication, candidate selection, one-person-one-vote rules, vote recording, and result presentation. The current implementation uses Java Swing and a MySQL database.",
    image: "/images/online-voting-system.svg", stack: ["Java", "Java Swing", "MySQL", "XAMPP"],
    features: ["Student and administrator login", "Candidate and voting management", "One-person-one-vote workflow", "Vote recording and result display"],
    repo: "https://github.com/tasmamaw2123-eng/tigst", featured: true, status: "Completed",
  },
  {
    id: "findit", name: "Find It System", category: "Web Application",
    subtitle: "A campus-focused platform for reporting and finding lost items.",
    description: "A university community platform concept for posting lost and found items, sharing item details, and helping students reconnect with belongings. The project is presented as a completed portfolio project.",
    image: "/images/find-it-system.svg", stack: ["Web Development", "React", "JavaScript", "UI/UX"],
    features: ["Post lost-item reports", "Share found-item information", "Browse item listings", "Help connect owners with found belongings"],
    repo: "", featured: true, status: "Completed",
  },
  {
    id: "budget", name: "Personal Budget Tracker", category: "Android Application",
    subtitle: "Track income, expenses, and personal spending.",
    description: "An Android personal finance application project focused on recording income and expenses, organizing transactions, and reviewing balances and spending summaries. The completed application supports recording income and expenses, organizing transactions, and reviewing balances and spending summaries.",
    image: "/images/personal-budget-tracker.svg", stack: ["Android", "Java", "XML", "SQLite / Database design"],
    features: ["Add income and expense records", "Categorize transactions", "View balance and budget summary", "Review spending history"],
    repo: "", featured: true, status: "Completed",
  },
  {
    id: "disease", name: "AI Disease Prediction System", category: "Artificial Intelligence",
    subtitle: "Explore AI-assisted health risk prediction from input data.",
    description: "A completed educational AI prototype that explores how a trained model analyzes user-provided symptoms or health-related features and returns an estimated prediction. It is an educational prototype, not a medical diagnosis tool.",
    image: "/images/ai-disease-prediction.svg", stack: ["Python", "Machine Learning", "Data preprocessing", "Model evaluation"],
    features: ["Prepare and clean input data", "Train and evaluate a prediction model", "Display model output with clear limitations", "Emphasize that predictions do not replace clinicians"],
    repo: "", featured: true, status: "Completed",
  },
  {
    id: "loan", name: "Loan Approval Prediction", category: "Machine Learning",
    subtitle: "Use applicant data to explore data-driven loan decisions.",
    description: "A completed machine learning prototype that predicts loan approval outcomes from applicant and financial features. The project focuses on data preparation, model training, evaluation, and explaining that automated predictions require fairness checks and human review.",
    image: "/images/loan-approval-ml.svg", stack: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    features: ["Preprocess applicant data", "Train and compare classification models", "Evaluate accuracy and class-specific metrics", "Review fairness and model limitations"],
    repo: "", featured: true, status: "Completed",
  },
];

export type Project = (typeof projects)[number];

export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${title} — ${name}` }, { name: "description", content: description },
    { property: "og:title", content: `${title} — ${name}` },
    { property: "og:description", content: description }, { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}
