
import "./styles/Career.css";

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

          {/* 2024 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Intern</h4>
                <h5>Comsi Code</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Worked on machine learning workflows, data preprocessing,
              model development, and evaluation. Gained practical
              experience in building predictive models and applying
              AI/ML techniques to real-world problems.
            </p>
          </div>

          {/* 2025 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>ML Core Team Member</h4>
                <h5>UMT GoDoc</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Contributed to machine learning initiatives, technical
              workshops, and collaborative projects, supporting
              student learning and practical ML experimentation.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI/ML Fellow</h4>
                <h5>ACM UET × Devsinc</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Developed supervised machine learning models for
              healthcare predictive analytics, achieving 90% accuracy
              on a clinical body-fat prediction dataset. Explored
              model deployment using Flask and Streamlit.
            </p>
          </div>

          {/* 2025 - 2026 */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior AI/ML Engineer</h4>
                <h5>Sunsprinkle</h5>
              </div>
              <h3>Nov 2025 – Oct 2026</h3>
            </div>
            <p>
              Built production-ready AI/ML solutions, developing
              FastAPI backends and integrating LLMs, RAG pipelines,
              embeddings, and vector databases. Improved RAG accuracy
              by 10% and reduced response latency by approximately 30%
              through optimized retrieval and reranking.
            </p>
          </div>

          {/* Present */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance AI/ML Engineer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>Nov 2026 – Present</h3>
            </div>
            <p>
              Building end-to-end AI solutions for independent clients,
              specializing in Generative AI, LLM applications, RAG
              systems, AI agents, Python backend development, and
              intelligent automation.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;
