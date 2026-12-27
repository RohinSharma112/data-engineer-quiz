/* Microsoft Fabric: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (8 topics, exactly as listed)
   ============================================================ */
const MF='https://learn.microsoft.com/en-us/fabric/';
const TOPICS=[
 {id:'ol',name:'OneLake',res:[
  ['Microsoft Learn – OneLake, the OneDrive for data',MF+'onelake/onelake-overview'],
  ['Microsoft Learn – What is Microsoft Fabric?',MF+'get-started/microsoft-fabric-overview'],
  ['Microsoft Learn – Access OneLake with APIs (ADLS Gen2 compatible)',MF+'onelake/onelake-access-api'],
  ['Microsoft Learn – OneLake file explorer',MF+'onelake/onelake-file-explorer']]},
 {id:'lh',name:'Lakehouse',res:[
  ['Microsoft Learn – What is a lakehouse in Fabric?',MF+'data-engineering/lakehouse-overview'],
  ['Microsoft Learn – Lakehouse and Delta Lake tables',MF+'data-engineering/lakehouse-and-delta-tables'],
  ['Microsoft Learn – Lakehouse table maintenance (OPTIMIZE / VACUUM / V-Order)',MF+'data-engineering/lakehouse-table-maintenance'],
  ['Microsoft Learn – Microsoft Fabric end-to-end lakehouse tutorial',MF+'data-engineering/tutorial-lakehouse-introduction']]},
 {id:'wh',name:'Warehouse',res:[
  ['Microsoft Learn – What is data warehousing in Fabric?',MF+'data-warehouse/data-warehousing'],
  ['Microsoft Learn – Decision guide: lakehouse vs warehouse',MF+'fundamentals/decision-guide-lakehouse-warehouse'],
  ['Microsoft Learn – T-SQL surface area in Fabric Warehouse',MF+'data-warehouse/tsql-surface-area'],
  ['Microsoft Learn – Clone tables and time travel in Fabric Warehouse',MF+'data-warehouse/clone-table']]},
 {id:'df',name:'Data Factory',res:[
  ['Microsoft Learn – What is Data Factory in Fabric?',MF+'data-factory/data-factory-overview'],
  ['Microsoft Learn – Dataflow Gen2 overview',MF+'data-factory/dataflows-gen2-overview'],
  ['Microsoft Learn – Differences between Azure Data Factory and Fabric Data Factory',MF+'data-factory/compare-fabric-data-factory-and-azure-data-factory'],
  ['Microsoft Learn – Mirroring overview',MF+'database/mirrored-database/overview']]},
 {id:'sp',name:'Spark',res:[
  ['Microsoft Learn – Apache Spark compute in Fabric',MF+'data-engineering/spark-compute'],
  ['Microsoft Learn – Spark job definitions',MF+'data-engineering/spark-job-definition'],
  ['Microsoft Learn – High concurrency mode',MF+'data-engineering/high-concurrency-overview'],
  ['Microsoft Learn – NotebookUtils',MF+'data-engineering/notebook-utilities']]},
 {id:'pb',name:'Power BI',res:[
  ['Microsoft Learn – Direct Lake overview',MF+'fundamentals/direct-lake-overview'],
  ['Microsoft Learn – What is Power BI?','https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview'],
  ['Microsoft Learn – Row-level security in Power BI','https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security'],
  ['Microsoft Learn – Deployment pipelines',MF+'cicd/deployment-pipelines/intro-to-deployment-pipelines']]},
 {id:'pl',name:'Pipelines',res:[
  ['Microsoft Learn – Activity overview (pipelines)',MF+'data-factory/activity-overview'],
  ['Microsoft Learn – Copy activity',MF+'data-factory/copy-data-activity'],
  ['Microsoft Learn – Parameters in pipelines',MF+'data-factory/parameters'],
  ['Microsoft Learn – Monitor pipeline runs',MF+'data-factory/monitor-pipeline-runs']]},
 {id:'sc',name:'Shortcuts',res:[
  ['Microsoft Learn – OneLake shortcuts',MF+'onelake/onelake-shortcuts'],
  ['Microsoft Learn – Create an Amazon S3 shortcut',MF+'onelake/create-s3-shortcut'],
  ['Microsoft Learn – Create an ADLS Gen2 shortcut',MF+'onelake/create-adls-shortcut'],
  ['Microsoft Learn – OneLake shortcut caching',MF+'onelake/onelake-shortcuts#caching']]}
];

const PRACTICE=[
 ['Microsoft Fabric free trial',MF+'fundamentals/fabric-trial'],
 ['Microsoft Learn – Get started with Microsoft Fabric (free path)','https://learn.microsoft.com/en-us/training/paths/get-started-fabric/'],
 ['DP-700 study guide (Fabric data engineer)','https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-700'],
 ['DP-600 study guide (Fabric analytics engineer)','https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/dp-600'],
 ['Fabric samples (GitHub)','https://github.com/microsoft/fabric-samples'],
 ['Fabric community forums','https://community.fabric.microsoft.com/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free Microsoft Learn docs linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- ONELAKE ---------- */
Q('ol',1,"What is OneLake?",null,
 ["A single, unified, logical data lake for the whole organisation (one per tenant) that is automatically available with Fabric – often called the OneDrive for data","A separate storage account that each workspace must create","A Power BI visual","A tool for copying data to Azure SQL"],
 "All Fabric experiences store their data in OneLake, so there is \"one copy\" of the data for many engines.");
Q('ol',1,"In which format are tables stored in OneLake by default across Fabric engines?",null,
 ["Delta Parquet","CSV","Avro","JSON lines"],
 "A shared open table format lets Spark, SQL and Power BI use the same files without conversion.");
Q('ol',2,"How can existing tools that understand Azure Data Lake Storage Gen2 access OneLake?",null,
 ["OneLake exposes ADLS Gen2-compatible APIs and ABFS paths, with the endpoint `onelake.dfs.fabric.microsoft.com`","They cannot – OneLake is proprietary","Only through the Power BI service","Only with Azure Data Factory"],
 "Example path: `abfss://<workspace>@onelake.dfs.fabric.microsoft.com/<item>.Lakehouse/Files/...`.");
Q('ol',2,"What is the logical hierarchy in OneLake?",null,
 ["Tenant → workspaces → items (lakehouse, warehouse, …) → folders and files","Subscription → resource group → storage account","Server → database → table","Domain → cluster → bucket"],
 "A workspace behaves like a container, and workspace roles govern access to its items.");
Q('ol',2,"What is the OneLake file explorer?",null,
 ["A Windows app that shows OneLake items in File Explorer, similar to OneDrive, so you can browse and upload files","A Spark library","A SQL query tool","A pipeline activity"],
 "It syncs the workspace's items as folders. You can also use the browser UI or Azure Storage Explorer.");
Q('ol',3,"How are OneLake storage and Fabric compute billed?",null,
 ["Storage is billed separately by data volume, while compute draws on the capacity units (CU) of your Fabric capacity","Everything is included in the capacity price, including unlimited storage","Compute is billed per query, storage is free","Both are billed per user"],
 "Because engines share a capacity, one capacity can serve Spark, SQL, pipelines and Power BI workloads (with smoothing and bursting).");
Q('ol',2,"A user has the Viewer role on a workspace. What can they do with its lakehouse data?",null,
 ["Read it, but not change it – the Admin, Member and Contributor roles can write","Read and write everything","Delete the workspace","Nothing at all"],
 "Roles: Admin > Member > Contributor > Viewer. Finer-grained access can be set on items and, with OneLake security, on folders and tables.");

/* ---------- LAKEHOUSE ---------- */
Q('lh',1,"What does creating a lakehouse in Fabric give you?",null,
 ["A Files area, a managed Tables area (Delta), and an automatically created SQL analytics endpoint","Only a folder of files","A Power BI report","A virtual machine"],
 "It unifies data-lake flexibility with SQL access over the same data.");
Q('lh',2,"What is the difference between Tables and Files in a lakehouse?",null,
 ["Tables holds managed Delta tables discoverable by all engines; Files can hold any raw or unmanaged files","Tables holds images; Files holds SQL","They are identical","Files is read-only; Tables is read-write"],
 "Land raw data in Files, then load or transform it into Tables.");
Q('lh',2,"What is the lakehouse SQL analytics endpoint?",null,
 ["A read-only T-SQL endpoint over the lakehouse Delta tables (you can create views and security, but data changes go through Spark or pipelines)","A full read/write warehouse","A REST API for files","A Power BI gateway"],
 "If you need full T-SQL DML (INSERT, UPDATE, DELETE, stored procedures), use a Warehouse.");
Q('lh',2,"How can you turn a CSV file in the lakehouse Files area into a Delta table without writing code?",null,
 ["Use the \"Load to Tables\" option on the file or folder","Rename the file to .delta","Copy it to Power BI","Mount it as a drive"],
 "Pipelines (Copy activity), Dataflows Gen2 and notebooks can do it as well.");
Q('lh',3,"What is V-Order?",null,
 ["A write-time optimisation of Parquet files (special sorting, row-group layout and compression) that speeds up reads by Power BI, SQL and Spark","A query hint","A Power BI visual order","A column-store index type"],
 "It is applied by default to some engines; check the docs for the current defaults and the trade-off with write speed.");
Q('lh',2,"A notebook has a default lakehouse attached. What does that allow?",null,
 ["Using relative paths such as `Files/raw/x.csv` and short table names like `spark.read.table('sales')`","Nothing special","Automatic table optimisation only","Running without a Spark pool"],
 "Without a default lakehouse you need full ABFS paths or must attach one.");
Q('lh',2,"Which maintenance operations keep lakehouse Delta tables healthy?",null,
 ["OPTIMIZE (compact small files) and VACUUM (remove unreferenced old files), run from the maintenance UI or Spark","DEFRAG and SHRINK","REBUILD INDEX only","ANALYZE and CLUSTER"],
 "Frequent small writes (streaming, small batches) create many small files that hurt read performance.");

/* ---------- WAREHOUSE ---------- */
Q('wh',1,"What is the Fabric Data Warehouse?",null,
 ["A lake-centric, fully T-SQL warehouse that stores data as Delta Parquet in OneLake and supports ACID transactions","A copy of Azure Synapse dedicated pools","A Power BI dataset","A NoSQL database"],
 "Compute is separated from storage, and there are no infrastructure choices to make.");
Q('wh',2,"You need INSERT/UPDATE/DELETE statements and stored procedures in T-SQL on your data. Which Fabric item should you use?",null,
 ["Warehouse","Lakehouse SQL analytics endpoint","Shortcut","Dataflow Gen2"],
 "The lakehouse SQL endpoint is read-only for tables; the Warehouse supports full T-SQL DML and DDL.");
Q('wh',2,"How can a query in a warehouse read a table from a lakehouse in the same workspace?",null,
 ["Cross-database query with three-part names, such as `SELECT * FROM MyLakehouse.dbo.sales`","It cannot – you must copy the table first","Through an ODBC link only","Through a Dataflow only"],
 "This lets you combine lakehouse and warehouse data without moving it.");
Q('wh',3,"How does the Fabric Warehouse support time travel?",null,
 ["With the `OPTION (FOR TIMESTAMP AS OF '<time>')` query hint, within the retention period (up to 30 days)","It does not support time travel","With `RESTORE DATABASE` only","With `SELECT ... AT(OFFSET => ...)`"],
 "You can also create zero-copy table clones, including as of a past point in time.");
Q('wh',2,"Compared with Synapse dedicated SQL pools, what do you NOT need to choose in the Fabric Warehouse?",null,
 ["Table distribution keys and compute scaling settings – the service manages them","The table name","The column data types","The schema"],
 "Fabric handles distribution, statistics and scaling automatically.");
Q('wh',2,"Which T-SQL statement loads files from storage into a warehouse table?",null,
 ["`COPY INTO`","`BULK LOAD`","`LOAD DATA`","`IMPORT TABLE`"],
 "Pipelines' Copy activity and Dataflows Gen2 are no-code alternatives.");
Q('wh',2,"Which security features are available in the Warehouse through T-SQL?",null,
 ["Column-level security, row-level security and dynamic data masking","Only workspace roles","Only Power BI RLS","None"],
 "Combine them with workspace roles and item permissions.");

/* ---------- DATA FACTORY ---------- */
Q('df',1,"What is Data Factory in Fabric used for?",null,
 ["Data integration: moving and transforming data with pipelines and Dataflows Gen2, using hundreds of connectors","Only creating dashboards","Training ML models","Managing Active Directory"],
 "It is the ETL/ELT experience of Fabric.");
Q('df',2,"What is a Dataflow Gen2?",null,
 ["A low-code Power Query (M) transformation that can write its output to destinations such as a lakehouse or warehouse","A Spark notebook","A type of capacity","A pipeline trigger"],
 "Pipelines orchestrate and copy; dataflows shape the data with the Power Query editor.");
Q('df',2,"Which Data Factory item is best for copying very large volumes between stores with little or no transformation?",null,
 ["A pipeline with a Copy activity","A Dataflow Gen2 with many steps","A Power BI report","A semantic model"],
 "Copy activity is optimised for high-throughput data movement.");
Q('df',3,"Which statement about Fabric Data Factory versus Azure Data Factory is correct?",null,
 ["Fabric pipelines use the capacity's compute and the on-premises data gateway instead of ADF's integration runtimes, and use Dataflows Gen2 instead of mapping data flows","They are identical products","Fabric pipelines need an Azure Integration Runtime that you create","Fabric has no pipelines"],
 "Concepts are similar, but some features differ. Check the comparison page before migrating.");
Q('df',2,"What is Mirroring in Fabric?",null,
 ["A near real-time, low-cost replication of an operational database (for example Azure SQL, Cosmos DB or Snowflake) into OneLake as Delta tables, without building ETL","A backup to another region","A copy of a workspace","A feature that mirrors Power BI reports"],
 "The mirrored data can be queried with the SQL endpoint, Spark and Power BI.");
Q('df',2,"Which gateway lets a Fabric pipeline or dataflow reach an on-premises SQL Server?",null,
 ["The on-premises data gateway","An Azure Integration Runtime","A VPN client on your laptop","OneLake file explorer"],
 "A virtual network data gateway is used for sources inside private networks in Azure.");
Q('df',2,"How can you run a pipeline automatically every night?",null,
 ["Add a schedule to the pipeline","It must be started manually","Enable mirroring","Use a shortcut"],
 "Event-based triggers (for example on a storage event) are also available.");

/* ---------- SPARK ---------- */
Q('sp',1,"What are Fabric Spark starter pools?",null,
 ["Pre-provisioned, always-ready Spark clusters that let sessions start in seconds","A SQL warehouse size","A type of lakehouse","A paid add-on for Power BI"],
 "Custom pools let you set node size and autoscale limits, with slower session startup than starter pools.");
Q('sp',2,"What is a Spark job definition?",null,
 ["A way to run a Spark application from a main definition file (py/jar) with arguments, schedule it, and configure retries","An interactive notebook","A table format","A report"],
 "Use it for production batch jobs; notebooks are better for exploration.");
Q('sp',2,"What does a Fabric Environment let you manage?",null,
 ["Libraries, Spark properties and compute settings that can be attached to notebooks and jobs for consistent runtimes","The Power BI theme","Workspace billing","Network security groups"],
 "Attach an environment at workspace or item level, so everyone uses the same runtime and packages.");
Q('sp',3,"What does high concurrency mode do?",null,
 ["Multiple notebooks share one Spark session, avoiding repeated startup and using capacity more efficiently","It adds more nodes automatically","It makes SQL faster","It disables Delta"],
 "Sessions can be shared only among items with the same user, workspace, default lakehouse and compute configuration.");
Q('sp',1,"Which PySpark code writes a DataFrame as a managed Delta table in the attached lakehouse?",null,
 ["`df.write.format('delta').mode('overwrite').saveAsTable('sales')`","`df.write.csv('sales')`","`df.toPowerBI('sales')`","`df.save('sales.xlsx')`"],
 "Tables created this way appear under Tables and in the SQL analytics endpoint.");
Q('sp',2,"Which library offers helpers to run other notebooks, work with files and get secrets in Fabric notebooks?",null,
 ["NotebookUtils (`notebookutils`, formerly `mssparkutils`)","dbutils","pyutils","fabricfs"],
 "For example `notebookutils.notebook.run('NB_Clean', 90)` and `notebookutils.fs.ls('Files/')`.");
Q('sp',3,"How do Fabric capacity units relate to Spark compute?",null,
 ["1 capacity unit gives 2 Spark vCores (with burst capacity allowing more at peak), so a bigger F SKU supports more or larger Spark sessions","Spark is billed per notebook run, not capacity","Spark does not use the capacity","1 capacity unit equals 1 node"],
 "Spark jobs compete with other workloads on the same capacity. Throttling can occur if the capacity is overused.");

/* ---------- POWER BI ---------- */
Q('pb',1,"Which language is used to write measures in a Power BI semantic model?",null,
 ["DAX","M","KQL","T-SQL"],
 "M (Power Query) is for data shaping; DAX is for calculations and measures.");
Q('pb',2,"What is Direct Lake mode?",null,
 ["A semantic model storage mode that reads Delta/Parquet files in OneLake directly into memory, giving Import-like speed without copying data or using DirectQuery","A mode that queries the source database live for every visual","A mode that needs a nightly full import","A mode only for Excel"],
 "A refresh only \"frames\" the model to the latest Delta version, which is fast.");
Q('pb',2,"Which storage modes can a Power BI semantic model use?",null,
 ["Import, DirectQuery, Dual and Direct Lake","Only Import","Only DirectQuery and Dual","Spark and SQL"],
 "Choose based on data size, freshness and where the data lives.");
Q('pb',3,"When can a Direct Lake model fall back to DirectQuery?",null,
 ["When limits are exceeded or features are unsupported (for example reading views via the SQL endpoint, or some security defined at the SQL endpoint), depending on the fallback setting","Never","Always, for every query","Only when the user is an admin"],
 "Performance drops on fallback, so monitor it and design tables and security accordingly.");
Q('pb',2,"How do you implement row-level security in a semantic model?",null,
 ["Define roles with DAX filter expressions on tables and assign users or groups to the roles","Use a different workspace for each user","Share the file by email","Remove the columns from the report"],
 "Test it with 'View as role' in Power BI Desktop or the service.");
Q('pb',2,"What are Fabric deployment pipelines for?",null,
 ["Promoting content through stages such as Development → Test → Production","Moving data from source to lakehouse","Scheduling Spark jobs","Running DAX queries"],
 "Do not confuse them with Data Factory pipelines, which move and orchestrate data.");
Q('pb',2,"Why model a star schema for a Power BI semantic model?",null,
 ["It gives simpler DAX, better compression and faster, unambiguous filtering across fact and dimension tables","Power BI only supports star schemas","It removes the need for relationships","It makes the report look better"],
 "Prefer narrow fact tables, separate dimension tables and one-to-many relationships.");

/* ---------- PIPELINES ---------- */
Q('pl',1,"What is a Fabric data pipeline?",null,
 ["A logical grouping of activities that together perform a data integration task, orchestrated with dependencies","A Spark cluster","A Power BI report","A type of shortcut"],
 "Activities include Copy, Notebook, Dataflow, Stored procedure, Lookup, ForEach, If Condition and more.");
Q('pl',2,"Which dependency conditions can link activities?",null,
 ["On success, On fail, On completion and On skip","Always, Never","Yes, No","Start, Stop"],
 "Use On fail for error handling paths such as sending a notification.");
Q('pl',2,"What does `@activity('Lookup1').output.firstRow.maxDate` refer to?",null,
 ["A value returned by the first row of the Lookup activity named Lookup1, used as dynamic content in a later activity","A pipeline parameter","A system variable","A table in the warehouse"],
 "Pipeline parameters are referenced as `@pipeline().parameters.name`.");
Q('pl',2,"What does the ForEach activity do?",null,
 ["Iterates over a collection (for example a list of tables returned by Lookup) and runs inner activities for each item, optionally in parallel","Copies data row by row","Waits for a file","Loops forever"],
 "Set the batch count to control parallelism.");
Q('pl',2,"Which settings does each activity expose to handle transient failures?",null,
 ["Retry count, retry interval and timeout","Only a timeout","Only a retry count","None – use a separate pipeline"],
 "Combine retries with On fail paths for notifications.");
Q('pl',2,"How can one pipeline reuse the logic of another?",null,
 ["Call it with an Invoke pipeline activity, passing parameters","Copy-paste the JSON only","Export it as a Spark job","It is not possible"],
 "Parameterised child pipelines make orchestration modular.");
Q('pl',2,"Where can you check the status and duration of pipeline runs, and re-run one from a failed activity?",null,
 ["The Monitor hub (monitoring) in Fabric","The OneLake file explorer","The Power BI admin portal only","The Windows event log"],
 "You can drill into the activity runs and see inputs, outputs and error messages.");

/* ---------- SHORTCUTS ---------- */
Q('sc',1,"What is a OneLake shortcut?",null,
 ["An object in OneLake that points to data stored elsewhere (another lakehouse or warehouse, ADLS Gen2, Amazon S3, Google Cloud Storage and so on), so you can use it without copying it","A keyboard shortcut","A compressed copy of a table","A scheduled data copy job"],
 "It appears like a folder, and Spark, SQL endpoint and Power BI can read through it.");
Q('sc',2,"What happens to the target data when you delete a shortcut itself?",null,
 ["Only the shortcut (the pointer) is removed; the target data is untouched","The target data is deleted","The workspace is deleted","The data is moved to the recycle bin of the target"],
 "Be careful, however: deleting files or folders THROUGH a shortcut path can delete them in the target.");
Q('sc',2,"Why use shortcuts instead of copying data between workspaces?",null,
 ["To avoid duplicates and stale copies and reuse data in place across teams or clouds, while keeping a single source of truth","To make queries slower","To encrypt the data","To change the data format"],
 "They support data-mesh style sharing between domains.");
Q('sc',3,"To appear as a table in a lakehouse's Tables area, what should a shortcut point to?",null,
 ["A folder that contains a Delta table (Parquet files plus a `_delta_log`)","Any CSV file","A zip file","A Power BI report"],
 "Other formats can be shortcut under Files and then converted.");
Q('sc',2,"How can Fabric read from an Amazon S3 bucket without copying the data?",null,
 ["Create an S3 shortcut using a connection with the required credentials","Use the OneLake file explorer only","Mirror the bucket","Create a semantic model on the bucket"],
 "Also supported: ADLS Gen2, Google Cloud Storage, S3-compatible storage and Dataverse.");
Q('sc',3,"Which credentials does a shortcut to an external store like ADLS Gen2 or S3 use for access?",null,
 ["The connection credentials configured when the shortcut was created (so users need Fabric permissions, not direct storage access)","Each reader's own Azure storage permissions only","No credentials – the data is public","The workspace's capacity key"],
 "That delegation simplifies access, but it means the shortcut creator controls what is exposed. Shortcuts between OneLake items follow Fabric permissions.");
Q('sc',3,"What does shortcut caching help with?",null,
 ["Reducing egress costs and latency when reading frequently used data from external clouds such as S3 or GCS, by caching files in OneLake","Encrypting the shortcut","Creating a copy of the Delta log","Automatic Delta optimisation"],
 "Cached files are refreshed or evicted after a configurable retention period.");

/* ---------- MORE QUESTIONS ---------- */
Q('ol',1,"How many OneLake instances does a Fabric tenant have?",null,
 ["One, shared across all workspaces","One per user","One per report","One per pipeline"],
 "OneLake is often described as the OneDrive for data.");
Q('ol',2,"Which Fabric concept organises OneLake data and controls access at a top level?",null,
 ["Workspaces","Spark pools","Measures","Gateways"],
 "Each workspace contains items such as lakehouses and warehouses.");
Q('ol',3,"What are Fabric domains used for?",null,
 ["Grouping workspaces by business area to support governance and data mesh","Registering website names","Replacing capacities","Compressing tables"],
 "Domain admins can manage settings for their area.");
Q('lh',1,"Which engine do you typically use in a notebook to transform lakehouse data?",null,
 ["Apache Spark","SQL Server Agent","Excel macros","Power Query only"],
 "Notebooks support PySpark, Spark SQL, Scala and R.");
Q('lh',2,"Can you INSERT data through a lakehouse's SQL analytics endpoint?",null,
 ["No, it is read-only for table data","Yes, exactly like a warehouse","Yes, but only into empty tables","Only from Excel"],
 "Write with Spark or pipelines; use a Warehouse for T-SQL DML.");
Q('lh',3,"What does `VACUUM` affect in a lakehouse Delta table?",null,
 ["It removes old unreferenced files, which limits how far back time travel can go","It adds V-Order","It creates a shortcut","It changes column types"],
 "The default retention protects seven days of history.");
Q('wh',1,"Which language is primarily used with the Fabric Warehouse?",null,
 ["T-SQL","DAX","M","KQL"],
 "DAX belongs to semantic models, M to Power Query, KQL to real-time analytics.");
Q('wh',2,"What does `CREATE TABLE AS SELECT` do?",null,
 ["Creates a new table populated from a query result","Creates an empty view","Copies only permissions","Deletes the source table"],
 "CTAS is an efficient way to build transformed tables.");
Q('wh',3,"What does a zero-copy table clone in the Warehouse duplicate?",null,
 ["Only metadata; it references the same underlying data files","All the Parquet files","Only the first 100 rows","The whole capacity"],
 "Storage grows only as the clone and source diverge.");
Q('df',1,"Which experience offers a low-code Power Query interface for transformations?",null,
 ["Dataflow Gen2","Spark job definition","Eventstream only","Deployment pipeline"],
 "It can write output to destinations such as a lakehouse or warehouse.");
Q('df',2,"What is a data destination in Dataflow Gen2?",null,
 ["Where the transformed output is written, such as a lakehouse table","The person who receives an email","The Git branch","The report theme"],
 "You choose the destination and update method per query.");
Q('df',3,"What is incremental refresh or load useful for?",null,
 ["Loading only new or changed data instead of the whole source","Refreshing the browser","Removing all history","Rebuilding the tenant"],
 "It reduces capacity consumption and run time.");
Q('sp',1,"Which PySpark call reads a lakehouse table called `sales`?",null,
 ["`spark.read.table('sales')`","`spark.open('sales.xlsx')`","`pandas.sql('sales')`","`dbutils.table('sales')`"],
 "`spark.sql('SELECT * FROM sales')` works too.");
Q('sp',2,"What does Fabric's Native Execution Engine aim to do?",null,
 ["Speed up Spark workloads with vectorised native execution","Replace Power BI visuals","Translate DAX to M","Manage user licences"],
 "It accelerates supported operators over Delta and Parquet.");
Q('sp',3,"How can a parameter be passed from a pipeline into a notebook?",null,
 ["Set base parameters on the notebook activity that override values in the notebook's parameters cell","Edit the notebook before each run","Put it in the workspace name","Parameters are not supported"],
 "Mark a cell as the parameters cell.");
Q('pb',1,"What is a semantic model?",null,
 ["The tables, relationships and measures that reports query","A Spark cluster","A storage account","A data gateway"],
 "It was formerly called a dataset in Power BI.");
Q('pb',2,"What does the DAX function `CALCULATE` do?",null,
 ["Evaluates an expression in a modified filter context","Creates a new table in OneLake","Runs a Python script","Sends an email alert"],
 "It is the key function for filtering measures.");
Q('pb',3,"What is the difference between a calculated column and a measure?",null,
 ["A column is computed per row and stored; a measure is computed at query time in the filter context","They are identical","A measure is stored per row","A column only works in Spark"],
 "Prefer measures for aggregations.");
Q('pl',1,"Which activity copies data from a source to a destination?",null,
 ["Copy data","Set variable","Wait","Fail"],
 "It supports many connectors.");
Q('pl',2,"Which activity runs different steps depending on a true/false expression?",null,
 ["If Condition","ForEach","Lookup","Until"],
 "`Switch` handles more than two cases.");
Q('pl',3,"What is a metadata-driven pipeline?",null,
 ["One generic pipeline that loops over a control table describing what to load","A pipeline with no activities","A report about pipelines","A pipeline that stores only tags"],
 "Typically Lookup → ForEach → Copy with parameters.");
Q('sc',1,"Which locations can a OneLake shortcut point to?",null,
 ["Other OneLake locations and external stores such as ADLS Gen2 or Amazon S3","Only Excel workbooks","Only SQL stored procedures","Only the local disk of your PC"],
 "Shortcuts virtualise data across workspaces and clouds.");
Q('sc',2,"If the source data behind a shortcut changes, what do readers see?",null,
 ["The current data","The data as it was when the shortcut was made","Nothing until recreated","An automatic backup"],
 "A shortcut is a live reference.");
Q('sc',3,"What happens if the target of a shortcut is moved or deleted?",null,
 ["The shortcut breaks and reads fail","OneLake restores it automatically","The shortcut becomes a full copy","The workspace is deleted"],
 "Manage dependencies before moving source data.");

const CFG={
 key:'fabricquiz.v1',hue:168,icon:'🕸️',
 title:`Microsoft Fabric Knowledge Test &amp; Rating`,
 copy:`Microsoft Fabric knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or aim at the DP-600 / DP-700 certification level.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (Microsoft Learn documentation for Microsoft Fabric and Power BI, free Learn training paths…).`,
 note:`The official name is <b>Microsoft Fabric</b>, although it is sometimes called "Azure Fabric". Fabric changes monthly (new features, preview to GA, renamed items), so check Microsoft Learn if something differs. For hands-on practice, use the free Fabric trial and the free Microsoft Learn training path.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('sp',1,"Complete the code to load a CSV file with a header row into a managed Delta table.",
`df = spark.read.option("header", ___).csv("Files/raw/sales.csv")
df.write.format("___").mode("overwrite").saveAsTable("sales")`,
 [['True','"true"',"'true'"],['delta']],"Without the header option the column names are read as data."),
 BLANK('pb',2,"Complete these two DAX measures.",
`Total Sales = ___(Sales[amount])
Toronto Sales = ___([Total Sales], Store[city] = "Toronto")`,
 [['SUM'],['CALCULATE']],"`CALCULATE` evaluates a measure under a changed filter context.",true),
 ORDER('pl',2,"Arrange the steps of a metadata-driven ingestion pipeline.",
 ["Lookup: read the control table of sources","ForEach: loop over every source row","    Copy data: load that source into Bronze","    Notebook: record the load status for that source","Notebook: transform Bronze to Silver once the loop succeeds"],
 "One generic loop replaces a separate pipeline per source."),
 SQLQ('wh',2,"Return `month` (YYYY-MM) and `revenue` for paid orders, ordered by month. Use `substr(order_date,1,7)` for the month.",
 `SELECT substr(order_date, 1, 7) AS month, SUM(amount) AS revenue
FROM orders
WHERE status = 'paid'
GROUP BY substr(order_date, 1, 7)
ORDER BY month`,
 "In the Fabric Warehouse you would use T-SQL date functions; the grouping idea is the same.","Group by the same expression you select.",true)
];

registerSubject({id:'fabric',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
