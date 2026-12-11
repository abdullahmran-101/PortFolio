import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  "/images/react.webp",
  "/images/node.webp",
  "/images/mongo.webp",
  "/images/mysql.webp",
  "/images/javascript.webp",
  "/images/Pyhton.webp",
  "/images/Pytroch.webp",
  "/images/CSS.webp",
  "/images/HTML.webp",
  "/images/redis.webp",
  "/images/4j.webp",
  "/images/flow.webp",
  "/images/chain.webp",
  "/images/graph.webp",
  "/images/vision.webp",
  "/images/zap.webp",
  "/images/sci.webp",
  "/images/n8n.webp",
  "/images/docker.webp",
  "/images/dj.webp",
  "/images/airtable.webp",
  "/images/cone.webp",
  "/images/bi.webp",
  "/images/l.webp",
  "/images/f.webp",
  "/images/o.webp",
  "/images/c.webp",
  "/images/h.webp",
  "/images/p.webp",
  "/images/g.webp",
  "/images/k.webp",
];

const textures = imageUrls.map((url) => textureLoader.load(url));
const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const techSpheres = imageUrls.map((_, index) => {
  const cols = 5;
  const rows = Math.ceil(imageUrls.length / cols);

  const col = index % cols;
  const row = Math.floor(index / cols);

  const x = (col - (cols - 1) / 2) * 3.2 + (row % 2 === 0 ? 0.3 : -0.3);
  const y = (rows / 2 - row) * 2.5 + (col % 2 === 0 ? 0.5 : -0.5);
  const z = ((index % 3) - 1) * 2.4;

  return {
    scale: [0.7, 1, 0.8, 1, 1][index % 5],
    position: [x, y, z] as [number, number, number],
  };
});

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  position?: [number, number, number];
  material: THREE.MeshPhysicalMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  position = [0, 0, 0],
  material,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);

  useFrame((_state, delta) => {
    if (!isActive || !api.current) return;

    delta = Math.min(0.1, delta);
    const impulse = vec
      .copy(api.current.translation())
      .normalize()
      .multiply(
        new THREE.Vector3(
          -50 * delta * scale,
          -150 * delta * scale,
          -50 * delta * scale
        )
      );

    api.current.applyImpulse(impulse, true);
  });

  return (
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={position}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={material}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;

    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );

    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

/* ---------- Technical Expertise data ---------- */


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

const domains: Domain[] = [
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

const txStyles = `
/* Tune these to your site's existing variables if you have them */
.tech-expertise {
  --tx-bg: rgba(255, 255, 255, 0.025);
  --tx-line: rgba(255, 255, 255, 0.08);
  --tx-line-hot: rgba(167, 139, 250, 0.55);
  --tx-text: #eae5ec;
  --tx-muted: #9d95b3;
  --tx-accent: var(--accentColor, #c2a4ff);

  position: relative;
  width: min(1200px, 92vw);
  margin: 0 auto;
  padding: 40px 0 120px;
  color: var(--tx-text);
}

.tech-expertise h2 {
  font-size: clamp(28px, 4vw, 48px);
  font-weight: 500;
  text-align: center;
  margin: 0 0 18px;
}

.tx-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 6px 16px;
  list-style: none;
  padding: 0;
  margin: 0 auto 40px;
  font-size: 12px;
  color: var(--tx-muted);
}
.tx-legend li { display: inline-flex; align-items: center; gap: 6px; }

.tx-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 20px;
}

.tx-card {
  background: var(--tx-bg);
  border: 1px solid var(--tx-line);
  border-radius: 18px;
  padding: 22px;
  backdrop-filter: blur(6px);
  transition: border-color 0.3s, transform 0.3s, background 0.3s;
}
.tx-card:hover {
  border-color: var(--tx-line-hot);
  background: rgba(167, 139, 250, 0.04);
  transform: translateY(-3px);
}

.tx-card-head { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.tx-card-head h3 { font-size: 17px; font-weight: 500; margin: 0; }

.tx-icon {
  flex: none;
  width: 34px;
  height: 34px;
  padding: 7px;
  border-radius: 10px;
  border: 1px solid var(--tx-line);
  fill: none;
  stroke: var(--tx-accent);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tx-chips { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 0; }

.tx-chip {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 6px 11px;
  font-size: 13px;
  line-height: 1;
  border: 1px solid var(--tx-line);
  border-radius: 999px;
  color: var(--tx-text);
  transition: border-color 0.2s, background 0.2s;
}
.tx-chip:hover { border-color: var(--tx-line-hot); background: rgba(167, 139, 250, 0.08); }
.tx-chip img { width: 14px; height: 14px; }

/* Type markers (dot colour distinguishes framework / tool / metric …) */
.tx-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--k); flex: none; }
[data-kind] { --k: #9d95b3; }
[data-kind="framework"] { --k: #a78bfa; }
[data-kind="library"]   { --k: #818cf8; }
[data-kind="tool"]      { --k: #38bdf8; }
[data-kind="platform"]  { --k: #22d3ee; }
[data-kind="database"]  { --k: #34d399; }
[data-kind="model"]     { --k: #f472b6; }
[data-kind="algorithm"] { --k: #fb923c; }
[data-kind="method"]    { --k: #facc15; }
[data-kind="metric"]    { --k: #f87171; }
[data-kind="standard"]  { --k: #94a3b8; }
[data-kind="language"]  { --k: #e879f9; }
.tx-chip[data-kind] { border-left: 2px solid var(--k); }

.tx-core {
  margin-top: 48px;
  padding-top: 28px;
  border-top: 1px solid var(--tx-line);
}
.tx-core h3 { font-size: 18px; font-weight: 500; margin: 0 0 14px; }
.tx-chip--core { color: var(--tx-muted); }

.tx-sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); white-space: nowrap;
}

@media (max-width: 600px) {
  .tech-expertise { padding-bottom: 80px; }
  .tx-grid { grid-template-columns: 1fr; gap: 14px; }
  .tx-card { padding: 18px; }
  .tx-chip { font-size: 12px; padding: 5px 9px; }
}

@media (prefers-reduced-motion: reduce) {
  .tx-card, .tx-chip { transition: none; }
  .tx-card:hover { transform: none; }
}
`;

/* ---------- Technical Expertise section ---------- */

function TechExpertise() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.from(el.querySelectorAll(".tx-card"), {
      opacity: 0,
      y: 16,
      duration: 0.45,
      ease: "power2.out",
      stagger: 0.06,
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section className="tech-expertise" ref={ref} aria-labelledby="tx-title">
      <style>{txStyles}</style>
      <h2 id="tx-title">Technical Expertise &amp; Frameworks</h2>

      <ul className="tx-legend" aria-label="Badge types">
        {(Object.keys(kindLabel) as Kind[]).map((k) => (
          <li key={k} data-kind={k}>
            <span className="tx-dot" /> {kindLabel[k]}
          </li>
        ))}
      </ul>

      <div className="tx-grid">
        {domains.map((d) => (
          <article key={d.title} className="tx-card">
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
                  <span className="tx-sr"> ({kindLabel[k.kind]})</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="tx-core">
        <h3>Core Competencies</h3>
        <ul className="tx-chips">
          {competencies.map((c) => (
            <li key={c} className="tx-chip tx-chip--core">{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();

    const rafId = requestAnimationFrame(refresh);
    const timeoutId1 = setTimeout(refresh, 100);
    const timeoutId2 = setTimeout(refresh, 300);
    const timeoutId3 = setTimeout(refresh, 600);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId1);
      clearTimeout(timeoutId2);
      clearTimeout(timeoutId3);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document.getElementById("work")!.getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };

    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);

        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
          clearcoat: 0.1,
        })
    );
  }, []);

  return (
    <>
    <div className="techstack">
      <h2> My Techstack</h2>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {techSpheres.map((props, i) => (
            <SphereGeo
              key={imageUrls[i]}
              {...props}
              material={materials[i]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>

    <TechExpertise />
    </>
  );
};

export default TechStack;
