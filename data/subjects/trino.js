/* Trino: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (5 topics, exactly as listed)
   ============================================================ */
const TD='https://trino.io/docs/current/';
const TOPICS=[
 {id:'ar',name:'Architecture',res:[
  ['Trino docs – Concepts (coordinator, workers, stages, tasks, splits)',TD+'overview/concepts.html'],
  ['Trino docs – Overview and use cases',TD+'overview.html'],
  ['Trino docs – Fault-tolerant execution',TD+'admin/fault-tolerant-execution.html'],
  ['Trino docs – Deploying Trino',TD+'installation/deployment.html']]},
 {id:'qe',name:'Query Engine',res:[
  ['Trino docs – SQL language',TD+'language.html'],
  ['Trino docs – Functions and operators',TD+'functions.html'],
  ['Trino docs – EXPLAIN / EXPLAIN ANALYZE',TD+'sql/explain-analyze.html'],
  ['Trino docs – Session properties & SET SESSION',TD+'sql/set-session.html']]},
 {id:'co',name:'Connectors',res:[
  ['Trino docs – Connectors',TD+'connector.html'],
  ['Trino docs – Hive connector',TD+'connector/hive.html'],
  ['Trino docs – Iceberg connector',TD+'connector/iceberg.html'],
  ['Trino docs – SPI overview (for connector developers)',TD+'develop/spi-overview.html']]},
 {id:'dp',name:'Distributed Query Planning',res:[
  ['Trino docs – EXPLAIN (distributed plans)',TD+'sql/explain.html'],
  ['Trino docs – Concepts: stages, tasks, exchanges',TD+'overview/concepts.html#query-execution-model'],
  ['Trino docs – Cost-based optimizations (join distribution)',TD+'optimizer/cost-based-optimizations.html']]},
 {id:'op',name:'Optimization',res:[
  ['Trino docs – Query optimizer',TD+'optimizer.html'],
  ['Trino docs – Table statistics & ANALYZE',TD+'optimizer/statistics.html'],
  ['Trino docs – Dynamic filtering',TD+'admin/dynamic-filtering.html'],
  ['Trino docs – Pushdown',TD+'optimizer/pushdown.html']]}
];

const PRACTICE=[
 ['Trino docs – Docker quick start',TD+'installation/containers.html'],
 ['Trino docs – TPCH connector (free sample data)',TD+'connector/tpch.html'],
 ['Trino blog','https://trino.io/blog/'],
 ['Trino GitHub (issues, release notes)','https://github.com/trinodb/trino'],
 ['Trino Community Broadcast (free videos)','https://trino.io/broadcast/'],
 ['Starburst Galaxy (free trial, managed Trino)','https://www.starburst.io/platform/starburst-galaxy/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free Trino docs linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- ARCHITECTURE ---------- */
Q('ar',1,"What are the two main node roles in a Trino cluster?",null,
 ["A coordinator (parses, plans and schedules queries) and workers (execute tasks and process data)","A master (stores data) and slaves (run queries)","A NameNode and DataNodes","A driver and executors"],
 "Workers register with the coordinator via discovery. Clients (CLI, JDBC, BI tools) talk only to the coordinator.");
Q('ar',1,"Which statement best describes Trino?",null,
 ["A distributed SQL query engine that queries data where it lives; it has no storage of its own","A distributed database that stores all your data","A batch ETL framework based on MapReduce","A message broker"],
 "Trino separates compute from storage. Data stays in object storage, databases or other systems accessed via connectors. (Trino was formerly called PrestoSQL.)");
Q('ar',2,"Which of these lists Trino's units of execution in order, from the largest to the smallest?",null,
 ["Query → stage → task → split → driver → operator","Query → split → stage → task → driver","Stage → query → operator → task","Task → query → stage → driver"],
 "The coordinator builds stages from the plan. Each stage is run as parallel tasks on workers. Tasks process splits through pipelines of operators.");
Q('ar',2,"What is a split?",null,
 ["A chunk of a data set (for example part of a file) that a task processes","A way to divide the cluster","A copy of the coordinator","A user session"],
 "Connectors define what a split is. The number of splits drives parallelism for source stages.");
Q('ar',2,"Why can Trino typically answer interactive queries faster than classic MapReduce-style engines?",null,
 ["It pipelines data between stages in memory instead of writing intermediate results to disk after each stage","It stores data in a faster format","It uses fewer nodes","It never reads from disk"],
 "The trade-off is memory pressure: large joins and aggregations need enough memory (or spilling).");
Q('ar',3,"What does fault-tolerant execution (FTE) add to Trino?",null,
 ["With `retry-policy=TASK` or `QUERY`, failed tasks/queries are retried automatically, using an exchange manager that spools intermediate data to external storage","Automatic coordinator failover with no configuration","Permanent storage of query results","Automatic cluster autoscaling"],
 "Without FTE a worker failure normally fails all queries that were using it. FTE suits long-running ETL-style queries.");
Q('ar',2,"What happens when a query exceeds `query.max-memory-per-node` (or `query.max-memory`)?",null,
 ["The query is killed with an error such as \"Query exceeded per-node memory limit\" (unless spilling or other settings help)","The query is slowed down","The cluster restarts","The data is dropped silently"],
 "Limits protect the cluster from a single large query. Resource groups can also queue or limit concurrency.");
Q('ar',2,"In a production cluster, what is recommended regarding the coordinator?",null,
 ["Run it on a dedicated node so planning and scheduling are not starved by query processing (`node-scheduler.include-coordinator=false`)","Make it a worker too, always","Run it without discovery","Run several coordinators with the same state"],
 "A single node running both roles is fine for development.");

/* ---------- QUERY ENGINE ---------- */
Q('qe',1,"What does `EXPLAIN ANALYZE` do?",null,
 ["Executes the query and shows the distributed plan with actual runtime statistics (rows, CPU, time per operator)","Only shows the estimated plan without running","Analyzes table statistics","Explains syntax errors"],
 "Plain `EXPLAIN` shows the plan only. `EXPLAIN ANALYZE` really runs the statement, so beware with INSERT or DELETE.");
Q('qe',1,"How are tables addressed in Trino?",null,
 ["With three-part names: `catalog.schema.table`, for example `hive.sales.orders`","With `database.table` only","With file paths","With `schema/table`"],
 "`USE catalog.schema` sets defaults so you can use short names.");
Q('qe',2,"What does this query return?",
`SELECT transform(ARRAY[1, 2, 3], x -> x * 2);`,
 ["[2, 4, 6]","[1, 2, 3]","6","An error – lambdas are not supported"],
 "Trino supports lambda expressions in functions such as `transform`, `filter`, `reduce` and `zip_with`.");
Q('qe',2,"What is query federation in Trino?",null,
 ["Joining data across different catalogs and systems (for example Hive and PostgreSQL) in one SQL query","Copying all data into Trino first","Running Trino on several clouds only","Replicating the coordinator"],
 "Example: `SELECT * FROM hive.web.clicks c JOIN postgresql.crm.users u ON c.user_id = u.id`.");
Q('qe',3,"In which form does Trino pass data between operators in memory?",null,
 ["As Pages – batches of columnar Blocks","Row by row as Java objects","As JSON documents","As SQL strings"],
 "Columnar pages make processing efficient and allow vectorised-style operator implementations.");
Q('qe',2,"A query shows state QUEUED. What does that mean?",null,
 ["It is waiting for resources, for example for a slot in a resource group, before planning/execution begins","It has finished","It failed","It is being written to disk"],
 "Typical states: QUEUED → PLANNING → STARTING → RUNNING → FINISHING → FINISHED (or FAILED).");
Q('qe',2,"How do you change a setting such as the maximum run time for your session only?",null,
 ["`SET SESSION query_max_run_time = '5m'`","Edit `config.properties` on all nodes and restart","`ALTER CLUSTER SET ...`","`SET GLOBAL ...`"],
 "`SHOW SESSION` lists properties. Catalog-specific properties are prefixed with the catalog name.");
Q('qe',2,"Which function gives a fast, memory-light approximate count of distinct values?",null,
 ["`approx_distinct(x)`","`count_approx(x)`","`distinct_estimate(x)`","`count(DISTINCT x) USING APPROX`"],
 "It uses HyperLogLog. `approx_percentile` is the matching approximate quantile function.");

/* ---------- CONNECTORS ---------- */
Q('co',1,"What is a connector, and what is a catalog?",null,
 ["A connector adapts Trino to a data source; a catalog is a configured instance of a connector, defined in a properties file","A connector is a SQL function; a catalog is a table","A connector is a node role; a catalog is a worker","They are the same thing"],
 "Example: `etc/catalog/sales.properties` with `connector.name=postgresql` creates the catalog `sales`.");
Q('co',2,"The file `etc/catalog/lake.properties` contains `connector.name=iceberg`. What is the catalog name in SQL?",null,
 ["`lake`","`iceberg`","`etc`","`catalog`"],
 "The catalog name comes from the file name, not from the connector name.");
Q('co',2,"What does the Hive connector need to read tables?",null,
 ["A metastore (Hive Metastore or AWS Glue) for table metadata, and data files (Parquet, ORC, …) on HDFS or object storage","A running HiveServer2 and MapReduce","A JDBC connection only","Nothing but file paths"],
 "Trino does not use Hive's execution engine, only its metadata and file layout conventions.");
Q('co',2,"Which syntax queries an Iceberg table as it was at a past time?",null,
 ["`SELECT * FROM t FOR TIMESTAMP AS OF TIMESTAMP '2025-01-01 00:00:00 UTC'`","`SELECT * FROM t AT TIME '2025-01-01'`","`SELECT * FROM t.history('2025-01-01')`","`SELECT * FROM t AS OF NOW() - 1`"],
 "`FOR VERSION AS OF <snapshot_id>` is also supported. Iceberg also offers `$snapshots` and `$history` metadata tables.");
Q('co',2,"What is predicate (and projection) pushdown in a connector for a relational database?",null,
 ["Trino sends filters and column selections (sometimes aggregates, limits or joins) to the source so less data is transferred","Trino deletes unneeded rows in the source","Trino caches the whole table","Trino converts SQL into Hive"],
 "Use `EXPLAIN` to check whether a filter appears inside the TableScan (pushed down) or in a separate Filter operator.");
Q('co',3,"Within the connector SPI, which component divides a table into splits?",null,
 ["The split manager","The metadata service","The page sink","The type registry"],
 "Other parts: ConnectorMetadata (tables and columns), page source provider (reads splits into pages) and page sink provider (writes).");
Q('co',1,"Which connector is handy for trying Trino without any data setup?",null,
 ["`tpch` (and `tpcds`) – they generate benchmark data on the fly","`jmx`","`kafka`","`hive`"],
 "Example: `SELECT * FROM tpch.tiny.nation`. The `memory` connector stores small tables in worker memory.");
Q('co',2,"Do all connectors support writes?",null,
 ["No – some are read-only (for example `tpch`), and write support such as INSERT, UPDATE, DELETE or MERGE varies by connector","Yes, all connectors support every write","Only JDBC connectors do","No connector supports writes"],
 "Check the connector's docs for supported SQL statements.");

/* ---------- DISTRIBUTED QUERY PLANNING ---------- */
Q('dp',1,"Which of these describes how Trino plans a query?",null,
 ["Parse and analyze the SQL → logical plan → optimize → split into plan fragments (stages) → schedule tasks on workers","Compile to MapReduce jobs, then submit","Send the SQL to each worker unchanged","Translate to Spark and run there"],
 "Use `EXPLAIN (TYPE DISTRIBUTED)` to see the fragments.");
Q('dp',2,"Plan fragments pass data to each other through exchanges. Which exchange type sends a copy of the data to every worker, for example for a small table in a broadcast join?",null,
 ["REPLICATE","REPARTITION","GATHER","MERGE"],
 "REPARTITION hash-distributes rows by key; GATHER collects results to a single node (for example the final stage).");
Q('dp',2,"What are the two join distribution strategies, and which session property chooses between them?",null,
 ["PARTITIONED (hash-partition both sides) and BROADCAST (replicate the build side); `join_distribution_type`, default AUTOMATIC","SORT_MERGE and HASH; `join_algorithm`","LOCAL and REMOTE; `join_location`","COLOCATED and SHUFFLED; `join_mode`"],
 "AUTOMATIC lets the cost-based optimizer decide using table statistics.");
Q('dp',2,"In a hash join, which side does Trino build the hash table from?",null,
 ["The right side of the join (the build side); the left side probes it","The left side","Both sides equally","Neither – it sorts both sides"],
 "That is why, without statistics, it is advisable to put the smaller table on the right. With the CBO enabled Trino can pick the order itself.");
Q('dp',3,"Which kind of stage reads splits from connectors?",null,
 ["A source stage","The output stage","The coordinator stage only","A sink stage"],
 "Source stages scan data; intermediate stages repartition and aggregate; the root stage gathers results for the coordinator and client.");
Q('dp',3,"How are splits assigned to workers for source stages?",null,
 ["The scheduler hands out splits dynamically, in batches, so faster workers take more and the load balances","All splits are assigned at planning time in a fixed way","Each worker reads the entire table","The client assigns the splits"],
 "Dynamic assignment helps with stragglers and uneven split sizes.");
Q('dp',2,"What does pipelined execution mean for a multi-stage query?",null,
 ["Downstream stages can start consuming pages while upstream stages are still producing them","Each stage waits for the previous one to finish and write to disk","Only one stage runs at a time","Stages run only on the coordinator"],
 "Blocking operators such as sorts and the hash build side still have to see all their input first.");
Q('dp',2,"Which EXPLAIN variant shows how the plan is split into fragments across stages?",null,
 ["`EXPLAIN (TYPE DISTRIBUTED) ...`","`EXPLAIN (TYPE LOGICAL) ...` only","`EXPLAIN (TYPE IO) ...`","`EXPLAIN (TYPE VALIDATE) ...`"],
 "`TYPE IO` shows the tables read and the constraints applied; `VALIDATE` only checks that the query is valid.");

/* ---------- OPTIMIZATION ---------- */
Q('op',1,"Which command collects the table statistics that the cost-based optimizer relies on?",null,
 ["`ANALYZE catalog.schema.table`","`COLLECT STATS table`","`VACUUM table`","`OPTIMIZE table`"],
 "`SHOW STATS FOR table` displays what is collected: row count, distinct values, null fractions, data size and so on.");
Q('op',2,"What can the cost-based optimizer decide using table statistics?",null,
 ["Join order and join distribution (broadcast vs partitioned)","Which node is the coordinator","The SQL dialect","The file format of the tables"],
 "Without statistics it falls back to heuristics, so keep statistics fresh after big loads.");
Q('op',2,"Which filter allows partition pruning on a table partitioned by `dt` (a date column)?",null,
 ["`WHERE dt = DATE '2025-01-01'`","`WHERE year(dt) = 2025 AND month(dt) = 1` (functions on the partition column)","`WHERE CAST(dt AS varchar) LIKE '2025-01%'`","`WHERE dt IS NOT NULL`"],
 "Compare the raw partition column with constants or ranges; wrapping it in functions may prevent pruning.");
Q('op',2,"Which storage practice makes Trino scans faster?",null,
 ["Columnar formats (Parquet/ORC) with sensible file sizes – avoid lots of tiny files","Many thousands of tiny CSV files","One single huge uncompressed JSON file","Nested gzip archives"],
 "Columnar formats enable column pruning and predicate pushdown. Tiny files add split-scheduling and metadata overhead.");
Q('op',3,"What is dynamic filtering?",null,
 ["At run time, values from the join's build side are used to filter the probe side scan (rows or even splits), cutting the data read","Changing the WHERE clause automatically while typing","A way to filter users dynamically","A UI feature"],
 "It is especially effective for star-schema style joins where a selective dimension filters a big fact table. It is enabled by default in current releases.");
Q('op',2,"You only need a rough number of distinct users out of billions of rows. Which rewrite is usually much cheaper?",null,
 ["`SELECT approx_distinct(user_id) FROM t`","`SELECT count(DISTINCT user_id) FROM t`","`SELECT count(*) FROM (SELECT user_id FROM t ORDER BY user_id)`","`SELECT user_id FROM t` and count in the client"],
 "Exact distinct counts need memory proportional to the number of distinct values; HyperLogLog uses a small fixed amount.");
Q('op',2,"A query fails with \"exceeded per-node memory limit\". What is a reasonable first step?",null,
 ["Reduce the data processed (filters, only needed columns), fix join order/strategy via statistics, or raise memory limits or enable spilling","Restart the coordinator and retry","Increase `join_distribution_type` to a higher number","Delete the catalog"],
 "Spilling to local disk (`spill-enabled`) trades speed for the ability to run bigger operators.");
Q('op',3,"Which feature helps reduce repeated reads of hot data from remote object storage on workers (in recent releases)?",null,
 ["File system caching on workers for the Hive, Iceberg and Delta connectors","The `jmx` connector","Resource groups","Query result export"],
 "Check the docs for your version for how to enable it and what is supported.");

/* ---------- MORE QUESTIONS ---------- */
Q('ar',1,"Which node do clients send their queries to?",null,
 ["The coordinator","Any worker directly","The metastore","The storage bucket"],
 "The coordinator parses, plans and returns results.");
Q('ar',1,"Which language do you use to query Trino?",null,
 ["ANSI-style SQL","HiveQL only","Python only","MapReduce Java"],
 "Trino follows the SQL standard closely.");
Q('ar',2,"Where does Trino keep the table data it queries?",null,
 ["In the underlying data sources reached through connectors","On the coordinator's local disk","In a built-in Trino warehouse","In the client"],
 "Compute and storage are separated.");
Q('ar',2,"Why must worker nodes register with the discovery service?",null,
 ["So the coordinator knows which workers can receive tasks","To download table data","To get a SQL licence","To elect a new coordinator every minute"],
 "The coordinator tracks active nodes.");
Q('ar',3,"What is a task in Trino?",null,
 ["The part of a stage that runs on one worker, made of drivers that process splits","A scheduled cron job","A whole query","A catalog file"],
 "A stage consists of one or more parallel tasks.");
Q('qe',1,"Which statement lists the configured catalogs?",null,
 ["`SHOW CATALOGS`","`LIST DATABASES`","`DESCRIBE TRINO`","`SHOW NODES ONLY`"],
 "`SHOW SCHEMAS FROM catalog` and `SHOW TABLES` go deeper.");
Q('qe',1,"Which statement shows the columns of a table?",null,
 ["`DESCRIBE table_name`","`COLUMNS OF table_name`","`PRINT table_name`","`SCAN table_name`"],
 "`SHOW COLUMNS FROM` is equivalent.");
Q('qe',2,"Which function turns an array into rows?",null,
 ["`UNNEST`","`EXPLODE_ALL`","`FLATTEN_TABLE`","`SPLIT_ROWS`"],
 "Use it in the FROM clause, often with CROSS JOIN.");
Q('qe',2,"What does `try_cast('abc' AS integer)` return?",null,
 ["NULL","0","An error","'abc'"],
 "`try_cast` returns NULL instead of failing.");
Q('qe',3,"Which table in the `system` catalog lists running and recent queries?",null,
 ["`system.runtime.queries`","`system.jdbc.history_files`","`system.metadata.splits_all`","`system.logs.sql`"],
 "`system.runtime.nodes` and `tasks` are also useful.");
Q('co',1,"Where are catalog properties files placed by default?",null,
 ["In the `etc/catalog` directory","In `/tmp`","Inside the SQL query","In the client's browser"],
 "One file per catalog.");
Q('co',1,"Which connector would you use to query a PostgreSQL database?",null,
 ["The PostgreSQL connector","The Hive connector","The TPCH connector","The JMX connector"],
 "It uses JDBC under the hood.");
Q('co',2,"Which connector stores tables in worker memory, mainly for testing?",null,
 ["`memory`","`blackhole`","`tpch`","`system`"],
 "Data is lost on restart. `blackhole` discards writes.");
Q('co',2,"Which syntax copies query results into a new Iceberg table?",null,
 ["`CREATE TABLE lake.s.t AS SELECT ...`","`COPY SELECT TO lake.s.t`","`SAVE AS lake.s.t`","`EXPORT TABLE lake.s.t`"],
 "CTAS works across catalogs, so it is a simple way to move data.");
Q('co',3,"How do you view the snapshots of an Iceberg table `t`?",null,
 ["Query the metadata table `\"t$snapshots\"`","Run `SHOW SNAPSHOTS t`","Read `etc/catalog`","Query `system.runtime.t`"],
 "Other metadata tables include `$history`, `$files` and `$partitions`.");
Q('dp',1,"Which statement shows a query's plan without running it?",null,
 ["`EXPLAIN`","`EXPLAIN ANALYZE`","`ANALYZE`","`SHOW STATS`"],
 "`EXPLAIN ANALYZE` actually executes the query.");
Q('dp',1,"Which part of the cluster creates the query plan?",null,
 ["The coordinator","Each worker independently","The client","The connector's storage"],
 "Workers then execute the plan fragments as tasks.");
Q('dp',2,"Which exchange collects data from many tasks into one?",null,
 ["GATHER","REPLICATE","REPARTITION","SCATTER_ALL"],
 "It is typical for the final output stage.");
Q('dp',2,"Why is a partitioned join preferred when both inputs are large?",null,
 ["Each worker only needs a hash table for its share of the build side","It never uses the network","It copies both tables to every node","It avoids reading the tables"],
 "Broadcast would need the whole build side in memory on each worker.");
Q('dp',3,"What limits the memory use of a broadcast join?",null,
 ["The build side must fit in memory on every worker","The probe side must fit on the coordinator","The number of catalogs","The client's screen size"],
 "If it is too large, use a partitioned join.");
Q('op',1,"Why should you select only the columns you need instead of using `SELECT *`?",null,
 ["Columnar sources can skip reading the other columns","It changes the join type","It adds indexes","It disables memory limits"],
 "Less data read means faster queries and less memory.");
Q('op',1,"Which command shows collected statistics for a table?",null,
 ["`SHOW STATS FOR t`","`DESCRIBE STATS t`","`EXPLAIN STATS t`","`LIST STATISTICS t`"],
 "The optimiser relies on these values.");
Q('op',2,"What does LIMIT pushdown allow?",null,
 ["The source returns only as many rows as needed","The query is skipped","Results are cached forever","The join order is fixed"],
 "Support depends on the connector.");
Q('op',2,"What problem does data skew cause in a distributed join?",null,
 ["A few tasks receive far more rows and become stragglers","All tasks finish instantly","The catalog is deleted","SQL parsing fails"],
 "Check per-task row counts in the query details.");
Q('op',3,"Which `EXPLAIN` output suggests statistics are missing?",null,
 ["Row estimates shown as `?`","A line that says GATHER","The word TableScan","A fragment number"],
 "Run `ANALYZE` to collect statistics.");

const CFG={
 key:'trinoquiz.v1',hue:320,icon:'🔎',
 title:`Trino Knowledge Test &amp; Rating`,
 copy:`Trino knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or tune and operate large Trino clusters.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (the official Trino documentation and blog). Questions assume a recent Trino release; features that depend on the version are marked.`,
 note:`Trino has frequent releases, so check the docs for your version if a default or syntax differs. To practise for free, run the Trino Docker image and query the built-in <code>tpch</code> catalog, or use a free trial of a managed service.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('qe',1,"Complete the query using the fast approximate distinct count function.",
`SELECT ___(user_id) FROM lake.web.events;`,
 [['approx_distinct']],"It uses HyperLogLog and a small, fixed amount of memory.",true),
 BLANK('qe',2,"Complete the query to turn an array column into rows.",
`SELECT o.id, t.tag
FROM hive.sales.orders o
CROSS JOIN ___(o.tags) AS t(___);`,
 [['UNNEST'],['tag']],"`UNNEST` expands each array element into its own row.",true),
 BUG('op',2,"The table is partitioned by `dt` (DATE) but the query reads every partition. Click the line that causes this.",
 ["SELECT count(*)","FROM lake.web.events","WHERE date_format(dt, '%Y-%m') = '2026-01'"],2,"WHERE dt >= DATE '2026-01-01' AND dt < DATE '2026-02-01'",
 "Compare the raw partition column with a range so partitions can be pruned."),
 SQLQ('qe',2,"Return `name` and `total` (the amount paid) for the two customers who paid the most, highest first.",
 `SELECT c.name, SUM(o.amount) AS total
FROM customers c
JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY total DESC
LIMIT 2`,
 "Trino uses the same standard join, group, order and limit.","Join, group, sort descending, limit.",true),
 ORDER('dp',2,"Arrange the steps that a query goes through in Trino.",
 ["Coordinator parses and analyses the SQL","Optimizer builds the logical plan","Plan is cut into stages at exchange boundaries","Tasks are scheduled on workers and given splits","Results are gathered and returned to the client"],
 "Stages are separated wherever data must move between workers.")
];

registerSubject({id:'trino',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
