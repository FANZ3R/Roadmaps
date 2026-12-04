/* Resume / Projects roadmap. Format is described in data-scientist.js.
   This line is personal: it mirrors the projects on the resume so nothing on the CV is ever a
   surprise in an interview. Every project topic teaches the concept from basics and ends in
   exercises and interview cards. Supporting theory for each project sits under "Extra". */
RM.addRoadmap({
  id: "resume",
  code: "CV",
  title: "Resume / Projects",
  color: "#C62B4A",
  colorDark: "#FF8296",
  summary: "Defend every line of your CV. One phase per project, taught from the basics up, each ending in a mock interview. Built so the semantic-chunking moment never happens again.",
  phases: [
    {
      title: "Start here: the rule",
      note: "Rule: agar ye resume pe hai, to tum ise basics se samjha sakte ho. Har project topic ke andar interview cards hain — Practice mode mein inhe tab tak drill karo jab tak bina soche jawaab na aaye.",
      topics: ["learning-system", "role-ai"]
    },
    {
      title: "Hybrid RAG chatbot (flagship)",
      note: "Tumhara sabse bada project — interviewer yahin sabse der tak rukega. Semantic chunking, RRF, cross-encoder, policy graph aur RAGAS, har ek ka 'kaise' aur 'kyun' fluent hona chahiye.",
      topics: ["rp-hybrid-rag"],
      extra: ["chunking", "hybrid-rerank", "rag-evaluation", "graphrag"],
      projects: [{
        id: "res-defend-hybrid-rag",
        title: "Mock interview: defend the Hybrid RAG chatbot",
        brief: "Sit a 20-minute mock drill on this project until every answer is reflexive.",
        done: [
          "Narrated the full architecture cold, no notes",
          "Explained semantic chunking and why you used it",
          "Explained RRF and cross-encoder reranking from first principles",
          "Explained the Neo4j policy graph and zero-drift content hashing",
          "Explained how faithfulness went 0.74 -> 0.87 as retrieval vs generation fixes"
        ]
      }]
    },
    {
      title: "Resume parser QLoRA fine-tune",
      note: "Fine-tuning ka project — LoRA ka equation aur rank/alpha pakka poocha jaayega. Loss curve se underfitting diagnose karna bhi aana chahiye.",
      topics: ["rp-resume-parser"],
      extra: ["fine-tuning", "transformers"],
      projects: [{
        id: "res-defend-qlora",
        title: "Mock interview: defend the QLoRA fine-tune",
        brief: "Drill the fine-tuning project until the maths is reflexive.",
        done: [
          "Wrote the LoRA update equation and explained every term",
          "Explained what QLoRA's 4-bit base adds and its trade-off",
          "Explained rank r and alpha and how you chose them",
          "Argued fine-tune vs prompt vs RAG for this task",
          "Explained reading the loss curve and diagnosing underfitting"
        ]
      }]
    },
    {
      title: "Edge footfall counting (computer vision)",
      note: "CV project — Kalman ka predict/update aur Hungarian kyun (greedy nahi), ye do sawaal pakke hain. Ek baar 1-D Kalman khud likh lo.",
      topics: ["rp-footfall"],
      extra: ["dl-foundations"],
      projects: [{
        id: "res-defend-footfall",
        title: "Mock interview: defend the footfall tracker",
        brief: "Drill the tracking pipeline until predict/update and association are reflexive.",
        done: [
          "Explained why detection alone can't count (need identity)",
          "Walked through Kalman predict and update steps",
          "Explained IoU-cost data association and why Hungarian over greedy",
          "Explained track birth/death and avoiding double counts",
          "Justified YOLO11n and how you hit ~25ms/frame on CPU"
        ]
      }]
    },
    {
      title: "Extractive QA with BiDAF",
      note: "Purana par fundamentals-heavy project. Bidirectional attention aur char-CNN kyun — yahi test hota hai.",
      topics: ["rp-bidaf-qa"],
      extra: ["nlp-classical"],
      projects: [{
        id: "res-defend-bidaf",
        title: "Mock interview: defend the BiDAF QA system",
        brief: "Drill the attention fundamentals behind this project.",
        done: [
          "Explained bidirectional attention flow and both directions",
          "Explained why char-CNN embeddings help alongside GloVe",
          "Explained F1 vs Exact Match with a worked example",
          "Explained span (start, end) prediction"
        ]
      }]
    },
    {
      title: "Multi-agent analytics (LangGraph)",
      note: "Agentic project — trap sawaal 'agent kab NAHI use karein' ka confident jawaab taiyaar rakho.",
      topics: ["rp-multiagent"],
      extra: ["agents", "agent-frameworks"],
      projects: [{
        id: "res-defend-multiagent",
        title: "Mock interview: defend the multi-agent system",
        brief: "Drill orchestration and the 'when not to use agents' judgement.",
        done: [
          "Explained the supervisor pattern and when it fits",
          "Explained the ReAct loop",
          "Argued when a simple workflow beats multi-agent",
          "Explained guardrails: step, cost limits and loop prevention"
        ]
      }]
    },
    {
      title: "Data and OCR infrastructure",
      note: "Analytics migration aur OCR pipeline — 'row vs column storage' aur 'OCR = detect+recognise + vendor logic' saaf rakho.",
      topics: ["rp-clickhouse", "rp-ocr-pipeline"],
      extra: ["sql-fundamentals", "db-fundamentals"],
      projects: [{
        id: "res-defend-infra",
        title: "Mock interview: defend the data + OCR work",
        brief: "Drill the systems reasoning behind the infra projects.",
        done: [
          "Explained row-store vs column-store and why columnar won for analytics",
          "Explained when NOT to leave Postgres",
          "Explained the two OCR stages and why vendor-specific logic",
          "Explained serving the model behind a containerised GPU endpoint"
        ]
      }]
    },
    {
      title: "Interview drilling and portfolio",
      note: "Ab sab kuch ek saath. Practice mode kholo, is line ke saare interview cards shuffle karke drill karo, aur apne projects ko portfolio mein numbers ke saath likho.",
      topics: ["interview-ai", "interview-behavioral", "portfolio"],
      projects: [{
        id: "res-portfolio",
        title: "Portfolio pass: every project, defensible and written up",
        brief: "Turn the CV into a portfolio where each project has a clear write-up and metrics.",
        done: [
          "Every project scored 100% on its mock-interview checklist",
          "One public write-up per project with the key numbers",
          "A STAR behavioural story for each project (situation, task, action, result)",
          "Practice mode run end-to-end on this line with a self-score above 90%"
        ]
      }]
    }
  ]
});
