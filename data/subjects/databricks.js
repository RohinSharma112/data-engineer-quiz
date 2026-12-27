/* Databricks: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (your list grouped into 17 topics)
   ============================================================ */
const DX='https://docs.databricks.com/en/';
const TOPICS=[
 {id:'ws',name:'Workspace, Notebooks & Git Repos',res:[
  ['Databricks docs – Notebooks',DX+'notebooks/index.html'],
  ['Databricks docs – Git folders (Repos)',DX+'repos/index.html'],
  ['Databricks docs – Orchestrate notebooks (%run, dbutils.notebook)',DX+'notebooks/notebook-workflows.html']]},
 {id:'wg',name:'Widgets & Secrets',res:[
  ['Databricks docs – Widgets',DX+'notebooks/widgets.html'],
  ['Databricks docs – Secret management',DX+'security/secrets/index.html'],
  ['Databricks docs – dbutils utilities',DX+'dev-tools/databricks-utils.html']]},
 {id:'cl',name:'Clusters & Autoscaling',res:[
  ['Databricks docs – Compute',DX+'compute/index.html'],
  ['Databricks docs – Compute configuration best practices',DX+'compute/cluster-config-best-practices.html'],
  ['Databricks docs – Pools',DX+'compute/pool-index.html']]},
 {id:'db',name:'DBFS & Storage (Volumes)',res:[
  ['Databricks docs – What is DBFS?',DX+'dbfs/index.html'],
  ['Databricks docs – Unity Catalog volumes',DX+'connect/unity-catalog/volumes.html'],
  ['Databricks docs – Work with files on Databricks',DX+'files/index.html']]},
 {id:'lh',name:'Lakehouse & Medallion Architecture',res:[
  ['Databricks docs – What is a data lakehouse?',DX+'lakehouse/index.html'],
  ['Databricks docs – Medallion architecture',DX+'lakehouse/medallion.html'],
  ['Delta Lake docs','https://docs.delta.io/latest/index.html']]},
 {id:'uc',name:'Unity Catalog',res:[
  ['Databricks docs – What is Unity Catalog?',DX+'data-governance/unity-catalog/index.html'],
  ['Databricks docs – Manage privileges in Unity Catalog',DX+'data-governance/unity-catalog/manage-privileges/index.html'],
  ['Databricks docs – Row filters and column masks',DX+'tables/row-and-column-filters.html']]},
 {id:'dsh',name:'Delta Sharing',res:[
  ['Databricks docs – Delta Sharing',DX+'delta-sharing/index.html'],
  ['Delta Sharing open protocol','https://delta.io/sharing/'],
  ['Delta Sharing GitHub (protocol + connectors)','https://github.com/delta-io/delta-sharing']]},
 {id:'dlt',name:'Delta Live Tables: Pipelines & Expectations',res:[
  ['Databricks docs – Delta Live Tables',DX+'delta-live-tables/index.html'],
  ['Databricks docs – Manage data quality with expectations',DX+'delta-live-tables/expectations.html'],
  ['Databricks docs – Delta Live Tables Python reference',DX+'delta-live-tables/python-ref.html']]},
 {id:'cdc',name:'Incremental Processing & CDC',res:[
  ['Databricks docs – APPLY CHANGES API (CDC)',DX+'delta-live-tables/cdc.html'],
  ['Databricks docs – Delta Change Data Feed',DX+'delta/delta-change-data-feed.html'],
  ['Databricks docs – COPY INTO',DX+'ingestion/copy-into/index.html']]},
 {id:'al',name:'Auto Loader',res:[
  ['Databricks docs – What is Auto Loader?',DX+'ingestion/auto-loader/index.html'],
  ['Databricks docs – Auto Loader schema inference & evolution',DX+'ingestion/auto-loader/schema.html'],
  ['Databricks docs – Auto Loader options',DX+'ingestion/auto-loader/options.html']]},
 {id:'wf',name:'Workflows: Jobs, Scheduling, Multi-task & Retries',res:[
  ['Databricks docs – Lakeflow Jobs / Workflows',DX+'jobs/index.html'],
  ['Databricks docs – Configure task dependencies and conditions',DX+'jobs/conditional-tasks.html'],
  ['Databricks docs – Repair and re-run failed jobs',DX+'jobs/repair-job-failures.html']]},
 {id:'pf',name:'Performance: Photon & File Optimization',res:[
  ['Databricks docs – What is Photon?',DX+'compute/photon.html'],
  ['Databricks docs – OPTIMIZE',DX+'delta/optimize.html'],
  ['Databricks docs – Liquid clustering',DX+'delta/clustering.html'],
  ['Databricks docs – Predictive optimization',DX+'optimizations/predictive-optimization.html']]},
 {id:'sw',name:'Databricks SQL & SQL Warehouses',res:[
  ['Databricks docs – Databricks SQL',DX+'sql/index.html'],
  ['Databricks docs – SQL warehouses',DX+'compute/sql-warehouse/index.html'],
  ['Databricks docs – Query caching',DX+'sql/user/queries/query-caching.html']]},
 {id:'da',name:'Dashboards & Alerts',res:[
  ['Databricks docs – AI/BI dashboards',DX+'dashboards/index.html'],
  ['Databricks docs – Databricks SQL alerts',DX+'sql/user/alerts/index.html'],
  ['Databricks docs – Share a dashboard',DX+'dashboards/share/index.html']]},
 {id:'ex',name:'MLflow: Experiment Tracking',res:[
  ['MLflow docs – Tracking','https://mlflow.org/docs/latest/tracking.html'],
  ['Databricks docs – MLflow experiment tracking',DX+'mlflow/tracking.html'],
  ['MLflow docs – Autologging','https://mlflow.org/docs/latest/tracking/autolog.html']]},
 {id:'mr',name:'MLflow: Model Registry',res:[
  ['MLflow docs – Model Registry','https://mlflow.org/docs/latest/model-registry.html'],
  ['Databricks docs – Models in Unity Catalog',DX+'machine-learning/manage-model-lifecycle/index.html'],
  ['Databricks docs – Manage model lifecycle with aliases',DX+'machine-learning/manage-model-lifecycle/index.html']]}
];

const PRACTICE=[
 ['Databricks Free Edition','https://www.databricks.com/learn/free-edition'],
 ['Databricks free self-paced training','https://www.databricks.com/learn/training/home'],
 ['Databricks documentation','https://docs.databricks.com/'],
 ['Delta Lake docs','https://docs.delta.io/latest/'],
 ['MLflow docs','https://mlflow.org/docs/latest/'],
 ['Apache Spark docs','https://spark.apache.org/docs/latest/'],
 ['Databricks Academy (free labs & courses)','https://www.databricks.com/learn']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- WORKSPACE / NOTEBOOKS / REPOS ---------- */
Q('ws',1,"What is a Databricks notebook?",null,
 ["A web-based document of cells that can run code in Python, SQL, Scala or R, with visualisations and Markdown","A cluster configuration file","A SQL warehouse","A Git branch"],
 "Each notebook has a default language, and individual cells can switch language with a magic command such as `%sql`.");
Q('ws',1,"Which command displays a DataFrame as an interactive table with built-in charting in a notebook?",null,
 ["`display(df)`","`df.print()`","`df.plot()`","`show(df)`"],
 "`df.show()` prints plain text; `display()` is the Databricks rich renderer.");
Q('ws',2,"Which magic command runs another notebook INLINE, in the same context, so its variables and functions become available?",null,
 ["`%run ./other_notebook`","`dbutils.notebook.run('other_notebook', 60)`","`%sh other_notebook`","`%import other_notebook`"],
 "`%run` includes the notebook in the current session. `dbutils.notebook.run` starts it as a separate ephemeral job run (no shared variables).");
Q('ws',2,"How does `dbutils.notebook.run('path', 600, {'date': '2025-01-01'})` behave?",null,
 ["It runs the notebook as a separate run with a timeout and parameters, and returns the string passed to `dbutils.notebook.exit()`","It imports the notebook's variables into the caller","It copies the notebook to DBFS","It runs the notebook on the driver of the caller without a new run"],
 "Parameters arrive as widgets in the called notebook. Use it for orchestration with branching and error handling.");
Q('ws',2,"What is a recommended Git workflow with Databricks Git folders (Repos)?",null,
 ["Each developer works on a feature branch in their own Git folder and merges through pull requests in the Git provider","Everyone edits the same Git folder on the main branch","Never commit; export notebooks by hand","Use Git folders only for read-only browsing"],
 "Git folders support clone, branch, commit, pull and push to GitHub, GitLab, Azure DevOps, Bitbucket and others. Production jobs should run from a controlled branch or tag.");
Q('ws',2,"Besides notebooks, what can a Git folder contain that you can use from notebooks?",null,
 ["Regular files such as Python modules that you can import with relative paths","Only notebooks; other files are rejected","Only SQL files","Only Parquet data"],
 "Files in Git folders let you structure shared code (for example a `utils/` package) and unit-test it.");

/* ---------- WIDGETS & SECRETS ---------- */
Q('wg',1,"How do you create a text widget and read its value?",null,
 ["`dbutils.widgets.text('env', 'dev')` then `dbutils.widgets.get('env')`","`widgets.create('env')` then `widgets.read('env')`","`spark.widgets.set('env')`","`dbutils.params.get('env')`"],
 "Widgets add parameters to notebooks. Types: text, dropdown, combobox, multiselect.");
Q('wg',1,"Which widget type restricts the user to ONE value from a fixed list?",null,
 ["dropdown","text","multiselect","combobox with free text"],
 "`dbutils.widgets.dropdown(name, default, choices)`. Combobox allows typing a value too; multiselect allows several.");
Q('wg',2,"A job's notebook task passes the parameter `run_date`. How does the notebook receive it?",null,
 ["As the value of a widget with the same name (`dbutils.widgets.get('run_date')`)","As an environment variable only","It is ignored unless set in the cluster","Through `sys.argv`"],
 "Define the widget in the notebook with a default so it also works interactively.");
Q('wg',1,"How do you read a secret in a notebook?",null,
 ["`dbutils.secrets.get(scope='my-scope', key='db-password')`","`os.environ['db-password']`","`spark.conf.get('db-password')`","`dbutils.widgets.get('db-password')`"],
 "Secrets live in secret scopes, which are access-controlled. Never hard-code credentials in notebooks.");
Q('wg',2,"You print a secret value in a notebook cell. What is displayed?",null,
 ["`[REDACTED]`","The plain-text secret","An error","The secret's hash"],
 "Redaction is a convenience, not a security boundary, because code can still transform the value. Restrict who can read the scope.");
Q('wg',3,"Which statement about secret scope types is true?",null,
 ["A Key Vault-backed scope is read-only in Databricks – you manage the secrets in Azure Key Vault","Databricks-backed scopes are managed only in the cloud provider's console","A Key Vault-backed scope lets notebooks write new secrets","Scopes cannot have access control lists"],
 "Databricks-backed scopes are managed through the CLI/API. Key Vault-backed scopes reference an existing vault.");

/* ---------- CLUSTERS & AUTOSCALING ---------- */
Q('cl',1,"What is the main difference between an all-purpose cluster and a job cluster?",null,
 ["All-purpose clusters are for interactive/shared work and persist; job clusters are created for a job run and terminate when it finishes (cheaper for automation)","Job clusters are interactive; all-purpose clusters are for jobs only","They are identical","All-purpose clusters cannot run notebooks"],
 "Production workloads should use job clusters (or serverless compute) for isolation and lower cost.");
Q('cl',2,"What does auto-termination do?",null,
 ["Shuts a cluster down after a set period of inactivity to save cost","Restarts the cluster nightly","Terminates failing tasks","Deletes the cluster's data"],
 "Idle clusters keep billing for cloud VMs, so set a sensible timeout.");
Q('cl',2,"What does cluster autoscaling do?",null,
 ["Adds or removes worker nodes between a configured minimum and maximum based on workload","Changes the driver size at runtime","Adds more cores to each worker automatically","Copies data to new regions"],
 "Autoscaling helps with variable workloads; for predictable, short jobs a fixed size can be simpler and faster to start.");
Q('cl',3,"Which cluster access mode CANNOT be used with Unity Catalog?",null,
 ["No isolation shared (legacy)","Standard (formerly shared)","Dedicated (formerly single user)","None – all can use it"],
 "Unity Catalog needs standard or dedicated access mode, which enforce its governance.");
Q('cl',2,"What is the benefit of a compute pool?",null,
 ["Idle, pre-initialised instances reduce cluster start and autoscaling time","It encrypts the workers","It increases the driver memory","It replaces the Databricks Runtime"],
 "Pools keep a set of ready VMs. You pay the cloud provider for idle instances, but not DBUs for them.");
Q('cl',1,"What does LTS mean in a Databricks Runtime version?",null,
 ["Long-term support – supported for longer, so it is a safer choice for production","Latest test snapshot","Local test server","Low-throughput storage"],
 "Pin production jobs to an LTS runtime and upgrade deliberately.");

/* ---------- DBFS & STORAGE ---------- */
Q('db',1,"What is DBFS?",null,
 ["A file-system abstraction over cloud object storage that is available in the workspace (paths like `dbfs:/...`)","A database engine","A cluster type","A Git integration"],
 "It maps friendly paths to underlying cloud storage. Use `dbutils.fs` or `%fs` to work with it.");
Q('db',2,"Which command lists files in DBFS from a notebook?",null,
 ["`dbutils.fs.ls('dbfs:/tmp/')`","`os.ls('dbfs:/tmp/')`","`spark.ls('/tmp')`","`dbutils.files.list('/tmp')`"],
 "`%fs ls /tmp` is the shell-style equivalent.");
Q('db',2,"For governed storage of non-tabular files (CSVs, images, models) in a Unity Catalog workspace, what is recommended over the DBFS root?",null,
 ["Unity Catalog volumes","Local driver disk","Mounts to personal buckets","Notebook cells"],
 "Volumes give governance, lineage and permissions on files. The DBFS root has no per-object governance and is discouraged for production data.");
Q('db',2,"What is the path format of a file in a Unity Catalog volume?",null,
 ["`/Volumes/<catalog>/<schema>/<volume>/<path>`","`dbfs:/volumes/<catalog>/<file>`","`/mnt/<volume>/<file>`","`uc://<catalog>/<file>`"],
 "The same path works from Spark, Python file APIs and `dbutils.fs`.");
Q('db',2,"Why are DBFS mounts (`dbutils.fs.mount`) considered a legacy pattern?",null,
 ["They bypass Unity Catalog governance – external locations and volumes are the recommended replacement","They are slower than local disks","They only work with Parquet","They cannot access cloud storage"],
 "Mounts give workspace-wide access based on the mount's credentials rather than per-user, governed access.");
Q('db',3,"A file is stored at DBFS location `/tmp/data.csv`. Which path should Spark use, and which path should Python's built-in `open()` use?",null,
 ["Spark: `dbfs:/tmp/data.csv`; local file APIs: `/dbfs/tmp/data.csv`","Both: `dbfs:/tmp/data.csv`","Spark: `/dbfs/tmp/data.csv`; local APIs: `dbfs:/tmp/data.csv`","Both: `/tmp/data.csv`"],
 "`dbfs:/` is the Spark/dbutils URI scheme; `/dbfs/` is the local FUSE mount (availability depends on the compute type and access mode).");

/* ---------- LAKEHOUSE & MEDALLION ---------- */
Q('lh',1,"What is a data lakehouse?",null,
 ["An architecture combining a data lake's open, low-cost storage with a data warehouse's ACID transactions, governance and performance","A data lake without any tables","A warehouse that cannot store files","A cluster of Hive servers"],
 "In Databricks it is built on Delta Lake plus Unity Catalog.");
Q('lh',1,"Which Medallion layer holds RAW data ingested as-is from sources?",null,
 ["Bronze","Silver","Gold","Platinum"],
 "Bronze is append-only raw history (often with ingestion metadata). Silver is cleaned and conformed; Gold is business-level aggregates.");
Q('lh',2,"Where do deduplication, type casting, validation and joins to reference data usually happen?",null,
 ["Silver","Bronze","Gold dashboards only","In the source system only"],
 "Silver gives an enterprise-level, trusted view of the data.");
Q('lh',2,"Why keep a raw Bronze copy even if Silver exists?",null,
 ["So you can reprocess and fix downstream logic bugs, audit, and replay history without re-extracting from sources","To make Silver faster","Because Delta cannot store cleaned data","It is required by Unity Catalog"],
 "Bronze is your insurance policy against bad transformations and changing requirements.");
Q('lh',2,"Which table belongs in the Gold layer?",null,
 ["`daily_revenue_by_region` – an aggregated, business-ready table feeding dashboards","`raw_clickstream_json` ingested as-is","`customers_dedup` before aggregation","A table of rescued, unparsed records"],
 "Gold tables are modelled for consumption: BI, reporting, ML features.");
Q('lh',3,"How are Medallion layers typically implemented in Unity Catalog?",null,
 ["As logical groupings – for example schemas (`main.bronze`, `main.silver`, `main.gold`) or catalogs – of Delta tables fed incrementally from layer to layer","As three different products","As three Databricks accounts","As three cluster types"],
 "Layers are a design pattern, not a feature. Incremental streaming or DLT flows keep each layer updated.");

/* ---------- UNITY CATALOG ---------- */
Q('uc',1,"What is Unity Catalog?",null,
 ["A unified governance solution for data and AI assets: access control, lineage, auditing and discovery across workspaces","A cluster scheduler","A BI tool","A Python package manager"],
 "It centralises permissions in the account-level metastore instead of per-workspace.");
Q('uc',1,"What is Unity Catalog's three-level namespace?",null,
 ["`catalog.schema.table`","`workspace.cluster.table`","`metastore.table.column`","`account.catalog.table`"],
 "Volumes, functions and models sit at the third level as well.");
Q('uc',2,"What is a Unity Catalog metastore?",null,
 ["The top-level container for metadata and permissions, typically one per cloud region, attached to one or more workspaces","A cache of query results","A cluster pool","A Git repository"],
 "Attaching the same metastore to several workspaces lets them share governed data.");
Q('uc',3,"A user has SELECT on `main.sales.orders` but the query fails with a permissions error. What is the likely missing privilege?",null,
 ["`USE CATALOG` on `main` and `USE SCHEMA` on `main.sales`","`MODIFY` on the table","`CREATE TABLE` on the metastore","`EXECUTE` on the cluster"],
 "Access needs privileges all the way down the hierarchy: USE CATALOG, USE SCHEMA, then SELECT.");
Q('uc',2,"What happens when you DROP a managed Unity Catalog table versus an external table?",null,
 ["Managed: the data is removed too (after the retention window); external: only the metadata is removed","Both delete the data immediately","Neither deletes anything","Managed: only metadata is removed; external: data is deleted"],
 "External tables point at data in an external location you own, so Databricks does not delete the files.");
Q('uc',2,"How can you hide a sensitive column, such as SSN, from most users while showing it to HR?",null,
 ["Apply a column mask (or a dynamic view) that checks group membership","Rename the column","Store it in a different cluster","Give everyone `MODIFY`"],
 "Row filters and column masks provide fine-grained, policy-based access in Unity Catalog.");

/* ---------- DELTA SHARING ---------- */
Q('dsh',1,"What is Delta Sharing?",null,
 ["An open protocol for securely sharing live data across organisations and platforms without copying it","A way to share notebooks only","A cluster-sharing feature","A backup service"],
 "Recipients do not need to be Databricks customers with the open sharing mode.");
Q('dsh',2,"Who are the two parties in Delta Sharing?",null,
 ["A provider (shares data in a share) and a recipient (consumes it)","A producer and an indexer","A master and a slave","A client and a warehouse"],
 "A share is a named collection of data assets that you grant to recipients.");
Q('dsh',2,"How can a recipient WITHOUT Databricks read data shared via open sharing?",null,
 ["With the `delta-sharing` connector (for example pandas or Spark) and the credential/profile file from the provider","Only by logging into the provider's workspace","By restoring a backup","They cannot"],
 "Connectors exist for Python, Spark, Power BI, Tableau and others.");
Q('dsh',3,"How does a recipient actually read the shared data?",null,
 ["Directly from the provider's cloud storage through short-lived pre-signed URLs issued by the sharing server – no copy is made","From a copy that is replicated nightly","Through the provider's cluster","Through email attachments"],
 "That is why the data is always current, and why the recipient pays nothing for storage (egress fees may apply).");
Q('dsh',2,"Can a recipient modify the shared tables?",null,
 ["No – shares are read-only for recipients","Yes, with MODIFY","Yes, but only inserts","Yes, only in Databricks-to-Databricks sharing"],
 "Recipients can read, copy or query the data but cannot change the provider's source.");
Q('dsh',2,"What is required on the provider side to use Delta Sharing on Databricks?",null,
 ["A Unity Catalog-enabled workspace/metastore with sharing enabled","A dedicated Kafka cluster","A Photon-only warehouse","A DLT pipeline"],
 "Shares, recipients and providers are Unity Catalog securable objects.");

/* ---------- DELTA LIVE TABLES ---------- */
Q('dlt',1,"What is Delta Live Tables (DLT)?",null,
 ["A declarative framework for building reliable data pipelines: you define datasets and queries, and DLT manages orchestration, dependencies, infrastructure and quality","A tool for live-streaming video","A cluster pool","A REST API for tables"],
 "DLT is now part of Lakeflow Declarative Pipelines, but the concepts are unchanged.");
Q('dlt',2,"What is the main difference between a streaming table and a materialized view in DLT?",null,
 ["A streaming table incrementally processes append-only sources (each record once); a materialized view stores the result of a query and keeps it refreshed","Streaming tables are slower","Materialized views can only read files","They are the same object"],
 "Use streaming tables for ingestion and append-style transforms, materialized views for aggregations/joins.");
Q('dlt',1,"What is an expectation in DLT?",null,
 ["A data-quality rule on a dataset, defined with a SQL boolean constraint and tracked in pipeline metrics","A scheduled job","A permission","A cluster policy"],
 "Example: `@dlt.expect('valid_id', 'id IS NOT NULL')`.");
Q('dlt',2,"Which expectation decorator drops rows that violate the rule?",null,
 ["`expect_or_drop`","`expect`","`expect_or_fail`","`expect_all_or_ignore`"],
 "`expect` keeps the rows and just records the violations; `expect_or_drop` removes them; `expect_or_fail` stops the update.");
Q('dlt',2,"How does DLT decide the order in which datasets are updated?",null,
 ["It infers the dependency graph from the references between datasets","From the order of cells in the notebook","From alphabetical dataset names","You must declare an order in a YAML file"],
 "You declare what each dataset is; DLT builds the DAG, runs in parallel where possible and retries on failure.");
Q('dlt',3,"What is a key difference between DLT development mode and production mode?",null,
 ["Development reuses the cluster and does not auto-retry failed updates, giving fast iteration; production restarts clusters on errors and retries","Development is faster because it skips expectations","Production disables Unity Catalog","There is no difference"],
 "Develop in development mode, then schedule the pipeline in production mode.");

/* ---------- INCREMENTAL PROCESSING & CDC ---------- */
Q('cdc',1,"What is incremental processing?",null,
 ["Processing only new or changed data since the last run instead of recomputing everything","Processing data in alphabetical order","Increasing cluster size step by step","Running the same job twice"],
 "Tools: Structured Streaming with checkpoints, Auto Loader, COPY INTO, DLT streaming tables.");
Q('cdc',2,"Why is `COPY INTO` safe to re-run?",null,
 ["It is idempotent – it tracks which files were already loaded and skips them","It deletes the source files","It always overwrites the table","It locks the table forever"],
 "It suits thousands of files, whereas Auto Loader scales to millions and supports schema evolution.");
Q('cdc',2,"What is the purpose of `sequence_by` in `dlt.apply_changes` (APPLY CHANGES INTO)?",null,
 ["It orders change events so out-of-order records are applied correctly","It sets the order of columns","It sorts the final table for BI","It defines the partition key"],
 "Typically a timestamp or log sequence number from the CDC feed.");
Q('cdc',2,"How do you keep full history of changes (SCD Type 2) with APPLY CHANGES?",null,
 ["Set `stored_as_scd_type=2` (SQL: `STORED AS SCD TYPE 2`) – validity columns like `__START_AT` and `__END_AT` are added","Use `MERGE` with `DELETE` only","Disable the checkpoint","Use a Gold dashboard"],
 "SCD type 1 (the default) overwrites rows with the latest values.");
Q('cdc',3,"Delta Change Data Feed is enabled. Which values can the `_change_type` column have?",null,
 ["`insert`, `update_preimage`, `update_postimage`, `delete`","`add`, `change`, `remove`","`create`, `modify`, `drop`","`new`, `old`"],
 "Enable with `delta.enableChangeDataFeed = true`; read with `readChangeFeed = true` and a starting version/timestamp.");
Q('cdc',3,"How do you upsert each micro-batch of a stream into a Delta table with MERGE?",null,
 ["Use `foreachBatch` and run a MERGE on the batch DataFrame inside the function","Use `outputMode('merge')`","Streams cannot be merged","Use `writeStream.format('merge')`"],
 "Make the logic idempotent so a replayed batch after a failure does not produce wrong results.");

/* ---------- AUTO LOADER ---------- */
Q('al',1,"Which snippet starts an Auto Loader stream reading JSON files?",null,
 ["`spark.readStream.format('cloudFiles').option('cloudFiles.format', 'json').load(path)`","`spark.readStream.format('autoloader').load(path)`","`spark.read.autoloader(path)`","`spark.readStream.json(path, auto=True)`"],
 "The source name is `cloudFiles`.");
Q('al',2,"What are Auto Loader's file-discovery modes?",null,
 ["Directory listing (default) and file notification","Polling and push","Cron and manual","Full scan and delta scan"],
 "Notification mode uses cloud event services and scales better for huge directories; it needs extra permissions.");
Q('al',2,"What does `cloudFiles.schemaLocation` do?",null,
 ["Stores the inferred schema and its evolution history so the stream can reuse it","Defines the output table","Sets the checkpoint of the sink","Sets the cluster's region"],
 "It is required when Auto Loader infers the schema.");
Q('al',2,"What is the `_rescued_data` column?",null,
 ["It captures data that did not match the schema (for example type mismatches or unexpected columns) instead of losing it","A copy of deleted rows","A hidden primary key","A log of failed jobs"],
 "Useful for debugging and for later reprocessing when the schema changes.");
Q('al',3,"What is the default `cloudFiles.schemaEvolutionMode` when no schema is given, and how does it behave?",null,
 ["`addNewColumns` – the stream fails when new columns appear, and on restart the new columns are added to the schema","`none` – new columns are silently ignored","`failOnNewColumns` – the stream stays failed","`rescue` – new columns are always rescued"],
 "Run Auto Loader in a job with retries so the restart after schema change happens automatically.");
Q('al',2,"When is Auto Loader preferable to COPY INTO?",null,
 ["For very large numbers of files (millions) and when you need schema evolution and streaming semantics","For a few hundred files only","When you do not want checkpoints","When you need only SQL"],
 "Both give exactly-once file ingestion. Use `trigger(availableNow=True)` to run Auto Loader as an incremental batch.");

/* ---------- WORKFLOWS ---------- */
Q('wf',1,"What is a job (workflow) in Databricks?",null,
 ["A scheduled or triggered orchestration made of one or more tasks such as notebooks, Python scripts, SQL, pipelines or JARs","A single notebook cell","A cluster configuration","A SQL warehouse query"],
 "Tasks run on job clusters, serverless compute or existing clusters.");
Q('wf',2,"How do you make task B run only after task A in a multi-task job?",null,
 ["Add A as a dependency of B (`depends_on`); tasks with no dependency between them can run in parallel","Name the tasks alphabetically","Put B in a later notebook cell","Use `time.sleep` in B"],
 "The dependencies form a DAG, which the job scheduler follows.");
Q('wf',2,"Which trigger types does a job support besides a cron schedule?",null,
 ["File arrival, continuous and table update triggers","Only manual runs","Only webhooks","Only Git commits"],
 "Schedules use Quartz cron syntax, with a time zone.");
Q('wf',2,"What can you configure in a task's retry policy?",null,
 ["Maximum number of retries, minimum interval between retries, and whether to retry on timeout","Only the number of retries","The Spark version","The notebook language"],
 "Retries help with transient failures, such as network or cloud capacity errors.");
Q('wf',3,"A 10-task job fails at task 7. What does \"repair run\" do?",null,
 ["Re-runs only the failed task and tasks that depend on it, reusing the successful results of the others","Reruns all 10 tasks","Deletes the job","Reverts the Delta tables"],
 "It saves time and cost, and you can change task parameters when repairing.");
Q('wf',3,"What does the task setting \"Run if\" = `ALL_DONE` mean?",null,
 ["The task runs after all dependencies finish, whether they succeeded or failed (useful for cleanup/notifications)","The task runs only if all dependencies succeed","The task runs only on the weekend","The task runs before its dependencies"],
 "The default is `ALL_SUCCESS`. Other options include `AT_LEAST_ONE_SUCCESS`, `NONE_FAILED`, `ALL_FAILED` and `AT_LEAST_ONE_FAILED`.");

/* ---------- PERFORMANCE: PHOTON & FILE OPTIMIZATION ---------- */
Q('pf',1,"What is Photon?",null,
 ["A native vectorised query engine written in C++ that accelerates SQL and DataFrame workloads without code changes","A Python UDF framework","A new file format","A cluster manager"],
 "It is compatible with Apache Spark APIs and especially helps scans, joins, aggregations on Delta/Parquet.");
Q('pf',2,"Which workload gets little or no benefit from Photon?",null,
 ["Python UDFs and RDD operations","Large aggregations","Delta table scans","Joins on big tables"],
 "Photon accelerates supported SQL/DataFrame operators; arbitrary Python code still runs in Python.");
Q('pf',2,"Which Delta table properties enable optimised writes and automatic compaction of small files?",null,
 ["`delta.autoOptimize.optimizeWrite` and `delta.autoOptimize.autoCompact`","`delta.compact = true`","`delta.smallFiles = off`","`spark.sql.coalesce = auto`"],
 "They reduce the small-file problem at write time; `OPTIMIZE` compacts existing files.");
Q('pf',3,"What is liquid clustering (`CLUSTER BY`)?",null,
 ["A flexible data-layout feature that replaces partitioning and Z-ordering, and whose clustering keys can be changed without rewriting the table design","A cluster autoscaler","A type of SQL warehouse","A secrets feature"],
 "Syntax: `CREATE TABLE t (...) CLUSTER BY (col1, col2)` then `OPTIMIZE t` to cluster the data.");
Q('pf',2,"What does predictive optimization do on Unity Catalog managed tables?",null,
 ["Automatically runs maintenance such as OPTIMIZE and VACUUM when beneficial","Predicts the next SQL query","Predicts cluster failure","Rewrites Python code"],
 "It removes the need to schedule table maintenance manually.");
Q('pf',3,"By default, how many leading columns does Delta collect min/max statistics on for data skipping?",null,
 ["32","5","100","All columns"],
 "Controlled by `delta.dataSkippingNumIndexedCols`. Put filter columns early in the schema, or set the property.");

/* ---------- DATABRICKS SQL & WAREHOUSES ---------- */
Q('sw',1,"What is a SQL warehouse?",null,
 ["A compute resource for running SQL queries, BI workloads and dashboards in Databricks SQL","A storage bucket","A Delta table","A Git repository"],
 "It is separate from all-purpose clusters and optimised for SQL.");
Q('sw',2,"Which SQL warehouse type offers instant start and Databricks-managed compute?",null,
 ["Serverless","Classic","Legacy","Interactive"],
 "Types are Serverless, Pro and Classic. Serverless starts in seconds and scales quickly.");
Q('sw',2,"Many analysts run queries at the same time, and their queries have to wait in a queue. What is the best fix?",null,
 ["Increase the warehouse's maximum number of clusters (scale out)","Increase only the Spark version","Run on a single-node cluster","Disable Photon"],
 "A larger T-shirt size (cluster size) speeds up individual heavy queries; more clusters add concurrency.");
Q('sw',1,"Why set auto stop on a SQL warehouse?",null,
 ["To shut it down after inactivity and avoid paying for idle compute","To delete the queries","To change the Spark version","To limit the number of users"],
 "Serverless warehouses restart quickly, so aggressive auto stop settings cost little in latency.");
Q('sw',2,"Where do you diagnose a slow query in Databricks SQL?",null,
 ["Query history and query profile (operator-level timing, rows, spill)","The cluster init script","DBFS browser","MLflow UI"],
 "Look for large scans, shuffles, spills and skew.");
Q('sw',2,"Under what condition does the Databricks SQL result cache serve a repeated query?",null,
 ["The same query text/parameters is re-run and the underlying data has not changed (and the user has access)","Always, even after data changes","Only after a manual clear","Only for dashboards"],
 "Caching makes repeated dashboard refreshes cheap and fast.");

/* ---------- DASHBOARDS & ALERTS ---------- */
Q('da',1,"What are the building blocks of an AI/BI (Lakeview) dashboard?",null,
 ["Datasets defined by SQL queries, plus visualisations and filters on a canvas","Notebooks and clusters","DLT pipelines","Git commits"],
 "Legacy dashboards were built from saved queries and visualisations.");
Q('da',2,"What is the difference between publishing a dashboard with embedded credentials and with viewer credentials?",null,
 ["Embedded: queries run with the publisher's permissions; viewer: each viewer's own data permissions apply","Embedded: the dashboard is faster; viewer: slower","Embedded: viewers can edit; viewer: they cannot","There is no difference"],
 "Viewer credentials is stricter for governed data (row filters and column masks apply per user).");
Q('da',2,"Can a dashboard be refreshed on a schedule and sent to subscribers?",null,
 ["Yes – you can schedule refreshes and email subscribers a snapshot","No – dashboards are manual only","Only with a separate BI tool","Only in notebooks"],
 "Scheduled refreshes use a SQL warehouse, so mind the cost.");
Q('da',1,"What does a Databricks SQL alert do?",null,
 ["Runs a query on a schedule and notifies people when the result meets a condition","Alerts when a cluster is created","Blocks bad queries","Sends logs to Git"],
 "Example: notify when `error_count` > 100.");
Q('da',2,"Which channels can alert notifications go to?",null,
 ["Email and destinations such as Slack, Microsoft Teams, PagerDuty or webhooks","Email only","SMS only","Only the Databricks UI"],
 "Configure notification destinations in the workspace settings.");
Q('da',3,"How does an alert evaluate its condition?",null,
 ["It compares a value from the query result (a selected column, by default the first row) against a threshold; states are OK, TRIGGERED or UNKNOWN","It scans every row of the table","It checks the cluster logs","It compares two dashboards"],
 "Write the alert query so it returns a single, meaningful aggregate row.");

/* ---------- MLFLOW TRACKING ---------- */
Q('ex',1,"What does MLflow Tracking record?",null,
 ["Parameters, metrics, artifacts and tags for each run, grouped into experiments","Only the model file","Only SQL queries","Cluster logs"],
 "A run is one execution of your training code.");
Q('ex',1,"Which calls log a hyperparameter and a metric?",null,
 ["`mlflow.log_param('lr', 0.01)` and `mlflow.log_metric('rmse', 0.52)`","`mlflow.set('lr')` and `mlflow.save('rmse')`","`mlflow.param()` and `mlflow.metric()`","`mlflow.track(lr=0.01)` only"],
 "Params are single values (strings/numbers); metrics are numeric and can be logged repeatedly with a `step`.");
Q('ex',2,"What does `mlflow.autolog()` do?",null,
 ["Automatically logs parameters, metrics and models for supported libraries such as scikit-learn, XGBoost and Spark ML","Starts a cluster","Logs only the Git commit","Deletes old runs"],
 "On Databricks Runtime for Machine Learning autologging is enabled by default.");
Q('ex',2,"Why use `with mlflow.start_run():`?",null,
 ["It starts a run and guarantees it is ended (with the proper status) when the block exits","It creates a new cluster","It schedules training","It registers the model"],
 "Nested runs (`nested=True`) are useful for hyperparameter-tuning children under a parent run.");
Q('ex',3,"How do you log a metric per training epoch so you can plot it as a curve?",null,
 ["`mlflow.log_metric('loss', value, step=epoch)`","`mlflow.log_param('loss', value)`","`mlflow.log_artifact('loss')`","`mlflow.log_curve(value)`"],
 "A metric can have many values over steps; a param cannot be overwritten within a run.");
Q('ex',2,"In a Databricks notebook you call MLflow without setting an experiment. Where do the runs go?",null,
 ["To the notebook's own (automatically created) experiment","They are discarded","To the workspace's shared registry","To DBFS only"],
 "Use `mlflow.set_experiment('/Users/me/exp')` to log to a named experiment instead.");

/* ---------- MLFLOW MODEL REGISTRY ---------- */
Q('mr',1,"What is the MLflow Model Registry?",null,
 ["A central store to manage model versions, lineage, aliases and metadata through their lifecycle","A list of Git repositories","A cluster library manager","A dashboard gallery"],
 "On Databricks, the recommended registry is Models in Unity Catalog.");
Q('mr',2,"How do you register the model logged in a run?",null,
 ["`mlflow.register_model('runs:/<run_id>/model', 'catalog.schema.my_model')`","`mlflow.publish(run_id)`","`mlflow.save_model(run_id)`","`dbutils.models.add(run_id)`"],
 "Alternatively pass `registered_model_name` to `mlflow.<flavor>.log_model`.");
Q('mr',2,"How do you point MLflow at the Unity Catalog model registry?",null,
 ["`mlflow.set_registry_uri('databricks-uc')`, and use three-level model names `catalog.schema.model`","`mlflow.set_registry_uri('dbfs:/models')`","`mlflow.use_uc()`","No setting is possible"],
 "Models in UC get the same governance, permissions and lineage as tables.");
Q('mr',3,"In Unity Catalog, what replaces the legacy Staging/Production stages?",null,
 ["Aliases such as `Champion`, loaded with `models:/catalog.schema.model@Champion`","Workspace folders","Cluster tags","Git branches only"],
 "Move an alias to a new version to promote it, and downstream jobs pick it up without code changes.");
Q('mr',2,"Which URI loads version 3 of a registered model?",null,
 ["`models:/catalog.schema.my_model/3` with `mlflow.pyfunc.load_model`","`runs:/3/my_model`","`dbfs:/models/3`","`registry://my_model.3`"],
 "Use `models:/<name>/<version>` or `models:/<name>@<alias>`.");
Q('mr',1,"You register a new model under a name that already exists. What happens?",null,
 ["A new version of that registered model is created (v1, v2, v3 …)","The old model is overwritten and deleted","An error is raised","A new registry is created"],
 "Versions are immutable, which makes rollbacks easy: move the alias back.");

/* ---------- MORE QUESTIONS ---------- */
Q('ws',1,"Which magic command switches a notebook cell to SQL?",null,
 ["`%sql`","`%query`","`#!sql`","`@sql`"],
 "Others include `%python`, `%scala`, `%r`, `%md` and `%sh`.");
Q('ws',2,"Where does a `%sh` command run?",null,
 ["On the driver node only","On every executor","In the browser","On the SQL warehouse"],
 "It cannot see files or packages that exist only on workers.");
Q('wg',1,"Which command lists the secret scopes you can access?",null,
 ["`dbutils.secrets.listScopes()`","`dbutils.secrets.all()`","`spark.secrets.show()`","`dbutils.widgets.list()`"],
 "`dbutils.secrets.list(scope)` shows the key names, never the values.");
Q('wg',2,"How can a SQL cell reference a widget called `region`?",null,
 ["With the parameter marker `:region`","With `$$region$$`","With `dbutils['region']`","It cannot"],
 "Newer runtimes use `:region`; the older `${region}` syntax is legacy.");
Q('cl',1,"What does the driver node of a cluster do?",null,
 ["Runs the notebook's main program and coordinates the executors","Stores all Delta tables","Only handles billing","Runs the web browser"],
 "Workers run executors that process tasks.");
Q('cl',2,"What can a cluster policy do?",null,
 ["Restrict or preset the configurations users may choose when creating compute","Grant SELECT on tables","Schedule jobs","Encrypt notebooks"],
 "Policies help control cost and enforce standards.");
Q('db',1,"Which object in Unity Catalog governs access to non-tabular files?",null,
 ["A volume","A widget","A metastore view","A cluster pool"],
 "Volumes can be managed or external.");
Q('db',2,"What does a Unity Catalog external location combine?",null,
 ["A cloud storage path with a storage credential that grants access to it","A cluster and a job","A notebook and a widget","A user and a password file"],
 "Permissions are then granted on the external location.");
Q('lh',1,"Which table format is the default in the Databricks lakehouse?",null,
 ["Delta Lake","CSV","Avro","XML"],
 "Delta adds ACID transactions and time travel on top of Parquet files.");
Q('lh',2,"What does the lakehouse combine?",null,
 ["Low-cost open storage of a data lake with warehouse-style reliability and performance","Two relational databases","Only streaming and no batch","A spreadsheet and a BI tool"],
 "One copy of data serves BI, data engineering and ML.");
Q('uc',1,"Which statement grants read access on a table to a group?",null,
 ["`GRANT SELECT ON TABLE main.sales.orders TO analysts`","`ALLOW READ main.sales.orders analysts`","`SHARE TABLE orders WITH analysts`","`SET PERMISSION analysts = read`"],
 "The group also needs `USE CATALOG` and `USE SCHEMA` on the parents.");
Q('uc',2,"What does Unity Catalog lineage show?",null,
 ["Which tables, columns, notebooks and jobs read from or write to a data object","The history of cluster prices","Only the owner of a table","The physical rack of each node"],
 "Lineage is captured automatically for supported operations.");
Q('dsh',1,"Does Delta Sharing require copying data to the recipient before they can read it?",null,
 ["No, recipients read it from the provider's storage through the sharing protocol","Yes, always by email","Yes, through nightly FTP","Only CSV exports are possible"],
 "Cross-region reads can still incur egress costs.");
Q('dsh',2,"Which object groups the tables that a provider exposes to recipients?",null,
 ["A share","A volume","A pipeline","A pool"],
 "Tables are added to a share, then access on the share is granted to a recipient.");
Q('dlt',1,"Which languages can define Delta Live Tables (Lakeflow Declarative Pipelines) datasets?",null,
 ["SQL and Python","Only Java","Only R","HTML and CSS"],
 "You declare the datasets and the pipeline works out execution order.");
Q('dlt',2,"What happens with `@dlt.expect_or_fail` when a row breaks the rule?",null,
 ["The update fails","The row is kept and only counted","The row is silently changed","The table is dropped"],
 "`expect` records metrics, `expect_or_drop` removes bad rows, `expect_or_fail` stops the flow.");
Q('cdc',1,"What does `MERGE INTO` let you do in one statement?",null,
 ["Update, insert and delete target rows based on matches with a source","Only append rows","Only create tables","Only compact files"],
 "It is the usual way to apply CDC data to Delta tables.");
Q('cdc',2,"Which option enables reading row-level changes from a Delta table?",null,
 ["The table property `delta.enableChangeDataFeed = true`","`delta.enableAutoLoader`","`spark.sql.cdc.magic`","`delta.appendOnly`"],
 "Then read with `.option('readChangeFeed', 'true')`.");
Q('al',1,"What is Auto Loader's streaming source format name?",null,
 ["`cloudFiles`","`autoLoad`","`deltaFiles`","`s3stream`"],
 "`spark.readStream.format('cloudFiles')`.");
Q('al',2,"How does Auto Loader avoid processing the same file twice after a restart?",null,
 ["It tracks discovered files in state stored in the checkpoint location","It deletes files after reading","It renames every file","It relies on the user to remove them"],
 "Keep the checkpoint location stable.");
Q('wf',1,"Which compute is usually cheaper and recommended for scheduled production jobs?",null,
 ["Job compute or serverless jobs rather than an all-purpose cluster","The largest all-purpose cluster","A SQL warehouse for every Python task","Your laptop"],
 "Job clusters start for the run and terminate afterwards.");
Q('wf',2,"How can one task pass a small value to a downstream task?",null,
 ["With task values: `dbutils.jobs.taskValues.set` and `get`","By writing a global Python variable","With `%run` between tasks","It is impossible"],
 "Large data should be written to tables instead.");
Q('pf',1,"What does the `OPTIMIZE` command do to a Delta table?",null,
 ["Compacts many small files into fewer larger ones","Deletes old versions","Encrypts the table","Creates a B-tree index"],
 "`VACUUM` is what removes files no longer referenced.");
Q('pf',2,"Why can many tiny files hurt query performance?",null,
 ["Listing, opening and reading metadata for each file adds overhead","Tiny files cannot be compressed at all","Spark reads only the first one","They disable Photon permanently"],
 "Compaction and optimised writes reduce the problem.");
Q('sw',1,"What is a SQL warehouse mainly meant for?",null,
 ["Running SQL for analysts and BI tools","Training deep learning models on GPUs","Compiling Scala libraries","Hosting websites"],
 "It is compute optimised for SQL workloads.");
Q('sw',2,"One very heavy query is slow on a Small warehouse. What should you try first to scale it?",null,
 ["Increase the warehouse size","Increase the maximum number of clusters","Shorten auto stop","Add more dashboards"],
 "Size helps single-query latency; more clusters help concurrency.");
Q('da',1,"What data source does a dashboard visualisation typically use?",null,
 ["A dataset defined by a SQL query or table","A screenshot","A cluster policy","A secret scope"],
 "Several widgets can share one dataset.");
Q('da',2,"What must a SQL alert have so that it is checked automatically?",null,
 ["A schedule","A widget","A Git folder","A model version"],
 "Each scheduled evaluation runs the query on a SQL warehouse and compares against the condition.");
Q('ex',1,"In MLflow Tracking, what is a run?",null,
 ["One execution of training or evaluation code, with its parameters, metrics and artifacts","A cluster restart","A table version","A Git commit only"],
 "Runs are grouped into experiments.");
Q('ex',2,"Which call saves an output file such as a plot with the current run?",null,
 ["`mlflow.log_artifact('plot.png')`","`mlflow.log_param('plot.png')`","`mlflow.save_table()`","`mlflow.print_file()`"],
 "Params and metrics are for values; artifacts are for files.");
Q('mr',1,"What does a model registry add beyond experiment tracking?",null,
 ["Named, versioned models with governance and deployment references","Faster GPUs","Automatic data cleaning","A SQL editor"],
 "It separates experiments from models approved for use.");
Q('mr',2,"Which URI loads the model version with the alias `champion`?",null,
 ["`models:/main.ml.churn@champion`","`models:/main.ml.churn:champion_stage`","`runs:/champion`","`alias://champion/churn`"],
 "Moving the alias switches consumers to a new version without code changes.");

const CFG={
 key:'dbxquiz.v1',hue:8,icon:'🧱',
 title:`Databricks Knowledge Test &amp; Rating`,
 copy:`Databricks knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or take on platform-architecture and certification-level scenarios.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official Databricks docs, Delta Lake docs, MLflow docs…). Menus and product names change often, so check the current docs if a UI detail differs.`,
 note:`This subject covers ${TOPICS.length} topics. Product names evolve: Delta Live Tables is now part of <b>Lakeflow Declarative Pipelines</b>, Workflows is <b>Lakeflow Jobs</b>, and Lakeview dashboards are <b>AI/BI dashboards</b>. Questions use the concepts that stay the same. For hands-on practice use the free Databricks Free Edition.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('al',2,"Complete the code for this Auto Loader stream.",
`df = (spark.readStream.format("___")
      .option("cloudFiles.format", "json")
      .option("cloudFiles.___", "/Volumes/main/chk/schema")
      .load("/Volumes/main/landing/orders/"))`,
 [['cloudFiles'],['schemaLocation']],"`schemaLocation` stores the inferred schema and its changes."),
 BLANK('cdc',1,"Complete this Delta upsert statement.",
`MERGE INTO silver.orders t
USING updates s ON t.order_id = s.order_id
WHEN ___ THEN UPDATE SET *
WHEN NOT ___ THEN INSERT *;`,
 [['MATCHED'],['MATCHED']],"Matched rows are updated; unmatched source rows are inserted.",true),
 SQLQ('cdc',2,"A Silver table needs one row per order. Return `order_id` and the latest `status` from `raw_orders`.",
 `SELECT order_id, status
FROM (
  SELECT order_id, status,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM raw_orders
) x
WHERE rn = 1`,
 "Databricks also lets you write this with `QUALIFY`; SQLite needs a subquery.","Number the rows per order, newest first."),
 ORDER('lh',2,"Arrange the lines to build a Medallion pipeline: Bronze, then Silver, then Gold.",
 ["raw = spark.read.json('/Volumes/main/landing/orders/')","raw.write.mode('append').saveAsTable('main.bronze.orders')","bronze = spark.table('main.bronze.orders')","clean = bronze.dropDuplicates(['order_id']).filter('amount > 0')","clean.write.mode('overwrite').saveAsTable('main.silver.orders')","daily = spark.table('main.silver.orders').groupBy('order_date').sum('amount')","daily.write.mode('overwrite').saveAsTable('main.gold.daily_sales')"],
 "Each layer reads from the one before it and improves quality."),
 BUG('lh',2,"This daily job loses history. Click the line that causes it.",
 ["# Runs daily with ONLY yesterday's new orders","new_orders = spark.read.json(f'/Volumes/main/landing/{run_date}/')","new_orders = new_orders.withColumn('ingested_at', current_timestamp())","new_orders.write.mode('overwrite').saveAsTable('main.bronze.orders')"],3,"new_orders.write.mode('append').saveAsTable('main.bronze.orders')",
 "Overwrite replaces the whole table with one day of data.")
];

registerSubject({id:'databricks',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
