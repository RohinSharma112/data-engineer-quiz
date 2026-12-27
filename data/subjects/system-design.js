/* System Design: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (12 topics chosen to cover core system design, with a data-engineering flavour)
   ============================================================ */
const SDP='https://github.com/donnemartin/system-design-primer';
const TOPICS=[
 {id:'req',name:'Requirements & Back-of-envelope Estimation',res:[
  ['System Design Primer – How to approach a system design question',SDP+'#how-to-approach-a-system-design-interview-question'],
  ['System Design Primer – Back-of-the-envelope calculations',SDP+'#appendix'],
  ['Latency numbers every programmer should know','https://gist.github.com/jboner/2841832']]},
 {id:'sc',name:'Scalability & Load Balancing',res:[
  ['System Design Primer – Scalability, load balancers',SDP+'#performance-vs-scalability'],
  ['Cloudflare Learning Center – What is load balancing?','https://www.cloudflare.com/learning/performance/what-is-load-balancing/'],
  ['AWS Well-Architected Framework','https://aws.amazon.com/architecture/well-architected/']]},
 {id:'ca',name:'Caching',res:[
  ['System Design Primer – Cache',SDP+'#cache'],
  ['Redis documentation','https://redis.io/docs/'],
  ['Azure Architecture Center – Cache-Aside pattern','https://learn.microsoft.com/en-us/azure/architecture/patterns/cache-aside']]},
 {id:'db',name:'Databases: SQL vs NoSQL & Indexing',res:[
  ['System Design Primer – Database',SDP+'#database'],
  ['System Design Primer – SQL or NoSQL',SDP+'#sql-or-nosql'],
  ['Use The Index, Luke! (free book)','https://use-the-index-luke.com/']]},
 {id:'sh',name:'Replication & Sharding',res:[
  ['System Design Primer – Replication, sharding',SDP+'#sharding'],
  ['Amazon Dynamo paper','https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf'],
  ['Azure Architecture Center – Sharding pattern','https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding']]},
 {id:'cp',name:'Consistency, CAP & Transactions',res:[
  ['System Design Primer – Consistency patterns, CAP',SDP+'#cap-theorem'],
  ['Wikipedia – CAP theorem','https://en.wikipedia.org/wiki/CAP_theorem'],
  ['Wikipedia – PACELC theorem','https://en.wikipedia.org/wiki/PACELC_theorem'],
  ['MIT 6.824 Distributed Systems (free lectures)','https://pdos.csail.mit.edu/6.824/']]},
 {id:'mq',name:'Messaging & Streaming',res:[
  ['Apache Kafka documentation','https://kafka.apache.org/documentation/'],
  ['Confluent Developer (free courses)','https://developer.confluent.io/'],
  ['System Design Primer – Asynchronism',SDP+'#asynchronism']]},
 {id:'ap',name:'APIs & Rate Limiting',res:[
  ['Stripe – Scaling your API with rate limiters','https://stripe.com/blog/rate-limiters'],
  ['System Design Primer – Communication (REST, RPC)',SDP+'#communication'],
  ['Azure Architecture Center – Rate Limiting pattern','https://learn.microsoft.com/en-us/azure/architecture/patterns/rate-limiting-pattern']]},
 {id:'ms',name:'Microservices & Distributed Patterns',res:[
  ['microservices.io – Patterns','https://microservices.io/patterns/index.html'],
  ['Martin Fowler – Microservices','https://martinfowler.com/articles/microservices.html'],
  ['Azure Architecture Center – Cloud design patterns','https://learn.microsoft.com/en-us/azure/architecture/patterns/']]},
 {id:'rl',name:'Reliability, Availability & Observability',res:[
  ['Google SRE Book (free)','https://sre.google/sre-book/table-of-contents/'],
  ['AWS Well-Architected – Reliability pillar','https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html'],
  ['System Design Primer – Availability',SDP+'#availability-patterns']]},
 {id:'dp',name:'Data Pipelines & Data Architecture',res:[
  ['Debezium documentation (CDC)','https://debezium.io/documentation/'],
  ['Databricks – Medallion architecture','https://docs.databricks.com/en/lakehouse/medallion.html'],
  ['Azure Architecture Center – Big data architectures','https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures']]},
 {id:'st',name:'Storage, CDN & Networking',res:[
  ['Cloudflare Learning Center – What is a CDN?','https://www.cloudflare.com/learning/cdn/what-is-a-cdn/'],
  ['Cloudflare Learning Center – What is DNS?','https://www.cloudflare.com/learning/dns/what-is-dns/'],
  ['System Design Primer – Content delivery network',SDP+'#content-delivery-network']]},
 {id:'etl',name:'ETL Pipeline',res:[
  ['Azure Architecture Center – ETL and ELT','https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl'],
  ['Apache Airflow – core concepts','https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/index.html']]},
 {id:'stp',name:'Streaming Pipeline',res:[
  ['Apache Kafka documentation','https://kafka.apache.org/documentation/'],
  ['Apache Flink – event time and watermarks','https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/']]},
 {id:'bat',name:'Batch Pipeline',res:[
  ['Apache Airflow – Dag runs, data intervals and backfill','https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html'],
  ['Apache Spark – performance tuning','https://spark.apache.org/docs/latest/sql-performance-tuning.html']]},
 {id:'cdc',name:'CDC Pipeline',res:[
  ['Debezium – architecture','https://debezium.io/documentation/reference/stable/architecture.html'],
  ['Transactional outbox pattern','https://microservices.io/patterns/data/transactional-outbox.html']]},
 {id:'lhs',name:'Lakehouse',res:[
  ['Delta Lake – introduction','https://docs.delta.io/latest/delta-intro.html'],
  ['Apache Iceberg documentation','https://iceberg.apache.org/docs/latest/']]},
 {id:'dwh',name:'Data Warehouse',res:[
  ['Kimball dimensional modelling techniques','https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/'],
  ['Snowflake – key concepts and architecture','https://docs.snowflake.com/en/user-guide/intro-key-concepts']]},
 {id:'rta',name:'Real-time Analytics',res:[
  ['Apache Druid – design','https://druid.apache.org/docs/latest/design/'],
  ['Apache Pinot documentation','https://docs.pinot.apache.org/'],
  ['ClickHouse documentation','https://clickhouse.com/docs']]},
 {id:'uber',name:'Design: Uber Analytics',res:[
  ['H3 hexagonal geospatial index','https://h3geo.org/'],
  ['Uber Engineering blog','https://www.uber.com/blog/engineering/'],
  ['Apache Pinot documentation','https://docs.pinot.apache.org/']]},
 {id:'nflx',name:'Design: Netflix Pipeline',res:[
  ['Netflix Technology Blog','https://netflixtechblog.com/'],
  ['Apache Kafka documentation','https://kafka.apache.org/documentation/']]},
 {id:'yt',name:'Design: YouTube Analytics',res:[
  ['YouTube Analytics API (metrics and dimensions)','https://developers.google.com/youtube/analytics'],
  ['Redis – HyperLogLog','https://redis.io/docs/latest/develop/data-types/probabilistic/hyperloglogs/']]},
 {id:'bank',name:'Design: Banking ETL',res:[
  ['BCBS 239 – principles for risk data aggregation','https://www.bis.org/publ/bcbs239.htm'],
  ['dbt – data tests','https://docs.getdbt.com/docs/build/data-tests']]},
 {id:'click',name:'Design: Clickstream Pipeline',res:[
  ['Snowplow documentation','https://docs.snowplow.io/docs/'],
  ['Apache Flink – windows','https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/']]},
 {id:'fraud',name:'Design: Fraud Detection Pipeline',res:[
  ['Feast feature store documentation','https://docs.feast.dev/'],
  ['Apache Flink – complex event processing','https://nightlies.apache.org/flink/flink-docs-stable/docs/libs/cep/']]}
];

const PRACTICE=[
 ['System Design Primer (GitHub, free)',SDP],
 ['ByteByteGo blog (free articles)','https://blog.bytebytego.com/'],
 ['High Scalability (real architectures)','http://highscalability.com/'],
 ['Excalidraw (free whiteboard for diagrams)','https://excalidraw.com/'],
 ['draw.io / diagrams.net (free)','https://app.diagrams.net/'],
 ['Google SRE Book (free)','https://sre.google/sre-book/table-of-contents/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free sources linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- REQUIREMENTS & ESTIMATION ---------- */
Q('req',1,"Which of these is a NON-functional requirement?",null,
 ["The system must serve 95% of reads in under 200 ms","Users can upload a profile photo","Users can follow other users","Admins can delete posts"],
 "Non-functional requirements describe qualities such as latency, availability, scalability, consistency, durability and cost. The others are features (functional).");
Q('req',1,"What is a good first step in a system design discussion?",null,
 ["Clarify requirements and scope, and agree on scale (users, QPS, data size) before drawing boxes","Choose the database vendor","Start coding the API","List every technology you know"],
 "Typical flow: requirements → estimation → high-level design → deep dive on bottlenecks → trade-offs and failure handling.");
Q('req',2,"A system receives 100 million requests per day. Roughly how many requests per second is that on average?",null,
 ["About 1,200 QPS (100,000,000 / 86,400 ≈ 1,157)","About 12 QPS","About 120,000 QPS","About 100 QPS"],
 "Plan for peak, usually 2–5× the average, not for the average.");
Q('req',2,"A system stores 1 million new records per day, each 1 KB, and keeps them for 5 years. About how much raw storage does it need?",null,
 ["About 1.8 TB (1 GB/day × 365 × 5)","About 5 GB","About 180 GB","About 180 TB"],
 "Then multiply for replication (often 3×), indexes and overhead.");
Q('req',2,"Why does the read-to-write ratio matter for the design?",null,
 ["It drives choices such as caching and read replicas (read-heavy) or log-structured storage and partitioning (write-heavy)","It decides the programming language","It only affects the UI","It is irrelevant to architecture"],
 "Always ask: is the workload read-heavy, write-heavy or balanced?");
Q('req',2,"Which of these operations is the slowest?",null,
 ["A network round trip between continents (~100+ ms)","A main-memory reference (~100 ns)","An SSD random read (~100 µs)","A round trip inside one data center (~0.5 ms)"],
 "Typical orders of magnitude: memory ns, SSD tens-to-hundreds of µs, same-DC network sub-millisecond, cross-continent tens to hundreds of ms.");

/* ---------- SCALABILITY & LOAD BALANCING ---------- */
Q('sc',1,"What is the difference between vertical and horizontal scaling?",null,
 ["Vertical adds resources to one machine; horizontal adds more machines and spreads the load","Vertical adds machines; horizontal adds CPU","They are the same","Horizontal scaling means upgrading RAM"],
 "Horizontal scaling gives better fault tolerance and practically unlimited growth, but needs stateless or partitioned designs.");
Q('sc',1,"What does a load balancer do?",null,
 ["Distributes incoming requests across multiple servers, performs health checks and avoids sending traffic to failed nodes","Stores user sessions permanently","Encrypts the database","Compresses images"],
 "It also provides a single stable entry point.");
Q('sc',2,"What is the difference between an L4 and an L7 load balancer?",null,
 ["L7 understands HTTP and can route by URL, headers or cookies; L4 routes by IP and port (TCP/UDP) and is simpler and faster","L4 can inspect URLs; L7 cannot","They are the same layer","L7 only works for databases"],
 "Algorithms: round robin, least connections, weighted, IP hash (sticky).");
Q('sc',2,"Why should web/app servers be stateless?",null,
 ["Any server can handle any request, so you can add, remove or replace servers freely; session state lives in an external store or token","Stateless servers use less CPU","It is required by HTTP","It removes the need for a database"],
 "Keep sessions in Redis or in signed tokens such as JWTs rather than in server memory.");
Q('sc',2,"A single load balancer is itself a single point of failure. How do you mitigate this?",null,
 ["Run redundant load balancers (active-passive or active-active) behind DNS/anycast or a managed service","Do not use a load balancer","Make it larger","Add more databases"],
 "Cloud load balancers are managed and redundant across zones by design.");
Q('sc',3,"Which signal is usually best for autoscaling queue-consuming workers?",null,
 ["The queue backlog (lag) or age of the oldest message","The web server's CPU only","The time of day only","Disk free space"],
 "Scaling on backlog directly reflects the work waiting. Use cooldowns to avoid flapping.");

/* ---------- CACHING ---------- */
Q('ca',1,"Why add a cache in front of a database?",null,
 ["To serve frequently read data from fast memory, cutting latency and database load","To make writes durable","To replace backups","To enforce foreign keys"],
 "Caches trade freshness and complexity for speed.");
Q('ca',2,"What is the cache-aside (lazy loading) pattern?",
`def get_user(id):
    user = cache.get(id)
    if user is None:
        user = db.query(id)
        cache.set(id, user, ttl=300)
    return user`,
 ["The application checks the cache first, and on a miss reads from the database and populates the cache","The cache writes to the database automatically on every update","The database pushes all rows into the cache at start-up","The cache is read-only"],
 "On updates you typically update the database then invalidate (or update) the cache entry.");
Q('ca',2,"Which write strategy risks losing acknowledged data if the cache node fails?",null,
 ["Write-back (write-behind): write to the cache and persist to the database asynchronously","Write-through","Write-around","Cache-aside with synchronous writes"],
 "Write-through writes both synchronously: safer, slower. Write-back is faster but needs durability handling.");
Q('ca',2,"Which eviction policy removes the entry that has not been used for the longest time?",null,
 ["LRU (least recently used)","LFU (least frequently used)","FIFO","Random"],
 "TTLs add time-based expiry on top.");
Q('ca',3,"A very popular key expires and thousands of requests hit the database at once. What is this, and how do you mitigate it?",null,
 ["A cache stampede (thundering herd); use request coalescing/locking, jittered TTLs or refresh-ahead","A deadlock; add an index","A network partition; add replicas","A memory leak; restart the cache"],
 "Only one request should rebuild the value while others wait or receive slightly stale data.");
Q('ca',2,"How do Redis and Memcached mainly differ?",null,
 ["Redis supports rich data structures, optional persistence and replication; Memcached is a simple, multi-threaded in-memory key-value cache","Memcached supports persistence; Redis does not","They are identical","Redis is only a relational database"],
 "Redis is also commonly used for rate limiting, queues, leaderboards and locks.");

/* ---------- DATABASES ---------- */
Q('db',1,"Which requirement most clearly points to a relational (SQL) database?",null,
 ["Multi-row transactions with strong integrity constraints and complex joins","Storing unstructured blobs only","Millions of simple key lookups with no relationships","Time-series sensor data at huge scale only"],
 "Relational databases give ACID transactions, schemas and a powerful query language. NoSQL systems often trade some of that for scale or flexibility.");
Q('db',2,"Which database type is the natural fit for traversing friend-of-friend relationships?",null,
 ["Graph database","Key-value store","Wide-column store","Object store"],
 "Relationship-heavy queries (recommendations, fraud rings) are expensive as many joins but cheap as graph traversals.");
Q('db',2,"What is the trade-off of adding an index?",null,
 ["Faster reads on the indexed columns, but slower writes and extra storage","Faster writes and reads","Slower reads, faster writes","No trade-off"],
 "Index the columns used in selective filters, joins and ordering, not everything.");
Q('db',2,"Which store fits a massive, write-heavy workload keyed by entity and time with simple queries?",null,
 ["A wide-column or time-series database such as Cassandra or Bigtable","A single-node relational database with many joins","A graph database","A spreadsheet"],
 "LSM-tree based stores handle high write throughput well; model the tables around the queries.");
Q('db',3,"Why is denormalisation common in NoSQL designs?",null,
 ["Joins are limited or expensive, so data is duplicated to serve each query from one place, at the cost of harder updates","NoSQL cannot store IDs","It saves storage","It enforces consistency"],
 "Design around access patterns, accepting the write amplification.");
Q('db',3,"What is the difference between OLTP and OLAP workloads?",null,
 ["OLTP: many small transactions on current data (row-oriented); OLAP: large scans and aggregations for analytics (column-oriented)","OLTP is for analytics; OLAP is for payments","They are the same","OLAP means online transactions only"],
 "That is why analytics usually go to a warehouse or lakehouse rather than the operational database.");

/* ---------- REPLICATION & SHARDING ---------- */
Q('sh',1,"What is leader–follower (primary–replica) replication?",null,
 ["Writes go to the leader, which replicates changes to followers that serve reads and act as failover candidates","All nodes accept writes with no coordination","Followers only store backups offline","Replicas are read and written independently"],
 "It improves read scalability and availability, but replicas may lag.");
Q('sh',2,"A user updates their profile and immediately sees the old data. What is the likely cause, and how do you fix it?",null,
 ["Replica lag; read your own recent writes from the leader (or route by session/timestamp)","A hash collision; add an index","A DNS problem; flush the cache","A deadlock; retry"],
 "This is the read-your-writes consistency problem in asynchronous replication.");
Q('sh',2,"What is the trade-off of hash-based sharding compared with range-based sharding?",null,
 ["Hashing spreads data evenly, but range queries must touch many shards","Hashing is slower for point lookups","Hashing keeps related keys together","There is no trade-off"],
 "Range sharding supports range scans but risks hotspots (for example monotonically increasing keys).");
Q('sh',3,"What is the main benefit of consistent hashing when nodes are added or removed?",null,
 ["Only a small fraction of keys (about K/N) move, instead of reshuffling almost everything","It makes every key unique","It removes the need for replication","It sorts the keys"],
 "Virtual nodes smooth the distribution. It is used in Dynamo-style stores and cache clusters.");
Q('sh',2,"Why are cross-shard joins and transactions considered expensive?",null,
 ["Data lives on different nodes, so queries need network hops and coordination (and distributed transactions are hard)","Shards use different SQL dialects","Sharding disables indexes","They are forbidden by the SQL standard"],
 "Pick a shard key so that the most common queries and transactions stay within one shard.");
Q('sh',3,"In a quorum-replicated store with N=3 replicas, which setting gives overlapping read and write quorums?",null,
 ["W=2 and R=2 (W + R > N)","W=1 and R=1","W=1 and R=2","W=0 and R=3"],
 "If W + R > N, every read quorum intersects every write quorum, so a read sees the latest acknowledged write (absent other failures).");

/* ---------- CONSISTENCY, CAP, TRANSACTIONS ---------- */
Q('cp',2,"What does the CAP theorem say?",null,
 ["During a network partition, a distributed system must choose between consistency and availability","You can pick any two of C, A and P at all times, including without partitions","Consistency and availability always conflict","Partitions never happen"],
 "Since partitions cannot be ruled out, the real choice is C versus A when one occurs.");
Q('cp',1,"What does eventual consistency promise?",null,
 ["If no new updates are made, all replicas will eventually converge to the same value","Every read sees the latest write immediately","Writes are never lost even on failure of all nodes","Replicas never diverge"],
 "It favours availability and low latency; applications must tolerate temporarily stale reads.");
Q('cp',2,"What do ACID and BASE describe?",null,
 ["ACID: strict transactional guarantees; BASE: basically available, soft state, eventually consistent – a looser model for scale","BASE: strict transactions; ACID: eventual","Both mean the same","ACID applies only to NoSQL"],
 "Many systems let you tune the consistency level per operation.");
Q('cp',3,"What does PACELC add to CAP?",null,
 ["Even without a partition (Else), there is a trade-off between latency and consistency","It replaces availability with partitions","It says consistency is always free","It adds a fourth letter for security"],
 "Systems can be described as PA/EL, PC/EC and so on.");
Q('cp',3,"Compared with two-phase commit (2PC), what does the saga pattern do for cross-service operations?",null,
 ["It uses a sequence of local transactions with compensating actions instead of holding distributed locks, giving eventual consistency","It guarantees strict isolation","It blocks all services until commit","It requires a single database"],
 "2PC can block if the coordinator fails. Sagas favour availability and need idempotent steps and compensations.");
Q('cp',3,"Why can last-write-wins (LWW) conflict resolution lose data?",null,
 ["Concurrent updates are resolved by timestamp, so one valid update is silently discarded (and clocks may be skewed); alternatives are vector clocks or CRDTs","LWW stores every version forever","LWW needs a leader","LWW cannot be used with replicas"],
 "Use merge-friendly data types (CRDTs) or application-level conflict resolution when losing writes is unacceptable.");

/* ---------- MESSAGING & STREAMING ---------- */
Q('mq',1,"What are the main benefits of putting a message queue between a producer and a consumer?",null,
 ["Decoupling, buffering of traffic spikes and asynchronous processing with independent scaling","Stronger consistency of the database","Lower storage cost for logs","Removing the need for retries"],
 "The producer does not wait for slow consumers; the queue absorbs bursts.");
Q('mq',2,"What is the difference between a queue (point-to-point) and publish/subscribe?",null,
 ["In a queue each message is handled by one consumer; in pub/sub every subscriber gets a copy of each message","They are identical","Queues broadcast; pub/sub load-balances","Pub/sub requires a database"],
 "Kafka consumer groups combine both: groups subscribe independently; consumers within a group share the work.");
Q('mq',2,"In Kafka, what is guaranteed about ordering and parallelism?",null,
 ["Order is guaranteed only within a partition; within a consumer group, parallelism is limited by the number of partitions","Order is guaranteed across a whole topic","Each message is delivered to every consumer in the group","Partitions are consumed by several consumers of the same group simultaneously"],
 "More partitions allow more parallel consumers, but ordering across partitions is lost.");
Q('mq',2,"Which delivery semantics do most messaging systems provide by default, and how do you cope with this?",null,
 ["At-least-once: duplicates are possible, so consumers must be idempotent","Exactly-once always, with no extra work","At-most-once, so no duplicates and no loss","Randomly either"],
 "Exactly-once effects are achieved through idempotent producers/consumers or transactions plus idempotent sinks.");
Q('mq',3,"A message keeps failing processing. What is the standard pattern?",null,
 ["After a bounded number of retries, move it to a dead-letter queue for inspection, so it does not block the rest","Retry it forever in the same queue","Delete it silently","Stop the whole consumer group"],
 "Add alerting on the DLQ and a way to replay messages after the fix.");
Q('mq',2,"Why choose the partition key carefully, for example `user_id`?",null,
 ["Messages with the same key go to the same partition, preserving per-user order, but skewed keys create hot partitions","The key sets the encryption","The key decides the topic name","The key is ignored"],
 "Balance order guarantees against load distribution.");

/* ---------- APIs & RATE LIMITING ---------- */
Q('ap',2,"Which statement about REST, gRPC and GraphQL is correct?",null,
 ["gRPC uses Protobuf over HTTP/2 and suits efficient service-to-service calls; GraphQL lets clients choose the fields they need; REST models resources over HTTP verbs","REST uses Protobuf; gRPC returns JSON only","GraphQL is a database","gRPC cannot be used between services"],
 "Choose by client needs: public/simple APIs often use REST, internal high-throughput calls gRPC, varied UI needs GraphQL.");
Q('ap',2,"A client retries `POST /payments` after a timeout. How do you avoid charging twice?",null,
 ["Require an idempotency key so the server returns the original result for repeated requests","Disable retries in clients","Use GET instead","Add more servers"],
 "GET, PUT and DELETE are idempotent by definition; POST is not, so add idempotency keys for operations with side effects.");
Q('ap',2,"Why is cursor (keyset) pagination preferred over offset pagination for large, changing datasets?",null,
 ["It stays stable when rows are inserted and is efficient because it seeks from the last key instead of skipping rows","It uses more memory","It supports jumping to page 500 directly","It is simpler to implement"],
 "Offset pagination re-reads skipped rows and can show duplicates or gaps when data changes.");
Q('ap',2,"What is special about the token bucket rate-limiting algorithm?",null,
 ["It allows short bursts up to the bucket capacity while enforcing the average refill rate","It forbids all bursts","It counts requests per fixed minute only","It rejects every second request"],
 "Fixed windows can allow double bursts at window boundaries. Sliding windows smooth that out.");
Q('ap',3,"A bucket holds 10 tokens and refills 2 tokens per second. A client sends 10 requests at t=0 and another 10 at t=1s. How many of the second 10 are allowed?",null,
 ["2","10","0","5"],
 "The first burst empties the bucket. One second later only 2 tokens have refilled, so 2 requests pass and 8 are rejected (HTTP 429).");
Q('ap',3,"How do you implement a rate limiter across many API servers?",null,
 ["Keep shared counters in a fast store such as Redis, updated atomically (for example INCR with expiry or a Lua script), or use gateway-level limits","Keep counters in each server's memory only","Use the database's slow query log","Rate limiting cannot be distributed"],
 "Return `429 Too Many Requests` with a `Retry-After` header so clients can back off.");

/* ---------- MICROSERVICES & DISTRIBUTED PATTERNS ---------- */
Q('ms',1,"What is a real cost of moving from a monolith to microservices?",null,
 ["Operational complexity: network failures, distributed data and tracing, deployment and versioning of many services","The code can no longer be tested","Services cannot scale independently","A single database is mandatory"],
 "Microservices give independent deployment and scaling, so the benefits must outweigh the extra complexity.");
Q('ms',2,"What does an API gateway typically provide?",null,
 ["A single entry point for clients handling routing, authentication, rate limiting and request aggregation","Persistent storage for services","Message ordering","A replacement for load balancers inside the database"],
 "It keeps cross-cutting concerns out of each service.");
Q('ms',2,"Why can asynchronous (event-based) communication improve resilience compared with synchronous calls?",null,
 ["The caller does not wait for or depend on the callee's availability, which reduces cascading failures","It makes calls faster by definition","It removes the need for idempotency","It guarantees ordering across services"],
 "The cost is eventual consistency and harder debugging.");
Q('ms',2,"What does a circuit breaker do?",null,
 ["After repeated failures it stops calling a failing dependency (open), then probes it again (half-open) before resuming (closed)","It encrypts calls","It load-balances requests","It retries forever"],
 "It prevents wasting resources and cascading failures, and gives the dependency time to recover.");
Q('ms',3,"What problem does the transactional outbox pattern solve?",null,
 ["The dual-write problem: it stores the event in an outbox table in the same database transaction as the state change, and a relay publishes it afterwards","Slow queries","Cache invalidation","Service discovery"],
 "It avoids a state where the database commit succeeded but the message publish failed (or vice versa). Often combined with CDC.");
Q('ms',3,"In sagas, what is the difference between choreography and orchestration?",null,
 ["Choreography: services react to each other's events; orchestration: a central coordinator tells each service what to do next","They are identical","Orchestration uses no messages","Choreography needs a coordinator"],
 "Choreography is decentralised but harder to follow; orchestration is explicit but adds a central component.");

/* ---------- RELIABILITY ---------- */
Q('rl',2,"How much downtime per year does 99.99% availability allow?",null,
 ["About 52 minutes","About 8.8 hours","About 3.7 days","About 5 seconds"],
 "99.9% ≈ 8.8 hours/year, 99.99% ≈ 52.6 minutes/year, 99.999% ≈ 5.3 minutes/year.");
Q('rl',2,"What is the relationship between SLI, SLO and SLA?",null,
 ["SLI is the measured indicator, SLO the internal target for it, and SLA the contractual commitment (often with penalties)","They are synonyms","SLA is a metric, SLI is a contract","SLO is a legal document"],
 "Example: SLI = request success rate, SLO = 99.9% monthly, SLA = refund if below 99.5%.");
Q('rl',2,"What are the key practices for removing single points of failure?",null,
 ["Redundancy across instances and availability zones, health checks and automatic failover","One very large server","Manual restarts","Disabling monitoring"],
 "Active-active spreads traffic across all copies; active-passive keeps a standby.");
Q('rl',2,"How should clients retry failed calls?",null,
 ["With timeouts, exponential backoff and jitter, and only for idempotent or safely repeatable operations","Immediately and in a tight loop","Never","Forever, without a limit"],
 "Synchronised retries cause retry storms that overload a recovering service.");
Q('rl',3,"What are bulkheads and load shedding?",null,
 ["Bulkheads isolate resource pools so one failing part cannot exhaust everything; load shedding drops low-priority requests under overload to protect the core","Both mean adding servers","Both are database indexes","Bulkheads encrypt data and load shedding compresses it"],
 "Together with graceful degradation (serving partial or cached results) they keep the system useful under stress.");
Q('rl',2,"What are the three pillars of observability?",null,
 ["Metrics, logs and traces","CPU, memory and disk","Alerts, tickets and runbooks","Unit, integration and end-to-end tests"],
 "Distributed tracing with a propagated trace ID shows the path of a request across services.");
Q('rl',3,"What do RPO and RTO mean in disaster recovery?",null,
 ["RPO: how much data loss (time) is tolerable; RTO: how long it may take to restore service","RPO: restore time; RTO: data loss","Both are about CPU usage","RPO is a type of backup file"],
 "Tighter RPO needs more frequent or continuous replication; tighter RTO needs warm standbys and automation.");

/* ---------- DATA PIPELINES ---------- */
Q('dp',1,"What is the key difference between batch and stream processing?",null,
 ["Batch processes bounded data periodically (high throughput, higher latency); streaming processes events continuously with low latency","Batch is always faster to build","Streaming cannot handle large volumes","They are the same with different names"],
 "Choose by freshness requirements and cost: many business reports are fine with batch.");
Q('dp',2,"How do Lambda and Kappa architectures differ?",null,
 ["Lambda runs a batch layer and a speed layer (duplicated logic); Kappa uses a single streaming path and reprocesses by replaying the log","Lambda has no batch layer","Kappa uses two codebases","They are identical"],
 "Kappa simplifies code, but needs a replayable log and an engine that handles large reprocessing.");
Q('dp',2,"Why is log-based change data capture (CDC) usually preferred over polling a table for changes?",null,
 ["It reads the database's transaction log with low impact, captures deletes and preserves the order of changes","It is simpler to code","It works only on tiny tables","It avoids using a message queue"],
 "Tools such as Debezium stream row changes to Kafka for downstream consumers.");
Q('dp',2,"How do a data warehouse, a data lake and a lakehouse differ?",null,
 ["Warehouse: curated, schema-on-write for BI; lake: raw data in cheap object storage, schema-on-read; lakehouse: lake storage with warehouse-style transactions and governance","They are three names for the same thing","Lake is only for relational data","Warehouse stores only unstructured files"],
 "Open table formats such as Delta Lake and Iceberg bring ACID to the lake.");
Q('dp',3,"What makes a pipeline safe to re-run (idempotent) and backfill?",null,
 ["Deterministic transformations that write by partition or upsert so repeated runs overwrite rather than append duplicates","Appending on every run","Random file names","Manual SQL edits"],
 "Combine with immutable raw data and checkpointing for replays after bugs or late data.");
Q('dp',2,"Which storage choices speed up analytics on a data lake?",null,
 ["Columnar formats such as Parquet, partitioning by commonly filtered columns (for example date) and avoiding many tiny files","Many small CSV files","One huge JSON file","Random partitioning"],
 "Columnar layouts allow column pruning and predicate pushdown.");
Q('dp',3,"Why use data contracts and schema evolution rules between producers and consumers?",null,
 ["So upstream changes do not silently break downstream pipelines: breaking changes are detected, versioned and coordinated","They speed up queries","They remove the need for tests","They encrypt data"],
 "Add compatibility checks (for example in a schema registry) to CI.");

/* ---------- STORAGE, CDN, NETWORKING ---------- */
Q('st',2,"What are the main differences between block, file and object storage?",null,
 ["Block: raw volumes for databases/VMs; file: shared hierarchical file systems; object: scalable, HTTP-accessed immutable objects with metadata, ideal for blobs and data lakes","They are the same","Object storage is the lowest latency option","Block storage is infinitely scalable over HTTP"],
 "Use object storage (S3, GCS, ADLS) for images, videos, backups and lake data.");
Q('st',2,"What does a CDN do?",null,
 ["Caches content at edge locations near users, lowering latency and offloading the origin","Replaces the database","Encrypts the database","Schedules batch jobs"],
 "Pull CDNs fetch from the origin on a miss; push CDNs are populated by you in advance.");
Q('st',2,"How should an app handle user uploads of large images or videos?",null,
 ["Store the file in object storage (often via a pre-signed URL direct from the client), and keep only the metadata and link in the database","Store the bytes in a relational table column","Keep the files on the app server's disk","Email them to the server"],
 "This keeps large traffic off the app servers and scales storage independently.");
Q('st',2,"What is DNS-based traffic routing used for?",null,
 ["Resolving names to IPs and steering users by latency, geography or health (with TTLs controlling how quickly changes propagate)","Compressing responses","Encrypting data at rest","Ordering messages"],
 "Low TTLs allow faster failover but increase DNS query load.");
Q('st',2,"Which technology fits server-initiated, bidirectional real-time messaging such as chat?",null,
 ["WebSockets","Plain HTTP polling only","FTP","SMTP"],
 "Alternatives: long polling or Server-Sent Events (one-way, server to client).");
Q('st',2,"What are storage tiers and lifecycle policies?",null,
 ["Moving data automatically between hot, cool and archive classes by age or access to cut cost, at the price of slower access","Compressing all data equally","Replicating data to every region","Encrypting old files"],
 "Example: raw logs stay hot for 30 days, then move to infrequent-access and archive.");

/* ---------- MORE QUESTIONS ---------- */
Q('req',1,"Which of these is a functional requirement?",null,
 ["Users can upload a photo","99.9% availability","p99 latency under 200 ms","Data encrypted at rest"],
 "Functional requirements say what the system does.");
Q('req',2,"A service gets 1,000 requests per second with 2 KB responses. What is the outbound bandwidth?",null,
 ["About 2 MB/s","About 2 KB/s","About 200 MB/s","About 2 GB/s"],
 "1,000 × 2 KB = 2,000 KB per second.");
Q('sc',1,"Which of these is an example of horizontal scaling?",null,
 ["Adding more servers","Adding RAM to one server","Buying a faster CPU","Enlarging one disk"],
 "It needs work to be distributable across machines.");
Q('sc',2,"Which load-balancing method sends each request to the server with the fewest active connections?",null,
 ["Least connections","Round robin","IP hash","Random weighted by name"],
 "It adapts better when request durations vary.");
Q('ca',1,"What does TTL mean for a cached entry?",null,
 ["How long it stays valid before expiring","Total transfer limit","Its table name","The number of replicas"],
 "TTL bounds staleness.");
Q('ca',2,"What is a cache hit ratio?",null,
 ["The share of lookups served from the cache","The cache's memory size","Writes per second","The number of keys deleted"],
 "A low ratio means the cache adds cost with little benefit.");
Q('db',1,"Which database type stores data as key-value pairs?",null,
 ["Key-value store","Relational database","Graph database","Spreadsheet"],
 "Examples include Redis and DynamoDB.");
Q('db',2,"Why might an OLAP system use columnar storage?",null,
 ["Queries read few columns over many rows, and columns compress well","It makes single-row updates fastest","It removes the need for schemas","It guarantees ACID"],
 "Row stores suit transactional access.");
Q('sh',1,"What is a main purpose of replication?",null,
 ["Availability and read scaling through copies of data","Splitting data into distinct subsets","Compressing data","Encrypting traffic"],
 "Splitting into subsets is sharding.");
Q('sh',2,"What is a hot shard?",null,
 ["A shard receiving disproportionate load","A shard on a warm server","A newly created shard","A backup"],
 "Choose shard keys that spread traffic evenly.");
Q('cp',1,"What does the A in ACID stand for?",null,
 ["Atomicity","Availability","Asynchrony","Authentication"],
 "All of a transaction happens, or none of it.");
Q('cp',2,"During a network partition, what does a CP system do?",null,
 ["Rejects or delays some requests to keep data consistent","Serves possibly stale data to everyone","Ignores the partition","Deletes replicas"],
 "An AP system stays available and reconciles later.");
Q('mq',1,"What is a producer in a messaging system?",null,
 ["The component that sends messages","The component that reads them","The disk","The load balancer"],
 "Consumers read and process them.");
Q('mq',2,"What is consumer lag?",null,
 ["How far consumers are behind the latest produced messages","The DNS delay","The time to create a topic","The size of one message"],
 "Growing lag means consumers cannot keep up.");
Q('ap',1,"Which HTTP status code means too many requests?",null,
 ["429","404","201","503"],
 "A `Retry-After` header can tell the client when to try again.");
Q('ap',2,"Which HTTP method is not idempotent by definition?",null,
 ["POST","GET","PUT","DELETE"],
 "Use idempotency keys to make POST retries safe.");
Q('ms',1,"What does service discovery solve?",null,
 ["Finding the network location of service instances that change over time","Designing the user interface","Encrypting backups","Writing SQL"],
 "Registries or platform DNS provide it.");
Q('ms',2,"Why give each microservice its own database?",null,
 ["To keep services loosely coupled and independently deployable","To make cross-service joins easier","To avoid any duplication","To remove the need for APIs"],
 "The cost is handling consistency across services.");
Q('rl',1,"What is a single point of failure?",null,
 ["A component whose failure stops the whole system","A logged warning","A slow query","A test case"],
 "Add redundancy and failover.");
Q('rl',2,"Why add jitter to retry backoff?",null,
 ["To stop many clients retrying at the same instant","To make retries faster","To encrypt the request","To skip logging"],
 "Synchronised retries can overwhelm a recovering service.");
Q('dp',1,"What is ELT?",null,
 ["Load raw data first, then transform it inside the target platform","Transform everything before extracting","Delete data after loading","A type of load balancer"],
 "It uses the warehouse or lakehouse compute for transformations.");
Q('dp',2,"What is a backfill?",null,
 ["Processing or reprocessing historical data","Restoring a failed disk","Adding an index","Rotating credentials"],
 "Idempotent, partitioned jobs make it safe.");
Q('st',1,"Which storage type suits large amounts of images and videos accessed over HTTP?",null,
 ["Object storage","An in-memory cache only","A relational table of bytes","A message queue"],
 "It scales cheaply and works well with a CDN.");
Q('st',2,"What does a reverse proxy do?",null,
 ["Receives client requests and forwards them to backend servers","Hides clients from the internet only","Stores database backups","Compiles code"],
 "It can also terminate TLS and cache.");

/* ---------- ETL PIPELINE ---------- */
Q('etl',1,"What do the three stages of ETL do, in order?",null,
 ["Extract data from sources, transform it, then load it into the target","Encrypt, transfer, log","Evaluate, test, launch","Load, extract, then transform"],
 "In ELT the last two swap: raw data is loaded first and transformed inside the target.");
Q('etl',1,"What is a staging area used for?",null,
 ["Holding extracted data temporarily so it can be checked and transformed before reaching final tables","Serving dashboards to end users","Storing application source code","Replacing backups"],
 "It decouples extraction from transformation and lets you rerun later steps without hitting the source again.");
Q('etl',2,"When is classic ETL a better fit than ELT?",null,
 ["When sensitive fields must be masked or removed before the data is stored in the target","When the target has cheap, elastic compute","When you want to keep all raw data in the warehouse","When transformations are written in the warehouse's SQL"],
 "Transforming before loading keeps raw sensitive values out of the target.");
Q('etl',2,"An incremental extraction uses `WHERE updated_at > :last_run`. Which kind of change will it miss?",null,
 ["Hard deletes in the source","Newly inserted rows","Updates that set `updated_at` correctly","Rows with large text columns"],
 "A deleted row no longer exists to be selected. Use soft deletes, CDC or periodic reconciliation.");
Q('etl',2,"A load step fails halfway and is retried. Which design avoids duplicate rows?",null,
 ["An idempotent load, such as a MERGE on a business key or overwriting the affected partition","A plain `INSERT` of the whole batch again","Turning off retries and ignoring failures","Adding a random ID to each row on every attempt"],
 "Running the same input twice should give the same final state.");
Q('etl',2,"What does an orchestrator such as Airflow add to an ETL pipeline?",null,
 ["Scheduling, dependency ordering, retries and monitoring of the steps","Faster disks","A replacement for the warehouse","Automatic data modelling"],
 "The orchestrator coordinates work; the heavy processing usually runs elsewhere.");
Q('etl',3,"What is the write-audit-publish pattern?",null,
 ["Write to a hidden or staging location, run quality checks, and expose the data to consumers only if they pass","Publish first and audit once a year","Write every row to two production tables","Audit the source code before each run"],
 "Consumers never see a batch that failed validation.");
Q('etl',3,"A source adds a new column without notice. What is the most robust pipeline behaviour?",null,
 ["Detect the schema change, keep loading compatible data and alert the owners; block on breaking changes","Silently drop the whole table","Rename existing columns to make room","Crash and discard the batch without logging"],
 "Schema contracts make it explicit which changes are safe and which need coordination.");

/* ---------- STREAMING PIPELINE ---------- */
Q('stp',1,"Which of these describes the data handled by a streaming pipeline?",null,
 ["Unbounded: new events keep arriving","A fixed file that is read once a month","Only data already in the warehouse","Only images"],
 "Results are updated continuously rather than computed once at the end.");
Q('stp',1,"What is the difference between event time and processing time?",null,
 ["Event time is when something happened; processing time is when the system handles it","They are always equal","Event time is when the server restarts","Processing time is set by the user's device"],
 "Network delays and offline devices make the two differ.");
Q('stp',2,"What is backpressure?",null,
 ["A signal or effect where a slow downstream stage forces upstream stages to slow down or buffer","A compression format","A way to reverse a stream","Encrypting events twice"],
 "Without it, buffers grow until something fails.");
Q('stp',2,"A topic has 6 partitions and one consumer group has 10 consumers. What happens?",null,
 ["At most 6 consumers receive data and 4 stay idle","Each message is processed 10 times","Kafka creates 4 more partitions automatically","All consumers share every partition"],
 "Within a group, a partition is assigned to one consumer at a time.");
Q('stp',2,"Why does a stateful stream job take checkpoints?",null,
 ["So it can restore state and input positions after a failure","To make events arrive in order","To delete old topics","To avoid needing a schema"],
 "Recovery resumes from the last consistent snapshot.");
Q('stp',2,"One malformed event makes the consumer crash repeatedly. What should the pipeline do?",null,
 ["Send it to a dead-letter queue with the error and continue","Retry it forever in front of all other events","Delete the topic","Stop validating every event"],
 "Dead-letter queues isolate bad records so they can be fixed and replayed.");
Q('stp',3,"What is needed to get exactly-once results from source to sink?",null,
 ["A replayable source, checkpointed state and an idempotent or transactional sink","Only a faster network","A single consumer with no checkpoints","At-most-once delivery"],
 "Messages may be redelivered; the effect on the output must still happen once.");
Q('stp',3,"What trade-off does a longer allowed lateness for windows create?",null,
 ["More complete results, at the cost of later final output and more state","Lower latency and less state","Fewer duplicates and no state","No effect at all"],
 "The watermark decides how long the job waits for stragglers.");

/* ---------- BATCH PIPELINE ---------- */
Q('bat',1,"Which workload suits a batch pipeline best?",null,
 ["A monthly financial summary","Blocking a card payment as it happens","Live chat delivery","Turning on a car's brakes"],
 "Batch fits when results are needed on a schedule rather than instantly.");
Q('bat',1,"What usually starts a batch job?",null,
 ["A schedule or the arrival of a complete set of data","Every single keystroke","A user's mouse movement","The dashboard's colour theme"],
 "Data-aware triggers avoid starting before inputs are ready.");
Q('bat',2,"A daily job writes to a date partition. How do you make reruns safe?",null,
 ["Overwrite that date's partition with the recomputed output","Append the output again","Write to a random table each time","Delete the whole table first"],
 "Partition overwrite makes the job idempotent for that date.");
Q('bat',2,"Why should a batch job take the run date as a parameter instead of using the current time?",null,
 ["So past dates can be backfilled and reruns give the same result","The current time is unavailable in SQL","It makes the job use less storage","It disables retries"],
 "Logic tied to `now()` changes meaning every time it is rerun.");
Q('bat',2,"A job reads 2 TB. Each worker processes 200 MB/s and there are 20 workers. Ignoring overhead, roughly how long does the scan take?",null,
 ["About 8 minutes","About 8 seconds","About 3 hours","About 2 days"],
 "20 × 200 MB/s = 4 GB/s, and 2,000 GB ÷ 4 GB/s = 500 seconds.");
Q('bat',2,"One task in a join stage runs for an hour while the others finish in a minute. What is the likely cause?",null,
 ["Data skew: one key holds far more rows than the others","Too many columns in the output","The scheduler's time zone","A missing dashboard"],
 "Salting, broadcast joins or splitting the hot key can help.");
Q('bat',3,"A nightly job takes 5 hours, and its run time grows by 10% a month. It must finish within 6 hours. What is the best approach?",null,
 ["Process only new or changed data and scale compute, before the deadline is breached","Wait until it fails","Start it at random times","Remove all data quality checks"],
 "Incremental processing keeps run time tied to daily change rather than total history.");
Q('bat',3,"Why do thousands of tiny output files hurt downstream batch jobs?",null,
 ["Listing and opening files adds overhead that dominates the actual reading","They cannot be read at all","They change the column types","They force a streaming engine"],
 "Compact files to a sensible size.");

/* ---------- CDC PIPELINE ---------- */
Q('cdc',1,"What does change data capture deliver?",null,
 ["The inserts, updates and deletes made to a source","A nightly screenshot of the database","Only the table definitions","Only query logs from BI users"],
 "Downstream systems can stay in step without reloading whole tables.");
Q('cdc',1,"What does log-based CDC read?",null,
 ["The database's transaction log, such as the WAL or binlog","The application's CSS files","The result cache","The load balancer's access log"],
 "It adds little query load and sees every committed change.");
Q('cdc',2,"Why does a CDC pipeline usually begin with a snapshot?",null,
 ["The log no longer contains all history, so existing rows must be copied before streaming changes","Snapshots are required to create indexes","To delete the source data","To stop new writes permanently"],
 "After the snapshot, streaming starts from the matching log position.");
Q('cdc',2,"How should change events be keyed in Kafka so updates to one row stay in order?",null,
 ["By the table's primary key","By a random UUID per event","By the consumer's name","By the current minute"],
 "Events with the same key go to the same partition, where order is kept.");
Q('cdc',2,"How is a change stream normally applied to a current-state table?",null,
 ["Keep the latest change per key by log position, then MERGE, handling deletes","Append every event and treat the table as current","Sort by arrival time of the consumer only","Ignore updates"],
 "De-duplicating by key and log sequence handles replays and several changes in one batch.");
Q('cdc',2,"Which pattern avoids writing to the database and the message broker separately?",null,
 ["Transactional outbox: write the event to a table in the same transaction and let CDC publish it","Dual writes with no transaction","Writing only to the broker and hoping","Polling the browser"],
 "Dual writes can leave the two systems inconsistent.");
Q('cdc',3,"A PostgreSQL CDC connector stays down for a weekend. What is the main risk with its replication slot?",null,
 ["The server keeps WAL for the slot, which can fill the disk","The tables are dropped","The primary keys change","The slot converts into a view"],
 "Monitor slot lag and set limits and alerts.");
Q('cdc',3,"In a log-compacted Kafka topic, what does a record with a key and a null value mean?",null,
 ["A tombstone: the key was deleted and can eventually be removed","A corrupted broker","A schema upgrade","A new partition"],
 "Consumers should treat it as a delete for that key.");

/* ---------- LAKEHOUSE ---------- */
Q('lhs',1,"What do table formats such as Delta Lake, Iceberg and Hudi add on top of data files?",null,
 ["Transactions, table metadata, schema evolution and time travel","A new programming language","Faster network cables","A built-in BI dashboard"],
 "They turn a collection of files into a reliable table.");
Q('lhs',1,"Where does a lakehouse usually keep its table data?",null,
 ["In low-cost object storage","Only in server memory","In a message queue","On each analyst's laptop"],
 "Compute engines read it over the network.");
Q('lhs',2,"Why are open table formats useful in a platform with several tools?",null,
 ["Different engines can work on the same copy of the data","Each tool must keep its own copy","They stop anyone else reading the data","They remove the need for a catalog"],
 "Less copying means fewer inconsistencies.");
Q('lhs',2,"What is the role of the catalog in a lakehouse?",null,
 ["Tracking tables and their current metadata, and often enforcing access control","Rendering charts","Storing every row of every table","Compiling application code"],
 "It is the entry point engines use to find the right table state.");
Q('lhs',2,"Streaming writes create many small files in a lakehouse table. What is the standard remedy?",null,
 ["Run regular compaction","Partition by the event's unique ID","Disable transactions","Convert the files to plain text"],
 "Compaction rewrites them into fewer, larger files.");
Q('lhs',2,"Which of these is a poor partition column for a large events table?",null,
 ["`event_id`","`event_date`","`region`","`event_month`"],
 "A unique value per row creates an enormous number of tiny partitions.");
Q('lhs',3,"How do lakehouse table formats typically handle two writers committing at once?",null,
 ["Optimistic concurrency: each prepares files, then commits atomically and retries or fails on conflict","The later writer overwrites everything silently","All readers are locked out for hours","Files are merged byte by byte"],
 "The atomic metadata commit decides which table version is visible.");
Q('lhs',3,"Why can removing old files too aggressively be a problem?",null,
 ["It limits time travel and may break long-running readers that still need them","It makes the table read-only forever","It adds duplicate rows","It deletes the catalog"],
 "Set retention to cover recovery needs and the longest queries.");

/* ---------- DATA WAREHOUSE ---------- */
Q('dwh',1,"What is a data warehouse optimised for?",null,
 ["Analytical queries over large amounts of historical data","Millions of tiny single-row updates","Serving video files","Real-time game state"],
 "That is OLAP, as opposed to OLTP.");
Q('dwh',1,"In a star schema, what does a fact table hold?",null,
 ["Measurements of business events, with keys to dimensions","Only descriptive text","User passwords","Pipeline source code"],
 "Dimensions describe the facts.");
Q('dwh',2,"Why declare the grain of a fact table first?",null,
 ["It defines what one row means and prevents mixing levels of detail","It sets the file compression","It chooses the cloud region","It removes the need for dimensions"],
 "Mixed grain leads to double counting.");
Q('dwh',2,"A customer moves city and past sales must still be reported under the old city. What should you use?",null,
 ["A Type 2 slowly changing dimension","A Type 1 overwrite","A temporary table","A larger fact column"],
 "Each version of the customer has its own surrogate key.");
Q('dwh',2,"Why does separating compute from storage help a warehouse?",null,
 ["Each can scale independently, and workloads can use separate compute on the same data","It removes the need for storage","It guarantees every query is free","It forbids concurrent users"],
 "For example, loading does not have to compete with dashboards.");
Q('dwh',2,"What is the purpose of a materialized view or aggregate table?",null,
 ["To precompute expensive results that are queried often","To encrypt the warehouse","To replace the source systems","To prevent any refresh"],
 "The cost is extra storage and keeping it current.");
Q('dwh',3,"A fact arrives before its customer exists in the dimension. What is a common approach?",null,
 ["Insert a placeholder dimension row and fill in the details when they arrive","Discard the fact","Assign it to a random customer","Stop all loads permanently"],
 "This is often called an inferred member.");
Q('dwh',3,"Dashboards slow down every time the large nightly load runs. Which change addresses the root cause?",null,
 ["Run loading and reporting on separate compute","Add more colours to the dashboard","Turn off statistics","Store dates as strings"],
 "Workload isolation stops the two from competing for resources.");

/* ---------- REAL-TIME ANALYTICS ---------- */
Q('rta',1,"Which of these is a typical real-time analytics architecture?",null,
 ["Events → message log → stream processor → fast analytical store → dashboard","Spreadsheet → email → printer","Nightly dump → monthly report","Browser → CSS → cache only"],
 "Each stage can scale and fail independently.");
Q('rta',1,"What should you pin down when someone asks for a real-time dashboard?",null,
 ["The acceptable delay between an event and seeing it","The dashboard's font","The number of meetings","The name of the database administrator"],
 "Seconds and fifteen minutes lead to very different designs and costs.");
Q('rta',2,"Which stores are built for low-latency analytical queries on fresh events?",null,
 ["Apache Druid, Apache Pinot and ClickHouse","Git and Docker","ZIP archives","A DNS server"],
 "They are columnar and designed to ingest streams while serving queries.");
Q('rta',2,"Why not run heavy live dashboards directly on the production OLTP database?",null,
 ["Analytical scans compete with the transactions the application depends on","OLTP databases cannot be queried","Dashboards require CSV files","It is always faster"],
 "Replicate the changes to an analytical store instead.");
Q('rta',2,"What is the trade-off of pre-aggregating events to one row per minute?",null,
 ["Queries are faster and cheaper, but detail within the minute is lost","Queries get slower and keep all detail","Storage grows without any benefit","Events can no longer arrive"],
 "Keep raw data in cheap storage if you may need to drill down or recompute.");
Q('rta',2,"Thousands of users open the same live dashboard. What is the simplest way to reduce the load?",null,
 ["Cache results for a few seconds or serve pre-aggregated tables","Recompute from raw events for each viewer","Add more columns","Disable indexes"],
 "A short TTL keeps data fresh while sharing the work.");
Q('rta',3,"Live totals differ slightly from the next day's official report. What is a sound design?",null,
 ["Label live figures as provisional and reconcile them with a batch recompute that includes late data","Delete the official report","Edit the numbers by hand","Drop all late events and never mention it"],
 "Late, duplicate and corrected events are normal in streams.");
Q('rta',3,"Which technique can calculate p99 latency over huge streams using little memory?",null,
 ["Approximate quantile sketches","Sorting every event ever received","Averaging the averages","Sampling only the first event"],
 "Sketches such as t-digest trade a little accuracy for bounded memory and can be merged.");

/* ---------- DESIGN: UBER ANALYTICS ---------- */
Q('uber',1,"You are designing ride analytics. What is the natural grain of a trips fact table?",null,
 ["One row per trip","One row per city","One row per driver per year","One row for the whole company"],
 "City, driver, rider and time become dimensions.");
Q('uber',2,"1 million active drivers each send their location every 4 seconds. What is the average event rate?",null,
 ["250,000 events per second","4 million events per second","25,000 events per second","1 million events per second"],
 "1,000,000 ÷ 4 = 250,000. Size for peaks above the average.");
Q('uber',2,"You need each driver's location events processed in order. What is a good partition key?",null,
 ["`driver_id`","A random number","The app version","A constant value"],
 "It keeps one driver's events together and spreads load well. Partitioning by city would create hot partitions.");
Q('uber',2,"How can you group supply and demand by small geographic areas?",null,
 ["Map coordinates to cells using an index such as H3 or geohash","Group by exact latitude and longitude","Group by driver name","Sort by phone number"],
 "Cells make nearby points aggregate together.");
Q('uber',2,"Raw GPS pings are needed later for model training. Where should they go?",null,
 ["Object storage in a columnar format, partitioned by date","The OLTP trips database","A browser cache","Only an in-memory store"],
 "It is cheap, durable and efficient to scan.");
Q('uber',2,"A trip moves through requested, accepted, started and completed. Which fact design tracks durations between steps well?",null,
 ["An accumulating snapshot with a timestamp per milestone","A factless date table","A single junk dimension","A table with only the final fare"],
 "The row is updated as the trip progresses. Keep the raw events too.");
Q('uber',3,"A surge-pricing signal must reflect demand in the last few minutes per area. Which design fits this requirement?",null,
 ["Stream processing with sliding windows per cell, writing to a low-latency store","A weekly batch job","Manual spreadsheet updates","Querying the raw data lake on every ride request"],
 "Pricing reads a precomputed value instead of aggregating on demand.");
Q('uber',3,"A driver goes through a tunnel and their events arrive two minutes late. How should analytics handle this?",null,
 ["Use event time with watermarks, and correct very late data in a later recompute","Stamp them with arrival time and forget the original","Drop every delayed event","Stop the pipeline until it arrives"],
 "Event time places the pings where they really happened.");

/* ---------- DESIGN: NETFLIX PIPELINE ---------- */
Q('nflx',1,"In a video streaming service, what typically delivers the video bytes to viewers?",null,
 ["A content delivery network","The analytics warehouse","The message queue","The orchestration scheduler"],
 "Keep the video delivery path separate from the analytics pipeline.");
Q('nflx',1,"How should players send playback telemetry?",null,
 ["Buffer events and send them in small batches to a collection service that writes to a durable log","Insert each event directly into the warehouse from the device","Email them daily","Store them only on the TV"],
 "The log absorbs spikes and feeds several consumers.");
Q('nflx',2,"10 million concurrent viewers send a heartbeat every 30 seconds. Roughly what is the event rate?",null,
 ["About 333,000 per second","About 10 million per second","About 30,000 per second","About 300 per second"],
 "10,000,000 ÷ 30 ≈ 333,000.");
Q('nflx',2,"Which store suits the 'continue watching' position for each profile and title?",null,
 ["A low-latency key-value store keyed by profile and title","A nightly CSV export","A columnar archive scanned on each play","A search index of film reviews"],
 "Writes are upserts and reads are single-key lookups.");
Q('nflx',2,"You calculate hours watched from heartbeats that can be resent. How do you avoid double counting?",null,
 ["De-duplicate on playback session ID and sequence number before aggregating","Count every message received","Halve the final total","Disable retries on all devices"],
 "A stable identifier makes resent events recognisable.");
Q('nflx',2,"The operations team wants to spot spikes in video buffering within a minute. What should you build?",null,
 ["A streaming aggregation by region, device and CDN with alerting","A monthly report","A manual survey of viewers","A yearly batch over raw logs"],
 "The dimensions help locate the source of the problem quickly.");
Q('nflx',3,"Why split an uploaded title into chunks in a media processing pipeline?",null,
 ["Chunks can be encoded in parallel and a failed one retried alone","It makes the film shorter","It removes the need for storage","It guarantees lossless quality"],
 "An orchestrator fans out the encodes and assembles the results.");
Q('nflx',3,"A recommendation model uses features such as genres watched recently. How do you keep training and serving consistent?",null,
 ["Define features once, for example in a feature store, with point-in-time correct training data","Write separate, unrelated logic for each","Train on tomorrow's behaviour","Never refresh features"],
 "This reduces training-serving skew and data leakage.");

/* ---------- DESIGN: YOUTUBE ANALYTICS ---------- */
Q('yt',1,"Why is `UPDATE videos SET views = views + 1` on every view a poor design at large scale?",null,
 ["Popular videos create heavy write contention on a single row","SQL cannot add numbers","It reads the video file","Views must be stored as text"],
 "Log view events and aggregate them asynchronously, or shard the counters.");
Q('yt',1,"What should a creator dashboard query for views per day and country?",null,
 ["Pre-aggregated tables by video, day and country","Every raw event on each page load","The video files","The upload form"],
 "Rollups make common queries fast and cheap.");
Q('yt',2,"Which technique estimates unique viewers with a small, fixed amount of memory?",null,
 ["HyperLogLog","A full list of all user IDs","Bubble sort","A B-tree per view"],
 "It trades a small error for large memory savings.");
Q('yt',2,"Why can't daily unique viewer counts simply be added to get weekly uniques?",null,
 ["The same person may appear on several days","Weeks have no data","Counts cannot be stored","Addition is too slow"],
 "Merge the underlying sets or sketches instead.");
Q('yt',2,"Why might a view count be shown first as an estimate and adjusted later?",null,
 ["Fraud and bot filtering and late events finish after the initial count","Numbers change with screen size","The CDN edits the database","Videos get longer"],
 "A fast path gives freshness; a slower validated path gives accuracy.");
Q('yt',2,"Which data retention design is sensible for years of view analytics?",null,
 ["Keep raw events for a limited period and hourly or daily rollups for longer","Keep every raw event in memory forever","Delete everything after an hour","Store only the latest day"],
 "Match the granularity kept to the questions still being asked.");
Q('yt',3,"How would you find the top 100 videos of the last hour from a huge event stream?",null,
 ["Count per video in sliding windows and maintain a top-K, optionally with approximate sketches","Sort the full history on each request","Pick videos at random","Ask each client for its favourite"],
 "Partition counting by video, then merge the partial top lists.");
Q('yt',3,"One video goes viral and its partition is overloaded. What would help?",null,
 ["Spread the hot key over several sub-keys, aggregate partially, then combine","Stop counting that video","Put all videos in that partition","Lower the replication factor to zero"],
 "This is key salting with two-stage aggregation.");

/* ---------- DESIGN: BANKING ETL ---------- */
Q('bank',1,"Which data type should store monetary amounts?",null,
 ["A fixed-precision `DECIMAL`","`FLOAT`","Free text","A boolean"],
 "Binary floating point cannot represent many decimal fractions exactly.");
Q('bank',1,"What is reconciliation in a banking pipeline?",null,
 ["Checking that record counts and control totals in the target match the source","Compressing old files","Resetting passwords","Drawing an architecture diagram"],
 "Any mismatch is investigated before figures are released.");
Q('bank',2,"A posted transaction turns out to be wrong. How should it be corrected in the ledger history?",null,
 ["Add a reversing or adjusting entry and keep the original","Silently overwrite the amount","Delete the row","Change the account number"],
 "An append-only history preserves the audit trail.");
Q('bank',2,"How should account numbers and national IDs be protected in the analytics layer?",null,
 ["Mask or tokenise them, encrypt data, and grant least-privilege access","Publish them to all analysts","Keep them in pipeline logs","Email them to reviewers"],
 "Most analysis does not need the real values.");
Q('bank',2,"The end-of-day batch fails a balance check. What should happen?",null,
 ["Hold publication, alert, and investigate the rejected data","Publish it and hope nobody notices","Edit totals to match","Skip the check from now on"],
 "Wrong figures are worse than late figures here.");
Q('bank',2,"What does data lineage let a bank show an auditor?",null,
 ["Where a reported figure came from and how it was transformed","Which employee has the fastest laptop","The colour of each report","Only the number of servers"],
 "Traceability is a common regulatory expectation.");
Q('bank',3,"You must reproduce a report as it looked on 31 March, even after later corrections. What do you need?",null,
 ["Bitemporal history: when something was effective and when the system recorded it","Only the latest value","A larger cache","A nightly overwrite of all tables"],
 "Filtering on recorded time recreates what was known then.");
Q('bank',3,"A source file of transactions is delivered twice. What prevents double posting?",null,
 ["Idempotent loading keyed on a unique transaction ID, plus file tracking","Trusting that it never happens","Summing both copies","Using the file's size as the only check"],
 "Both the file level and the record level should be protected.");

/* ---------- DESIGN: CLICKSTREAM PIPELINE ---------- */
Q('click',1,"What is clickstream data?",null,
 ["A record of user interactions such as page views and clicks","A list of server purchases","Database backup files","Network cable diagrams"],
 "It usually arrives as a high-volume stream of small events.");
Q('click',1,"What should the event collection endpoint do?",null,
 ["Accept events quickly, do light validation and write them to a durable log","Run all reporting queries before replying","Block the web page until the warehouse loads","Keep events only in memory"],
 "Heavy processing happens downstream.");
Q('click',2,"Which window type groups a user's events into visits separated by inactivity?",null,
 ["Session window","Tumbling window","Global sort","Fixed row count only"],
 "A gap such as 30 minutes of inactivity is a common convention.");
Q('click',2,"Mobile clients retry uploads and create duplicates. What helps remove them?",null,
 ["A unique event ID generated by the client","The user's screen width","The page title","A constant ID"],
 "De-duplicate on that ID within a suitable window.");
Q('click',2,"Why record both the client timestamp and the server receive time?",null,
 ["Device clocks can be wrong and events can arrive late","To double the event count","Servers cannot read client fields","It replaces the event ID"],
 "Having both lets you detect and correct skew.");
Q('click',2,"Teams keep sending inconsistent event fields. What fixes this at the source?",null,
 ["A tracking plan enforced with schemas, routing invalid events aside","Accepting any shape forever","Renaming fields in each dashboard","Dropping all events"],
 "Validation early prevents silent breakage later.");
Q('click',3,"A visitor browses anonymously and then logs in. How do you join the two?",null,
 ["Maintain an identity map linking the anonymous ID to the user ID","Delete the anonymous events","Assign all anonymous traffic to one user","Use the page URL as the user key"],
 "Apply it according to consent and privacy rules.");
Q('click',3,"A user asks for their data to be deleted. What design choice makes this manageable?",null,
 ["Keep personal identifiers separate or pseudonymised, with a way to find and delete a user's records","Copy personal data into every table","Put emails in file names","Never track where data is stored"],
 "Plan deletion and retention from the start.");

/* ---------- DESIGN: FRAUD DETECTION PIPELINE ---------- */
Q('fraud',1,"A card payment must be approved or declined at checkout. How should scoring run?",null,
 ["Synchronously in the payment path with a strict latency budget","In a weekly batch","After the monthly statement","Only when the customer complains"],
 "Analysis and retraining can still run asynchronously.");
Q('fraud',1,"Which signal is a typical fraud feature?",null,
 ["Number of transactions on the card in the last 5 minutes","The colour of the checkout button","The server's hostname","The length of the column name"],
 "Velocity features capture sudden unusual activity.");
Q('fraud',2,"Where should recent velocity features be kept for scoring?",null,
 ["A low-latency store updated by a stream processor","A nightly spreadsheet","An archive tier that takes hours to read","The browser's local storage"],
 "The scorer needs them in milliseconds.");
Q('fraud',2,"Only 0.1% of transactions are fraud. Why is accuracy a poor metric?",null,
 ["A model that never flags anything would still be 99.9% accurate","Accuracy cannot be calculated","Fraud models produce no output","Accuracy only works for images"],
 "Use precision, recall and the cost of each kind of error.");
Q('fraud',2,"Why combine hand-written rules with a machine learning model?",null,
 ["Rules act immediately on known patterns, while the model catches subtler combinations","Rules make models unnecessary to monitor","Models cannot run in production","It removes all false positives"],
 "Rules are also easy to explain and change.");
Q('fraud',2,"What should be logged for each decision?",null,
 ["The features used, the model and rule versions, the score and the outcome","Only the word 'done'","The full card security code","Nothing, to save space"],
 "This supports audits, debugging and retraining. Never store security codes.");
Q('fraud',3,"Confirmed fraud labels arrive weeks later through chargebacks. What matters when building training data?",null,
 ["Join each label to the feature values as they were at decision time","Use today's feature values for old transactions","Treat every unlabelled recent payment as certainly legitimate","Discard the labels"],
 "Point-in-time joins prevent leaking future information.");
Q('fraud',3,"The model service times out during checkout. What should the design include?",null,
 ["A defined fallback, such as simple rules, with fail-open or fail-closed chosen by risk","An endless wait","A crash of the whole payment system","Silent approval of everything with no logging"],
 "The right default depends on the amount and risk of the transaction.");

const CFG={
 key:'sysdesignquiz.v1',hue:285,icon:'🏗️',
 title:`System Design Knowledge Test &amp; Rating`,
 copy:`System design knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or lead architecture reviews and design interviews.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (the System Design Primer, Google SRE book, Azure Architecture Center, Kafka and Redis docs, Cloudflare Learning Center…).`,
 note:`This subject covers ${TOPICS.length} topics: core system design concepts, data pipeline patterns and design case studies. The case studies are practice scenarios, not descriptions of how those companies actually build their systems. Real designs have several valid answers, so sketch yours and explain the trade-offs aloud.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 SQLQ('click',3,"Group clickstream events into sessions. A new session starts after **more than 30 minutes** of inactivity. Return `user_id` and `sessions`.",
 `SELECT user_id, SUM(is_new) AS sessions
FROM (
  SELECT user_id,
         CASE WHEN minute - LAG(minute) OVER (PARTITION BY user_id ORDER BY minute) <= 30
              THEN 0 ELSE 1 END AS is_new
  FROM events
) x
GROUP BY user_id`,
 "Flag each session start with LAG, then add up the flags.","Compare each event with the previous one for the same user."),
 SQLQ('fraud',3,"Fraud rule: return each `card_id` with 3 or more transactions inside any 10-minute span (`minute` to `minute + 10`).",
 `SELECT DISTINCT a.card_id
FROM txns a
JOIN txns b
  ON b.card_id = a.card_id AND b.minute BETWEEN a.minute AND a.minute + 10
GROUP BY a.card_id, a.txn_id
HAVING COUNT(*) >= 3`,
 "Each transaction opens a window; count what falls inside it.","Self join on the same card and a time range."),
 SQLQ('bank',3,"Reconcile the ledgers. Return `account`, `source_total`, `target_total` (0 if missing) for every source account whose totals differ.",
 `WITH s AS (SELECT account, SUM(amount) AS total FROM src_ledger GROUP BY account),
     t AS (SELECT account, SUM(amount) AS total FROM tgt_ledger GROUP BY account)
SELECT s.account, s.total AS source_total, COALESCE(t.total, 0) AS target_total
FROM s LEFT JOIN t ON t.account = s.account
WHERE s.total <> COALESCE(t.total, 0)`,
 "Aggregate both sides to the same grain before comparing.","Total each ledger per account first."),
 ORDER('cdc',2,"Arrange the steps that one row change goes through in a CDC pipeline.",
 ["Source database writes the change to its transaction log","Debezium reads the log and builds a change event","Kafka stores the event, partitioned by primary key","Stream job keeps the latest change per key","MERGE applies the batch to the warehouse table"],
 "Log, capture, transport, de-duplicate, apply."),
 BUG('stp',3,"The goal is to never lose an event. Click the faulty line.",
 ["for message in consumer:","    record = parse(message)","    consumer.commit()","    warehouse.upsert(record)"],2,"# move consumer.commit() AFTER warehouse.upsert(record)",
 "Committing first means a crash during the write skips the event."),
 BLANK('uber',1,"Complete the code so that each driver's location events stay in order.",
`producer.send("driver-locations", key=event["___"], value=event)`,
 [['driver_id']],"Events with the same key go to the same partition.")
];

registerSubject({id:'system-design',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS,
  legacyTopics:'req sc ca db sh cp mq ap ms rl dp st'.split(' ')});
})();
