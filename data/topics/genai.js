/*
  Topic library: Generative AI depth.

  These are the deep, interview-heavy topics that sit on top of the LLM library in llm.js.
  They add two optional fields beyond the usual format (see core.js):

    ex: [["Exercise prompt", "What a good solution shows"], ...]   // hands-on practice
    iv: [["Interview question", "Model answer"], ...]              // click-to-reveal cards + Practice mode

  Keep answers tight and correct: they are shown verbatim when you self-score in Practice.
*/
RM.addTopics({
  "chunking": {
    title: "Chunking strategies for RAG",
    hi: ["CampusX: Generative AI using LangChain", "https://www.youtube.com/playlist?list=PLKnIA16_RmvaTbihpo4MtzVm4XOQa0ER0", "Text splitters wala section"],
    subs: [
      "Why chunk at all: context limits, retrieval precision, cost",
      "Fixed-size chunking with token overlap, and where it breaks",
      "Recursive character splitting: the strong default",
      "Structure-aware splitting: by heading, markdown, code block",
      "Semantic chunking: split on embedding-similarity drops between sentences",
      "Late chunking: embed the whole document first, then split the token embeddings",
      "Parent-document / hierarchical: retrieve small, return the enclosing parent",
      "Agentic / proposition chunking with an LLM, and its cost",
      "Choosing chunk size and overlap empirically from an eval set",
      "Attaching metadata: source, section, page, headings"
    ],
    res: [
      ["RAG Chunking Strategies: The 2026 Benchmark Guide (PremAI)", "https://www.premai.io/blog/rag-chunking-strategies-the-2026-benchmark-guide/", "article"],
      ["Chunking strategies (Pinecone)", "https://www.pinecone.io/learn/chunking-strategies/", "article"],
      ["5 Levels of Text Splitting (Greg Kamradt)", "https://github.com/FullStackRetrieval-com/RetrievalTutorials/blob/main/tutorials/LevelsOfTextSplitting/5_Levels_Of_Text_Splitting.ipynb", "repo"],
      ["Late Chunking (Jina AI)", "https://jina.ai/news/late-chunking-in-long-context-embedding-models/", "article"]
    ],
    ex: [
      ["Take one PDF and chunk it three ways: fixed 512-token, recursive 512-token with 64 overlap, and semantic. Print 3 sample chunks from each and eyeball which splits cut a sentence or a table in half.", "You should see fixed-size slicing mid-sentence and mid-table; recursive respecting paragraph/line boundaries; semantic keeping topically-coherent sentences together. The point is to feel the failure modes, not to declare a winner yet."],
      ["Build a 20-question eval set over that PDF and measure recall@5 for each chunking strategy using the same embedding model and retriever. Put the numbers in a table.", "A real ablation table (strategy x recall@5) with identical everything else. Expect recursive to be a strong baseline; semantic may win recall but can lose end-to-end accuracy. The deliverable is the measured table plus a one-line recommendation."],
      ["Implement parent-document retrieval: index small child chunks but return the enclosing section to the LLM. Compare answer quality against returning the raw child chunk.", "Child chunks give sharp retrieval; returning the parent gives the model enough context to answer. You should be able to show a case where the child alone was too fragmentary to answer and the parent fixed it."]
    ],
    iv: [
      ["What is semantic chunking and how does it differ from fixed-size or recursive chunking?", "Fixed-size splits every N tokens regardless of meaning; recursive splits on a priority list of separators (paragraphs, then lines, then sentences) so it respects structure but still by length. Semantic chunking embeds sentences and places a boundary where the cosine similarity between consecutive sentences drops below a threshold (a 'semantic shift'), so each chunk is one coherent idea. It improves retrieval recall but is more expensive and, in several 2026 benchmarks, does not always beat recursive on end-to-end accuracy — so you justify it with evals, not vibes."],
      ["What is late chunking and what problem does it solve?", "Normally you chunk first then embed each chunk independently, so a chunk loses the surrounding context (a pronoun like 'it' or 'the aforementioned clause' has no referent). Late chunking uses a long-context embedding model to embed the whole document first, then pools the token-level embeddings into chunk vectors. Each chunk embedding therefore carries document-wide context. Use it when failures are referential/cross-sectional and the document fits the embedding model's context window."],
      ["How do you choose chunk size and overlap?", "Empirically, from a labelled eval set — never a guess. Smaller chunks give sharper retrieval but can fragment an answer; larger chunks keep context but dilute the embedding and waste tokens. Overlap (often ~10-20%) stops an answer being split across a boundary. Sweep a few sizes, measure recall@k and end-to-end faithfulness, and pick the knee. Also match chunk size to the question type: factoid QA wants small, summarisation wants large."],
      ["A RAG system returns confident but wrong answers. How does chunking factor into debugging?", "First split the failure: did retrieval bring the right chunk at all, or did it retrieve well and the model still answered wrong? If the right fact exists in the doc but never appears in the retrieved context, chunking is a prime suspect — the fact may be split across a boundary, buried in an over-large chunk, or stripped of the context needed to match the query. Fixes: add overlap, try parent-document or late chunking, attach heading metadata, or add a reranker if retrieval is close but mis-ordered."]
    ],
    tip: "Semantic chunking interviews mein bahut poocha jaata hai — isliye teen cheezein ratne ke bajaye khud implement karke recall measure karo. Jo table tum bana loge, wahi tumhara best answer hai."
  },

  "hybrid-rerank": {
    title: "Hybrid search, fusion and reranking",
    subs: [
      "Sparse (BM25) vs dense retrieval: what each is good and bad at",
      "Why hybrid beats either alone: lexical exact-match plus semantic recall",
      "Reciprocal Rank Fusion (RRF) and the 1/(k+rank) formula",
      "Weighted score fusion and the normalisation problem",
      "Bi-encoders for retrieval vs cross-encoders for reranking",
      "Cross-encoder rerankers: Cohere Rerank, BGE, MiniLM",
      "ColBERT and late-interaction retrieval",
      "How many to retrieve (top-k) vs how many to rerank vs how many to keep",
      "Measuring the lift: nDCG, MRR, recall@k before and after"
    ],
    res: [
      ["Hybrid search (Qdrant docs)", "https://qdrant.tech/articles/hybrid-search/", "article"],
      ["Rerankers and Two-Stage Retrieval (Pinecone)", "https://www.pinecone.io/learn/series/rag/rerankers/", "article"],
      ["Reciprocal Rank Fusion explained (Elastic docs)", "https://www.elastic.co/guide/en/elasticsearch/reference/current/rrf.html", "docs"],
      ["ColBERT repository", "https://github.com/stanford-futuredata/ColBERT", "repo"]
    ],
    ex: [
      ["Implement RRF by hand: given two ranked lists (BM25 and dense) for the same query, compute the fused ranking with k=60 and show your arithmetic for the top 3 documents.", "For each doc, score = sum over lists of 1/(k + rank_in_that_list). A doc ranked 1st by BM25 and 3rd by dense scores 1/61 + 1/63. Documents that appear high in both lists float to the top even if neither list ranked them first. The deliverable is the per-doc arithmetic and the final order."],
      ["Add a cross-encoder reranker on top of your hybrid retriever: retrieve top-50, rerank to top-5. Measure nDCG@5 and latency with and without the reranker.", "A table showing the reranker lifts ranking quality (higher nDCG) at a latency cost. You should be able to state the trade-off in one sentence and the retrieve-then-rerank fan-out you chose (e.g. 50 -> 5)."]
    ],
    iv: [
      ["Why use a cross-encoder for reranking instead of just using it for retrieval?", "A bi-encoder embeds the query and each document separately, so you can pre-compute document vectors and do fast approximate nearest-neighbour search over millions — cheap but each side never sees the other. A cross-encoder feeds the query and a document together through the model, letting every query token attend to every document token, which is far more accurate but costs one full forward pass per pair. You cannot run that over a whole corpus, so you use the cheap bi-encoder to get ~50 candidates, then the expensive cross-encoder to re-order the shortlist. Best of both: recall from the bi-encoder, precision from the cross-encoder."],
      ["Explain Reciprocal Rank Fusion and why it's used instead of just adding scores.", "RRF gives each document a score of sum over result lists of 1/(k + rank), where rank is its position in that list and k is a constant (commonly 60). It fuses rankings using only the ranks, so it ignores the raw scores — which is exactly what you want when combining BM25 scores and cosine similarities that live on totally different, non-comparable scales. Adding raw scores would require careful normalisation and one system could dominate; RRF sidesteps that and rewards documents that rank well across multiple retrievers."],
      ["When does hybrid search beat pure dense retrieval?", "When exact lexical matches matter: identifiers, error codes, product SKUs, legal clause numbers, rare proper nouns, acronyms. Dense embeddings capture meaning but can miss an exact token the user typed; BM25 nails exact matches but misses paraphrases. Hybrid gets both. In a resume example: a policy lookup like 'DSCSA' or 'ASTM A36' is a lexical needle — BM25/sparse catches it, dense alone might retrieve topically-similar but wrong clauses."]
    ],
    tip: "RRF ka formula aur cross-encoder vs bi-encoder ka fark zubani yaad rakho — ye do sawaal RAG interview mein lagbhag guaranteed hain."
  },

  "graphrag": {
    title: "Knowledge graphs and GraphRAG",
    subs: [
      "Triples: entities, relationships, properties",
      "Property graphs and Cypher basics (Neo4j)",
      "Extracting a graph from text with an LLM, and dedup",
      "When a graph beats vector RAG: multi-hop, aggregation, exact lookups",
      "GraphRAG: community detection and global vs local search",
      "Policy / rule graphs for verbatim, auditable answers",
      "Content-hash verification to guarantee zero drift from source",
      "Combining a vector index with a graph in one pipeline"
    ],
    res: [
      ["From Local to Global: GraphRAG (Microsoft Research)", "https://www.microsoft.com/en-us/research/blog/graphrag-unlocking-llm-discovery-on-narrative-private-data/", "article"],
      ["Neo4j GraphAcademy (free courses)", "https://graphacademy.neo4j.com/", "course"],
      ["Knowledge Graphs for RAG (DeepLearning.AI short course)", "https://www.deeplearning.ai/short-courses/knowledge-graphs-rag/", "course"],
      ["GraphRAG repository (Microsoft)", "https://github.com/microsoft/graphrag", "repo"]
    ],
    ex: [
      ["Model 10 short policy sentences as a Neo4j property graph (entities + relationships), load them, and write a Cypher query that answers a 2-hop question vector search would struggle with (e.g. 'which rules reference a clause that was superseded?').", "A small graph plus a MATCH query traversing two relationships. The point: multi-hop and 'reference-of-a-reference' questions are natural in Cypher but need lucky retrieval in pure vector RAG."],
      ["Build a content-hash check: hash each source clause, store it on the graph node, and verify at answer time that the text served matches the hash. Deliberately corrupt one node and show the check catches it.", "A node carrying both the verbatim text and its hash; a verification step that re-hashes before serving and rejects/flags a mismatch. This is how you guarantee the answer text is byte-identical to the source (zero drift)."]
    ],
    iv: [
      ["When would you choose a knowledge graph over a vector database for retrieval?", "When the question needs structure that embeddings blur: multi-hop reasoning ('A reports to B who owns C'), aggregation ('how many certifications does supplier X hold?'), and exact, auditable lookups where paraphrase is unacceptable (regulatory clauses). Vectors are great for fuzzy semantic recall over unstructured text; graphs are great for precise relationships and exact entities. Many production systems use both: vector index for the fuzzy semantic half, a graph for exact lookups and relationship traversal."],
      ["How do you guarantee an answer is faithful to the source — zero drift — in a regulated domain?", "Don't let the LLM paraphrase the authoritative text. Store the verbatim clause on a graph node together with a content hash of it; at answer time, resolve the exact node, re-hash the stored text, verify it matches, and return that text (with a citation) rather than a generated summary. The LLM is used to route to the right clause and phrase around it, not to restate the regulation. Any mismatch is a hard failure the system refuses rather than guesses through."],
      ["What is GraphRAG's global search and when does it help?", "GraphRAG builds a graph of entities and relationships, runs community detection (e.g. Leiden) to cluster related entities, and pre-summarises each community. 'Local' search answers entity-specific questions by traversing the neighbourhood; 'global' search answers corpus-wide, thematic questions ('what are the main themes across all documents?') by map-reducing over the community summaries. It helps when the answer requires synthesising across the whole corpus, which naive top-k vector retrieval cannot assemble."]
    ],
    tip: "Agar tumne Neo4j policy graph banaya hai to zero-drift aur content-hash wali story numbers ke saath taiyaar rakho — interviewer isi pe deep jaata hai."
  },

  "rag-evaluation": {
    title: "RAG evaluation with RAGAS",
    subs: [
      "Why offline evals before shipping, and error analysis on real traces",
      "Retrieval metrics: context precision and context recall",
      "Generation metrics: faithfulness and answer relevancy",
      "How faithfulness is computed (claims grounded in context)",
      "Building a golden question-answer set, and synthetic generation",
      "Separating retrieval misses from generation misses",
      "Tuning the pipeline to move a metric (e.g. faithfulness 0.74 -> 0.87)",
      "Regression tests in CI; online evals with user feedback"
    ],
    res: [
      ["Ragas documentation", "https://docs.ragas.io/", "docs"],
      ["Your AI Product Needs Evals (Hamel Husain)", "https://hamel.dev/blog/posts/evals/", "article"],
      ["Evaluating RAG pipelines (Pinecone)", "https://www.pinecone.io/learn/series/vector-databases-in-production-for-busy-engineers/rag-evaluation/", "article"],
      ["RAGAS paper", "https://arxiv.org/abs/2309.15217", "paper"]
    ],
    ex: [
      ["Build a 30-question golden set for your RAG app and compute RAGAS faithfulness, answer relevancy, context precision and context recall. Record the four numbers.", "Four baseline metrics on a real set. You should be able to point at which metric is weakest and therefore which half of the system (retrieval vs generation) to fix first."],
      ["Low context recall but high faithfulness: change one retrieval knob (chunking, top-k, or add a reranker), re-run, and show the metric move. Write one sentence on cause and effect.", "A before/after table isolating a single change, plus the causal story: low recall means the right context wasn't retrieved, so you fix retrieval, and context recall should rise without hurting faithfulness."]
    ],
    iv: [
      ["How is faithfulness computed in RAGAS, and what does a low score tell you?", "Faithfulness measures whether the generated answer is grounded in the retrieved context. RAGAS breaks the answer into individual claims, then checks each claim against the context and scores the fraction that can be inferred from it. A low faithfulness score means the model is hallucinating or adding unsupported detail — a generation-side problem (tighten the prompt to 'answer only from context', lower temperature, add citations), not necessarily a retrieval problem."],
      ["Context precision vs context recall — what's the difference and which do you fix first?", "Context recall asks: of the information needed to answer, how much did retrieval actually bring back? Context precision asks: of what was retrieved, how much was relevant (and ranked near the top)? Low recall means the right chunk never arrived — fix chunking/top-k/embeddings. Low precision means you retrieved noise — fix with reranking or a tighter query. Fix recall first: you can't rerank your way to a chunk you never retrieved."],
      ["You improved faithfulness from 0.74 to 0.87. Walk me through how you'd have done it.", "Start with error analysis: read ~50 low-faithfulness traces and categorise the failures. Typical levers: ensure retrieval actually contains the answer (so the model isn't forced to guess), rerank so the relevant chunk is in the prompt and near the top, constrain the prompt to answer strictly from context and say 'I don't know' otherwise, lower temperature, and add file-type-aware chunking so tables/structured data aren't mangled. Re-measure after each change on the same golden set so the lift is attributable, and lock it with a CI regression test."]
    ],
    tip: "Evals hi asli AI engineering skill hai. '0.74 se 0.87' jaisa number bolo to peeche ka method — error analysis, ek-ek knob, same golden set — bhi ready rakho."
  },

  "query-transform": {
    title: "Query understanding and transformation",
    subs: [
      "Query rewriting: fixing vague or conversational queries",
      "Query decomposition for multi-part questions",
      "HyDE: generate a hypothetical answer, embed that",
      "Multi-query: fan out paraphrases, fuse the results",
      "Step-back prompting for broader context",
      "Routing: pick the right index, tool, or retriever",
      "Metadata filters extracted from the query"
    ],
    res: [
      ["Query Transformations (LangChain blog)", "https://blog.langchain.dev/query-transformations/", "article"],
      ["RAG From Scratch: query translation (LangChain)", "https://github.com/langchain-ai/rag-from-scratch", "course"],
      ["Precise Zero-Shot Dense Retrieval without Relevance Labels (HyDE paper)", "https://arxiv.org/abs/2212.10496", "paper"]
    ],
    ex: [
      ["Implement HyDE: for a hard query, ask the LLM to write a hypothetical passage that would answer it, embed that passage, and retrieve with it. Compare retrieved chunks against embedding the raw query.", "HyDE often retrieves better for terse or jargon-light queries because the hypothetical answer 'looks like' the target documents in embedding space. Show a query where raw-query retrieval missed and HyDE hit."],
      ["Add a router that sends 'exact policy lookup' queries to a keyword/graph path and 'open-ended' queries to the vector path. Test it on 10 mixed queries.", "A small classifier or LLM router plus two retrieval paths, and a table of which path each query took and whether it was correct. The lesson: not every query should hit the same retriever."]
    ],
    iv: [
      ["What is HyDE and why can it beat embedding the raw query?", "HyDE (Hypothetical Document Embeddings) asks the LLM to generate a hypothetical answer to the query, then embeds that answer and uses it for retrieval instead of the query. It works because a short or jargon-sparse query often sits far from the relevant passages in embedding space, whereas a generated full-sentence 'answer' resembles the target documents and lands closer to them. The risk: if the model hallucinates the hypothetical, it can steer retrieval wrong, so it's best paired with reranking."],
      ["How does query decomposition help a RAG system?", "A compound question ('compare the warranty terms and return policy for products A and B') retrieves poorly as one vector because no single chunk covers all of it. Decomposition splits it into sub-questions, retrieves and answers each separately, then composes the final answer. It raises recall for multi-hop and comparison questions at the cost of extra LLM and retrieval calls."]
    ],
    tip: "Query side ko mat bhoolo: aadhe RAG failures isliye hote hain kyunki query embedding documents jaisi dikhti hi nahi. HyDE aur decomposition sabse zyada kaam aate hain."
  },

  "genai-system-design": {
    title: "GenAI system design",
    subs: [
      "Drawing an end-to-end RAG architecture on a whiteboard",
      "Ingestion vs query path; what is pre-computed vs runtime",
      "Latency budget: embed, retrieve, rerank, generate, stream",
      "Caching: exact-match and semantic caching, and hit rate",
      "Model routing and fallbacks across providers",
      "Cost per request and how to drive it down (the 87% story)",
      "Guardrails, PII handling, and human-in-the-loop placement",
      "Scaling: throughput, GPU sizing, and the vector index"
    ],
    res: [
      ["Building A Generative AI Platform (Chip Huyen)", "https://huyenchip.com/2024/07/25/genai-platform.html", "article"],
      ["What We Learned from a Year of Building with LLMs", "https://applied-llms.org/", "article"],
      ["Patterns for Building LLM-based Systems and Products (Eugene Yan)", "https://eugeneyan.com/writing/llm-patterns/", "article"]
    ],
    ex: [
      ["Whiteboard (on paper) a production RAG system for a document assistant: draw the ingestion path and the query path separately, label every box with a latency estimate, and mark where you'd add a cache.", "Two distinct paths: ingestion (parse -> chunk -> embed -> upsert) done offline, and query (embed -> retrieve -> rerank -> generate -> stream) done online with latencies per box. Cache placed on the query path (semantic cache before retrieval, or response cache after). Being able to draw this cold is the interview."],
      ["Take one of your projects and write its cost-per-request breakdown. Propose three changes and estimate the saving for each (e.g. smaller model for easy queries, caching, shorter context).", "An itemised cost (tokens in/out x price, plus infra) and three levers with rough % savings. Interviewers love a concrete 'I cut cost by X% by doing Y' — this exercise manufactures that story honestly."]
    ],
    iv: [
      ["Design a production RAG system end to end. What are the components?", "Two paths. Ingestion (offline): load and parse sources, chunk with metadata, embed, upsert into a vector store (plus a graph/keyword index if exact lookups matter). Query (online): optionally rewrite/route the query, embed it, hybrid-retrieve top-k, rerank with a cross-encoder, assemble context with citations, generate (streaming), and log the trace. Around it: evals and regression tests, caching (semantic + response), model routing with fallbacks, guardrails and PII handling, cost/latency monitoring, and a feedback loop that feeds the data flywheel."],
      ["How did you achieve a large cost reduction (e.g. 87%) without losing quality?", "Measure first: cost per request broken down by tokens and model. Then pull levers that don't move your eval scores — route easy queries to a smaller/cheaper model and reserve the large model for hard ones; cache aggressively (exact and semantic) so repeated questions skip generation; trim context with better retrieval and reranking so you send fewer tokens; shorten prompts and cap max output; and batch where latency allows. Validate on the same eval set after each change so the saving is real and quality is held constant."],
      ["Where do you put caching in an LLM system and what's the risk?", "Two places: an exact-match response cache (same prompt -> stored answer) and a semantic cache (embed the query, serve a stored answer if a past query is similar enough above a threshold). The risk is the semantic cache returning a 'close enough' but wrong answer when the threshold is too loose, or serving stale answers when the underlying data changed. Mitigate with a conservative similarity threshold, cache invalidation on data updates, and not caching anything personalised or time-sensitive."]
    ],
    tip: "System design round mein tumhe ingestion aur query path alag-alag draw karne aane chahiye, har box pe latency likhi ho. Chip Huyen ka 'GenAI Platform' article isi ka cheat sheet hai."
  }
});
