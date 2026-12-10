import "./styles/Career.css";

type Experience = {
  role: string;
  company: string;
  period: string;
  points: string[];
  current?: boolean;
};

const experience: Experience[] = [
  {
    role: "AI/ML Intern",
    company: "Comsi Code",
    period: "2024",
    points: [
      "Worked on ML workflows: data preprocessing, model development, and evaluation",
      "Built predictive models and applied AI/ML techniques to real-world problems",
    ],
  },
  {
    role: "ML Core Team Member",
    company: "UMT GoDoc",
    period: "2025",
    points: [
      "Contributed to machine learning initiatives and collaborative projects",
      "Supported technical workshops and student learning in practical ML experimentation",
    ],
  },
  {
    role: "AI/ML Fellow",
    company: "ACM UET × Devsinc",
    period: "2025",
    points: [
      "Built supervised ML models for healthcare predictive analytics",
      "Reached 90% accuracy on a clinical body-fat prediction dataset",
      "Explored model deployment using Flask and Streamlit",
    ],
  },
  {
    role: "Junior AI/ML Engineer",
    company: "Sunsprinkle",
    period: "Nov 2025 – Oct 2026",
    points: [
      "Built production-ready AI/ML solutions with FastAPI backends",
      "Integrated LLMs, RAG pipelines, embeddings, and vector databases",
      "Improved RAG accuracy by 10%",
      "Cut response latency by ~30% via optimized retrieval and reranking",
    ],
  },
  {
    role: "Freelance AI/ML Engineer",
    company: "Self-Employed",
    period: "Nov 2026 – Present",
    current: true,
    points: [
      "Building end-to-end AI solutions for independent clients",
      "Specializing in Generative AI, LLM applications, RAG systems, and AI agents",
      "Python backend development and intelligent automation",
    ],
  },
];

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {experience.map((item) => (
            <div className="career-info-box" key={`${item.company}-${item.period}`}>
              <div className="career-info-in">
                <span className="career-period">
                  {item.current && <i className="career-live" />}
                  {item.period}
                </span>
                <h3 className="career-role">{item.role}</h3>
                <h4 className="career-company">{item.company}</h4>
              </div>
              <ul className="career-points">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Career;
