/* Snowflake: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (12 topics, exactly as listed)
   ============================================================ */
const SFD='https://docs.snowflake.com/en/user-guide/';
const TOPICS=[
 {id:'vw',name:'Virtual Warehouse',res:[
  ['Snowflake docs – Virtual warehouses',SFD+'warehouses'],
  ['Snowflake docs – Multi-cluster warehouses',SFD+'warehouses-multicluster'],
  ['Snowflake docs – Using persisted query results (result cache)',SFD+'querying-persisted-results']]},
 {id:'tt',name:'Time Travel',res:[
  ['Snowflake docs – Time Travel',SFD+'data-time-travel'],
  ['Snowflake docs – Fail-safe',SFD+'data-failsafe'],
  ['Snowflake docs – Understanding storage cost',SFD+'tables-storage-considerations']]},
 {id:'st',name:'Streams',res:[
  ['Snowflake docs – Introduction to streams',SFD+'streams-intro'],
  ['Snowflake docs – Working with streams (stale streams, offsets)',SFD+'streams-manage'],
  ['Snowflake docs – Dynamic tables (declarative alternative)',SFD+'dynamic-tables-about']]},
 {id:'tk',name:'Tasks',res:[
  ['Snowflake docs – Introduction to tasks',SFD+'tasks-intro'],
  ['Snowflake docs – Task graphs (DAGs)',SFD+'tasks-graphs'],
  ['Snowflake docs – Streams and tasks pipelines',SFD+'data-pipelines-intro']]},
 {id:'zc',name:'Zero Copy Clone',res:[
  ['Snowflake docs – Cloning considerations',SFD+'object-clone'],
  ['Snowflake docs – CREATE … CLONE',  'https://docs.snowflake.com/en/sql-reference/sql/create-clone'],
  ['Snowflake docs – Understanding storage cost',SFD+'tables-storage-considerations']]},
 {id:'mp',name:'Micro-partitions',res:[
  ['Snowflake docs – Micro-partitions & data clustering',SFD+'tables-clustering-micropartitions'],
  ['Snowflake docs – Table structures',SFD+'tables-micro-partitions'],
  ['Snowflake docs – Query Profile (partition pruning)',SFD+'ui-query-profile']]},
 {id:'cl',name:'Clustering',res:[
  ['Snowflake docs – Clustering keys & clustered tables',SFD+'tables-clustering-keys'],
  ['Snowflake docs – Automatic Clustering',SFD+'tables-auto-reclustering'],
  ['Snowflake docs – SYSTEM$CLUSTERING_INFORMATION','https://docs.snowflake.com/en/sql-reference/functions/system_clustering_information']]},
 {id:'so',name:'Search Optimization',res:[
  ['Snowflake docs – Search Optimization Service',SFD+'search-optimization-service'],
  ['Snowflake docs – Enabling search optimization',SFD+'search-optimization/enabling'],
  ['Snowflake docs – Clustering vs search optimization',SFD+'tables-clustering-keys']]},
 {id:'mv',name:'Materialized Views',res:[
  ['Snowflake docs – Working with materialized views',SFD+'views-materialized'],
  ['Snowflake docs – Materialized views: limitations',SFD+'views-materialized#limitations-on-creating-materialized-views'],
  ['Snowflake docs – Dynamic tables',SFD+'dynamic-tables-about']]},
 {id:'qp',name:'Query Profile',res:[
  ['Snowflake docs – Analyze query profile',SFD+'ui-query-profile'],
  ['Snowflake docs – Query history',SFD+'ui-snowsight-activity'],
  ['Snowflake docs – Queries too slow? Optimization tips',SFD+'performance-query']]},
 {id:'rb',name:'Role-based Access Control',res:[
  ['Snowflake docs – Access control overview',SFD+'security-access-control-overview'],
  ['Snowflake docs – Access control considerations (best practices)',SFD+'security-access-control-considerations'],
  ['Snowflake docs – Dynamic data masking',SFD+'security-column-ddm-intro']]},
 {id:'sp',name:'Snowpipe',res:[
  ['Snowflake docs – Snowpipe introduction',SFD+'data-load-snowpipe-intro'],
  ['Snowflake docs – Automating Snowpipe (cloud events)',SFD+'data-load-snowpipe-auto'],
  ['Snowflake docs – Snowpipe Streaming',SFD+'data-load-snowpipe-streaming-overview']]}
];

const PRACTICE=[
 ['Snowflake in 20 minutes (tutorial)',SFD+'tutorials/snowflake-in-20minutes'],
 ['Snowflake Quickstarts (free guided labs)','https://quickstarts.snowflake.com/'],
 ['Snowflake free trial (credits)','https://signup.snowflake.com/'],
 ['Snowflake University (free hands-on courses)','https://learn.snowflake.com/'],
 ['Snowflake documentation','https://docs.snowflake.com/'],
 ['Snowflake SQL command reference','https://docs.snowflake.com/en/sql-reference-commands']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- VIRTUAL WAREHOUSE ---------- */
Q('vw',1,"What is a Snowflake virtual warehouse?",null,
 ["A cluster of compute resources that runs queries, DML and data loading, independent of storage","A place where table data is stored","A backup of the database","A database role"],
 "Storage, compute (warehouses) and cloud services are separate layers, so several warehouses can query the same data without contention.");
Q('vw',1,"How does credit consumption change when you resize a warehouse from Small to Medium?",null,
 ["It doubles per hour (each size up doubles the compute and credits)","It stays the same","It increases by 10%","It becomes free"],
 "X-Small = 1 credit/hour, Small = 2, Medium = 4, Large = 8 and so on. Bigger warehouses often finish heavy queries proportionally faster.");
Q('vw',2,"What do AUTO_SUSPEND and AUTO_RESUME do?",null,
 ["The warehouse suspends after a period of inactivity to stop billing and resumes automatically when a query arrives","They delete idle warehouses","They resize the warehouse nightly","They suspend queries that run too long"],
 "Billing is per second, with a 60-second minimum each time a warehouse starts or resumes.");
Q('vw',2,"Each query is slow because it does a lot of heavy work. Which scaling option should you consider first?",null,
 ["Scale UP: use a larger warehouse size","Scale OUT: add more clusters","Add more databases","Enable Time Travel"],
 "Multi-cluster warehouses (scale out) help with CONCURRENCY – many queued queries – not with a single slow query.");
Q('vw',2,"Many analysts run queries at the same time, and their queries have to wait in a queue. Which feature helps?",null,
 ["A multi-cluster warehouse (Enterprise edition or higher) that adds clusters automatically","A longer Time Travel retention period","A smaller warehouse","A materialized view"],
 "Auto-scale mode starts and stops clusters based on load; Maximized mode runs all clusters. The scaling policy is Standard or Economy.");
Q('vw',3,"How long does the Snowflake result cache keep the results of a query, and does reuse need a running warehouse?",null,
 ["Up to 24 hours (extended when reused); no warehouse compute is needed if the SQL and underlying data are unchanged","1 minute; needs a running warehouse","7 days; needs a Large warehouse","Forever; needs Time Travel"],
 "Result cache lives in the cloud services layer. The local data cache on the warehouse's SSDs is lost when the warehouse is suspended.");

/* ---------- TIME TRAVEL ---------- */
Q('tt',1,"Which query returns a table as it was 5 minutes ago?",null,
 ["`SELECT * FROM t AT(OFFSET => -60*5)`","`SELECT * FROM t HISTORY(5)`","`SELECT * FROM t BEFORE_MINUTES(5)`","`SELECT * FROM t.snapshot(-5)`"],
 "You can also use `AT(TIMESTAMP => ...)` or `BEFORE(STATEMENT => '<query_id>')`.");
Q('tt',2,"What is the default Time Travel retention, and the maximum for Enterprise edition permanent tables?",null,
 ["1 day by default; up to 90 days","7 days by default; up to 30 days","90 days by default; unlimited","0 days by default; up to 7 days"],
 "Controlled by `DATA_RETENTION_TIME_IN_DAYS`. Standard edition allows at most 1 day.");
Q('tt',2,"You dropped a table by mistake an hour ago. What is the fastest way to recover it?",null,
 ["`UNDROP TABLE t` (within the Time Travel retention period)","Restore from a nightly backup file","Contact Snowflake and wait","Re-run the load from scratch"],
 "`UNDROP` also works for schemas and databases.");
Q('tt',2,"What is Fail-safe?",null,
 ["A 7-day, non-configurable period after Time Travel during which only Snowflake can recover historical data","A user-controlled backup feature","A multi-region replica","A warehouse auto-suspend feature"],
 "It is for disaster recovery and cannot be queried by users. Transient and temporary tables have no Fail-safe.");
Q('tt',3,"What is the maximum Time Travel retention for a TRANSIENT table?",null,
 ["1 day (it can also be 0)","90 days","7 days","Unlimited"],
 "Transient and temporary tables have less protection and lower storage cost, which suits staging and scratch data.");
Q('tt',3,"How can you recover a table's state from 2 hours ago without overwriting the current table?",null,
 ["`CREATE TABLE t_restored CLONE t AT(OFFSET => -7200)`","`RESTORE TABLE t`","`ALTER TABLE t ROLLBACK 2h`","`SELECT * FROM t` and copy manually"],
 "Cloning with Time Travel is a metadata-only operation, so it is fast even for huge tables.");

/* ---------- STREAMS ---------- */
Q('st',1,"What does a Snowflake stream do?",null,
 ["Records DML changes (inserts, updates, deletes) made to a table so they can be consumed incrementally (CDC)","Streams files from an external stage","Sends data to Kafka","Stores a copy of the table"],
 "A stream stores no data itself; it holds an offset and reads change tracking metadata of the source table.");
Q('st',2,"How does an UPDATE appear in a standard stream?",null,
 ["As two rows: a DELETE (old values) and an INSERT (new values), both with `METADATA$ISUPDATE = TRUE`","As a single UPDATE row","It does not appear","As an INSERT only"],
 "Metadata columns: `METADATA$ACTION`, `METADATA$ISUPDATE`, `METADATA$ROW_ID`.");
Q('st',2,"When does a stream's offset advance?",null,
 ["When its contents are consumed by a DML statement (for example INSERT … SELECT FROM stream) that commits","On every plain SELECT from the stream","Every minute automatically","When the table is dropped"],
 "A plain SELECT does not consume the stream, so you can inspect it safely.");
Q('st',3,"When does a stream become STALE?",null,
 ["When its offset falls outside the source table's retention/extension period, so changes can no longer be read","When it has more than 1 million rows","When it is not queried for an hour","When the warehouse is suspended"],
 "Consume streams regularly. The extension is limited by `MAX_DATA_EXTENSION_TIME_IN_DAYS`.");
Q('st',2,"A stream is created on a table with existing data. What does the stream show right after creation?",null,
 ["Nothing – it only tracks changes made after its creation (unless created with `SHOW_INITIAL_ROWS = TRUE`)","All existing rows as inserts","All rows as deletes","An error"],
 "`SHOW_INITIAL_ROWS` makes the first consumption return the existing rows as inserts.");
Q('st',2,"What is the difference between a standard and an append-only stream?",null,
 ["Append-only streams track only inserted rows; standard streams track inserts, updates and deletes","Append-only streams are faster because they use no storage at all","Standard streams work only on views","There is no difference"],
 "An insert-only stream type exists for external tables.");

/* ---------- TASKS ---------- */
Q('tk',1,"What can a Snowflake task do?",null,
 ["Run a SQL statement, stored procedure or Snowflake Scripting block on a schedule or after another task","Only copy files","Only call external functions","Only suspend warehouses"],
 "Schedule with `SCHEDULE = '5 MINUTE'` or `USING CRON ...`.");
Q('tk',2,"You created a task but it never runs. What is the first thing to check?",null,
 ["Tasks are created suspended – run `ALTER TASK t RESUME`","The warehouse is too small","Time Travel is off","The task needs a stream first"],
 "In a task graph, resume the child tasks first and the root task last.");
Q('tk',2,"In a task graph (DAG), which task has the `SCHEDULE`?",null,
 ["Only the root task; child tasks use `AFTER <predecessor>`","Every task","Only the last task","None – use a stream"],
 "Child tasks run when their predecessors complete.");
Q('tk',2,"What does `WHEN SYSTEM$STREAM_HAS_DATA('my_stream')` do in a task definition?",null,
 ["The run is skipped (using no warehouse credits) if the stream has no new data","It blocks the stream","It consumes the stream","It creates the stream"],
 "This pairs streams and tasks into an efficient incremental pipeline.");
Q('tk',2,"What is a serverless task?",null,
 ["A task that uses Snowflake-managed compute instead of a user-specified warehouse (omit `WAREHOUSE`)","A task that has no SQL","A task that runs on your laptop","A task that can only run once"],
 "You can set `USER_TASK_MANAGED_INITIAL_WAREHOUSE_SIZE` as a hint for the first runs.");
Q('tk',3,"Which privilege does the task owner role need in order to run tasks?",null,
 ["The global `EXECUTE TASK` privilege (plus usage on the warehouse and objects used)","`OWNERSHIP` on the account","`MONITOR USAGE` only","`CREATE STREAM`"],
 "Serverless tasks additionally require `EXECUTE MANAGED TASK`.");

/* ---------- ZERO COPY CLONE ---------- */
Q('zc',1,"What does `CREATE TABLE t2 CLONE t1` do?",null,
 ["Creates a new table that initially shares the same micro-partitions, as a metadata-only operation – no data is copied","Copies all data and doubles storage immediately","Creates a view","Creates a stream on t1"],
 "That is why it is \"zero copy\": it is instant, whatever the table size.");
Q('zc',2,"When does a clone start to consume extra storage?",null,
 ["When data in the clone (or the source) is changed, because new micro-partitions are written","As soon as it is created","Never","Only after 90 days"],
 "Unchanged micro-partitions stay shared between the source and the clone.");
Q('zc',2,"Are changes made to a clone visible in the source table?",null,
 ["No – the clone is independent after creation","Yes, always","Yes, after a refresh","Only for transient tables"],
 "Clones diverge from the source as each side is modified.");
Q('zc',2,"What is a typical use of zero-copy cloning?",null,
 ["Creating fast dev/test copies of a production database, or a backup before a risky change","Speeding up the warehouse","Loading files from S3","Replicating data across regions"],
 "Combine it with Time Travel to clone data as of a past point in time.");
Q('zc',3,"Does a cloned table keep the privileges granted on the SOURCE table?",null,
 ["No – the clone does not inherit the source table's grants (child objects of a cloned schema/database do keep theirs)","Yes, all privileges are copied","Only SELECT is copied","Only OWNERSHIP is copied"],
 "Grant the roles you need on the new object after cloning.");
Q('zc',3,"What happens to tasks when you clone a database or schema that contains them?",null,
 ["The cloned tasks are created in a suspended state and must be resumed deliberately","They run immediately","They are not cloned","They run twice"],
 "This avoids accidentally running the same pipeline twice (the original and the clone).");

/* ---------- MICRO-PARTITIONS ---------- */
Q('mp',1,"What is a micro-partition?",null,
 ["An immutable, compressed, columnar storage unit of roughly 50–500 MB (uncompressed) that Snowflake creates automatically","A user-defined partition by date","A type of warehouse","A copy of a table in another region"],
 "You do not define micro-partitions yourself; they are created in the order data is loaded.");
Q('mp',2,"What metadata does Snowflake keep for each micro-partition?",null,
 ["Min/max values, distinct counts and other statistics per column, which enable pruning","Only the file name","The query text that created it","The user's password"],
 "Queries use this metadata to skip micro-partitions that cannot match the filter.");
Q('mp',2,"What happens in storage when you UPDATE rows in a table?",null,
 ["New micro-partitions are written with the changes; the old ones are kept for Time Travel and Fail-safe","The rows are changed in place inside the same file","The table is locked until Fail-safe ends","Nothing is stored"],
 "Micro-partitions are immutable.");
Q('mp',2,"In the Query Profile, which statistic shows how well partition pruning worked?",null,
 ["Partitions scanned versus partitions total on the TableScan operator","The number of rows returned","Bytes sent over the network","Queued time"],
 "A scanned/total ratio close to 1 means little pruning.");
Q('mp',1,"Does Snowflake use user-defined indexes for tables?",null,
 ["No – it relies on micro-partition metadata, clustering and optional services such as Search Optimization","Yes, B-tree indexes by default","Yes, bitmap indexes","Yes, you must create one per column"],
 "That is why there is no `CREATE INDEX` for standard tables.");
Q('mp',2,"Why does columnar storage inside micro-partitions help analytics?",null,
 ["Queries read only the columns they need and compress similar values well","It sorts the table automatically","It encrypts every row separately","It avoids using a warehouse"],
 "`SELECT *` reads all columns and loses this benefit.");

/* ---------- CLUSTERING ---------- */
Q('cl',1,"What is a clustering key?",null,
 ["One or more columns/expressions used to co-locate similar rows in the same micro-partitions to improve pruning","A primary key that enforces uniqueness","An encryption key","A stream offset"],
 "`ALTER TABLE t CLUSTER BY (event_date, region)`.");
Q('cl',2,"For which tables is defining a clustering key most likely to pay off?",null,
 ["Very large tables (multi-terabyte) whose queries filter or sort on columns that do not match the natural load order","Small lookup tables","Tables with random access by primary key only","Temporary tables of a few rows"],
 "Clustering costs credits, so only use it when pruning is poor and the table is big.");
Q('cl',2,"Which function reports how well a table is clustered on given columns?",null,
 ["`SYSTEM$CLUSTERING_INFORMATION('t', '(col)')`","`SHOW CLUSTERS`","`DESCRIBE CLUSTER t`","`SYSTEM$CLUSTER_SCORE()`"],
 "Look at average depth and overlap statistics: lower depth means better clustering.");
Q('cl',2,"What is Automatic Clustering?",null,
 ["A serverless background service that re-clusters a clustered table as data changes, billed in credits","A free feature that sorts files at load time","Clustering of warehouses","A setting for Snowpipe"],
 "You can pause it with `ALTER TABLE t SUSPEND RECLUSTER`.");
Q('cl',3,"Which column is a poor choice for a clustering key on its own?",null,
 ["A unique id or a raw timestamp with very high cardinality","A date","A region code","A status column with a few values"],
 "Too many distinct values make maintenance expensive and add little. Use an expression like `TO_DATE(ts)` instead.");
Q('cl',3,"How many columns does Snowflake generally recommend in a clustering key, and in what order?",null,
 ["About 3–4 at most, with lower-cardinality columns first","10+, highest cardinality first","Exactly 1","All columns, alphabetically"],
 "Longer keys increase reclustering cost for little extra benefit.");

/* ---------- SEARCH OPTIMIZATION ---------- */
Q('so',1,"What is the Search Optimization Service for?",null,
 ["Speeding up selective point-lookup queries (for example equality or IN on a few rows) on large tables","Speeding up full-table aggregations","Compressing storage","Loading files faster"],
 "It maintains persistent search access paths. Enterprise edition or higher is required.");
Q('so',2,"How do you enable search optimization on a table?",null,
 ["`ALTER TABLE t ADD SEARCH OPTIMIZATION` (optionally `ON EQUALITY(col)`)","`CREATE INDEX ON t(col)`","`ALTER TABLE t CLUSTER BY (col)`","`SET SEARCH_OPTIMIZATION = ON`"],
 "You can limit it to specific columns and search methods (EQUALITY, SUBSTRING, GEO).");
Q('so',2,"What are the costs of search optimization?",null,
 ["Extra storage for the search access paths plus serverless compute to build and maintain them","No cost","Only warehouse credits for queries","Only an upfront fee"],
 "Estimate the cost first with `SYSTEM$ESTIMATE_SEARCH_OPTIMIZATION_COSTS`.");
Q('so',2,"Which query benefits most from search optimization?",null,
 ["`WHERE user_id = 'abc123'` on a 10-billion-row table returning a handful of rows","`SELECT SUM(amount) FROM t`","`SELECT * FROM t`","A join returning half the table"],
 "It targets highly selective filters, not scans that return many rows.");
Q('so',3,"How does search optimization differ from a clustering key?",null,
 ["It speeds selective lookups on many different columns without reordering data; clustering reorders data to improve range pruning on a chosen key","They are identical","Search optimization sorts the table; clustering builds search paths","Clustering works only on VARCHAR"],
 "They can be combined. A table has only one clustering key but can have search optimization on many columns.");
Q('so',3,"Which search types can search optimization accelerate besides equality?",null,
 ["Substring and regular-expression searches (for example LIKE/ILIKE/RLIKE) and geospatial predicates, when configured","Only equality","Only range queries","Only joins"],
 "For example `ADD SEARCH OPTIMIZATION ON SUBSTRING(col)`.");

/* ---------- MATERIALIZED VIEWS ---------- */
Q('mv',1,"What is a materialized view in Snowflake?",null,
 ["A view whose precomputed results are stored and kept up to date automatically by Snowflake (Enterprise edition or higher)","A view that is copied to another account","A temporary table","A view with no query"],
 "A regular view stores only the query definition.");
Q('mv',2,"Which of these is NOT allowed in a Snowflake materialized view?",null,
 ["A join (the view must be based on a single table)","A filter in the WHERE clause","A simple column projection","A supported aggregate such as SUM or COUNT"],
 "Window functions, joins, subqueries and some functions are also restricted. Dynamic tables are the more flexible option for joined pipelines.");
Q('mv',2,"What are the costs of a materialized view?",null,
 ["Storage for the stored results plus serverless compute to keep them current","Nothing","Only warehouse credits at query time","Only a per-query fee"],
 "Heavy churn on the base table makes maintenance cost higher.");
Q('mv',3,"A user queries the BASE table with a query that a materialized view could answer. What can the optimizer do?",null,
 ["Transparently rewrite the query to use the materialized view","Never use the view","Raise an error","Copy the view back into the table"],
 "Query rewrite makes MVs useful without changing application SQL.");
Q('mv',2,"When is a materialized view a good fit?",null,
 ["Repeated, expensive aggregations or filters on a large table that changes relatively slowly","Tiny tables","One-off exploration","Tables that change every second and are rarely queried"],
 "Otherwise a normal view, a table refreshed by a task, or a dynamic table may be better.");
Q('mv',3,"Can a materialized view return stale data?",null,
 ["No – Snowflake combines the stored results with changes not yet maintained, so results are always current","Yes, until the next scheduled refresh","Yes, up to 24 hours","Only if the warehouse is suspended"],
 "Background maintenance keeps the stored part fresh, and queries merge any recent delta.");

/* ---------- QUERY PROFILE ---------- */
Q('qp',1,"What does the Query Profile show?",null,
 ["A graphical operator tree of a query with time, rows, bytes and partition statistics per step","Only the SQL text","The warehouse bill","The role hierarchy"],
 "Open it from Snowsight Query History or Activity.");
Q('qp',2,"The Query Profile shows \"Bytes spilled to remote storage\". What does it mean?",null,
 ["The warehouse ran out of memory and local disk, so intermediate data spilled to remote storage – consider a larger warehouse or a leaner query","The query used the result cache","The data was replicated","Partition pruning failed"],
 "Local spilling is milder; remote spilling is the slowest.");
Q('qp',2,"A TableScan shows \"Partitions scanned = 9,800 of 10,000\". What does this suggest?",null,
 ["Poor pruning – consider a more selective filter or a clustering key","Excellent pruning","The query used the result cache","The table is empty"],
 "Good pruning scans a small fraction of the partitions.");
Q('qp',3,"A join operator outputs far more rows than both inputs combined. What is the likely cause?",null,
 ["An \"exploding\" join caused by a missing or non-unique join condition (cartesian-like)","Good optimization","Too-small warehouse","Clustering"],
 "Check join keys for duplicates and add the missing predicate.");
Q('qp',2,"What does the statistic \"Percentage scanned from cache\" tell you?",null,
 ["How much of the data came from the warehouse's local cache instead of remote storage","How much came from the result cache of another account","How many rows were cached in the browser","Storage compression"],
 "Suspending the warehouse clears the local cache, so the next query is slower.");
Q('qp',2,"Which indicator suggests the warehouse was overloaded by concurrency?",null,
 ["Long queued time (queued overload) before execution starts – consider a multi-cluster warehouse","High compression","Many micro-partitions","A large result set"],
 "Queued time is shown in the query details and the profile overview.");

/* ---------- ROLE-BASED ACCESS ---------- */
Q('rb',1,"How does Snowflake's role-based access control work?",null,
 ["Privileges are granted to roles, and roles are granted to users (and to other roles, forming a hierarchy)","Privileges are granted directly to users only","Access depends on the user's IP address only","Every user has all privileges"],
 "A session uses one primary role plus optional secondary roles.");
Q('rb',2,"Which of these is a best practice for the ACCOUNTADMIN role?",null,
 ["Use it rarely, for account-level tasks, and not for everyday object creation or queries","Use it for all daily work","Grant it to every analyst","Share it between users"],
 "Create objects with SYSADMIN (or custom roles that roll up to it), manage users/roles with USERADMIN/SECURITYADMIN.");
Q('rb',2,"Why grant custom roles to SYSADMIN?",null,
 ["So SYSADMIN inherits their privileges and can manage the objects they own – the role hierarchy","To disable the custom roles","To make them system roles","It is required before creating warehouses"],
 "Privileges flow upward through the hierarchy.");
Q('rb',2,"Which set of privileges lets a role run `SELECT * FROM db.sch.t`?",null,
 ["USAGE on the database and schema, SELECT on the table, and USAGE on a warehouse","SELECT on the table only","OWNERSHIP on the account","USAGE on the stage"],
 "A missing USAGE on the database or schema is a common cause of 'does not exist or not authorized'.");
Q('rb',3,"What does `GRANT SELECT ON FUTURE TABLES IN SCHEMA s TO ROLE r` do?",null,
 ["Grants SELECT on tables that will be created in the schema later (existing tables need an `ON ALL TABLES` grant)","Grants SELECT only on existing tables","Schedules a grant for next month","Revokes SELECT"],
 "Future grants avoid manual grants for every new object.");
Q('rb',3,"How can a masking policy show different column values to different roles?",null,
 ["The policy body uses context functions such as `CURRENT_ROLE()` or `IS_ROLE_IN_SESSION()` to return the real or masked value","It cannot depend on roles","It changes the table's data permanently","It is set per warehouse"],
 "The data stays unchanged; masking happens at query time.");

/* ---------- SNOWPIPE ---------- */
Q('sp',1,"What is Snowpipe?",null,
 ["A serverless service that loads files from a stage continuously (near real time) as they arrive","A tool to export data","A BI connector","A warehouse size"],
 "`CREATE PIPE p AS COPY INTO t FROM @stage`.");
Q('sp',2,"How does Snowpipe get notified that new files have arrived?",null,
 ["Cloud storage event notifications with `AUTO_INGEST = TRUE`, or REST API calls that list the files","It polls the file system every second","Only manually with COPY INTO","Through a task"],
 "Event services: SQS/SNS on AWS, Event Grid on Azure, Pub/Sub on GCP.");
Q('sp',2,"Which compute does Snowpipe use, and how does that differ from a bulk `COPY INTO`?",null,
 ["Snowflake-managed serverless compute; COPY INTO uses your virtual warehouse","Your warehouse; COPY INTO is serverless","Both use a dedicated Spark cluster","Both are free"],
 "Snowpipe billing includes per-file overhead, so avoid tons of tiny files (ideal size is about 100–250 MB compressed).");
Q('sp',3,"How does Snowpipe avoid loading the same file twice?",null,
 ["It keeps file load metadata (14 days for the pipe) and skips files already loaded","It deletes the file after loading","It compares the full file contents each time","It does not – duplicates are normal"],
 "Renamed files or files older than the metadata window can be loaded again.");
Q('sp',3,"What is Snowpipe Streaming?",null,
 ["A low-latency ingestion API that writes rows directly into tables without staging files first (for example used by the Kafka connector)","A feature for exporting streams","A kind of stream object","A video-loading service"],
 "Use it for high-frequency row-level data; classic Snowpipe is file-based.");
Q('sp',2,"Which tools help monitor Snowpipe loads?",null,
 ["`SYSTEM$PIPE_STATUS`, `COPY_HISTORY` and `PIPE_USAGE_HISTORY`","`SHOW WAREHOUSES` only","`EXPLAIN` only","`SYSTEM$STREAM_HAS_DATA`"],
 "Check load errors with `COPY_HISTORY` and `VALIDATE_PIPE_LOAD`.");

/* ---------- MORE QUESTIONS ---------- */
Q('vw',1,"Do you pay compute credits while a virtual warehouse is suspended?",null,
 ["No","Yes, at full rate","Yes, at half rate","Only at weekends"],
 "Storage is billed separately and continues.");
Q('vw',3,"What is the minimum billing period each time a warehouse starts or resumes?",null,
 ["60 seconds, then per second","1 second exactly","1 hour","10 minutes"],
 "Very aggressive auto-suspend with frequent resumes can therefore waste credits.");
Q('tt',1,"Which command restores a dropped table within the retention period?",null,
 ["`UNDROP TABLE`","`RESTORE TABLE`","`RECOVER TABLE`","`ROLLBACK TABLE`"],
 "`UNDROP` also works for schemas and databases.");
Q('tt',2,"Which parameter sets how long Time Travel history is kept?",null,
 ["`DATA_RETENTION_TIME_IN_DAYS`","`FAILSAFE_DAYS`","`STATEMENT_TIMEOUT_IN_SECONDS`","`AUTO_SUSPEND`"],
 "It can be set at account, database, schema or table level.");
Q('st',1,"Which metadata column of a stream shows whether a change is an insert or delete?",null,
 ["`METADATA$ACTION`","`METADATA$TYPE_NAME`","`CHANGE$KIND`","`_op`"],
 "`METADATA$ISUPDATE` indicates that the record is part of an update.");
Q('st',2,"Does running a plain `SELECT` on a stream consume its records?",null,
 ["No, the offset advances only when the stream is used in a DML statement that commits","Yes, immediately","Only the first 10 rows","It drops the stream"],
 "This makes it safe to inspect a stream.");
Q('tk',1,"Which command starts a suspended task?",null,
 ["`ALTER TASK t RESUME`","`START TASK t`","`ENABLE TASK t`","`RUN t FOREVER`"],
 "`EXECUTE TASK` triggers a single manual run.");
Q('tk',2,"Where can you check past task runs and their errors?",null,
 ["The `TASK_HISTORY` table function or view","The `LOGIN_HISTORY` view","`SHOW STREAMS`","The result cache"],
 "It includes state, error message and scheduled times.");
Q('zc',1,"Which objects can be cloned?",null,
 ["Tables, schemas and databases, among others","Only views","Only warehouses","Only users"],
 "Cloning a database clones its contained objects.");
Q('zc',2,"Can you clone a table as it was at a past point in time?",null,
 ["Yes, by combining CLONE with the AT or BEFORE clause","No, clones are always current","Only for temporary tables","Only via Snowpipe"],
 "This is within the Time Travel retention period.");
Q('mp',1,"Do you create and manage micro-partitions yourself?",null,
 ["No, Snowflake creates them automatically","Yes, with CREATE PARTITION","Yes, one per day","Only for external tables"],
 "Data is divided into micro-partitions as it is loaded.");
Q('mp',2,"What is partition pruning?",null,
 ["Skipping micro-partitions whose metadata shows they cannot match the filter","Deleting old partitions","Splitting a warehouse","Compressing results"],
 "It is why filtering on well-clustered columns is fast.");
Q('cl',1,"Which statement adds a clustering key to a table?",null,
 ["`ALTER TABLE t CLUSTER BY (col)`","`CREATE INDEX ON t(col)`","`ALTER TABLE t SORT col`","`OPTIMIZE t BY col`"],
 "Reclustering is then handled by Snowflake in the background.");
Q('cl',2,"What is a downside of clustering a table that changes very frequently?",null,
 ["Automatic reclustering can consume many credits","Queries can no longer run","Time Travel is disabled","The table becomes read-only"],
 "Weigh the maintenance cost against the query speed-up.");
Q('so',1,"What kind of lookup is search optimization designed for?",null,
 ["Highly selective point lookups on large tables","Full-table aggregations","Small tables of a few rows","Loading files"],
 "It builds a search access path maintained by Snowflake.");
Q('so',2,"Which edition is required for the Search Optimization Service?",null,
 ["Enterprise or higher","Standard is enough","Trial only","No edition supports it"],
 "It also adds storage and maintenance compute costs.");
Q('mv',1,"Who keeps a materialized view up to date?",null,
 ["Snowflake, automatically in the background","The user, with a nightly script","Snowpipe","The BI tool"],
 "The maintenance uses serverless compute and is billed.");
Q('mv',2,"Can a Snowflake materialized view join two tables?",null,
 ["No, it can query only a single table","Yes, any number","Only two","Only with a clustering key"],
 "For joins consider dynamic tables.");
Q('qp',1,"Which part of the Query Profile helps you find the bottleneck?",null,
 ["The most expensive operator nodes","The user's role name","The table comment","The region name"],
 "Each node shows its share of time plus statistics.");
Q('qp',2,"What does spilling to local disk indicate?",null,
 ["The operation did not fit in the warehouse's memory","The network is down","The result cache was used","A permission error"],
 "Reduce the data processed or use a larger warehouse.");
Q('rb',1,"To what are privileges granted in Snowflake's role-based model?",null,
 ["To roles, which are then granted to users or other roles","Directly and only to users","To warehouses","To query results"],
 "This makes access manageable at scale.");
Q('rb',2,"Which command switches the active primary role in a session?",null,
 ["`USE ROLE`","`SET ROLE_NAME`","`SWITCH USER`","`GRANT ROLE`"],
 "`USE SECONDARY ROLES` can activate others as well.");
Q('sp',1,"Which statement does a pipe wrap?",null,
 ["A `COPY INTO` statement","A `MERGE` statement","A `DELETE` statement","A `CREATE USER` statement"],
 "The pipe defines what to load and from which stage.");
Q('sp',2,"What compressed file size is generally recommended for loading data?",null,
 ["Roughly 100–250 MB","1 KB","Exactly 10 GB","Size never matters"],
 "Many tiny files add overhead; huge files limit parallelism.");

const CFG={
 key:'snowflakequiz.v1',hue:200,icon:'❄️',
 title:`Snowflake Knowledge Test &amp; Rating`,
 copy:`Snowflake knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or design cost-optimised Snowflake platforms.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official Snowflake documentation, Snowflake Quickstarts…). Some features need Enterprise edition or higher; questions say so where it matters.`,
 note:`Defaults and limits (retention periods, sizes, editions) can change between Snowflake releases, so confirm with the current docs if something looks different. For hands-on practice use the Snowflake free trial or the free Quickstarts.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('tt',2,"Complete the query to read the table as it was 5 minutes ago.",
`SELECT * FROM orders ___(OFFSET => -60*5);`,
 [['AT']],"`OFFSET` is in seconds relative to now.",true),
 BLANK('zc',1,"Complete the statements to clone a table for development and to track changes to the original table.",
`CREATE TABLE orders_dev ___ orders;
CREATE ___ orders_changes ON TABLE orders;`,
 [['CLONE'],['STREAM']],"A clone copies metadata only; a stream records row changes.",true),
 BUG('vw',2,"This warehouse keeps using credits while it is idle. Click the line that causes it.",
 ["CREATE WAREHOUSE etl_wh","  WAREHOUSE_SIZE = 'XSMALL'","  AUTO_SUSPEND = 0","  AUTO_RESUME = TRUE;"],2,"  AUTO_SUSPEND = 60",
 "A value of 0 means the warehouse never suspends automatically."),
 ORDER('sp',2,"Arrange the statements to set up auto-ingest: the stage first, then the table, then the pipe.",
 ["CREATE STAGE sales_stage URL='s3://bucket/sales/' STORAGE_INTEGRATION = s3_int;","CREATE TABLE raw_sales (id INT, amount NUMBER(10,2), sold_at TIMESTAMP);","CREATE PIPE sales_pipe AUTO_INGEST = TRUE AS","  COPY INTO raw_sales FROM @sales_stage","  FILE_FORMAT = (TYPE = CSV);"],
 "The pipe wraps a COPY statement, so its stage and table must exist first."),
 SQLQ('st',2,"A stream delivered several versions per order. Return `order_id` and the latest `status` from `raw_orders`.",
 `SELECT order_id, status
FROM (
  SELECT order_id, status,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM raw_orders
) x
WHERE rn = 1`,
 "In Snowflake you could use `QUALIFY ROW_NUMBER() ... = 1`.","Keep row number 1 per order.")
];

registerSubject({id:'snowflake',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
