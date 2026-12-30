/* Everything the site says about Omar's work. Edit here, not in the components. */

export const EMAIL = "shaikhomar264@gmail.com";
export const GITHUB = "https://github.com/OS264";
export const LINKEDIN = "https://www.linkedin.com/in/omar-s-070690284";

export type Role = {
  title: string;
  place: string;
  /** For example "2026 to now". Leave out if you would rather not say. */
  when?: string;
  kind?: "Job" | "Internship";
  /** One or two sentences: what you built and what changed because of it. */
  summary?: string;
};

/** Jobs and internships, newest first */
export const EXPERIENCE: Role[] = [
  {
    title: "AI LLM Developer Intern",
    place: "HCLTech",
    kind: "Internship",
    summary: "Gained hands-on experience developing AI applications powered by large language models, including building RAG pipelines that ground answers in source documents.",
  },
];

/** Newest first */
export const EDUCATION: Role[] = [
  {
    title: "B.Tech CSE",
    place: "MIT ADT University",
    summary: "Published two papers and submitted a third, on disease prediction, intelligent healthcare and solar-powered charging.",
  },
  {
    title: "Diploma in Computer Technology",
    place: "AITRC",
    summary: "Built a foundation in programming, databases, computer networks, operating systems and software development.",
  },
];

export const PAPERS = [
  {
    title: "Enhancing the Accuracy and Prediction of Disease using Ensemble Learning Method",
    abstract:
      "Uses Naïve Bayes, Decision Tree and Random Forest for disease prediction. Patient data goes through preprocessing, feature selection and model training, and the models are evaluated on accuracy, precision, recall and F1-score to support early diagnosis.",
    journal: "International Journal of Novel Research and Development",
    year: "2025",
    url: "https://ijnrd.org/papers/IJNRD2504485.pdf",
  },
  {
    title: "Review on Solar-Powered IoT Enabled EV Charging Station",
    abstract:
      "A solar-powered EV charging station that uses IoT and Arduino to monitor and store energy. LDR sensors track sunlight, batteries store the energy and readings are sent to the cloud.",
    journal: "International Journal of Advanced Research in Science, Communication and Technology",
    year: "2023",
    url: "https://www.ijarsct.co.in/Paper8656.pdf",
  },
  {
    title: "Design and Development of an Intelligent Healthcare System for Patient-Centered Services",
    abstract:
      "Explores how AI can improve healthcare delivery beyond diagnosis, giving patients broader support through intelligent applications.",
    journal: "International Journal For Multidisciplinary Research",
    year: "2026",
    url: null,
  },
];

export const AZURE_CERT = {
  title: "Azure AI Apps and Agents Developer Associate",
  issuer: "Microsoft Certified",
  url: "https://learn.microsoft.com/api/credentials/share/en-gb/OmarShaikh-7998/47117675FD4A3F6C?sharingId=235DEAABB0AB4B0E",
};

export const CERTIFICATIONS = [
  { title: "IBM RAG and Agentic AI", issuer: "IBM" },
  { title: "AI Agent Developer", issuer: "Vanderbilt University" },
  { title: "Building AI Agents and Agentic Workflows", issuer: "IBM" },
  { title: "Meta Full Stack Developer", issuer: "Meta" },
  { title: "Microsoft Front-End Developer", issuer: "Microsoft" },
  { title: "Generative AI in Software Engineering", issuer: "Simplilearn" },
];

export const SKILLS = [
  { title: "AI", skills: ["Multimodal LLMs", "Agentic AI", "RAG systems", "OpenAI", "RAGAS", "DeepEval", "Computer vision", "NLP", "Scikit-learn", "TensorFlow / PyTorch"] },
  { title: "Backend", skills: ["Python", "FastAPI", "Flask", "gRPC", "RabbitMQ", "SQLAlchemy", "PostgreSQL", "Java", "Go", "Rust", "C++"] },
  { title: "Frontend", skills: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML / CSS"] },
  { title: "Data and infrastructure", skills: ["Pandas and NumPy", "Feature engineering", "Docker", "Git", "Linux / Bash", "Vercel"] },
];

/** Only skills named in each project's own README, description or paper */
export const SKILL_LENSES = [
  { title: "HealthCare AI", skills: ["Python", "FastAPI", "React", "TypeScript", "Tailwind CSS", "Docker", "Multimodal LLMs", "Scikit-learn", "Pandas and NumPy"] },
  { title: "Open-source tools", skills: ["Python", "Go", "Rust", "PostgreSQL", "Linux / Bash"] },
];
