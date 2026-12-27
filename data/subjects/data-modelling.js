/* Data Modelling: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (9 topics, exactly as listed)
   ============================================================ */
const KB='https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/';
const TOPICS=[
 {id:'ss',name:'Star Schema',res:[
  ['Wikipedia – Star schema','https://en.wikipedia.org/wiki/Star_schema'],
  ['Microsoft Learn – Understand star schema and its importance','https://learn.microsoft.com/en-us/power-bi/guidance/star-schema'],
  ['Kimball Group – Dimensional modeling techniques',KB]]},
 {id:'sf',name:'Snowflake Schema',res:[
  ['Wikipedia – Snowflake schema','https://en.wikipedia.org/wiki/Snowflake_schema'],
  ['Kimball Group – Dimensional modeling techniques (snowflaking, outriggers)',KB],
  ['Microsoft Learn – Star schema guidance','https://learn.microsoft.com/en-us/power-bi/guidance/star-schema']]},
 {id:'ft',name:'Fact Tables',res:[
  ['Wikipedia – Fact table','https://en.wikipedia.org/wiki/Fact_table'],
  ['Kimball Group – Fact table techniques',KB],
  ['Wikipedia – Dimensional modeling','https://en.wikipedia.org/wiki/Dimensional_modeling']]},
 {id:'dt',name:'Dimension Tables',res:[
  ['Wikipedia – Dimension (data warehouse)','https://en.wikipedia.org/wiki/Dimension_(data_warehouse)'],
  ['Kimball Group – Dimension table techniques',KB],
  ['Wikipedia – Surrogate key','https://en.wikipedia.org/wiki/Surrogate_key']]},
 {id:'scd1',name:'SCD Type 1',res:[
  ['Wikipedia – Slowly changing dimension','https://en.wikipedia.org/wiki/Slowly_changing_dimension'],
  ['Kimball Group – Slowly changing dimension techniques',KB],
  ['Microsoft Learn – Star schema guidance (dimension updates)','https://learn.microsoft.com/en-us/power-bi/guidance/star-schema']]},
 {id:'scd2',name:'SCD Type 2',res:[
  ['Wikipedia – Slowly changing dimension (Type 2)','https://en.wikipedia.org/wiki/Slowly_changing_dimension#Type_2:_add_new_row'],
  ['Kimball Group – Slowly changing dimension techniques',KB],
  ['dbt docs – Snapshots (SCD Type 2 in practice)','https://docs.getdbt.com/docs/build/snapshots']]},
 {id:'dv',name:'Data Vault Basics',res:[
  ['Wikipedia – Data vault modeling','https://en.wikipedia.org/wiki/Data_vault_modeling'],
  ['Data Vault Alliance','https://datavaultalliance.com/'],
  ['Microsoft Learn – Data modeling approaches (Data Vault overview)','https://learn.microsoft.com/en-us/fabric/data-warehouse/data-modeling-defining-relationships']]},
 {id:'km',name:'Kimball Modeling',res:[
  ['Kimball Group – Dimensional modeling techniques',KB],
  ['Wikipedia – Dimensional modeling','https://en.wikipedia.org/wiki/Dimensional_modeling'],
  ['Wikipedia – Data warehouse (Kimball vs Inmon)','https://en.wikipedia.org/wiki/Data_warehouse']]},
 {id:'ma',name:'Medallion Architecture',res:[
  ['Databricks docs – Medallion architecture','https://docs.databricks.com/en/lakehouse/medallion.html'],
  ['Databricks – Medallion architecture glossary','https://www.databricks.com/glossary/medallion-architecture'],
  ['Microsoft Learn – Medallion lakehouse architecture in Fabric','https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture']]}
];

const PRACTICE=[
 ['dbdiagram.io (free ER diagram tool)','https://dbdiagram.io/'],
 ['Mermaid live editor (free diagrams)','https://mermaid.live/'],
 ['AdventureWorks DW sample (Microsoft)','https://learn.microsoft.com/en-us/sql/samples/adventureworks-install-configure'],
 ['Jaffle Shop dbt project (GitHub)','https://github.com/dbt-labs/jaffle-shop'],
 ['DuckDB (free local SQL engine)','https://duckdb.org/'],
 ['dbt – How we structure our projects','https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free sources linked above.
   Data modelling has several valid conventions; these follow the Kimball / Data Vault / Medallion mainstream.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- STAR SCHEMA ---------- */
Q('ss',1,"What does a star schema look like?",null,
 ["A central fact table joined directly to several denormalised dimension tables","A set of fully normalised tables in third normal form","A single wide table with no keys","A chain of dimensions that each point to another dimension"],
 "The diagram resembles a star: the fact table is the centre and each dimension is a point.");
Q('ss',2,"What is the typical shape of a query against a star schema?",null,
 ["Join the fact table to the dimensions it needs, filter and group by dimension attributes, and aggregate the fact measures","Join dimensions to each other, then to the fact table last","Scan only the dimension tables","Update the fact table row by row"],
 "That predictable pattern lets BI tools and optimisers (for example star-join optimisations) work very efficiently.");
Q('ss',2,"Where is the product category stored in a pure star schema?",null,
 ["As a column in the denormalised product dimension","In a separate category table linked to the product dimension","In the fact table","In a separate database"],
 "Denormalising hierarchies into one dimension keeps queries to a single join per dimension.");
Q('ss',2,"What is a main trade-off of a star schema compared with a 3NF model?",null,
 ["Some redundancy in dimension data, in exchange for simpler and faster analytical queries","It cannot store history","It needs more joins","It cannot be used for aggregation"],
 "3NF suits transaction processing (OLTP); star schemas are tuned for reading and aggregating (OLAP).");
Q('ss',2,"Which keys link a fact table to its dimensions in a well-designed star schema?",null,
 ["Foreign keys to the dimensions' surrogate keys","Free-text names of the dimension members","Timestamps only","There is no key – rows are matched by position"],
 "Integer surrogate keys are compact and handle changing business keys and SCD2 history.");
Q('ss',3,"Why is a date dimension usually a pre-populated calendar table rather than computed on the fly in each query?",null,
 ["It stores attributes such as fiscal period, weekday name and holiday flags once, so every report uses the same definitions and filtering is easy","Date functions do not exist in SQL","Facts cannot contain dates","It reduces the size of the fact table to zero"],
 "A calendar dimension is shared (conformed) across all fact tables and is typically generated once for many years.");

/* ---------- SNOWFLAKE SCHEMA ---------- */
Q('sf',1,"What defines a snowflake schema?",null,
 ["Dimensions are normalised into multiple related tables (for example product → category → department)","The fact table is removed","All tables are denormalised into one","It is a schema used only in the Snowflake database product"],
 "The branching normalised dimensions resemble a snowflake.");
Q('sf',2,"What is the main trade-off of snowflaking compared with a star schema?",null,
 ["Less redundancy and storage, but more joins, more complex queries and often slower performance","More redundancy and fewer joins","It cannot be queried with SQL","It cannot support aggregation"],
 "Storage is cheap today, so analytic models usually favour the simpler star.");
Q('sf',2,"A fact table joins to product, which links to category, which links to department. How many joins are needed to report revenue by department in a snowflake schema?",null,
 ["3 (fact → product → category → department)","1","2","4"],
 "In a star schema the department would be a column of the product dimension, needing 1 join.");
Q('sf',1,"Is the \"snowflake schema\" modelling term related to the Snowflake cloud data platform?",null,
 ["No – it is just a coincidence of names; you can build star or snowflake schemas on any platform, including Snowflake","Yes – you must use a snowflake schema on Snowflake","Yes – Snowflake only supports snowflake schemas","Snowflake forbids star schemas"],
 "Snowflake (the product) handles star schemas very well.");
Q('sf',2,"What does Kimball generally recommend about snowflaking?",null,
 ["Avoid it in most cases and keep dimensions denormalised for simplicity and performance","Always snowflake every dimension","Snowflake only the fact table","Never use dimensions"],
 "Occasional snowflaking can be justified, for example for very large dimensions with a shared sub-dimension.");
Q('sf',3,"What is an outrigger dimension?",null,
 ["A dimension referenced by another dimension, for example a geography table used by the customer dimension","A dimension that holds the measures","A fact table with no keys","A temporary staging table"],
 "Overusing outriggers turns a star into a snowflake and complicates queries.");

/* ---------- FACT TABLES ---------- */
Q('ft',1,"What does a fact table store?",null,
 ["Numeric measurements of a business process (such as sales amount or quantity) plus foreign keys to dimensions","Descriptive attributes such as customer name","Only surrogate keys","Table metadata and lineage"],
 "Facts are usually the biggest tables in the warehouse.");
Q('ft',2,"What is the grain of a fact table?",null,
 ["The level of detail represented by one row (for example one order line), declared before choosing dimensions and facts","The number of columns","The total size on disk","The partitioning scheme"],
 "Every measure and dimension in the table must be true to the declared grain. Mixing grains causes wrong totals.");
Q('ft',2,"What kind of measure is an account balance?",null,
 ["Semi-additive – they can be summed across accounts but not across time","Fully additive","Non-additive","Factless"],
 "Across time use the last value, average or similar. Ratios such as margin % are non-additive: store the numerator and denominator and compute the ratio after summing.");
Q('ft',3,"Which fact table type records the progress of a process with several milestone dates (ordered, shipped, delivered) and updates the same row as it advances?",null,
 ["Accumulating snapshot","Transaction fact table","Periodic snapshot","Factless fact table"],
 "A transaction fact has one row per event, a periodic snapshot has one row per period (for example a daily balance), and an accumulating snapshot has one row per process instance.");
Q('ft',3,"What is a factless fact table?",null,
 ["A fact table with no numeric measures that records the occurrence of events or coverage, such as student class attendance","A table with no foreign keys","A table whose rows have been deleted","A dimension with surrogate keys"],
 "You analyse it by counting rows.");
Q('ft',2,"What is a degenerate dimension?",null,
 ["A dimension attribute, like an order or invoice number, stored directly in the fact table because it has no other attributes","A dimension with NULL keys","A dimension that has been snowflaked","A deleted dimension"],
 "It is useful for grouping line items into their parent transaction.");

/* ---------- DIMENSION TABLES ---------- */
Q('dt',1,"What do dimension tables contain?",null,
 ["Descriptive context (who, what, where, when, why) used to filter, group and label facts","Numeric measures","Transaction logs","Only primary keys"],
 "Typical dimensions: customer, product, store, date.");
Q('dt',2,"Why use a surrogate key as the dimension's primary key instead of the source system's business key?",null,
 ["It is stable and meaningless, so it supports multiple history versions (SCD2), merging of sources and changes to business keys, and it joins fast","Business keys cannot be stored","Surrogate keys make rows unique across all warehouses forever","It removes the need for foreign keys"],
 "The business key is still kept as an attribute, for lookups during loading.");
Q('dt',2,"What is a conformed dimension?",null,
 ["A dimension with the same keys, attributes and meaning shared across multiple fact tables or data marts","A dimension that has been deleted","A dimension with no history","A dimension stored in a different format"],
 "Conformed dimensions are what make cross-process analysis (drill-across) possible.");
Q('dt',3,"What is a junk dimension?",null,
 ["A dimension that combines several low-cardinality flags and indicators into one table so the fact table does not need many small flag columns","A dimension full of bad data","A dimension kept only for archiving","A dimension with a random key"],
 "Example: payment type, gift-wrap flag and order channel combined into one 'order profile' dimension.");
Q('dt',2,"A fact table has `order_date` and `ship_date`, both pointing to the same calendar table. What is this called?",null,
 ["Role-playing dimension","Junk dimension","Degenerate dimension","Mini-dimension"],
 "The one physical dimension plays several roles, usually exposed as separate views or aliases.");
Q('dt',2,"Why do dimension tables often include an 'Unknown' row (for example with key -1)?",null,
 ["So facts with missing or not-yet-loaded dimension members still have a valid foreign key and are not dropped by inner joins","To store backups","To speed up the load","To hold the table's metadata"],
 "Avoid NULL foreign keys in facts. A later-arriving dimension member can be loaded as an 'inferred' row and filled in afterwards.");

/* ---------- SCD TYPE 1 ---------- */
Q('scd1',1,"What does SCD Type 1 do when a dimension attribute changes?",null,
 ["Overwrites the old value with the new one, keeping no history","Adds a new row for the change","Adds a new column holding the previous value","Deletes the dimension row"],
 "Simple to build and maintain, but past facts appear under the new value.");
Q('scd1',2,"When is Type 1 an appropriate choice?",null,
 ["Correcting errors (for example a misspelt name) or attributes for which history has no business value","Tracking a customer's address history for regulatory reports","Tracking a salesperson's territory over time for commissions","Auditing every change of price"],
 "Choose the SCD type per attribute, based on whether the business needs the old value.");
Q('scd1',2,"A customer moves from Berlin to Paris and the city is handled as Type 1. What does last year's sales report show for that customer after the update?",null,
 ["Paris – history is restated under the new value","Berlin","Both cities","The report fails"],
 "That is why Type 1 is unsuitable when reports must be reproducible as they were.");
Q('scd1',2,"Which SQL pattern implements a Type 1 load?",null,
 ["An upsert (`MERGE` or UPDATE + INSERT) on the business key that overwrites changed columns","Insert-only append with a new key each time","Truncate the fact table","A CREATE INDEX statement"],
 "Update only when something actually changed, which avoids needless writes.");
Q('scd1',3,"What is a hidden consequence of Type 1 changes for pre-aggregated or snapshot tables built from the dimension?",null,
 ["They can become inconsistent with the detail data unless they are rebuilt after the overwrite","Nothing – they update themselves","They are deleted automatically","They gain history"],
 "If an aggregate was built with the old attribute value, its totals per attribute no longer match a fresh query on the detail.");
Q('scd1',2,"How can a load detect whether a Type 1 row really changed?",null,
 ["Compare a hash (or the individual columns) of the incoming tracked attributes with the stored ones","Compare row counts only","Compare the table's file sizes","Check the load timestamp only"],
 "A hash diff column keeps the comparison cheap, even with many attributes.");

/* ---------- SCD TYPE 2 ---------- */
Q('scd2',1,"What does SCD Type 2 do when a tracked attribute changes?",null,
 ["Keeps the old row and inserts a new row for the new version, preserving full history","Overwrites the value","Adds a column for the previous value only","Deletes the old row"],
 "Each version gets its own surrogate key.");
Q('scd2',2,"Which columns typically support Type 2 history?",null,
 ["A surrogate key, the business key, `valid_from`, `valid_to` and an `is_current` flag","Only a primary key","Only `created_by`","A foreign key to the fact table"],
 "dbt snapshots use `dbt_valid_from` and `dbt_valid_to`; the current row has `valid_to` NULL (or a far-future date).");
Q('scd2',2,"Why do old fact rows keep describing the customer as they were at the time?",null,
 ["Each fact row stores the surrogate key of the dimension version that was current when the fact happened","Facts store a copy of every dimension column","Dimensions are immutable files","The BI tool adds the history"],
 "Joining on the surrogate key therefore returns the attributes as they were at the transaction time.");
Q('scd2',2,"Which predicate returns the version of a dimension row that was valid on date `D`?",null,
 ["`D >= valid_from AND D < valid_to`","`valid_from = D`","`is_current = 1`","`valid_to < D`"],
 "The current row typically has an open-ended `valid_to` (NULL or 9999-12-31). Use a half-open interval so exactly one version matches.");
Q('scd2',3,"A Type 2 load detects a change for an existing customer. What is the correct sequence of steps?",null,
 ["Expire the current row (set `valid_to`, `is_current = false`) and insert a new row with a new surrogate key and `valid_from` = change date","Update the existing row in place","Insert the new row first and never touch the old one","Delete both rows and reload"],
 "A single MERGE statement, or two steps within one transaction, keeps the dimension consistent.");
Q('scd2',3,"A change arrives late with an effective date in the past (a back-dated change). What does a Type 2 load have to do?",null,
 ["Split the existing version's validity range, insert the new version for the right period, and possibly re-point facts that fall in it","Ignore it","Overwrite the current row only","Delete the dimension"],
 "Back-dated changes are the hardest SCD2 case. Many teams define a policy: reload from change history, or apply the change from today only.");

/* ---------- DATA VAULT ---------- */
Q('dv',1,"What are the three core entity types of a Data Vault?",null,
 ["Hubs, links and satellites","Facts, dimensions and bridges","Bronze, silver and gold","Tables, views and indexes"],
 "Hubs hold business keys, links hold relationships, satellites hold descriptive attributes and history.");
Q('dv',2,"What does a hub table contain?",null,
 ["The unique business key, a hash key, the load date and the record source","All customer attributes and history","Foreign keys to every fact","Aggregated measures"],
 "Hubs are deliberately thin. Attributes live in satellites.");
Q('dv',2,"Where is a customer's changing address stored in a Data Vault?",null,
 ["In a satellite attached to the customer hub, with a new row per change keyed by load date","In the hub, overwritten","In the link","In a fact table"],
 "Satellites are insert-only and keep the full history of descriptive changes.");
Q('dv',2,"What does a link represent?",null,
 ["A relationship or transaction between two or more hubs (for example customer–order), holding the hubs' hash keys","A surrogate key","A view","A security role"],
 "Links are many-to-many by design, which makes the model flexible when relationships change.");
Q('dv',2,"Why is a Data Vault often followed by a presentation layer of star schemas?",null,
 ["The vault is optimised for integration, history and auditability, not for easy BI queries – marts built as dimensional models serve analysts","Because star schemas are required by SQL","Because vaults cannot store data","Because stars are always smaller than vaults"],
 "Typical flow: staging → raw vault → business vault → information marts (stars).");
Q('dv',3,"What is the difference between the raw vault and the business vault?",null,
 ["The raw vault stores source data unchanged; the business vault adds derived data and business rules (for example computed satellites, PIT and bridge tables)","They are the same","The business vault is a backup of the raw vault","The raw vault holds only dimensions"],
 "Keeping the raw vault untouched preserves auditability, and rules can be changed without reloading sources.");

/* ---------- KIMBALL ---------- */
Q('km',1,"What is the Kimball approach to data warehousing?",null,
 ["Bottom-up: build business-process-focused dimensional marts (star schemas) integrated through conformed dimensions","Top-down: build a fully normalised enterprise warehouse first","Store only raw files","Avoid dimensional modelling"],
 "It is often called the \"bus architecture\".");
Q('km',2,"What are Kimball's four design steps, in order?",null,
 ["Choose the business process, declare the grain, identify the dimensions, identify the facts","Identify the facts, choose the indexes, declare the grain, build the cube","Create tables, load data, add keys, test","Choose the BI tool, build dashboards, load data, model"],
 "Declaring the grain before picking dimensions and facts is the critical rule.");
Q('km',2,"What is the enterprise data warehouse bus matrix?",null,
 ["A grid of business processes (rows) against conformed dimensions (columns) used to plan and integrate the marts","A hardware design","A list of SQL queries","An ETL scheduler"],
 "It shows which dimensions each process uses and helps prioritise the build.");
Q('km',2,"How does Kimball differ from Inmon?",null,
 ["Kimball builds dimensional marts bottom-up; Inmon first builds a normalised, integrated enterprise warehouse top-down and feeds marts from it","They are identical","Inmon is only for NoSQL","Kimball forbids history"],
 "Many real systems blend both.");
Q('km',3,"Why does Kimball advise storing facts at the most atomic grain possible?",null,
 ["Detail can always be rolled up to summaries, but summaries cannot be drilled down to detail","Atomic rows are smaller","It avoids needing dimensions","It eliminates ETL"],
 "Aggregates can be added as performance helpers, but the atomic fact is the foundation.");
Q('km',3,"What is drill-across?",null,
 ["Combining results from separate fact tables by querying each one and joining the results on shared conformed dimension attributes","Navigating from a summary down to detail within one fact table","Copying a dimension to another database","Partitioning a fact table"],
 "Never join two fact tables directly: it multiplies rows (a fan trap). Query each separately and merge on conformed attributes.");

/* ---------- MEDALLION ---------- */
Q('ma',1,"What are the layers of the medallion architecture?",null,
 ["Bronze (raw), Silver (cleansed and conformed), Gold (business-level, consumption-ready)","Hub, link, satellite","Fact, dimension, bridge","Source, target, mart"],
 "Quality and structure improve as data moves through the layers.");
Q('ma',2,"Where do Kimball-style star schemas (facts and dimensions) usually live in a medallion lakehouse?",null,
 ["In the Gold layer, built from cleansed Silver data","In Bronze, as raw files","Nowhere – lakehouses cannot hold them","In the cluster's local disk"],
 "Gold tables are modelled for consumption by BI and ML.");
Q('ma',3,"How can a Data Vault fit into a medallion architecture?",null,
 ["The raw and business vault typically sit in the Silver layer, feeding dimensional marts in Gold","The vault replaces Bronze","The vault is the Gold layer","They cannot be combined"],
 "Medallion describes layers of refinement; Data Vault describes a modelling pattern inside a layer.");
Q('ma',2,"Why is Bronze usually kept as an immutable, append-only copy of source data?",null,
 ["So you can reprocess history, fix downstream bugs and audit lineage without going back to the sources","Because Bronze is the fastest layer","Because Silver cannot read from it","To save compute"],
 "Add ingestion metadata (load time, source file) to support traceability.");
Q('ma',2,"Where are deduplication, type casting and validation against business rules usually applied?",null,
 ["When moving data from Bronze to Silver","Never – source data is always clean","Only in the BI tool","Only when moving to Bronze"],
 "Silver provides a trusted, enterprise-wide view that Gold models build on.");
Q('ma',2,"Which statement describes the relationship between medallion architecture and dimensional modelling?",null,
 ["Medallion defines layers of data refinement; Kimball/Data Vault define how to structure tables within the layers – they complement each other","Medallion replaces dimensional modelling","Dimensional modelling replaces Bronze","They are the same thing"],
 "A common design: Bronze raw → Silver conformed (SCD2 history, cleansed entities) → Gold stars and aggregates.");

/* ---------- MORE QUESTIONS ---------- */
Q('ss',1,"In a star schema, what sits at the centre of the star?",null,
 ["The fact table","A dimension table","A staging table","A lookup of users"],
 "Dimension tables surround it, each joined by a key.");
Q('ss',2,"Why are star schemas usually friendly to BI tools and analysts?",null,
 ["Few, predictable joins and business-readable attributes","They eliminate all redundancy","They need no keys","They store only JSON"],
 "Simplicity and consistent filter paths are the main benefits.");
Q('ss',3,"One business process has two facts at different grains: order lines and order headers. What is the sound design?",null,
 ["Separate fact tables, or allocate header amounts down to the line grain","Put both grains in one table and sum everything","Store header amounts repeated on every line","Drop the line detail"],
 "Mixing grains causes double counting.");
Q('sf',1,"What does normalising a dimension mean?",null,
 ["Splitting repeated attributes into separate related tables","Scaling numbers between 0 and 1","Removing all keys","Merging all facts"],
 "Snowflaking is normalising dimensions, for example product → category.");
Q('sf',2,"Which query cost does snowflaking tend to add?",null,
 ["Extra joins to reach higher-level attributes","Extra fact rows","Slower inserts into facts only","No cost at all"],
 "Analysts must traverse several tables to filter by a hierarchy level.");
Q('sf',3,"When can a snowflaked structure be a reasonable choice?",null,
 ["When a large sub-entity is maintained separately or shared, and views hide the extra joins","Whenever a column is a string","When there are no hierarchies","Only when the database lacks SQL"],
 "It remains an exception rather than the default in dimensional modelling.");
Q('ft',1,"Which of these is a typical fact table column?",null,
 ["`sales_amount`","`customer_name`","`product_colour`","`store_manager`"],
 "Facts are usually numeric measures plus foreign keys to dimensions.");
Q('ft',2,"Which measure is fully additive?",null,
 ["Quantity sold","Account balance","Unit price","Profit margin percentage"],
 "Fully additive measures can be summed across every dimension. Balances are semi-additive; ratios are non-additive.");
Q('ft',3,"How should a ratio such as margin percent be handled?",null,
 ["Store the numerator and denominator and compute the ratio after aggregating","Store the percentage and sum it","Store the percentage and always take MAX","Keep it in a dimension"],
 "Averaging pre-computed ratios gives wrong results when row weights differ.");
Q('dt',1,"Which of these is a typical dimension attribute?",null,
 ["Product category","Order total","Units shipped","Discount amount"],
 "Dimensions describe the who, what, where and when used for filtering and grouping.");
Q('dt',2,"What is a role-playing dimension?",null,
 ["One dimension used several times in a fact with different meanings, such as order date and ship date","A dimension about job roles","A dimension used only for security","A table that changes its schema daily"],
 "Views or aliases give each role clear column names.");
Q('dt',3,"What is a mini-dimension used for?",null,
 ["Splitting off rapidly changing attributes of a very large dimension","Holding a single row","Replacing fact tables","Storing only surrogate keys for dates"],
 "For example age band and income band split from a huge customer dimension.");
Q('scd1',1,"How does the dimension row count change when a Type 1 update is applied to an existing member?",null,
 ["It stays the same","It grows by one","It doubles","It shrinks by one"],
 "The row is updated in place, so history is not kept.");
Q('scd1',2,"Which of these is a good use of SCD Type 1?",null,
 ["Correcting a misspelled name","Tracking a customer's past addresses for historical sales","Auditing price changes","Reporting last year's org chart"],
 "Corrections of errors usually do not need history.");
Q('scd1',3,"What does SCD Type 3 do, in contrast to Types 1 and 2?",null,
 ["Adds a column to hold a limited previous value alongside the current one","Deletes the row","Adds a new fact table","Encrypts the old value"],
 "Useful when you need to report by both old and new values, such as a sales region reorganisation.");
Q('scd2',1,"How many rows can one customer have in a Type 2 dimension?",null,
 ["Several, one per tracked version","Exactly one","Exactly two","None"],
 "Each version gets its own surrogate key.");
Q('scd2',2,"What is an `is_current` flag commonly used for?",null,
 ["Quickly selecting the latest version of each member","Marking deleted tables","Indicating encryption","Choosing the partition"],
 "It complements the effective and expiry dates.");
Q('scd2',3,"When loading facts, which dimension key should a row dated last March receive?",null,
 ["The surrogate key of the version that was valid on that date","Always the current version's key","The natural key only","A random version"],
 "This as-was lookup preserves historical accuracy, especially for late-arriving facts.");
Q('dv',1,"Which Data Vault table holds descriptive attributes and their history?",null,
 ["Satellite","Hub","Link","Bridge"],
 "Hubs hold business keys, links hold relationships, and satellites hold context over time.");
Q('dv',2,"Which metadata columns are standard on Data Vault rows?",null,
 ["Load date timestamp and record source","Page number and font","Profit and loss","User password and salt"],
 "They give auditability and lineage.");
Q('dv',3,"Why are hash keys often used in Data Vault 2.0?",null,
 ["They can be computed independently from business keys, allowing parallel loads","They encrypt all data","They remove the need for links","They guarantee smaller storage than integers"],
 "No lookup of sequence numbers is needed, so hubs, links and satellites can load in parallel.");
Q('km',1,"Who is the dimensional modelling approach named after?",null,
 ["Ralph Kimball","Edgar Codd","Bill Inmon","Dan Linstedt"],
 "Inmon advocates an enterprise 3NF warehouse; Linstedt created Data Vault.");
Q('km',2,"Why is it valuable for dimensions to be conformed across business processes?",null,
 ["They let measures from different fact tables be compared consistently","They make tables smaller","They remove the need for ETL","They forbid history"],
 "This is what enables drill-across.");
Q('km',3,"What is a bridge table used for?",null,
 ["Resolving a many-to-many relationship such as accounts with several owners","Connecting two databases over a network","Holding staging errors","Replacing the date dimension"],
 "Weighting factors are often added to avoid double counting.");
Q('ma',1,"Which medallion layer is most consumption-ready?",null,
 ["Gold","Bronze","Silver","Landing"],
 "Gold holds business-level aggregates and dimensional models.");
Q('ma',2,"What is a key benefit of keeping raw data in Bronze?",null,
 ["Downstream tables can be rebuilt if logic changes or a bug is found","Queries are fastest there","It needs no storage","It is already validated"],
 "Replayability is one of the main reasons for the layer.");
Q('ma',3,"A rule rejects invalid rows while building Silver. What is good practice?",null,
 ["Quarantine them with the failure reason so they can be inspected and replayed","Delete them from Bronze","Pass them to Gold unchanged","Ignore the rule"],
 "Data should not disappear without a trace.");

const CFG={
 key:'dmquiz.v1',hue:232,icon:'🧩',
 title:`Data Modelling Knowledge Test &amp; Rating`,
 copy:`Data modelling knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or lead enterprise data-modelling standards.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (Kimball Group techniques, Wikipedia, Microsoft Learn, Databricks docs…). Modelling has several valid conventions; the questions follow the mainstream Kimball, Data Vault and medallion definitions.`,
 note:`These questions are mostly conceptual, so there is little code to run. To practise, sketch a model for a business process on dbdiagram.io, then build it with SQL or dbt in DuckDB and check your grain, keys and SCD handling.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 SQLQ('scd2',3,"Return `city` and `revenue`, attributing each sale to the city the customer lived in **at the time of the sale**.",
 `SELECT d.city, SUM(s.amount) AS revenue
FROM sales s
JOIN dim_customer d
  ON d.customer_id = s.customer_id
 AND s.sale_date >= d.valid_from
 AND s.sale_date <  d.valid_to
GROUP BY d.city`,
 "A Type 2 as-was join uses a half-open date range, so no sale matches two versions.","Join on the customer and on the sale date falling inside the validity range."),
 SQLQ('scd1',2,"Return `city` and `revenue`, attributing every sale to the customer's **current** city (the row where valid_to = '9999-12-31').",
 `SELECT d.city, SUM(s.amount) AS revenue
FROM sales s
JOIN dim_customer d ON d.customer_id = s.customer_id AND d.valid_to = '9999-12-31'
GROUP BY d.city`,
 "This is how a Type 1 view of the world reports: history moves with the customer.","Filter the dimension to the current row."),
 ORDER('km',1,"Arrange Kimball's four design steps in the correct order.",
 ["Select the business process","Declare the grain","Identify the dimensions","Identify the facts"],
 "Grain comes before dimensions and facts because it defines what they must match."),
 BUG('ss',1,"Which column does not belong in this star-schema fact table?",
 ["CREATE TABLE fact_sales (","  date_key       INT,","  product_key    INT,","  customer_key   INT,","  customer_name  VARCHAR(100),","  quantity       INT,","  amount         DECIMAL(10,2)",");"],4,"-- remove it; customer_name lives in dim_customer",
 "Descriptive attributes belong in dimensions; facts hold keys and measures."),
 BLANK('scd2',2,"Complete the statement to close the current row of a Type 2 dimension before inserting the new version.",
`UPDATE dim_customer
SET valid_to = :change_date, is_current = ___
WHERE customer_id = :id AND is_current = ___;`,
 [['FALSE','0'],['TRUE','1']],"Only the current row is expired; older versions stay untouched.",true)
];

registerSubject({id:'data-modelling',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
