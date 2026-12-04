/* Gen AI roadmap. Format is described in data-scientist.js. */
RM.addRoadmap({
  id: "gen-ai",
  code: "GAI",
  title: "Gen AI",
  color: "#B5179E",
  colorDark: "#EE74DA",
  summary: "The focused generative-AI path: LLMs, prompting, embeddings, deep RAG, knowledge graphs, agents, fine-tuning and evals — each topic ends in code, exercises and interview cards.",
  phases: [
    {
      title: "Start here",
      note: "Pehle system, phir syllabus. Har topic ke andar ab exercises aur interview cards hain — padhne ke baad reveal karke khud ko test karo. Jo pehle se aata hai, calibration mode mein mark karo.",
      topics: ["learning-system", "role-ai"]
    },
    {
      title: "Foundations you can't skip",
      note: "GenAI ke andar bhi Python aur LLM ka mental model chahiye. In teen topics ke bina baaki sab tooth lagega.",
      topics: ["py-core", "llm-fundamentals", "prompting"],
      extra: ["py-advanced"],
      projects: [{
        id: "ga-prompt-lab",
        title: "Prompt lab with evals",
        brief: "Treat prompts like code: version them and test them against a small eval set.",
        done: [
          "One task solved with three prompt versions",
          "A 20-example eval set with pass/fail criteria",
          "A table comparing the three versions on the eval set",
          "Cost and latency logged per call"
        ]
      }]
    },
    {
      title: "Building with LLM APIs",
      note: "Yahin se production aadat shuru hoti hai: structured output, retries, aur har call pe tokens/cost log karna.",
      topics: ["llm-apis", "llm-evals"],
      projects: [{
        id: "ga-structured-extraction",
        title: "Structured extraction service",
        brief: "Turn messy documents into validated JSON, and measure how well it works.",
        done: [
          "JSON-schema or tool-calling output validated with Pydantic",
          "A labelled eval set of 50 documents",
          "Field-level accuracy report with error categories",
          "Cost and latency per document measured"
        ]
      }]
    },
    {
      title: "Embeddings and retrieval",
      note: "RAG pehle search problem hai. Embeddings, chunking aur retrieval ko alag-alag measure karna seekho.",
      topics: ["embeddings-vectordb", "chunking", "ir-search"],
      projects: [{
        id: "ga-chunking-ablation",
        title: "Chunking ablation",
        brief: "Prove which chunking strategy wins on your own documents, with numbers.",
        done: [
          "Fixed, recursive and semantic chunking implemented over one corpus",
          "A 20-question eval set with recall@k measured per strategy",
          "An ablation table and a one-line recommendation",
          "Metadata (source, section, page) attached to every chunk"
        ]
      }]
    },
    {
      title: "RAG, deep",
      note: "Ye line ka dil hai. Hybrid retrieval, reranking, query transformation aur RAGAS — sab ek saath ek defensible system mein.",
      topics: ["rag", "hybrid-rerank", "query-transform", "rag-evaluation"],
      projects: [{
        id: "ga-rag-defensible",
        title: "RAG you can defend",
        brief: "A retrieval-augmented assistant over a real document set, measured at every stage.",
        done: [
          "Hybrid retrieval (BM25 + dense) fused with RRF and a cross-encoder reranker",
          "Answers cite their sources",
          "Retrieval eval with recall@k and MRR on 50 labelled questions",
          "RAGAS faithfulness and context precision/recall reported",
          "Failure analysis separating retrieval misses from generation misses"
        ]
      }]
    },
    {
      title: "Knowledge graphs and GraphRAG",
      note: "Jab exact lookup aur multi-hop chahiye, vectors kam padte hain. Graph add karna seekho.",
      topics: ["graphrag"],
      projects: [{
        id: "ga-graph-lookup",
        title: "Graph-backed exact answers",
        brief: "Add a knowledge graph so some answers are exact and auditable, not fuzzy.",
        done: [
          "A property graph built from a document set in Neo4j",
          "A Cypher query answering a 2-hop question vector search struggles with",
          "Content-hash verification so served text matches the source exactly",
          "A router that sends exact-lookup queries to the graph path"
        ]
      }]
    },
    {
      title: "Agents and tools",
      note: "Pehle bina framework ke agent loop likho, phir LangGraph. Aur hamesha poocho: kya simple workflow kaafi tha?",
      topics: ["agents", "agent-frameworks", "mcp"],
      projects: [{
        id: "ga-useful-agent",
        title: "An agent that does real work",
        brief: "An agent that completes real multi-step tasks with tools, measured honestly.",
        done: [
          "Agent loop written once without any framework",
          "Same agent rebuilt in LangGraph with checkpointing",
          "Four to six well-designed tools, including an MCP server you wrote",
          "Task success rate measured on 30 test tasks",
          "Step, cost and time limits plus a human approval step"
        ]
      }]
    },
    {
      title: "Customizing models",
      note: "Fine-tune tab karo jab eval set bole. Ye phase optional depth hai, par interview mein bahut poocha jaata hai.",
      topics: ["fine-tuning"],
      extra: ["multimodal", "llm-inference"],
      projects: [{
        id: "ga-finetune-vs-prompt",
        title: "Fine-tune to beat the prompt",
        brief: "Show when fine-tuning a small model wins on quality, cost or latency.",
        done: [
          "Dataset curated and split properly",
          "QLoRA fine-tune of a small open model",
          "Compared against a prompted larger model on the same eval",
          "Quality, latency and cost table with a recommendation"
        ]
      }]
    },
    {
      title: "Production Gen AI",
      note: "Demo aur production mein fark: security, cost, latency, caching. Is phase mein system design draw karna aana chahiye.",
      topics: ["genai-system-design", "llmops", "ai-security", "ai-app-frontend"],
      extra: ["docker", "cicd"],
      projects: [{
        id: "ga-production-hardening",
        title: "Production hardening",
        brief: "Take one earlier project to production quality.",
        done: [
          "Semantic cache with a measured hit rate",
          "Model routing and fallbacks, with a cost dashboard",
          "Prompt-injection test suite and guardrails",
          "Streaming frontend with feedback buttons"
        ]
      }]
    },
    {
      title: "Interviews and portfolio",
      note: "GenAI interview ka sabse bada sawaal: kya ship kiya aur kaise measure kiya. Practice mode se interview cards drill karo.",
      topics: ["ai-product", "interview-ai", "interview-behavioral", "portfolio"],
      projects: [{
        id: "ga-capstone",
        title: "Capstone: a Gen AI product with real users",
        brief: "Something at least five real people use, improved using data from their usage.",
        done: [
          "A clear user problem and a success metric",
          "Evals, tracing and a feedback loop in production",
          "Two improvement cycles driven by user data",
          "Public write-up with metrics, and a short demo video"
        ]
      }]
    }
  ]
});
