/*
  Topic library: YOUR projects, from the basics up.

  Each topic maps to a project on the resume. The goal is simple: never again get caught not being
  able to explain something that is literally on your CV (the semantic-chunking moment). For every
  project you get the concepts to master from scratch, the best resources, hands-on exercises, and
  the interview questions an interviewer will actually drill you on.

  Uses the same format as core.js, plus:
    ex: [["Exercise", "What a good answer shows"], ...]
    iv: [["Interview question", "Model answer you could give"], ...]
*/
RM.addTopics({
  "rp-hybrid-rag": {
    title: "Project: Hybrid RAG chatbot (Qdrant + Neo4j)",
    subs: [
      "The whole architecture in one breath: dual Qdrant + FAQ index + policy graph, fused and reranked",
      "Dense retrieval over Qdrant collections, and why two collections",
      "Sparse/keyword retrieval for exact clause lookups (DSCSA, ASTM A36)",
      "RRF fusion of dense + sparse, with the 1/(k+rank) formula",
      "Cross-encoder reranking and the retrieve-50-keep-few fan-out",
      "File-type-aware chunking, and why it cut research time to minutes",
      "The Neo4j policy graph: 1,100+ clauses, verbatim text, exact lookups",
      "Zero drift: content-hash verification between retrieval and displayed text",
      "RAGAS evaluation on a 49-question golden set (faithfulness 0.74 -> 0.87)",
      "99.2% uptime: what that actually required operationally"
    ],
    res: [
      ["RAG From Scratch (LangChain)", "https://github.com/langchain-ai/rag-from-scratch", "course"],
      ["Rerankers and Two-Stage Retrieval (Pinecone)", "https://www.pinecone.io/learn/series/rag/rerankers/", "article"],
      ["Knowledge Graphs for RAG (DeepLearning.AI)", "https://www.deeplearning.ai/short-courses/knowledge-graphs-rag/", "course"],
      ["Ragas documentation", "https://docs.ragas.io/", "docs"],
      ["Building and evaluating RAG (freeCodeCamp, YouTube)", "https://www.youtube.com/watch?v=sVcwVQRHIc8", "video"]
    ],
    ex: [
      ["Write the one-paragraph system description of this project from memory, then draw the query path as boxes with arrows: query -> (dense + sparse) -> RRF -> rerank -> graph lookup -> answer. No notes.", "You can narrate your own architecture cold, name every box, and say why each exists. If any box makes you hesitate, that's exactly the gap an interviewer will find — drill it until the whole path is fluent."],
      ["Re-derive your own faithfulness improvement: list the concrete changes that moved 0.74 -> 0.87 and, for each, say whether it was a retrieval fix or a generation fix.", "A clean cause-and-effect list (reranking, file-type-aware chunking, prompt constraints, etc.) each tagged retrieval vs generation. This is the single most likely deep-dive on this project."],
      ["Explain content-hash zero-drift to a non-expert in 4 sentences, then to an engineer with the hashing detail.", "Two registers of the same answer: the plain-English 'we never let the AI reword the regulation; we check the exact text matches a fingerprint before showing it' and the technical 'hash stored on the node, re-hash at serve time, reject on mismatch'."]
    ],
    iv: [
      ["You mention semantic chunking on this project — what is it and why did you use it?", "Semantic chunking places chunk boundaries where the meaning shifts: you embed consecutive sentences and start a new chunk when their cosine similarity drops below a threshold, so each chunk is one coherent idea instead of an arbitrary 512-token slice. I used file-type-aware chunking so that tables, clause lists and prose were split differently — a regulatory clause stays whole rather than being cut mid-sentence, which is what let retrieval return a clean, citable unit and cut research time from hours to minutes. I validated the choice with RAGAS rather than assuming it helped."],
      ["Why fuse dense and sparse retrieval with RRF instead of using one retriever?", "Dense retrieval captures meaning and paraphrase but can miss an exact token; sparse/BM25 nails exact lexical matches like 'DSCSA' or 'ASTM A36' but misses synonyms. Regulatory lookups are full of exact identifiers, so I needed both. I fused them with Reciprocal Rank Fusion — each document scores sum of 1/(k+rank) across the two ranked lists — because the two retrievers produce scores on incomparable scales, and RRF combines by rank alone, rewarding documents that both retrievers rank highly without any fragile score normalisation."],
      ["Why add a cross-encoder reranker on top of retrieval?", "The bi-encoder retrieval is fast but approximate — it embeds query and document separately. A cross-encoder passes the query and a candidate together through the model so every query token attends to every document token, giving a much sharper relevance judgement. I retrieve a wide shortlist (top ~50) cheaply, then rerank it down to the few chunks that actually go in the prompt. That two-stage design is what sustained answer quality: recall from the bi-encoder, precision from the cross-encoder."],
      ["Why a Neo4j policy graph in addition to the vector store — what does the graph give you that vectors can't?", "Exactness and auditability. Vector search is fuzzy by design, which is unacceptable for a regulatory answer that must quote a clause verbatim. The graph holds 1,100+ clauses as nodes with the exact text and relationships, so I can resolve the precise clause and traverse references (multi-hop) deterministically. Crucially it enabled zero drift: each node carries a content hash of its verbatim text, and I verify the served text against that hash so the displayed answer is byte-identical to the source — the LLM routes and phrases around it but never rewrites the regulation."],
      ["How did you evaluate the system, and what does a 49-question golden set buy you?", "I built a 49-question golden set with known-good answers and ran RAGAS to get faithfulness, answer relevancy and context precision/recall. The golden set makes improvements attributable: when I changed chunking or added reranking I re-ran the same set and watched faithfulness move 0.74 -> 0.87 and context precision 0.81 -> 0.91, so I knew the change helped rather than guessing. It also became a regression test — I could change the pipeline without silently breaking answers."]
    ],
    tip: "Ye tumhara flagship project hai — interviewer isi pe sabse der tak rukega. Har number (0.74->0.87, 1100+ clauses, 99.2%) ke peeche 'kaise' aur 'kyun' dono fluent hone chahiye. Semantic chunking wali galti dobara nahi honi chahiye."
  },

  "rp-resume-parser": {
    title: "Project: Resume parser QLoRA fine-tune",
    subs: [
      "The goal: unstructured resume text -> schema-valid JSON",
      "Why fine-tune here instead of prompt or RAG",
      "4-bit quantization of the base (NF4) and what it costs",
      "LoRA: freeze the base, train low-rank A and B matrices",
      "Rank r, alpha, and target modules — what each knob does",
      "QLoRA = 4-bit base + LoRA adapters; training 0.96% of params",
      "Chat-template formatting and why it matters for instruct models",
      "SFT with TRL; data labelling and train/val split",
      "Reading the loss curve: diagnosing underfitting, guiding v2",
      "Evaluation: 92.8% valid JSON and 73.5% category accuracy on held-out"
    ],
    res: [
      ["smol-course (Hugging Face)", "https://github.com/huggingface/smol-course", "course"],
      ["Unsloth documentation", "https://docs.unsloth.ai/", "docs"],
      ["LoRA & QLoRA explained (Hugging Face PEFT docs)", "https://huggingface.co/docs/peft/index", "docs"],
      ["QLoRA: Efficient Finetuning of Quantized LLMs (paper)", "https://arxiv.org/abs/2305.14314", "paper"],
      ["LoRA & QLoRA Fine-tuning Explained In-Depth (Mark Hennings, YouTube)", "https://www.youtube.com/watch?v=t1caDsMzWBk", "video"]
    ],
    ex: [
      ["Write the LoRA update equation and annotate every symbol: W' = W + (alpha/r) * B * A. State the shapes of A and B for a d x d weight and count the trainable params for r=8.", "W frozen (d x d); A is r x d, B is d x r, so trainable params = 2*d*r instead of d^2. For r=8, d=4096 that's 65,536 vs 16.7M — a ~256x reduction on that layer. alpha/r scales the update. Being able to write this cold is the QLoRA interview."],
      ["Take your held-out eval numbers (92.8% valid JSON, 73.5% category accuracy) and propose what you'd try for v3 to lift category accuracy, justified by the loss curve you saw.", "A diagnosis-driven plan: if the loss curve showed underfitting (train loss still falling, not plateaued), the fixes are more epochs, higher rank, more/cleaner data, or more target modules — not regularisation. The reasoning matters more than the specific knob."]
    ],
    iv: [
      ["Explain LoRA. Why does training a low-rank update work almost as well as full fine-tuning?", "LoRA freezes the pretrained weight W and learns a low-rank update: W' = W + (alpha/r)·B·A, where A (r x d) and B (d x r) are tiny and r is much smaller than d. Only A and B train, cutting trainable parameters by orders of magnitude. It works because the weight change needed to adapt a model to a narrow task is itself low-rank — the task lives in a small subspace of the full weight space — so a rank-r update captures almost all of the useful adaptation. At inference you can merge B·A back into W, so there's no extra latency."],
      ["What does QLoRA add on top of LoRA, and what's the trade-off?", "QLoRA quantizes the frozen base model to 4-bit (NF4, a normal-float format tuned for normally-distributed weights) and trains the LoRA adapters in higher precision on top, using tricks like double quantization and paged optimizers to fit in memory. This is what let me fine-tune a 3B model on a single free T4. The trade-off is a small quality hit from 4-bit base weights, but because the adapters train in full precision and the base is only providing features, you keep ~90%+ of full fine-tuning quality at a fraction of the memory and cost."],
      ["What do rank r and alpha control, and how do you pick them?", "r is the capacity of the adapter — the rank of the update. Small r (4-8) is cheap and resists overfitting but may underfit a complex task; larger r adds capacity at more params and overfit risk. alpha scales the update (effective scale is alpha/r); a common recipe keeps alpha ~2x r. You pick them from the eval set and the loss curve: if you're underfitting, raise r or epochs; if you're overfitting, lower r, add data, or stop earlier. I chose mine to train under 1% of parameters while hitting my JSON-validity target."],
      ["When should you fine-tune versus prompt-engineer or use RAG?", "Prompt first — it's free and fast. Use RAG when the model lacks knowledge that lives in documents. Fine-tune when you need to change behaviour or format reliably that prompting can't pin down: strict output schemas, a consistent style, or a narrow task done at low cost on a small model. My resume parser is a format/behaviour problem — turn messy text into schema-valid JSON every time — which is a textbook fine-tune: a small model, fine-tuned, beats prompting a big one on both reliability and cost. I'd still reach for fine-tuning only after prompting plateaued on the eval set."],
      ["How did you read the loss curve, and what is underfitting?", "I plotted training (and ideally validation) loss over steps. Underfitting looks like a training loss that is still clearly decreasing at the end, or plateaus high — the model hasn't captured the task yet; the fix is more capacity or more training (higher rank, more epochs, more/better data). Overfitting is the opposite: training loss keeps falling while validation loss turns back up — the fix is less capacity, more data, or early stopping. My v1 curve indicated underfitting, which is why v2 adjusted training rather than adding regularisation."]
    ],
    tip: "QLoRA pe interviewer pakka LoRA ka equation aur rank/alpha poochega. W' = W + (alpha/r)·BA zubani aani chahiye, aur apne 0.96% params wale number ke peeche ka math bhi."
  },

  "rp-footfall": {
    title: "Project: Edge footfall counting (YOLO + Kalman + Hungarian)",
    subs: [
      "The pipeline: detect -> track -> count, on CPU, ~25ms/frame",
      "YOLO11n person detection, and tuning it for CPU inference",
      "Why detection alone can't count: you need identity across frames",
      "Tracking-by-detection and the SORT algorithm",
      "A 7-D constant-velocity Kalman filter: state, predict, update",
      "Process vs measurement noise, and what the filter smooths",
      "Data association as assignment over an IoU cost matrix",
      "The Hungarian algorithm for optimal assignment",
      "Track lifecycle: birth, confirmation, and death management",
      "Counting logic: line crossing vs region, avoiding double counts"
    ],
    res: [
      ["Ultralytics YOLO docs (detection + tracking)", "https://docs.ultralytics.com/modes/track/", "docs"],
      ["SORT: Simple Online and Realtime Tracking (paper)", "https://arxiv.org/abs/1602.00763", "paper"],
      ["The Kalman Filter, visually (Bzarg / 'How a Kalman filter works in pictures')", "https://www.bzarg.com/p/how-a-kalman-filter-works-in-pictures/", "article"],
      ["Hungarian algorithm explained (Wikipedia)", "https://en.wikipedia.org/wiki/Hungarian_algorithm", "article"],
      ["Object tracking with SORT / DeepSORT (YouTube search)", "https://www.youtube.com/results?search_query=SORT+DeepSORT+object+tracking+kalman+hungarian+explained", "video"]
    ],
    ex: [
      ["Implement a 1-D constant-velocity Kalman filter from scratch (position + velocity) and track a noisy signal. Plot raw measurements vs the filtered estimate.", "A working predict/update loop where the filtered line is visibly smoother and lags less than a moving average. You should be able to point at the predict step (state moves by velocity) and the update step (blend prediction with measurement by the Kalman gain)."],
      ["Build a 3x3 IoU cost matrix for 3 predicted boxes vs 3 detections and solve the assignment by hand, then check it against scipy.optimize.linear_sum_assignment.", "The matrix, the optimal matching, and agreement with scipy. This is exactly the data-association step in your tracker — being able to do it by hand proves you understand what Hungarian is choosing."]
    ],
    iv: [
      ["Why do you need a Kalman filter if YOLO already detects people every frame?", "Detection gives you boxes per frame but no identity — it can't tell that the person at frame t is the same person at frame t+1, and detections are noisy and occasionally missing. The Kalman filter maintains a motion model per track (position and velocity), predicts where each track should be in the next frame, and updates that prediction with the new detection. That prediction is what lets me associate detections to existing tracks, bridge a frame where the detector missed someone, and smooth jittery boxes — which is the difference between a wobbly detector and a stable count."],
      ["Walk me through the Kalman filter's predict and update steps.", "Predict: advance the state with the motion model (constant velocity: new position = position + velocity·dt) and grow the covariance by the process noise, because uncertainty increases when you extrapolate. Update: take a measurement (the matched detection), compute the Kalman gain from the ratio of prediction uncertainty to measurement uncertainty, and blend — if the measurement is trusted the estimate moves toward it, if it's noisy the estimate stays near the prediction — then shrink the covariance. It's a recursive 'predict then correct' loop, optimal under linear-Gaussian assumptions."],
      ["How does data association work in your tracker, and why the Hungarian algorithm?", "Each frame I have N predicted track boxes and M new detections. I build an N x M cost matrix where the cost is 1 - IoU (so high overlap = low cost), then solve for the assignment that minimises total cost. Greedy matching (always take the best pair) can make a locally-good choice that forces a bad one later; the Hungarian algorithm finds the globally optimal one-to-one assignment in polynomial time. Unmatched detections may spawn new tracks (birth); unmatched tracks age and, after enough misses, die."],
      ["How do you manage track birth and death, and avoid double counting?", "A new detection that matches no existing track starts a tentative track; it's only confirmed after it's matched for a few consecutive frames, which filters out flicker false-positives. A track that goes unmatched for a configured number of frames is deleted (death), so a person who leaves doesn't linger. For counting I use a crossing rule — increment only when a confirmed track's centroid crosses the counting line in a given direction — rather than counting presence, so someone loitering on the line isn't counted repeatedly."],
      ["Why YOLO11n and how did you hit ~25ms/frame on CPU?", "The 'n' (nano) variant is the smallest YOLO11 model — far fewer parameters than s/m/l — which trades a little accuracy for speed, exactly right for CPU-only, edge deployment where there's no GPU. To hit ~25ms (~30 FPS) I kept the model small, ran at a modest input resolution, and made tracking cheap (Kalman + Hungarian are lightweight linear algebra, not another network). The design principle: spend the compute budget on detection and keep association nearly free."]
    ],
    tip: "CV interview mein Kalman ka predict/update aur Hungarian kyun (greedy nahi) — ye do cheezein pakki poochi jaayengi. Ek baar 1-D Kalman khud likh lo, phir kabhi atkoge nahi."
  },

  "rp-bidaf-qa": {
    title: "Project: Extractive QA with BiDAF",
    subs: [
      "Extractive QA: predict an answer span (start, end) in a passage",
      "SQuAD, and the F1 vs Exact Match metrics",
      "Word embeddings (GloVe) plus character-level CNN embeddings",
      "Why character embeddings help with rare and OOV words",
      "The bidirectional attention flow idea",
      "Context-to-query and query-to-context attention",
      "Why 'attention flows both ways' matters vs one-directional",
      "Modelling layer (BiLSTM) and span start/end prediction",
      "Your result in context: F1 68.1, EM 55.4"
    ],
    res: [
      ["Bidirectional Attention Flow for Machine Comprehension (BiDAF paper)", "https://arxiv.org/abs/1611.01603", "paper"],
      ["Stanford CS224N (NLP with Deep Learning) lectures", "https://web.stanford.edu/class/cs224n/", "course"],
      ["The SQuAD dataset and leaderboard", "https://rajpurkar.github.io/SQuAD-explorer/", "docs"],
      ["Attention mechanisms explained (StatQuest, YouTube)", "https://www.youtube.com/watch?v=PSs6nxngL6k", "video"]
    ],
    ex: [
      ["Explain F1 and Exact Match for SQuAD with a worked example where predicted span is 'the 1945 treaty' and gold is '1945 treaty'. Compute both.", "EM = 0 (strings differ after normalisation if 'the' remains). F1 is computed on token overlap: precision and recall over shared tokens, so partial credit > 0. The point: EM is strict, F1 rewards partial spans, which is why F1 > EM on your numbers."],
      ["Draw BiDAF's two attention directions as a diagram and write one sentence on what each contributes.", "Context-to-query: for each context word, which query words matter (query-aware context). Query-to-context: which context words are most relevant to any query word. Both feed the modelling layer. The diagram + the two sentences is the whole intuition."]
    ],
    iv: [
      ["What does 'bidirectional attention flow' mean and why is it better than single-direction attention?", "BiDAF computes attention in both directions between the passage (context) and the question (query), and critically does not collapse the query into a single summary vector early. Context-to-query attention tells each context word which query words are relevant; query-to-context attention highlights which context words matter most to the query. Keeping both and letting them 'flow' to the next layer, without an early summarisation bottleneck, preserves more information than a one-directional attention that compresses the query first — which is why it did well on span extraction."],
      ["Why add character-level CNN embeddings on top of GloVe word embeddings?", "GloVe gives a fixed vector per known word but has no vector for out-of-vocabulary or rare words, and no sense of sub-word structure (prefixes, suffixes, misspellings, numbers). A character-level CNN reads the characters of a word and learns morphology, so it can represent unseen tokens and spelling variants. Concatenating char-CNN with GloVe gives both the semantic prior of pretrained word vectors and robustness to rare/OOV words — important in QA where answers are often rare named entities."],
      ["Explain F1 vs Exact Match on SQuAD, and why they differ.", "Exact Match is binary: 1 only if the predicted span, after normalisation (lowercasing, stripping articles and punctuation), equals the gold span exactly. F1 is token-level: it treats the predicted and gold spans as bags of tokens and computes the harmonic mean of precision and recall on their overlap, giving partial credit when the span is close but not identical. F1 is always >= EM; the gap tells you how often you're nearly right (correct region, wrong boundaries). My F1 68.1 vs EM 55.4 shows a meaningful chunk of answers had the right content with slightly off boundaries."]
    ],
    tip: "BiDAF purana hai par interviewer isse attention fundamentals test karta hai. 'Dono direction, bina early summarisation' wali line aur char-CNN kyun — bas yahi do points clear rakho."
  },

  "rp-multiagent": {
    title: "Project: Multi-agent analytics (LangGraph)",
    subs: [
      "The system: supervisor + ReAct agents over a manifest tool registry",
      "Decomposing a natural-language question into tool calls",
      "The supervisor pattern: one router delegates to specialist agents",
      "ReAct: reason, act (call a tool), observe, repeat",
      "The query-gateway: letting business users self-serve without SQL",
      "State in LangGraph: nodes, edges, and checkpointing",
      "When multi-agent helps and when a simple workflow is enough",
      "Guardrails: step limits, cost limits, loop prevention"
    ],
    res: [
      ["Building effective agents (Anthropic)", "https://www.anthropic.com/engineering/building-effective-agents", "article"],
      ["Introduction to LangGraph (LangChain Academy, free)", "https://academy.langchain.com/courses/intro-to-langgraph", "course"],
      ["LangGraph multi-agent supervisor (docs)", "https://langchain-ai.github.io/langgraph/", "docs"],
      ["LangGraph multi-agent tutorial (LangChain, YouTube)", "https://www.youtube.com/watch?v=hvAPnpSfSGo", "video"]
    ],
    ex: [
      ["Describe your supervisor pattern, then argue the opposite: for which questions would a single plain workflow have been simpler and cheaper than multi-agent? List two.", "An honest boundary: multi-agent earns its cost when questions are open-ended and route to different specialists; a fixed, known 2-step question (e.g. 'total spend last month') is cheaper as a hardcoded workflow. Interviewers respect knowing when NOT to use agents."],
      ["Add three guardrails to a toy agent loop: a max-steps cap, a per-run cost cap, and loop detection. Show what happens when each triggers.", "A loop that halts cleanly on step limit, aborts on cost limit, and detects a repeated state to break an infinite cycle — with a sensible fallback message rather than running forever."]
    ],
    iv: [
      ["Explain the supervisor multi-agent pattern you used and when it's the right choice.", "A central supervisor agent receives the request and decides which specialist sub-agent should handle each turn, delegates to it, gets control back, and repeats until done. Every handoff is mediated by that single decision-maker, which keeps routing coherent and debuggable. It fits 2-5 agents with clear, separable roles and dynamic routing — like decomposing a procurement question into the right specialist (spend analysis vs cost analysis) via a tool registry. It's preferable to a peer 'swarm' when you want one authority deciding the flow rather than agents negotiating locally."],
      ["What is the ReAct pattern?", "ReAct interleaves Reasoning and Acting: the model thinks about what to do, takes an action (calls a tool), observes the result, then reasons again with that new information, looping until it can answer. It beats a single plan-then-execute pass because the model adapts to what tools actually return — if a query comes back empty, it can reconsider rather than blindly continuing. The cost is more LLM calls and the risk of loops, which is why you cap steps."],
      ["When should you NOT use a multi-agent system?", "When a simple workflow solves it. Multi-agent systems add latency, cost, and failure surface (agents miscommunicating, loops, state conflicts). If the task is a fixed sequence of known steps, a deterministic pipeline or a single augmented LLM is cheaper and more reliable. The rule of thumb from Anthropic's 'Building effective agents' is to reach for the simplest thing that works and only add agentic autonomy when the problem genuinely needs open-ended routing or iteration — which is exactly the self-serve, ad-hoc analytics case where questions aren't known ahead of time."]
    ],
    tip: "Agent interview ka trap sawaal: 'agent kab NAHI use karna chahiye'. Isska confident jawaab (simple workflow kaafi ho to wahi) tumhe baaki candidates se alag karta hai."
  },

  "rp-clickhouse": {
    title: "Project: Analytics migration (Postgres to ClickHouse)",
    subs: [
      "Row-store vs column-store: how data is laid out on disk",
      "Why columnar wins for analytical (OLAP) scans and aggregations",
      "Why row-store (Postgres) wins for transactional (OLTP) point writes",
      "ClickHouse MergeTree, primary key / sort order, and sparse index",
      "Compression: why columns of similar values compress hugely",
      "Python-based SQL pipelines on AWS to move and reshape the data",
      "Sub-second queries: what made dashboards go from minutes to instant",
      "When NOT to migrate: the cost of leaving Postgres"
    ],
    res: [
      ["ClickHouse documentation", "https://clickhouse.com/docs", "docs"],
      ["Why ClickHouse is fast (ClickHouse blog)", "https://clickhouse.com/docs/en/concepts/why-clickhouse-is-so-fast", "article"],
      ["Row vs columnar storage explained (YouTube search)", "https://www.youtube.com/results?search_query=columnar+vs+row+storage+database+OLAP+explained", "video"]
    ],
    ex: [
      ["Write the same aggregation query ('sum spend by vendor by month') against a row model and a columnar model, and explain which columns each engine has to read from disk.", "Row-store reads whole rows even to sum one column; column-store reads only the vendor, month, and spend columns. On a wide table that's a 10x+ I/O difference — which is the whole reason the dashboards went sub-second."],
      ["Explain to a sceptical manager why you'd keep Postgres for the app but add ClickHouse for analytics, in 3 sentences.", "OLTP vs OLAP: Postgres is right for the app's many small reads/writes with transactions; ClickHouse is right for scanning millions of rows to aggregate. You don't replace one with the other — you route each workload to the engine built for it."]
    ],
    iv: [
      ["Why is a columnar database like ClickHouse faster than Postgres for analytics?", "Analytical queries scan many rows but touch few columns (e.g. sum one metric grouped by two dimensions). A row-store keeps each row's fields together, so to read one column it still pulls whole rows off disk; a column-store stores each column contiguously, so it reads only the columns the query needs — a huge I/O saving on wide tables. Columns also compress far better because consecutive values are similar (same type, often repeated), and ClickHouse adds vectorised execution and a sparse primary index over the sort order. Together that's what turned minute-long dashboard queries into sub-second ones."],
      ["When would you NOT move to ClickHouse — what is Postgres still better at?", "Transactional (OLTP) workloads: frequent single-row inserts, updates and deletes, strong multi-statement ACID transactions, enforced constraints and foreign keys, and low-latency point lookups by primary key. ClickHouse is optimised for append-mostly, read-heavy analytics and is weak at single-row mutations and transactions. So the right design is to keep Postgres as the system of record for the application and use ClickHouse as the analytics layer fed by pipelines — which is exactly the migration I did: I didn't abandon Postgres, I routed the analytical load to the engine built for it."]
    ],
    tip: "Row vs column storage ka I/O argument clear rakho — yahi poochha jaata hai. Aur 'migration' ka matlab 'Postgres hata diya' nahi: OLTP Postgres, OLAP ClickHouse, dono ka apna kaam."
  },

  "rp-ocr-pipeline": {
    title: "Project: OCR purchase-order extraction",
    subs: [
      "OCR basics: detection of text regions then recognition of characters",
      "Why PO documents are hard: varied layouts across suppliers",
      "Deploying an OCR model on a GPU server for throughput",
      "Serving it behind a Docker-containerised FastAPI endpoint",
      "Vendor-specific extraction logic over the raw OCR output",
      "Layout / key-value extraction vs plain text dump",
      "Measuring extraction accuracy field by field",
      "When to use a VLM vs a dedicated OCR model"
    ],
    res: [
      ["Document AI / Vision Language Models Explained (Hugging Face)", "https://huggingface.co/blog/vlms", "article"],
      ["FastAPI documentation", "https://fastapi.tiangolo.com/", "docs"],
      ["Docker get started", "https://docs.docker.com/get-started/", "docs"],
      ["How OCR + document extraction works (YouTube search)", "https://www.youtube.com/results?search_query=how+OCR+works+document+data+extraction+explained", "video"]
    ],
    ex: [
      ["Containerise a tiny FastAPI endpoint that accepts an image and returns extracted text, and write the Dockerfile. Note where you'd pin the GPU/runtime.", "A minimal, runnable FastAPI + Dockerfile, with awareness of the model-serving concerns: loading the model once at startup (not per request), and the GPU base image/runtime for inference."],
      ["Design a field-level accuracy report for PO extraction (PO number, vendor, line items, totals). Which fields would you weight most and why?", "A per-field accuracy table with business-weighted importance — totals and PO number matter most (a wrong total is costly), free-text notes least. Shows you measure extraction where it actually hurts, not just overall character accuracy."]
    ],
    iv: [
      ["How does an OCR pipeline work, and why was vendor-specific logic needed?", "OCR is two stages: text detection (find the regions/boxes containing text) and text recognition (read the characters in each region), yielding raw text with positions. But a purchase order isn't free text — the PO number, vendor, line items and totals sit in different places for each supplier's template. So on top of the raw OCR I added vendor-specific extraction logic to map detected text to the right fields per template. The OCR reads; the extraction layer understands the layout. This is what let it handle diverse PO formats at scale instead of only one supplier's."],
      ["Why serve the model behind a containerised FastAPI endpoint on a GPU instead of running it inline?", "Separating the model into its own FastAPI service means the OCR runs on a dedicated GPU box sized for inference, loads the model once at startup, and serves many requests concurrently — rather than every caller paying cold-start and competing for resources. Docker makes that deployment reproducible (same CUDA/runtime everywhere) and easy to scale horizontally. It also decouples the heavy inference from the rest of the app, so the extraction service can be scaled, monitored and updated independently."]
    ],
    tip: "OCR ko 'do stage: detect phir recognise' aur 'vendor-specific layout logic' — yahi do cheezein saaf bolo. Serving side pe 'model startup pe load hota hai, request pe nahi' wali baat impress karti hai."
  }
});
