/* Topic library: LLMs and AI engineering. Format is described in core.js. */
RM.addTopics({
  "llm-fundamentals": {
    title: "How LLMs work",
    subs: [
      "Tokenization with BPE, and the odd failures it causes",
      "Pretraining as next-token prediction",
      "Post-training: supervised fine-tuning, RLHF, DPO",
      "Reasoning models and test-time compute",
      "Sampling: temperature, top-p, top-k",
      "Context windows and long-context trade-offs",
      "Scaling laws, and why hallucinations happen",
      "Open-weight vs closed models; model families and sizes"
    ],
    res: [
      ["Deep Dive into LLMs like ChatGPT (Karpathy)", "https://www.youtube.com/watch?v=7xTGNNLPyMI", "video"],
      ["Let's build the GPT Tokenizer (Karpathy)", "https://www.youtube.com/watch?v=zduSFxRajkE", "video"],
      ["Hugging Face LLM Course", "https://huggingface.co/learn/llm-course", "course"],
      ["Illustrating RLHF (Hugging Face)", "https://huggingface.co/blog/rlhf", "article"]
    ],
    ex: [
      ["Tokenize the same sentence with two different tokenizers (e.g. GPT-2 BPE and a Llama tokenizer) and compare the token counts. Find one word that splits oddly.", "Different token counts for identical text, and at least one surprising split (numbers, emoji, non-English, or a rare word broken into sub-pieces). This is why token count — and cost — varies by model, and why some tasks fail on tokenization alone."],
      ["Take one prompt, call a model at temperature 0, 0.7 and 1.2, five times each, and describe how the variety changes.", "Temperature 0 is near-deterministic and repetitive; higher temperature spreads probability mass so outputs diverge and get more creative/risky. You should connect this to top-p/top-k truncating the distribution before sampling."]
    ],
    iv: [
      ["What is pretraining, and how does it differ from post-training?", "Pretraining is self-supervised next-token prediction over a huge text corpus — it teaches the model language, facts and reasoning patterns but not how to be a helpful assistant. Post-training then aligns it: supervised fine-tuning on instruction/response pairs teaches it to follow instructions, and preference methods (RLHF, DPO) tune it toward responses humans prefer. The base model knows a lot; post-training makes it usable and safe."],
      ["Why do LLMs hallucinate?", "The model is trained to produce the most probable next token, not to signal uncertainty, so when it lacks the fact it still generates fluent, plausible text. It has no built-in notion of 'I don't know' unless trained for it, and its knowledge is frozen at training time with no grounding in a source. Mitigations: ground it with retrieval (RAG), let it cite and abstain, lower temperature, and evaluate faithfulness — but you can't fully eliminate it, only manage it."],
      ["What do temperature, top-p and top-k do during sampling?", "They control how the next token is drawn from the model's probability distribution. Temperature rescales the logits: low (->0) sharpens toward the single most likely token (deterministic), high flattens it (more random). Top-k keeps only the k most probable tokens before sampling; top-p (nucleus) keeps the smallest set of tokens whose cumulative probability exceeds p. Top-p/top-k cut off the unlikely tail; temperature reshapes what's left."]
    ],
    tip: "Karpathy ka 'Deep Dive' video 3 ghante ka hai par LLMs ki poori mental model ek baar mein bana deta hai. Notes banate hue dekho."
  },

  "llm-apis": {
    title: "Building with LLM APIs",
    hi: ["CampusX: Generative AI using LangChain", "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", "Models, structured output aur tool calling wale videos"],
    subs: [
      "Chat message format and system prompts",
      "Streaming responses",
      "Token counting, cost and latency budgets",
      "Retries, timeouts, rate limits and backoff",
      "Structured outputs with JSON schema and Pydantic",
      "Tool (function) calling",
      "Multimodal inputs: images and PDFs",
      "Provider SDKs, and switching between providers"
    ],
    res: [
      ["Anthropic courses: API fundamentals and tool use", "https://github.com/anthropics/courses", "course"],
      ["Claude developer documentation", "https://docs.claude.com/", "docs"],
      ["OpenAI API documentation", "https://platform.openai.com/docs/overview", "docs"],
      ["OpenAI Cookbook", "https://cookbook.openai.com/", "article"]
    ],
    tip: "Do providers ke saath same feature banao, abstraction apne aap samajh aayega. Har call pe tokens aur cost log karne ki aadat abhi se."
  },

  "prompting": {
    title: "Prompt and context engineering",
    hi: ["CampusX: Generative AI using LangChain", "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", "Prompts wala video; practice ke liye Anthropic ka tutorial"],
    subs: [
      "Clear, specific instructions with success criteria",
      "Few-shot examples, and their pitfalls",
      "Structuring prompts with XML tags or sections",
      "Letting the model think: chain of thought, extended thinking",
      "Prompt chaining for multi-step tasks",
      "Context engineering: what goes into the window, and why",
      "Versioning prompts and testing them against an eval set"
    ],
    res: [
      ["Prompt engineering interactive tutorial (Anthropic)", "https://github.com/anthropics/prompt-eng-interactive-tutorial", "course"],
      ["Prompt engineering overview (Claude docs)", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview", "docs"],
      ["Effective context engineering for AI agents (Anthropic)", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", "article"],
      ["Prompt Engineering Guide", "https://www.promptingguide.ai/", "article"]
    ],
    tip: "Prompt ko code ki tarah treat karo: version karo, eval set pe test karo, tab change karo. 'Lagta hai better hai' se decision mat lo."
  },

  "embeddings-vectordb": {
    title: "Embeddings and vector search",
    hi: ["CampusX: Generative AI using LangChain", "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", "Embeddings, vector stores aur retrievers wale videos"],
    subs: [
      "What embeddings capture; bi-encoders vs cross-encoders",
      "Similarity: cosine, dot product, L2",
      "Choosing and evaluating embedding models",
      "ANN indexes: HNSW, IVF, product quantization",
      "Vector databases: Qdrant, pgvector, FAISS",
      "Metadata filtering and multi-tenancy",
      "Hybrid search: BM25 plus dense with score fusion"
    ],
    res: [
      ["Sentence Transformers documentation", "https://sbert.net/", "docs"],
      ["Faiss: The Missing Manual (Pinecone)", "https://www.pinecone.io/learn/series/faiss/", "article"],
      ["Qdrant documentation", "https://qdrant.tech/documentation/", "docs"],
      ["Efficient and robust ANN search using HNSW graphs", "https://arxiv.org/abs/1603.09320", "paper"]
    ],
    tip: "HNSW kaise kaam karta hai aur recall vs latency ka trade-off kya hai, ye interview mein zaroor poocha jaata hai. Ek chhota benchmark khud chalao."
  },

  "rag": {
    title: "Retrieval-augmented generation",
    hi: ["CampusX: Generative AI using LangChain", "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", "Document loaders se RAG project tak ka section"],
    subs: [
      "Ingestion: parsing PDFs, HTML and tables",
      "Chunking strategies and chunk metadata",
      "Retrieval: dense, sparse and hybrid",
      "Reranking with cross-encoders",
      "Query rewriting, decomposition and HyDE",
      "Contextual retrieval",
      "Context assembly, citations and grounding",
      "Text-to-SQL and question answering over tables",
      "GraphRAG: when a knowledge graph actually helps",
      "Failure analysis: retrieval miss vs generation miss"
    ],
    res: [
      ["RAG From Scratch (LangChain)", "https://github.com/langchain-ai/rag-from-scratch", "course"],
      ["LLM Zoomcamp (DataTalks.Club)", "https://github.com/DataTalksClub/llm-zoomcamp", "course"],
      ["Introducing Contextual Retrieval (Anthropic)", "https://www.anthropic.com/news/contextual-retrieval", "article"],
      ["Patterns for Building LLM-based Systems and Products (Eugene Yan)", "https://eugeneyan.com/writing/llm-patterns/", "article"]
    ],
    ex: [
      ["For 10 failed answers from a RAG app, label each as a retrieval miss (right chunk never retrieved) or a generation miss (right chunk retrieved, answer still wrong). Tally the split.", "A labelled table and a count. The split tells you where to spend effort: mostly retrieval misses -> fix chunking/embeddings/reranking; mostly generation misses -> fix the prompt/grounding. Guessing without this split is how teams waste weeks."],
      ["Add citations to your RAG answers: make the model quote the source chunk id for each claim, then spot-check 10 answers for a claim with no supporting chunk.", "Answers that cite, plus at least one caught case where a 'fact' had no backing chunk (a hallucination the citation exposed). Citations are both a UX feature and a debugging tool."]
    ],
    iv: [
      ["Walk me through a RAG pipeline end to end.", "Ingestion (offline): parse the sources, chunk with metadata, embed the chunks, and upsert into a vector store (plus a keyword/graph index if exact lookups matter). Query (online): optionally rewrite/route the query, embed it, retrieve top-k (hybrid: BM25 + dense fused with RRF), rerank the shortlist with a cross-encoder, assemble the top chunks into the prompt with citations, generate the answer, and log the trace. Around it sit evals, caching and monitoring."],
      ["A RAG system gives confident but wrong answers. How do you debug it?", "First split retrieval from generation: check whether the correct chunk was even retrieved. If not, it's a retrieval problem — inspect chunking (is the fact split or buried?), the embedding model, top-k, and add a reranker if results are close but mis-ordered. If the right chunk was retrieved and the answer is still wrong, it's generation — tighten the prompt to answer only from context and abstain otherwise, lower temperature, and check the context isn't too long/noisy. Measure with RAGAS (context recall for retrieval, faithfulness for generation) so the diagnosis is data-backed."],
      ["When is RAG the wrong tool?", "When the task doesn't need external knowledge (pure reasoning or formatting — prompt or fine-tune instead), when the corpus is small enough to fit in context (just stuff it), when answers need structure/relationships better served by a graph or SQL, or when behaviour (not knowledge) is the gap — that's a fine-tuning problem. RAG shines when the model needs fresh or private facts that live in documents and must be grounded and citable."]
    ],
    tip: "RAG ki har galti ko do dabbon mein daalo: sahi document mila hi nahi, ya mila par jawaab galat bana. Fix dono ke bilkul alag hote hain."
  },

  "llm-evals": {
    title: "Evaluating LLM systems",
    subs: [
      "Error analysis on real traces before writing any metric",
      "Building a failure taxonomy",
      "Code-based assertions vs LLM-as-judge",
      "Calibrating judges against human labels",
      "Golden datasets and synthetic test generation",
      "Retrieval metrics and faithfulness for RAG",
      "Regression tests for prompts in CI",
      "Online evaluation: user feedback and A/B tests"
    ],
    res: [
      ["Your AI Product Needs Evals (Hamel Husain)", "https://hamel.dev/blog/posts/evals/", "article"],
      ["What We Learned from a Year of Building with LLMs", "https://applied-llms.org/", "article"],
      ["Task-Specific LLM Evals that Do and Don't Work (Eugene Yan)", "https://eugeneyan.com/writing/evals/", "article"],
      ["Ragas documentation", "https://docs.ragas.io/", "docs"]
    ],
    tip: "Evals hi AI engineering ka asli skill hai. Pehle 50 se 100 real outputs khud padho aur galtiyan categorize karo, metric baad mein."
  },

  "agents": {
    title: "Agents and tool use",
    hi: ["CampusX: Agentic AI using LangGraph", "https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL", "Workflows (sequential, parallel, conditional, iterative) aur tools wale videos"],
    subs: [
      "The augmented LLM: retrieval, tools, memory",
      "Workflows: prompt chaining, routing, parallelization",
      "Orchestrator-workers and evaluator-optimizer patterns",
      "The agent loop: ReAct, plan then act",
      "Designing tools that models can use well",
      "Memory: short-term state and long-term stores",
      "Multi-agent systems: when they help and when they hurt",
      "Human in the loop, guardrails, cost and step limits",
      "Evaluating agents on end-to-end tasks"
    ],
    res: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/engineering/building-effective-agents", "article"],
      ["Hugging Face AI Agents Course", "https://huggingface.co/learn/agents-course", "course"],
      ["LLM Powered Autonomous Agents (Lilian Weng)", "https://lilianweng.github.io/posts/2023-06-23-agent/", "article"],
      ["Agents (Chip Huyen)", "https://huyenchip.com/2025/01/07/agents.html", "article"]
    ],
    ex: [
      ["Write a minimal agent loop (no framework): a while loop that lets the model call 2-3 tools, observe results, and finish. Add a hard step cap.", "A readable loop showing the model deciding an action, a tool executing, the result fed back, and termination — plus a cap so it can't run forever. Building this once makes every framework's abstractions obvious."],
      ["Take a task you'd reach for an agent on and redesign it as a fixed workflow instead. Decide honestly which is better and why.", "An explicit comparison. If the steps are known and ordered, the workflow wins on cost and reliability; the agent only earns its keep when routing/iteration is genuinely open-ended. Showing this judgement is the point."]
    ],
    iv: [
      ["What is the ReAct pattern?", "ReAct interleaves Reasoning and Acting: the model reasons about what to do, takes an action (calls a tool), observes the result, then reasons again with that new information, looping until it can answer. It adapts to what tools actually return — if a lookup fails, it can change course — which a single plan-then-execute pass can't. The cost is more LLM calls and a risk of loops, so you cap steps."],
      ["When should you NOT build an agent?", "When a simpler pattern solves it. Agents add latency, cost and failure surface (loops, bad tool calls, state issues). If the task is a known, fixed sequence, a deterministic workflow or a single augmented LLM is cheaper and more reliable. Anthropic's rule in 'Building effective agents' is to use the simplest thing that works and add agentic autonomy only when the problem truly needs open-ended routing or iteration."],
      ["What makes a tool easy for a model to use well?", "A clear, specific name and description; a small number of well-typed parameters with descriptions and sensible defaults; outputs that are concise and informative (including good error messages the model can recover from); and narrow scope so each tool does one thing. Overlapping, vague, or huge-output tools confuse the model. Design tools like you'd design an API for a careful but literal-minded junior engineer."]
    ],
    tip: "Pehle simple workflow se problem solve karne ki koshish karo, agent tab banao jab zaroorat ho. 'Building effective agents' ka yahi sabse bada sabak hai."
  },

  "agent-frameworks": {
    title: "Agent frameworks and orchestration",
    hi: ["CampusX: Agentic AI using LangGraph", "https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL", "Persistence, streaming aur LangSmith observability wale videos"],
    subs: [
      "Build an agent loop with no framework first",
      "LangGraph: state, nodes, edges, checkpointing",
      "Agent SDKs from model providers",
      "Durable execution, retries and resumable runs",
      "Tracing agent runs step by step",
      "Recognizing when a framework is overkill"
    ],
    res: [
      ["Introduction to LangGraph (LangChain Academy, free)", "https://academy.langchain.com/courses/intro-to-langgraph", "course"],
      ["LangGraph repository and docs", "https://github.com/langchain-ai/langgraph", "repo"],
      ["A practical guide to building agents (OpenAI)", "https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf", "article"]
    ],
    tip: "Framework seekhne se pehle 100 lines ka apna agent loop likho. Phir framework ke abstractions ka matlab aur limitations dono samajh aayenge."
  },

  "mcp": {
    title: "Model Context Protocol",
    hi: ["CampusX: Model Context Protocol", "https://www.youtube.com/playlist?list=PLKnIA16_Rmva_oZ9F4ayUu9qcWgF7Fyc0", "Chhoti mini series: why, architecture, lifecycle"],
    subs: [
      "Architecture: hosts, clients and servers",
      "Primitives: tools, resources and prompts",
      "Transports: stdio and streamable HTTP",
      "Build an MCP server in Python",
      "Auth and security: tool poisoning, over-broad permissions"
    ],
    res: [
      ["Model Context Protocol documentation", "https://modelcontextprotocol.io/", "docs"],
      ["Hugging Face MCP Course", "https://huggingface.co/learn/mcp-course", "course"],
      ["MCP Python SDK", "https://github.com/modelcontextprotocol/python-sdk", "repo"]
    ],
    tip: "Apne kisi existing API ya database ke liye ek MCP server banao aur kisi client se connect karo. Ek din ka kaam hai, portfolio mein achha dikhta hai."
  },

  "fine-tuning": {
    title: "Fine-tuning LLMs",
    subs: [
      "When to fine-tune vs prompt vs retrieve",
      "Dataset curation, formatting and chat templates",
      "Supervised fine-tuning",
      "LoRA and QLoRA: rank, alpha, target modules",
      "Preference tuning: DPO and its variants",
      "Evaluating a fine-tune against the base model",
      "Catastrophic forgetting and overfitting",
      "Tooling: TRL, PEFT, Unsloth"
    ],
    res: [
      ["smol-course (Hugging Face)", "https://github.com/huggingface/smol-course", "course"],
      ["LLM Course (Maxime Labonne)", "https://github.com/mlabonne/llm-course", "course"],
      ["Unsloth documentation", "https://docs.unsloth.ai/", "docs"],
      ["QLoRA: Efficient Finetuning of Quantized LLMs", "https://arxiv.org/abs/2305.14314", "paper"]
    ],
    ex: [
      ["Format 20 examples into a chat template for an instruct model, then show what breaks if you feed raw 'question: ... answer: ...' text instead.", "Correctly structured role-tagged messages matching the model's template, and an understanding that a mismatched template degrades or confuses an instruct model because it was post-trained on that exact format."],
      ["QLoRA fine-tune a small model on a tiny task, then evaluate it against the base model on a held-out set. Report whether it actually helped.", "A before/after number on held-out data (not training data) and an honest verdict — sometimes the fine-tune doesn't beat the base, and knowing that is the skill. Note the rank, alpha and trainable-param count you used."]
    ],
    iv: [
      ["Explain LoRA and why it's efficient.", "LoRA freezes the pretrained weight W and learns a low-rank update W' = W + (alpha/r)·B·A, where A and B are small matrices of rank r << the weight dimension. Only A and B train, cutting trainable parameters by orders of magnitude and memory with them, and at inference you can merge B·A into W so there's no added latency. It works because the adaptation needed for a narrow task is itself low-rank."],
      ["LoRA vs QLoRA vs full fine-tuning — how do you choose?", "Full fine-tuning updates all weights: maximum capacity, maximum compute and memory, and risks catastrophic forgetting — reserve it for large shifts with lots of data and budget. LoRA trains small adapters on a full-precision frozen base: ~90%+ of full-FT quality at a fraction of cost, the default for most adaptation. QLoRA goes further by quantizing the frozen base to 4-bit so you can fine-tune big models on a single consumer GPU, trading a little base-model precision for huge memory savings. Pick the cheapest one that clears your eval bar."],
      ["When should you fine-tune at all, versus prompt or RAG?", "Prompt first (free, fast). Use RAG when the gap is missing knowledge that lives in documents. Fine-tune when the gap is behaviour or format that prompting can't reliably pin down — strict output schemas, a consistent style/persona, or running a narrow task cheaply on a small model. Fine-tune only after prompting and RAG have plateaued on your eval set, because it's the most expensive to build and maintain."]
    ],
    tip: "Fine-tune tabhi karo jab eval set pe prompt aur RAG dono haar chuke hon. Data quality, hyperparameters se kahin zyada matter karti hai."
  },

  "llm-inference": {
    title: "LLM inference and serving",
    subs: [
      "Prefill vs decode, and why decode is memory-bound",
      "KV cache size math",
      "Continuous batching and PagedAttention",
      "Speculative decoding",
      "Quantized serving and its quality cost",
      "Latency metrics: time to first token, time per output token, throughput",
      "Serving stacks: vLLM, SGLang, llama.cpp, Ollama",
      "GPU sizing and cost per million tokens"
    ],
    res: [
      ["Mastering LLM Techniques: Inference Optimization (NVIDIA)", "https://developer.nvidia.com/blog/mastering-llm-techniques-inference-optimization/", "article"],
      ["Transformer Inference Arithmetic (kipply)", "https://kipp.ly/transformer-inference-arithmetic/", "article"],
      ["vLLM documentation", "https://docs.vllm.ai/", "docs"]
    ],
    tip: "KV cache ki memory ka formula khud nikaalo aur apne model pe lagao. Ye ek calculation GPU sizing ke saare sawaal solve kar deti hai."
  },

  "llm-from-scratch": {
    title: "Build an LLM from scratch",
    subs: [
      "Implement a BPE tokenizer",
      "Implement the GPT architecture in PyTorch",
      "Pretrain a small model on a custom corpus",
      "Load pretrained GPT-2 weights into your own code",
      "Instruction-tune it and evaluate",
      "Read a modern training codebase end to end"
    ],
    res: [
      ["Let's reproduce GPT-2 (124M) (Karpathy)", "https://www.youtube.com/watch?v=l8pRSuU81PU", "video"],
      ["Stanford CS336: Language Modeling from Scratch", "https://cs336.stanford.edu/", "course"],
      ["LLMs-from-scratch code (Sebastian Raschka)", "https://github.com/rasbt/LLMs-from-scratch", "repo"],
      ["nanochat (Karpathy)", "https://github.com/karpathy/nanochat", "repo"]
    ],
    tip: "Ye depth wala topic hai, jaldi nahi. Ek baar GPT-2 khud train kar liya to LLMs ke baare mein kisi bhi interview mein confidence alag level ka hoga."
  },

  "multimodal": {
    title: "Multimodal AI",
    subs: [
      "Vision-language models, and how images become tokens",
      "Document AI: layout, OCR and VLM-based extraction",
      "Speech-to-text with Whisper; text-to-speech",
      "Image generation and editing APIs",
      "Multimodal RAG over PDFs and screenshots"
    ],
    res: [
      ["Vision Language Models Explained (Hugging Face)", "https://huggingface.co/blog/vlms", "article"],
      ["Hugging Face Audio Course", "https://huggingface.co/learn/audio-course", "course"],
      ["Whisper", "https://github.com/openai/whisper", "repo"]
    ],
    tip: "Document extraction real companies mein sabse zyada maanga jaane wala multimodal use case hai. Accuracy har field ke level pe measure karo."
  },

  "ai-security": {
    title: "LLM security and guardrails",
    subs: [
      "Direct and indirect prompt injection",
      "The lethal trifecta: private data, untrusted content, a way to exfiltrate",
      "Jailbreaks, and why filters alone fail",
      "OWASP Top 10 for LLM applications",
      "Least-privilege tools and human approval steps",
      "PII detection and redaction",
      "Output validation and red-teaming"
    ],
    res: [
      ["OWASP Top 10 for LLM Applications", "https://genai.owasp.org/llm-top-10/", "article"],
      ["Prompt injection series (Simon Willison)", "https://simonwillison.net/series/prompt-injection/", "article"],
      ["The lethal trifecta for AI agents (Simon Willison)", "https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/", "article"]
    ],
    tip: "Prompt injection ka koi pakka ilaaj nahi hai, isliye design se bachao: tools ko kam permission do, aur khatarnaak actions pe insaan se approval lo."
  },

  "llmops": {
    title: "LLMOps and production AI",
    subs: [
      "Tracing and observability with OpenTelemetry or Langfuse",
      "Exact and semantic caching",
      "Model routing and fallbacks",
      "Cost tracking per request, user and feature",
      "Prompt and config management across environments",
      "Streaming UX and latency budgets",
      "Feedback capture and the data flywheel",
      "Designing a generative AI platform end to end"
    ],
    res: [
      ["Building LLM applications for production (Chip Huyen)", "https://huyenchip.com/2023/04/11/llm-engineering.html", "article"],
      ["Building A Generative AI Platform (Chip Huyen)", "https://huyenchip.com/2024/07/25/genai-platform.html", "article"],
      ["Langfuse documentation", "https://langfuse.com/docs", "docs"],
      ["A Field Guide to Rapidly Improving AI Products (Hamel Husain)", "https://hamel.dev/blog/posts/field-guide/", "article"]
    ],
    tip: "'Building A Generative AI Platform' ko LLM system design ka cheat sheet samjho. Har component ke liye socho: tumhare project mein ye kahan hai?"
  },

  "ai-app-frontend": {
    title: "Frontends for AI apps",
    hi: ["CampusX: Agentic AI using LangGraph", "https://www.youtube.com/playlist?list=PLKnIA16_RmvYsvB8qkUQuJmJNuiCUJFPL", "Streamlit se chatbot UI banane wale videos"],
    subs: [
      "Rapid prototypes with Streamlit or Gradio",
      "Streaming tokens to the browser with Server-Sent Events",
      "Chat UI patterns: history, retries, citations, feedback buttons",
      "Next.js with the Vercel AI SDK",
      "Loading, error and partial-result states"
    ],
    res: [
      ["Streamlit documentation", "https://docs.streamlit.io/", "docs"],
      ["Gradio quickstart", "https://www.gradio.app/guides/quickstart", "docs"],
      ["AI SDK documentation (Vercel)", "https://ai-sdk.dev/docs/introduction", "docs"]
    ],
    tip: "Demo ke liye Streamlit kaafi hai, par ek baar streaming wala proper web UI bhi banao. Users ko latency UI se hi mehsoos hoti hai."
  },

  "ai-product": {
    title: "AI product thinking",
    subs: [
      "Picking use cases where AI clearly beats rules or people",
      "Designing for model uncertainty and errors",
      "Human in the loop and graceful fallbacks",
      "Measuring ROI: time saved, accuracy, adoption",
      "Build vs buy vs fine-tune decisions"
    ],
    res: [
      ["People + AI Guidebook (Google PAIR)", "https://pair.withgoogle.com/guidebook/", "article"],
      ["Identifying and scaling AI use cases (OpenAI)", "https://cdn.openai.com/business-guides-and-resources/identifying-and-scaling-ai-use-cases.pdf", "article"]
    ],
    tip: "Har AI feature ke liye pehle likho: model galat ho to user ke saath kya hoga? Is sawaal ka achha jawaab hi achha product hai."
  }
});
