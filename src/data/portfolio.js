export const socialLinks = {
  github: "https://github.com/hima-kalyan-ram",
  linkedin: "https://linkedin.com/in/hima-kalyan-ram",
  email: "mailto:himakalyanram.work@gmail.com"
};

export const skillsData = [
  {
    id: "systems",
    title: "Armament Haki",
    subtitle: "Core Engine & Distributed Systems",
    aura: "aura-crimson-pulse",
    skills: ["System Design", "Architecture Patters", "Go (Golang)", "C Programming", "Apache Kafka", "Real-Time Data Streaming"]
  },
  {
    id: "models",
    title: "Observation Haki",
    subtitle: "Predictive Models & AI Entities",
    aura: "aura-cyan-pulse",
    skills: ["Large Language Models", "Generative AI Platforms", "Python Ecosystem", "FastAPI Framework", "Isolation Forest Architectures", "Model Bias Auditing"]
  },
  {
    id: "algorithms",
    title: "Breath of the Blade",
    subtitle: "Asymptotic Complexity & Data Structures",
    aura: "hover:border-sun-gold",
    skills: ["Data Structures & Algorithms", "Competitive Programming Theory", "Complex Logic Optimization", "Graph Traversal Protocols", "Advanced Tree Formations"]
  }
];

export const projectsData = [
  {
    id: "inspector",
    title: "The Quartermaster's Scales",
    concept: "Fair AI Inspector Engine",
    repo: "https://github.com/hima-kalyan-ram/FAIR_AI_INSPECTOR",
    tags: ["Python", "FastAPI", "ML Fairness", "Algorithmic Bias"],
    description: "An automated model-auditing daemon that hooks into live runtime prediction paths to continuously monitor demographic parity metrics and flag model bias anomalies.",
    codeSnippet: `import fastapi\nfrom typing import Any\n\napp = fastapi.FastAPI()\n\n@app.post("/verify/parity")\nasync def inspect_demographics(inference_vector: Any):\n    parity_score = calculate_disparate_impact(inference_vector)\n    if parity_score < 0.80:\n        raise BiasDeviationAlert(status="CRIMSON_LOCK", metric=parity_score)\n    return {"status": "BALANCED", "score": parity_score}`
  },
  {
    id: "kraken",
    title: "The Kraken Detection Network",
    concept: "Streaming Fraud Anomaly Pipeline",
    repo: "https://github.com/hima-kalyan-ram/weekly-one-project",
    tags: ["Apache Kafka", "Isolation Forest", "Python", "Data Pipelines"],
    description: "A fault-tolerant stream processing pipeline that ingests continuous log vectors through Kafka brokers and analyzes data via an un-supervised Isolation Forest cluster.",
    codeSnippet: `from kafka import KafkaConsumer\nfrom sklearn.ensemble import IsolationForest\n\nstream_node = KafkaConsumer('ingress-events', bootstrap_servers=['localhost:9092'])\nforest = IsolationForest(contamination=0.01)\n\nfor datastream in stream_node:\n    metrics = parse_event_payload(datastream.value)\n    state = forest.predict([metrics])\n    if state[0] == -1:\n        dispatch_alert_to_bridge(metrics, classification="KRAKEN_ANOMALY")`
  },
  {
    id: "spyglass",
    title: "The Cartographer's Spyglass",
    concept: "AI-Powered Repository Context Mapping Engine",
    repo: "https://github.com/hima-kalyan-ram/weekly-one-project",
    tags: ["LLM Integration", "AST Parsing", "Static Analysis", "Go/Python"],
    description: "A codebase visualization tool that parses abstract syntax trees to construct clear structure maps, using custom LLM context windows to trace structural vulnerabilities.",
    codeSnippet: `import ast\nimport google.generativeai as ai\n\ndef audit_source_tree(file_path: str):\n    with open(file_path, "r") as source:\n        syntax_tree = ast.parse(source.read())\n    hotspots = isolate_complex_nodes(syntax_tree)\n    \n    model = ai.GenerativeModel('gemini-1.5-pro')\n    analysis = model.generate_content(f"Audit structural deadlocks: {hotspots}")\n    return analysis.text`
  }
];

export const animeHobbies = [
  { title: "The Grand Cruise", core: "One Piece / DBZ / Demon Slayer", context: "Analyzing high-stakes structural narrative pacing and power-scaling dynamics." },
  { title: "The Musashi Scroll", core: "Vagabond Drawing & Linework", context: "Practicing high-contrast ink-brush illustration, heavy black layouts, and dynamic hand sketches." },
  { title: "The Galley Forge", core: "Culinary Thermodynamics", context: "Engineering high-heat wok combinations and rapid-fire recipes for the crew." }
];
