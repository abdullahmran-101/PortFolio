import { motion, useReducedMotion } from "framer-motion";
import "./styles/TechExpertise.css";

/* ---------- Data ---------- */

type Kind =
  | "framework"
  | "library"
  | "tool"
  | "platform"
  | "database"
  | "model"
  | "algorithm"
  | "method"
  | "metric"
  | "standard"
  | "language";

type Skill = { name: string; kind: Kind; logo?: string }; // logo = Simple Icons slug
type Domain = { title: string; icon: keyof typeof icons; skills: Skill[] };

const s = (name: string, kind: Kind, logo?: string): Skill => ({ name, kind, logo });

export const domains: Domain[] = [
  {
    title: "Machine Learning",
    icon: "ml",
    skills: [
      s("Scikit-learn", "library", "scikitlearn"),
      s("XGBoost", "library"),
      s("Pandas", "library", "pandas"),
      s("NumPy", "library", "numpy"),
      s("PCA", "algorithm"),
      s("Random Forest", "algorithm"),
      s("Feature Engineering", "method"),
      s("Predictive Modeling", "method"),
    ],
  },
  {
    title: "Generative AI & LLM Engineering",
    icon: "spark",
    skills: [
      s("LangChain", "framework", "langchain"),
      s("LangGraph", "framework"),
      s("LlamaIndex", "framework"),
      s("OpenAI", "platform", "openai"),
      s("Gemini", "platform", "googlegemini"),
      s("Claude", "platform", "anthropic"),
      s("Ollama", "tool", "ollama"),
      s("LoRA", "method"),
      s("PEFT", "method"),
      s("Fine-Tuning", "method"),
    ],
  },
  {
    title: "RAG & Agentic Systems",
    icon: "graph",
    skills: [
      s("RAG", "method"),
      s("Agentic RAG", "method"),
      s("FAISS", "library"),
      s("ChromaDB", "database"),
      s("Pinecone", "database"),
      s("Weaviate", "database"),
      s("pgvector", "database"),
      s("BM25", "algorithm"),
      s("Reranking", "method"),
    ],
  },
  {
    title: "Model & LLM Evaluation",
    icon: "gauge",
    skills: [
      s("RAGAS", "framework"),
      s("Langfuse", "tool"),
      s("LLM-as-a-Judge", "method"),
      s("Precision@K", "metric"),
      s("Recall@K", "metric"),
      s("MRR", "metric"),
      s("NDCG", "metric"),
      s("ROC-AUC", "metric"),
    ],
  },
  {
    title: "Deep Learning & Computer Vision",
    icon: "eye",
    skills: [
      s("PyTorch", "framework", "pytorch"),
      s("TensorFlow", "framework", "tensorflow"),
      s("Keras", "framework", "keras"),
      s("Hugging Face", "platform", "huggingface"),
      s("OpenCV", "library", "opencv"),
      s("YOLO", "model"),
      s("RF-DETR", "model"),
      s("ONNX", "tool", "onnx"),
      s("MMPose", "framework"),
    ],
  },
  {
    title: "Backend & API Development",
    icon: "server",
    skills: [
      s("FastAPI", "framework", "fastapi"),
      s("Django", "framework", "django"),
      s("Flask", "framework", "flask"),
      s("DRF", "framework"),
      s("SQLAlchemy", "library", "sqlalchemy"),
      s("Celery", "library", "celery"),
      s("WebSockets", "standard"),
      s("JWT", "standard", "jsonwebtokens"),
      s("OAuth2", "standard"),
      s("Pytest", "tool", "pytest"),
    ],
  },
  {
    title: "Databases & Data Management",
    icon: "db",
    skills: [
      s("PostgreSQL", "database", "postgresql"),
      s("MySQL", "database", "mysql"),
      s("SQLite", "database", "sqlite"),
      s("MongoDB", "database", "mongodb"),
      s("Redis", "database", "redis"),
      s("SQL", "language"),
      s("Query Optimization", "method"),
    ],
  },
  {
    title: "MLOps, DevOps & Cloud",
    icon: "cloud",
    skills: [
      s("MLflow", "tool", "mlflow"),
      s("Docker", "tool", "docker"),
      s("CI/CD", "method"),
      s("AWS", "platform", "amazonwebservices"),
      s("Git", "tool", "git"),
      s("GitHub", "platform", "github"),
      s("Render", "platform", "render"),
      s("Model Deployment", "method"),
    ],
  },
  {
    title: "Programming Languages",
    icon: "code",
    skills: [
      s("Python", "language", "python"),
      s("SQL", "language"),
      s("TypeScript", "language", "typescript"),
      s("JavaScript", "language", "javascript"),
      s("React", "library", "react"),
    ],
  },
];

/** Core competencies = every methodology already listed above (nothing added). */
const competencies = Array.from(
  new Set(domains.flatMap((d) => d.skills.filter((k) => k.kind === "method").map((k) => k.name)))
);

const kindLabel: Record<Kind, string> = {
  framework: "Framework",
  library: "Library",
  tool: "Tool",
  platform: "Platform",
  database: "Database",
  model: "Model",
  algorithm: "Algorithm",
  method: "Methodology",
  metric: "Metric",
  standard: "Protocol / standard",
  language: "Language",
};

/* ---------- Icons (inline, no extra deps) ---------- */

const icons = {
  ml: "M4 19V9m5 10V5m5 14v-7m5 7V3",
  spark: "M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z",
  graph: "M6 6h.01M18 6h.01M12 18h.01M6 6l6 12M18 6l-6 12M6 6h12",
  gauge: "M12 14l4-4M4 18a9 9 0 1 1 16 0",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  server: "M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01",
  db: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  cloud: "M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z",
  code: "M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14",
};

const Icon = ({ name }: { name: keyof typeof icons }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="tx-icon">
    <path d={icons[name]} />
  </svg>
);

/* ---------- Component ---------- */

const TechExpertise = () => {
  const reduce = useReducedMotion();

  return (
    <section className="tech-expertise" aria-labelledby="tx-title">
      <h2 id="tx-title">Technical Expertise &amp; Frameworks</h2>

      <ul className="tx-legend" aria-label="Badge types">
        {(Object.keys(kindLabel) as Kind[]).map((k) => (
          <li key={k} data-kind={k}>
            <span className="tx-dot" /> {kindLabel[k]}
          </li>
        ))}
      </ul>

      <motion.div
        className="tx-grid"
        initial={reduce ? false : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      >
        {domains.map((d) => (
          <motion.article
            key={d.title}
            className="tx-card"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
            }}
          >
            <header className="tx-card-head">
              <Icon name={d.icon} />
              <h3>{d.title}</h3>
            </header>
            <ul className="tx-chips">
              {d.skills.map((k) => (
                <li key={k.name} className="tx-chip" data-kind={k.kind} title={kindLabel[k.kind]}>
                  {k.logo ? (
                    <img
                      src={`https://cdn.simpleicons.org/${k.logo}/c9c2e0`}
                      alt=""
                      loading="lazy"
                      width={14}
                      height={14}
                      onError={(e) => (e.currentTarget.style.display = "none")}
                    />
                  ) : (
                    <span className="tx-dot" />
                  )}
                  {k.name}
                  <span className="sr-only"> ({kindLabel[k.kind]})</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </motion.div>

      <div className="tx-core">
        <h3>Core Competencies</h3>
        <ul className="tx-chips">
          {competencies.map((c) => (
            <li key={c} className="tx-chip tx-chip--core">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default TechExpertise;
