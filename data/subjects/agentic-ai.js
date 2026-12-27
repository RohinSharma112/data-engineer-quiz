/* Agentic AI: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (9 topics, exactly as listed)
   ============================================================ */
const TOPICS=[
 {id:'mcp',name:'MCP (Model Context Protocol)',res:[
  ['MCP – Introduction','https://modelcontextprotocol.io/docs/getting-started/intro'],
  ['MCP – Specification','https://modelcontextprotocol.io/specification/latest'],
  ['Anthropic – Introducing the Model Context Protocol','https://www.anthropic.com/news/model-context-protocol'],
  ['MCP – GitHub organisation (SDKs, Inspector, servers)','https://github.com/modelcontextprotocol']]},
 {id:'lc',name:'LangChain',res:[
  ['LangChain docs','https://docs.langchain.com/'],
  ['LangSmith docs (tracing and evaluation)','https://docs.smith.langchain.com/'],
  ['LangChain Academy (free courses)','https://academy.langchain.com/']]},
 {id:'lg',name:'LangGraph',res:[
  ['LangGraph docs','https://langchain-ai.github.io/langgraph/'],
  ['LangGraph concepts (state, nodes, edges, persistence)','https://langchain-ai.github.io/langgraph/concepts/'],
  ['LangChain Academy – Introduction to LangGraph (free)','https://academy.langchain.com/']]},
 {id:'li',name:'LlamaIndex',res:[
  ['LlamaIndex docs','https://docs.llamaindex.ai/'],
  ['LlamaIndex – Understanding LlamaIndex','https://docs.llamaindex.ai/en/stable/understanding/'],
  ['LlamaIndex – Workflows','https://docs.llamaindex.ai/en/stable/understanding/workflows/']]},
 {id:'ag',name:'AI Agents',res:[
  ['Anthropic – Building effective agents','https://www.anthropic.com/engineering/building-effective-agents'],
  ['ReAct paper (Yao et al.)','https://arxiv.org/abs/2210.03629'],
  ['Hugging Face – AI Agents course (free)','https://huggingface.co/learn/agents-course']]},
 {id:'sq',name:'AI SQL Generation (Text-to-SQL)',res:[
  ['LangChain – Build a question/answering system over SQL data','https://python.langchain.com/docs/tutorials/sql_qa/'],
  ['Spider text-to-SQL benchmark','https://yale-lily.github.io/spider'],
  ['BIRD text-to-SQL benchmark','https://bird-bench.github.io/']]},
 {id:'dp',name:'AI Data Pipelines',res:[
  ['Snowflake – Cortex AISQL (LLM functions in SQL)','https://docs.snowflake.com/en/user-guide/snowflake-cortex/aisql'],
  ['Databricks – AI Functions','https://docs.databricks.com/en/large-language-models/ai-functions.html'],
  ['Pydantic docs (validation of structured output)','https://docs.pydantic.dev/'],
  ['Instructor – structured outputs from LLMs','https://python.useinstructor.com/']]},
 {id:'rt',name:'Retrieval (RAG)',res:[
  ['RAG paper (Lewis et al.)','https://arxiv.org/abs/2005.11401'],
  ['Anthropic – Contextual Retrieval','https://www.anthropic.com/news/contextual-retrieval'],
  ['Pinecone Learn (free RAG guides)','https://www.pinecone.io/learn/'],
  ['Sentence-Transformers docs','https://www.sbert.net/']]},
 {id:'tc',name:'Tool Calling',res:[
  ['Anthropic – Tool use overview','https://docs.anthropic.com/en/docs/agents-and-tools/tool-use/overview'],
  ['OpenAI – Function calling guide','https://platform.openai.com/docs/guides/function-calling'],
  ['Understanding JSON Schema','https://json-schema.org/understanding-json-schema']]}
];

const PRACTICE=[
 ['DeepLearning.AI short courses (free)','https://www.deeplearning.ai/short-courses/'],
 ['MCP – build your first server (quickstart)','https://modelcontextprotocol.io/quickstart/server'],
 ['LangChain Academy (free)','https://academy.langchain.com/'],
 ['Hugging Face AI Agents course (free)','https://huggingface.co/learn/agents-course'],
 ['MCP Inspector (test servers)','https://github.com/modelcontextprotocol/inspector'],
 ['Google Colab (free notebooks)','https://colab.research.google.com/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs/papers linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- MCP ---------- */
Q('mcp',1,"What problem does the Model Context Protocol (MCP) solve?",null,
 ["It standardises how AI applications connect to external tools and data sources, replacing many custom N×M integrations with one open protocol","It trains larger language models","It stores vector embeddings","It replaces SQL"],
 "Instead of each app writing a custom connector for each tool, tools expose an MCP server once and any MCP-capable client can use it.");
Q('mcp',1,"In MCP, what are the roles of host, client and server?",null,
 ["The host is the AI application, it runs MCP clients (one per server connection), and each server exposes tools, resources or prompts","The host is the database, the client is the LLM, and the server is the user","The server is the AI application and the client is the tool","They are all the same process"],
 "For example an IDE or desktop assistant (host) maintains a client connection to a GitHub server and another to a database server.");
Q('mcp',2,"Which three kinds of capability can an MCP server expose?",null,
 ["Tools (model-invoked actions), resources (context data) and prompts (reusable templates)","Models, datasets and notebooks","Queries, views and indexes","Agents, graphs and chains"],
 "Tools are controlled by the model, resources typically by the application, and prompts by the user (for example slash commands).");
Q('mcp',2,"Which transports does MCP define for client–server communication?",null,
 ["stdio (local subprocess) and Streamable HTTP (remote servers)","SMTP and FTP","Only WebSockets","gRPC and Kafka only"],
 "The earlier HTTP+SSE transport was superseded by Streamable HTTP. Use stdio for local servers launched by the host.");
Q('mcp',2,"What message format does MCP use, and what happens first when a connection opens?",null,
 ["JSON-RPC 2.0 messages; the client and server perform an `initialize` handshake to negotiate protocol version and capabilities","Protocol Buffers; a login page opens","Plain text; nothing happens first","XML-RPC; the server sends a schema file"],
 "After initialization the client can list tools (`tools/list`) and call them (`tools/call`).");
Q('mcp',3,"What is MCP \"sampling\"?",null,
 ["A server asks the client's LLM to generate a completion on its behalf, with the user's approval and without needing its own API key","The model samples rows of a database","A way to sample tokens with temperature","A benchmark for server speed"],
 "Other client features include roots (filesystem boundaries) and elicitation (asking the user for extra input).");
Q('mcp',3,"Which of these is an important security consideration when connecting MCP servers?",null,
 ["Tool descriptions and tool results are untrusted input that can contain prompt injection, so use least privilege, human approval for risky actions and trusted servers; remote servers should use proper authorization such as OAuth","Servers are always safe because the protocol is open","Only stdio servers can be attacked","Security is the model provider's job only"],
 "Risks include tool poisoning, over-broad permissions and data exfiltration through chained tools.");

/* ---------- LANGCHAIN ---------- */
Q('lc',1,"What is LangChain?",null,
 ["A framework with standard interfaces for models, prompts, tools, retrievers and agents, plus many provider integrations, for building LLM applications","A vector database","A new LLM from a startup","A SQL dialect"],
 "It lets you swap model providers and compose components with minimal code changes.");
Q('lc',2,"What does this LangChain Expression Language (LCEL) chain do?",
`chain = prompt | model | StrOutputParser()
answer = chain.invoke({'question': 'What is dbt?'})`,
 ["Pipes the formatted prompt into the chat model and parses the model's message into a plain string","Runs three models in parallel","Concatenates three strings","Raises an error because `|` is not allowed"],
 "The `|` operator composes Runnables so the output of one step becomes the input of the next.");
Q('lc',2,"Which methods does the common Runnable interface provide?",null,
 ["`invoke`, `stream`, `batch` and their async versions (`ainvoke`, `astream`, `abatch`)","`run_all` and `stop`","`compile` and `link`","`fit` and `predict`"],
 "A uniform interface makes prompts, models, parsers and retrievers interchangeable parts of a chain.");
Q('lc',2,"How do you get a typed object (for example a Pydantic model) instead of free text from a chat model?",null,
 ["Use structured output, for example `model.with_structured_output(MySchema)`","Parse the text with a regular expression only","Increase the temperature","Use a longer prompt"],
 "Providers use tool calling or JSON schema modes under the hood; always validate the result.");
Q('lc',2,"What is a prompt template for?",null,
 ["Building prompts from reusable text with variables, for example `ChatPromptTemplate.from_messages([...])`","Storing embeddings","Choosing the model","Caching results"],
 "Separating the template from the data keeps prompts maintainable and testable.");
Q('lc',2,"What is LangSmith used for?",null,
 ["Tracing, debugging, evaluating and monitoring LLM applications","Hosting vector indexes","Training models","Parsing PDFs"],
 "Tracing shows each LLM call, tool call and latency so you can see why an agent behaved as it did.");
Q('lc',3,"How does LangChain relate to LangGraph in recent versions?",null,
 ["LangChain's agent abstractions run on LangGraph's runtime, which provides persistence, streaming and human-in-the-loop","They are competitors with no shared code","LangGraph is a prompt library inside LangChain","LangChain replaced LangGraph"],
 "Use LangChain for quick standard agents; drop to LangGraph when you need explicit control over the flow. Check the current docs, as APIs have changed across versions.");

/* ---------- LANGGRAPH ---------- */
Q('lg',1,"What is LangGraph?",null,
 ["A library for building stateful, multi-step agent workflows as graphs of nodes and edges","A graph database","A chart library","A prompt-tuning tool"],
 "It supports loops, branching, persistence and human-in-the-loop control.");
Q('lg',2,"In a LangGraph `StateGraph`, what do nodes and the state do?",null,
 ["Nodes are functions that read the shared state and return updates to it; reducers define how updates merge (for example appending messages)","Nodes are database tables and the state is a prompt","Nodes are LLMs only","The state is immutable and cannot be updated"],
 "Example reducer: `add_messages` appends new messages instead of overwriting the list.");
Q('lg',2,"What is a conditional edge?",null,
 ["An edge whose routing function inspects the state and decides which node runs next (or END)","An edge that is deleted at runtime","An edge that only works with tools","A retry setting"],
 "This is how an agent loops: after the model node, route to the tools node if there are tool calls, otherwise to END.");
Q('lg',2,"What does a checkpointer give you?",null,
 ["Persistence of graph state per `thread_id`, enabling conversation memory, resuming after failures and inspecting or replaying past steps","Faster token generation","A vector index","Automatic prompt optimisation"],
 "Examples: in-memory, SQLite and Postgres savers.");
Q('lg',3,"How is human-in-the-loop approval implemented in LangGraph?",null,
 ["The graph pauses at an `interrupt` (or an interrupt-before breakpoint), saves state, and resumes when the human's input is supplied","The model asks the user in the terminal and blocks the thread forever","By polling a database every second","It cannot be done"],
 "It needs a checkpointer, so execution can stop and continue later, possibly in another process.");
Q('lg',2,"Why model an agent as a graph rather than a simple linear chain?",null,
 ["Agents need loops (reason-act-observe), branching and persistent state, which a straight chain cannot express","Graphs are faster than chains","Chains cannot call LLMs","Graphs avoid using tools"],
 "A chain is a fixed sequence; a graph allows cycles and dynamic routing.");
Q('lg',3,"What does the `updates` stream mode emit, compared with `values`?",null,
 ["`updates` emits only the state changes produced by each node step; `values` emits the full state after each step","`updates` emits software updates","`values` emits tokens, `updates` emits prompts","They are identical"],
 "Other modes include `messages` for token streaming. Pick the mode that matches your UI's needs.");

/* ---------- LLAMAINDEX ---------- */
Q('li',1,"What is LlamaIndex mainly designed for?",null,
 ["Connecting LLMs to your own data: ingestion, indexing, retrieval and query engines for RAG and agents","Training models","Rendering dashboards","Managing Kubernetes"],
 "It provides readers, node parsers, indexes, retrievers and response synthesizers.");
Q('li',2,"What is the typical data flow in LlamaIndex?",null,
 ["Documents → nodes (chunks) → index (for example `VectorStoreIndex`) → retriever → query engine","Index → document → table → graph","Nodes → models → tokens → SQL","Prompt → chain → parser → file"],
 "Node parsers (splitters) turn Documents into Nodes with metadata and relationships.");
Q('li',1,"What does this code do?",
`index = VectorStoreIndex.from_documents(docs)
engine = index.as_query_engine()
print(engine.query('What is our refund policy?'))`,
 ["Embeds and indexes the documents, then retrieves relevant chunks and has an LLM answer using them","Trains a model on the documents","Deletes the documents","Runs SQL against a database"],
 "That is the minimal RAG pipeline in LlamaIndex.");
Q('li',2,"What is the difference between a retriever and a query engine?",null,
 ["A retriever returns relevant nodes; a query engine retrieves AND synthesises an answer with an LLM","They are the same","A retriever generates answers; a query engine stores data","A query engine only works with SQL"],
 "Use a retriever when you want to post-process or display the sources yourself.");
Q('li',2,"What are data connectors (readers) in LlamaIndex?",null,
 ["Loaders that ingest data from sources such as files, PDFs, databases, Slack or Notion into `Document` objects","Network cables","Embedding models","LLM providers"],
 "Many are available through LlamaHub.");
Q('li',3,"What are LlamaIndex Workflows?",null,
 ["An event-driven, async orchestration model in which steps receive and emit events, used to build agentic and multi-step applications","A scheduling tool for cron jobs","A GUI for drawing diagrams only","A vector database"],
 "Steps are decorated (for example `@step`) and wired by event types, which makes loops and branching explicit.");
Q('li',3,"What does an `IngestionPipeline` with a document store help you do?",null,
 ["Apply transformations (split, extract, embed) with caching and de-duplication so re-ingesting unchanged documents is cheap","Fine-tune the LLM","Create SQL tables","Render PDFs"],
 "Incremental ingestion keeps the index in sync without re-embedding everything.");

/* ---------- AI AGENTS ---------- */
Q('ag',1,"What is the difference between a workflow and an agent?",null,
 ["A workflow follows predefined code paths orchestrating LLM calls; an agent lets the LLM dynamically decide its steps and tool use in a loop","They are the same","Workflows use no LLM; agents use no code","Agents never use tools"],
 "Start with the simplest solution; use agents only when the flexibility is needed, because they cost more and are harder to predict.");
Q('ag',2,"What is the ReAct pattern?",null,
 ["Interleaving reasoning and acting: the model thinks, calls a tool (action), reads the observation, and repeats until it can answer","Reacting to user clicks in a web UI","Retrying failed requests","A UI framework"],
 "It underlies most tool-using agent loops.");
Q('ag',2,"What are the common components of an agent?",null,
 ["An LLM as planner, tools, memory (short-term context and long-term store), instructions/guardrails and an execution loop","A GPU, a database and a router","A compiler and a linker","Only a prompt"],
 "The environment's feedback (tool results) is what grounds the agent's next step.");
Q('ag',2,"In the orchestrator-workers pattern, what does the central LLM do?",null,
 ["Dynamically breaks a task into subtasks, delegates them to worker LLMs/tools and synthesises the results","Runs every subtask itself without help","Stores the data","Splits the tasks at design time only"],
 "It differs from parallelisation, where the subtasks are known up front.");
Q('ag',2,"What are sensible safeguards for an autonomous agent?",null,
 ["Maximum iterations and timeouts, budget limits, argument validation, least-privilege tools and human approval for destructive actions","Unlimited loops so it can finish","Giving it admin credentials","Hiding its logs"],
 "Agents can loop, hallucinate arguments and compound errors, so constrain them.");
Q('ag',3,"What is indirect prompt injection against an agent?",null,
 ["Malicious instructions hidden in content the agent retrieves or reads (web pages, emails, documents, tool results) that try to hijack its behaviour","A user typing a long prompt","A bug in the tokenizer","Using too many tools"],
 "Mitigations: treat external content as data, restrict tool permissions, require confirmation for sensitive actions, and filter or sandbox outputs.");
Q('ag',2,"How do you evaluate an agent?",null,
 ["Run it on a test set of tasks and measure task success, tool-call correctness, cost and latency, inspecting traces of its steps","Read one successful conversation","Count the lines of code","Only check the model's benchmark scores"],
 "Because behaviour is non-deterministic, run multiple trials and keep regression cases from production failures.");

/* ---------- AI SQL GENERATION ---------- */
Q('sq',1,"What is text-to-SQL?",null,
 ["Using an LLM to translate a natural-language question into a SQL query for a given database schema","Converting SQL into plain text files","A SQL backup format","A full-text search index"],
 "It is popular for self-service analytics but needs careful guardrails.");
Q('sq',2,"What context should you give the model to improve SQL generation?",null,
 ["Relevant schema (tables, columns, types, relationships), descriptions, example values and a few example question–SQL pairs, retrieving only relevant tables for big schemas","Only the question","The whole database contents","Only the table names"],
 "Selecting the relevant tables (schema linking) reduces confusion and token cost.");
Q('sq',2,"Which safety measure is most important for a text-to-SQL system that runs the generated queries?",null,
 ["Run with a read-only, least-privilege database user (with row limits and timeouts) and allow only SELECT statements","Let the model use the admin account for flexibility","Disable logging","Run queries on the production write primary without limits"],
 "Never rely on the prompt alone to prevent DROP or DELETE. Enforce it with database permissions and a SQL parser.");
Q('sq',2,"A generated query fails with \"column not found\". What is a common effective pattern?",null,
 ["Feed the error message (and schema) back to the model so it can correct the query, with a limited number of retries","Ignore the error","Re-run the same query forever","Ask the user to write the SQL"],
 "Self-correction loops raise success rates significantly.");
Q('sq',3,"Users ask for \"active customers\", but the term has a specific business definition. How do you make answers consistent?",null,
 ["Provide a semantic layer, metric definitions or curated views/glossary the model must use, instead of letting it guess","Hope the model guesses correctly","Increase the temperature","Remove the word from the question"],
 "Many 'wrong' answers are definition problems, not syntax problems.");
Q('sq',3,"Why is execution accuracy usually a better metric than exact-match of the SQL text?",null,
 ["Many different SQL texts return the same correct result, so comparing the results of running the queries is a fairer test","Exact match is impossible to compute","Execution accuracy is faster to compute","SQL text cannot be compared"],
 "Benchmarks such as Spider and BIRD report execution-based measures. Also check for result-order and duplicate subtleties.");
Q('sq',1,"Why should the prompt state the SQL dialect and engine (for example Snowflake, PostgreSQL, T-SQL)?",null,
 ["Date functions, quoting, LIMIT/TOP and other syntax differ by engine, and the model may otherwise produce incompatible SQL","Dialects do not matter","Only for naming the file","To select the model size"],
 "Add engine-specific hints such as identifier quoting and preferred functions.");

/* ---------- AI DATA PIPELINES ---------- */
Q('dp',1,"Which of these is a typical use of LLMs inside a data pipeline?",null,
 ["Extracting structured fields from unstructured text such as invoices, emails or tickets, and classifying or enriching records","Replacing the storage layer","Replacing the orchestration scheduler","Compressing Parquet files"],
 "Other uses: summarisation, entity resolution, schema mapping and generating data-quality explanations.");
Q('dp',2,"How do you make LLM extraction output reliable enough for downstream tables?",null,
 ["Request structured output against a JSON schema, validate it (for example with Pydantic), and retry or quarantine records that fail validation","Trust the output as-is","Store the raw text only","Increase the temperature"],
 "Dead-letter tables for failed records make issues visible and fixable.");
Q('dp',2,"Which tactics reduce the cost and improve throughput of an LLM batch job?",null,
 ["Use a small, cheaper model where suitable, batch or async requests with backoff on rate limits, and cache results for repeated inputs","Always use the largest model","Call the API serially with no retries","Send the full table in every prompt"],
 "Measure cost per record and monitor token usage.");
Q('dp',3,"LLM outputs can change between runs. How should a pipeline handle this?",null,
 ["Persist the outputs together with the prompt, model version and parameters, and avoid recomputing unchanged inputs, so runs are reproducible and auditable","Recompute everything on each run","Ignore the issue","Only use temperature 1.0"],
 "Temperature 0 helps but does not guarantee identical outputs across model versions.");
Q('dp',2,"What are the typical steps of a pipeline that keeps a vector index in sync with source documents?",null,
 ["Extract → clean → chunk → embed → upsert with metadata, detecting changed documents (for example by hash) and deleting stale chunks","Embed once and never update","Copy files to a bucket only","Drop and recreate the index every minute"],
 "Incremental updates are cheaper and avoid serving outdated answers.");
Q('dp',2,"What do warehouse AI functions (for example Snowflake Cortex or Databricks `ai_query`) let you do?",null,
 ["Call LLMs directly from SQL, close to the data, for tasks such as classification, extraction and summarisation","Replace table storage","Create indexes automatically","Encrypt columns"],
 "They simplify pipelines but you still need to manage cost, data governance and quality.");
Q('dp',3,"How do you monitor the quality of LLM-powered pipeline steps in production?",null,
 ["Validate every output against a schema, sample records for human review, track metrics against a golden dataset and watch for drift after model or prompt changes","You cannot monitor LLM outputs","Check only the pipeline's runtime","Count the tokens only"],
 "Treat prompts like code: version them and run evaluations before deploying changes.");

/* ---------- RETRIEVAL ---------- */
Q('rt',1,"What is retrieval-augmented generation (RAG)?",null,
 ["Retrieving relevant documents from an external knowledge source and adding them to the prompt so the model can answer with grounded, up-to-date or private information","Fine-tuning a model on new data","Generating random documents","Compressing prompts"],
 "RAG can reduce hallucinations and enables citing sources, without retraining.");
Q('rt',1,"What do embeddings enable in retrieval?",null,
 ["Semantic search: texts with similar meaning have nearby vectors, so a query vector can be matched to relevant chunks by similarity such as cosine","Exact keyword search only","Faster disk reads","Automatic SQL joins"],
 "Use the same embedding model for indexing and querying.");
Q('rt',2,"What is the trade-off when choosing a chunk size?",null,
 ["Too large chunks dilute relevance and waste context; too small chunks lose context – overlap and structure-aware splitting help","Chunk size never matters","Bigger chunks are always better","Smaller chunks are always better"],
 "Tune chunking on your own documents and evaluate retrieval quality.");
Q('rt',2,"Why use hybrid search?",null,
 ["Combining keyword search (such as BM25) with vector search catches exact terms, IDs and names as well as semantic matches, often merged with rank fusion","It is cheaper than any other search","It removes the need for embeddings","It only works for images"],
 "Pure vector search can miss rare tokens such as product codes.");
Q('rt',2,"What does a reranker do in a RAG pipeline?",null,
 ["Re-scores the top candidates from a fast first-stage retrieval with a more accurate model (for example a cross-encoder) so the best few go into the prompt","Generates the final answer","Creates embeddings","Splits documents"],
 "Typical pattern: retrieve 50–100 candidates, rerank, keep the top 3–10.");
Q('rt',3,"How should you evaluate a RAG system?",null,
 ["Evaluate retrieval separately (recall@k, MRR, hit rate) from generation (faithfulness to the context, answer relevance)","Only look at final answers on three examples","Use only the LLM's benchmark scores","Measure latency only"],
 "Separating the two tells you whether failures come from missing context or from poor use of it.");
Q('rt',2,"A user asks a follow-up \"and what about 2024?\". How does query rewriting help retrieval?",null,
 ["It turns the follow-up into a standalone query using the chat history, so the retriever has enough information","It lowers the temperature","It removes the question","It encrypts the query"],
 "Other techniques: multi-query expansion, HyDE and metadata filters.");

/* ---------- TOOL CALLING ---------- */
Q('tc',1,"How does tool (function) calling work?",null,
 ["You describe tools with names, descriptions and JSON-schema parameters; the model outputs a structured call; your code runs it and returns the result to the model","The model runs the function inside its weights","The model downloads and executes code on its own servers by default","The tool calls the model instead"],
 "The model proposes calls; the application is in control of executing them (except for provider-hosted tools).");
Q('tc',2,"What is the usual message sequence in a tool-calling exchange?",null,
 ["User message → assistant tool call (with an id) → your tool result message referencing that id → assistant's final answer","Tool result → user → tool call","Two user messages in a row","The model answers first, then calls tools"],
 "Matching ids (for example `tool_use_id` / `tool_call_id`) let the model pair results with calls.");
Q('tc',2,"What makes a tool easy for a model to use correctly?",null,
 ["A clear name and description of when to use it, a tight schema (required fields, enums, examples) and helpful error messages","As many parameters as possible","A vague description","Free-form string parameters for everything"],
 "The tool description is effectively a prompt, so invest in it and test it.");
Q('tc',2,"What are parallel tool calls?",null,
 ["The model requests several independent tool calls in one turn, which you can execute concurrently and return together","Calling the same tool forever","Running the model on many GPUs","A deprecated feature"],
 "Return one result per call id, even for failed calls.");
Q('tc',2,"What does the `tool_choice` setting control?",null,
 ["Whether the model may choose tools (auto), must call some tool or a specific tool, or must not use tools","Which model is used","The tool's JSON schema","The output language"],
 "Forcing a specific tool is a common way to get structured output.");
Q('tc',3,"The model returns arguments that are invalid or hallucinated. What is the best practice?",null,
 ["Validate arguments against the schema before running, return a clear error message to the model so it can retry, and apply allowlists and confirmation for dangerous actions","Execute them anyway","Retry silently with the same arguments","Disable validation to save time"],
 "Never trust model-generated arguments for sensitive operations, including SQL, shell commands and file paths.");
Q('tc',2,"Who executes a typical custom (client-side) tool?",null,
 ["Your application code – the model only returns the call","The model provider's GPU","The user's browser always","The vector database"],
 "Provider-hosted tools such as web search run on the provider's side and need no executor from you.");

/* ---------- MORE QUESTIONS ---------- */
Q('mcp',1,"In MCP, how does a client discover which tools a server offers?",null,
 ["It sends a `tools/list` request","It reads a YAML file shipped with the model","The server pushes them inside every response","The user must type them into the prompt"],
 "`tools/list` returns each tool's name, description and input schema. `tools/call` then invokes one.");
Q('mcp',2,"How do MCP resources differ from tools?",null,
 ["Resources expose data to be read as context and are identified by URIs; tools are operations the model can invoke","Resources are only for images","Tools are read-only while resources can change anything","There is no difference"],
 "Resources are generally application-controlled, tools model-controlled, and prompts user-controlled.");
Q('mcp',3,"A local MCP server uses the stdio transport. Where must it write its diagnostic logs?",null,
 ["To stderr, because stdout carries the protocol messages","To stdout, mixed with responses","Into the JSON-RPC `method` field","Logging is not allowed"],
 "Anything on stdout that is not a valid protocol message can break the client connection.");
Q('lc',1,"In LangChain, what do chat models take as input and return?",null,
 ["A list of messages in, an AI message out","A SQL query in, rows out","A single float in, a float out","A file path in, a file path out"],
 "Messages carry a role such as system, human, AI or tool, plus content and optional tool calls.");
Q('lc',2,"What is the purpose of `.with_retry()` and `.with_fallbacks()` on a Runnable?",null,
 ["To retry transient failures, or switch to another runnable when one fails","To cache every response permanently","To convert the chain into a LangGraph graph","To stream tokens faster"],
 "They wrap a runnable and return a new runnable, so they compose with the rest of a chain.");
Q('lc',3,"In LCEL, what does a dict of runnables placed in a chain do?",`{"context": retriever, "question": RunnablePassthrough()} | prompt | model`,
 ["Runs each entry on the same input in parallel and passes the resulting dict to the next step","Runs only the first entry","Raises a syntax error","Passes the dict literally without running anything"],
 "The dict is coerced into a `RunnableParallel`. `RunnablePassthrough` forwards the input unchanged.");
Q('lg',1,"In a LangGraph graph, what do `START` and `END` represent?",null,
 ["The entry point of the graph and the point where execution finishes","The first and last LLM token","Server startup and shutdown","Two mandatory tools"],
 "You add edges from `START` to the first node and to `END` from the terminal node(s).");
Q('lg',2,"What is the role of a reducer on a state key, such as `add_messages`?",null,
 ["It defines how an update from a node is merged into the existing value instead of simply overwriting it","It compresses the model weights","It removes unused nodes","It limits the number of tool calls"],
 "Without a reducer a new value replaces the old one. Reducers matter especially when parallel nodes write the same key.");
Q('lg',3,"A graph keeps looping between the agent and tool nodes. Which built-in safety stops it?",null,
 ["The recursion limit, which raises an error after a maximum number of steps","A garbage collector","The checkpointer deletes old state","Nothing can stop it"],
 "Set `recursion_limit` in the run config, and also design an explicit exit condition on the conditional edge.");
Q('li',1,"In LlamaIndex, what is a Node?",null,
 ["A chunk of a source document, with metadata and relationships, that gets indexed","A server in a cluster","A step in a Kubernetes job","A user account"],
 "Documents are split into Nodes by a node parser; retrieval works at Node level.");
Q('li',2,"Why persist a LlamaIndex index to storage?",null,
 ["So documents do not have to be re-parsed and re-embedded on every start","To make the LLM smarter","To remove the need for a retriever","Because indexes cannot exist in memory"],
 "Use `index.storage_context.persist()` or an external vector store.");
Q('li',3,"What does raising `similarity_top_k` on a retriever do?",null,
 ["Returns more nodes, which may improve recall but adds tokens and possibly noise","Increases the embedding dimension","Re-chunks all documents","Changes the LLM temperature"],
 "Tune it together with chunk size, and consider a reranker to trim the results.");
Q('ag',1,"Why set a maximum number of iterations on an agent loop?",null,
 ["To bound cost and latency and stop runaway loops","To make answers longer","To improve tokenisation","To disable tool use"],
 "Pair it with a budget limit and a clear stop condition.");
Q('ag',2,"What is the evaluator-optimizer pattern?",null,
 ["One LLM produces an answer and another critiques it, looping until it meets the criteria","Two databases replicate each other","A model is quantised then pruned","A router sends each request to exactly one tool"],
 "It helps when there are clear evaluation criteria and feedback measurably improves output.");
Q('ag',3,"What is the main reason to give a subagent its own context window?",null,
 ["It can explore a sub-task in detail and return only a summary, keeping the main agent's context focused","It makes the model weights smaller","It removes the need for any tools","It guarantees identical outputs"],
 "The trade-off is extra tokens and the need to brief the subagent well.");
Q('sq',1,"Why show the generated SQL to the user along with the result?",null,
 ["So they can check the logic and catch wrong assumptions","To make the query run faster","Because databases require it","To avoid using a schema"],
 "A query can run successfully and still answer the wrong question.");
Q('sq',2,"A database has 800 tables. What is a good way to build the text-to-SQL prompt?",null,
 ["Retrieve only the tables and columns relevant to the question and include their descriptions","Paste every table definition into every request","Include no schema and let the model guess","Include only table row counts"],
 "Schema linking or retrieval reduces cost and confusion between similarly named columns.");
Q('sq',3,"What is the strongest way to stop generated SQL from reading rows that a user is not allowed to see?",null,
 ["Run it under the user's own database permissions, with row-level security enforced by the database","Ask the model politely in the system prompt","Filter the final text answer with a regex","Lower the temperature"],
 "Authorisation must be enforced outside the model; prompts can be bypassed.");
Q('dp',1,"What is a sensible first step before running an LLM transformation over 10 million rows?",null,
 ["Test it on a small labelled sample and estimate quality and cost","Run everything at once and review later","Delete the source data","Increase the temperature to 2"],
 "A sample catches prompt errors cheaply and gives a cost projection.");
Q('dp',2,"What should a pipeline do with a record whose LLM output fails schema validation after retries?",null,
 ["Route it to a quarantine or dead-letter table with the error for review","Insert it anyway","Stop the pipeline forever","Silently drop it"],
 "Keeping failures visible lets you fix the prompt and reprocess only those records.");
Q('dp',3,"How can a pipeline avoid paying to re-process unchanged documents?",null,
 ["Key results by a hash of the input content plus the prompt and model version","Use a new random ID on each run","Always truncate and reload","Increase batch size"],
 "Including prompt and model version means a change to either correctly triggers reprocessing.");
Q('rt',1,"What does a vector database primarily do in a RAG system?",null,
 ["Stores embeddings and finds the nearest ones to a query embedding","Trains the language model","Executes Python code","Renders the chat interface"],
 "Most use approximate nearest neighbour indexes and support metadata filters.");
Q('rt',2,"What is metadata filtering used for in retrieval?",null,
 ["Restricting candidates by attributes such as date, source or tenant","Increasing embedding size","Translating documents","Compressing the prompt"],
 "Filters improve precision and help enforce access boundaries.");
Q('rt',3,"A RAG answer is wrong but the correct passage was retrieved. Which part most likely needs work?",null,
 ["Generation: the prompt, context ordering or model, not retrieval","The embedding index only","Network bandwidth","The document loader only"],
 "Measuring retrieval and generation separately tells you which side failed.");
Q('tc',1,"What does a tool definition usually contain?",null,
 ["A name, a description and a JSON Schema for the parameters","Only a Python file path","The model weights","A list of past answers"],
 "The description is what the model uses to decide when to call the tool.");
Q('tc',2,"A tool call fails with an error. What is usually the best response?",null,
 ["Return the error as the tool result with a helpful message so the model can adjust","Hide it and return an empty success","Crash the whole application","Retry forever without telling the model"],
 "Informative errors let the model fix arguments or choose another approach.");
Q('tc',3,"A payment tool might be retried by an agent. What property should it have?",null,
 ["Idempotency, for example through an idempotency key","Random behaviour","No input validation","Unlimited amounts"],
 "Idempotency ensures that a repeated call does not charge twice. High-risk actions also warrant human approval.");

const CFG={
 key:'agenticquiz.v1',hue:265,icon:'🤖',
 title:`Agentic AI Knowledge Test &amp; Rating`,
 copy:`Agentic AI knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or design production-grade agent systems.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (the official MCP, LangChain, LangGraph and LlamaIndex docs, Anthropic's engineering guide, original papers and free courses).`,
 note:`This field moves very fast: framework APIs (LangChain, LangGraph, LlamaIndex) and the MCP spec change often. The questions focus on concepts that stay stable; check the current docs for exact function names. Free practice: the DeepLearning.AI short courses, LangChain Academy and the Hugging Face agents course.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 ORDER('tc',2,"Arrange the lines to build a tool-calling loop.",
 ["messages = [user_question]","reply = model(messages, tools)","while reply.tool_calls:","    messages.append(reply)","    for call in reply.tool_calls:","        messages.append(run_tool(call))","    reply = model(messages, tools)","print(reply.text)"],
 "Each tool result goes back to the model until it stops asking for tools."),
 BUG('rt',2,"Retrieval returns nonsense. Click the faulty line.",
 ["doc_vecs = embed(docs, model='embed-v1')","index.add(doc_vecs, docs)","q_vec = embed(question, model='embed-v2')","hits = index.search(q_vec, k=5)","answer = llm(question, context=hits)"],2,"q_vec = embed(question, model='embed-v1')",
 "Query and documents must be embedded by the same model."),
 ORDER('rt',1,"Arrange the lines of this RAG pipeline in the correct order.",
 ["docs = load_documents('handbook/')","chunks = split(docs, size=500, overlap=50)","index = vector_store(embed(chunks))","hits = index.search(embed(question), k=5)","answer = llm(question, context=hits)"],
 "Index once, then retrieve and generate for each question."),
 BLANK('lg',2,"Complete the code to connect and compile a minimal LangGraph graph.",
`builder = StateGraph(State)
builder.add_node("agent", call_model)
builder.add_edge(___, "agent")
graph = builder.___()`,
 [['START'],['compile']],"A graph needs an entry edge and must be compiled before use."),
 BLANK('mcp',1,"Complete the requests that list a server's tools and then call one.",
`{"jsonrpc": "2.0", "id": 1, "method": "tools/___"}
{"jsonrpc": "2.0", "id": 2, "method": "tools/___",
 "params": {"name": "search", "arguments": {"q": "trino"}}}`,
 [['list'],['call']],"MCP uses JSON-RPC methods for discovery and invocation."),
 BUG('sq',2,"Click the most dangerous line in this text-to-SQL handler.",
 ["sql = llm(schema_prompt + question)","conn = connect(user='admin', password=ADMIN_PASSWORD)","rows = conn.execute(sql)","return summarize(question, rows)"],1,"conn = connect(user='readonly_analyst', password=READONLY_PASSWORD)",
 "Generated SQL should run with the least privilege possible.")
];

registerSubject({id:'agentic-ai',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
