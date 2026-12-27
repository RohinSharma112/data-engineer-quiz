/* dbt: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (9 topics, exactly as listed)
   ============================================================ */
const DB='https://docs.getdbt.com/';
const TOPICS=[
 {id:'md',name:'Models',res:[
  ['dbt docs – SQL models',DB+'docs/build/sql-models'],
  ['dbt docs – Materializations',DB+'docs/build/materializations'],
  ['dbt docs – Node selection syntax',DB+'reference/node-selection/syntax'],
  ['dbt docs – How we structure our dbt projects',DB+'best-practices/how-we-structure/1-guide-overview']]},
 {id:'sd',name:'Seeds',res:[
  ['dbt docs – Seeds',DB+'docs/build/seeds'],
  ['dbt docs – seed configurations',DB+'reference/seed-configs'],
  ['dbt docs – dbt seed command',DB+'reference/commands/seed']]},
 {id:'sn',name:'Snapshots',res:[
  ['dbt docs – Snapshots',DB+'docs/build/snapshots'],
  ['dbt docs – Snapshot configurations',DB+'reference/snapshot-configs'],
  ['dbt docs – dbt snapshot command',DB+'reference/commands/snapshot']]},
 {id:'sr',name:'Sources',res:[
  ['dbt docs – Sources',DB+'docs/build/sources'],
  ['dbt docs – Source freshness',DB+'reference/commands/source'],
  ['dbt docs – Source properties',DB+'reference/source-properties']]},
 {id:'ts',name:'Tests',res:[
  ['dbt docs – Data tests',DB+'docs/build/data-tests'],
  ['dbt docs – Unit tests',DB+'docs/build/unit-tests'],
  ['dbt-utils package (generic tests & macros)','https://hub.getdbt.com/dbt-labs/dbt_utils/latest/']]},
 {id:'mc',name:'Macros',res:[
  ['dbt docs – Jinja and macros',DB+'docs/build/jinja-macros'],
  ['dbt docs – Jinja context (target, var, env_var, execute)',DB+'reference/dbt-jinja-functions'],
  ['dbt docs – Packages',DB+'docs/build/packages']]},
 {id:'im',name:'Incremental Models',res:[
  ['dbt docs – Incremental models',DB+'docs/build/incremental-models'],
  ['dbt docs – Incremental strategies',DB+'docs/build/incremental-strategy'],
  ['dbt docs – Incremental microbatch',DB+'docs/build/incremental-microbatch']]},
 {id:'dc',name:'Documentation',res:[
  ['dbt docs – Documentation',DB+'docs/build/documentation'],
  ['dbt docs – Exposures',DB+'docs/build/exposures'],
  ['dbt docs – persist_docs',DB+'reference/resource-configs/persist_docs']]},
 {id:'ci',name:'CI/CD',res:[
  ['dbt docs – Continuous integration',DB+'docs/deploy/continuous-integration'],
  ['dbt docs – Deploy dbt',DB+'docs/deploy/deployments'],
  ['dbt docs – State comparison & defer',DB+'reference/node-selection/state-selection']]}
];

const PRACTICE=[
 ['dbt Fundamentals (free course)','https://learn.getdbt.com/'],
 ['dbt Core quickstart (manual install)',DB+'guides/manual-install'],
 ['Jaffle Shop sample project (GitHub)','https://github.com/dbt-labs/jaffle-shop'],
 ['dbt-duckdb (free local warehouse)','https://github.com/duckdb/dbt-duckdb'],
 ['dbt Package Hub','https://hub.getdbt.com/'],
 ['dbt documentation',DB]];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs linked above.
   Assumes dbt Core 1.8+; newer-version features are labelled.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- MODELS ---------- */
Q('md',1,"What is a dbt model?",null,
 ["A SELECT statement saved in a .sql file that dbt materialises in the warehouse as a view, table, etc.","A Python class that trains ML models","A YAML file that lists columns","A CSV file loaded with `dbt seed`"],
 "You write only the SELECT; dbt generates the `CREATE VIEW/TABLE AS` DDL for you (dbt also supports Python models on some platforms).");
Q('md',1,"What does `{{ ref('stg_orders') }}` do in a model?",null,
 ["References another model, resolves its schema/table name for the current environment, and adds a dependency to the DAG","Reads a CSV file named stg_orders","Creates a Git branch","Runs the tests of stg_orders"],
 "Always use `ref()` instead of hard-coding table names, so dbt can order the builds and switch schemas between dev and prod.");
Q('md',2,"Which materialization is the default, and which one builds nothing in the database?",null,
 ["`view` is the default; `ephemeral` models are inlined as CTEs and not built","`table` is the default; `view` builds nothing","`incremental` is the default; `table` builds nothing","`ephemeral` is the default; `view` builds nothing"],
 "Others: table, incremental, materialized_view (on supported adapters). Ephemeral models cannot be queried directly in the warehouse.");
Q('md',2,"A model has `materialized: view` in `dbt_project.yml` but `{{ config(materialized='table') }}` inside the model file. Which setting wins?",null,
 ["The in-file `config()` block – the more specific setting overrides the project-level one","The `dbt_project.yml` value","The one that was written first","dbt raises an error"],
 "Precedence from most to least specific: config() in the file, then properties YAML, then `dbt_project.yml` folder configs.");
Q('md',2,"What does `dbt run --select stg_orders+` run?",null,
 ["`stg_orders` and everything downstream of it","`stg_orders` and everything upstream of it","Only `stg_orders`","All models whose names start with stg_"],
 "`+stg_orders` selects it plus ancestors (upstream), `stg_orders+` selects it plus descendants (downstream). `@` includes the ancestors of descendants too.");
Q('md',2,"How does `dbt build` differ from `dbt run`?",null,
 ["`build` runs models, seeds, snapshots and tests together in DAG order, and skips nodes downstream of failures","`build` only compiles SQL without running it","`build` runs only tests","They are identical aliases"],
 "`dbt run` only builds models; `dbt test` separately tests them. `dbt build` interleaves them, so a failed test stops bad data flowing downstream.");

/* ---------- SEEDS ---------- */
Q('sd',1,"What is a dbt seed?",null,
 ["A CSV file in the `seeds/` folder that `dbt seed` loads into the warehouse as a table","A random-number macro","A source freshness check","A snapshot of a table"],
 "Seeds suit small, static reference data such as country codes or mapping tables.");
Q('sd',2,"Which data is NOT a good fit for seeds?",null,
 ["Large or frequently changing datasets (use proper ingestion tools instead)","A 50-row mapping of status codes","A list of ISO country codes","A small employee-to-team mapping"],
 "Seeds live in version control and load via INSERTs, so they are slow for big data. Never commit sensitive data as seeds.");
Q('sd',2,"How do you use a seed called `country_codes` in a model?",null,
 ["`select * from {{ ref('country_codes') }}`","`select * from {{ seed('country_codes') }}`","`select * from {{ source('seeds', 'country_codes') }}`","Only with `select * from seeds.country_codes`"],
 "Seeds are referenced with `ref()` like models.");
Q('sd',2,"A seed column is inferred as the wrong type (for example, a zip code loses its leading zero). How do you fix it?",null,
 ["Set `column_types` in the seed's configuration (for example `zip: varchar`)","Rename the file","Convert the seed to a model","Nothing; dbt always infers correctly"],
 "Configure it in `dbt_project.yml` or the seed's properties YAML.");
Q('sd',3,"You add a new column to a seed CSV. What must you do so that the warehouse table includes it?",null,
 ["`dbt seed --full-refresh` (drops and recreates the table)","Nothing – a normal `dbt seed` truncates and reloads with the new column automatically","Delete the table by hand and run `dbt run`","Add it to a snapshot"],
 "A normal `dbt seed` truncates and reloads the existing table structure; schema changes need a full refresh.");
Q('sd',2,"Can you add descriptions and tests to seeds?",null,
 ["Yes – seeds are documented and tested through properties YAML just like models","No, seeds are untested by design","Only descriptions","Only tests"],
 "Tests such as `unique` and `accepted_values` are great for reference data.");

/* ---------- SNAPSHOTS ---------- */
Q('sn',1,"What problem do snapshots solve?",null,
 ["They record how rows of a mutable source table change over time (Type-2 slowly changing dimension)","They back up the whole warehouse","They compare two environments","They speed up incremental models"],
 "dbt adds `dbt_valid_from`, `dbt_valid_to`, `dbt_scd_id` and `dbt_updated_at`. In dbt 1.9+ snapshots can be defined in YAML; older versions use `{% snapshot %}` blocks.");
Q('sn',2,"What are the two snapshot strategies?",null,
 ["`timestamp` (uses an `updated_at` column) and `check` (compares chosen columns)","`full` and `delta`","`merge` and `append`","`hard` and `soft`"],
 "`timestamp` is preferred when a reliable updated-at column exists; `check` uses `check_cols`.");
Q('sn',2,"How do you find the CURRENT version of each record in a snapshot table?",null,
 ["Filter where `dbt_valid_to IS NULL`","Filter where `dbt_valid_from` is the latest in the table","Filter by `dbt_scd_id = 1`","Use `ref('snapshot')` – it only holds current rows"],
 "Historical rows get a non-null `dbt_valid_to` when a newer version arrives.");
Q('sn',2,"Why must snapshots be run on a regular schedule?",null,
 ["They can only capture the source state at run time – changes between runs are lost and cannot be rebuilt later","They expire after 24 hours","Warehouses delete idle snapshots","They are views, not tables"],
 "Treat snapshot tables as a valuable history: do not drop or `--full-refresh` them casually.");
Q('sn',2,"What is `unique_key` for in a snapshot configuration?",null,
 ["It identifies the same logical record across runs so dbt can detect changes to it","It is the partition key","It encrypts rows","It names the target schema"],
 "A non-unique key leads to duplicate or incorrect history rows.");
Q('sn',3,"A row is hard-deleted in the source. How can the snapshot reflect that?",null,
 ["Enable hard-delete handling (`invalidate_hard_deletes: true`, or `hard_deletes: invalidate` in 1.9+) so dbt closes the row's validity","It happens automatically","It is impossible","Rows are deleted from the snapshot too"],
 "Without the option, the deleted row simply stays 'current' forever in the snapshot.");

/* ---------- SOURCES ---------- */
Q('sr',1,"What is a dbt source?",null,
 ["A declaration (in YAML) of a raw table loaded into the warehouse by another tool, referenced with `source()`","A model that has no SELECT","An S3 bucket path","A Git repository"],
 "Example: `{{ source('stripe', 'payments') }}`.");
Q('sr',2,"What are the benefits of declaring sources instead of hard-coding table names?",null,
 ["Lineage in the DAG/docs, freshness checks, tests on raw data and a single place to rename the table","Faster queries","Free storage","Automatic ingestion of the data"],
 "Sources document and monitor the boundary between your EL tool and dbt.");
Q('sr',2,"How do you check whether raw data is arriving on time?",null,
 ["Configure `freshness` (with `warn_after`/`error_after` and `loaded_at_field`) on the source and run `dbt source freshness`","Run `dbt test` only","Use a snapshot","Add a seed"],
 "Freshness compares the max of the `loaded_at_field` with the current time.");
Q('sr',2,"When do you use `ref()` versus `source()`?",null,
 ["`ref()` for models, seeds and snapshots in your project; `source()` for raw tables dbt does not build","`ref()` for raw tables; `source()` for models","They are interchangeable","`source()` only works with seeds"],
 "A common convention: only staging models call `source()`; everything downstream calls `ref()`.");
Q('sr',2,"What is the typical role of a staging model?",null,
 ["A light one-to-one cleanup of a source table (rename, cast, basic normalisation) that other models build on","A final report table for dashboards","A place for heavy aggregations","A replacement for tests"],
 "Keep joins and business logic for intermediate and mart layers.");
Q('sr',3,"The actual warehouse table is named `RAW_PAYMENTS_V2` but you want to call it `payments` in dbt. How do you do this?",null,
 ["Set `name: payments` with `identifier: RAW_PAYMENTS_V2` in the source definition","Rename the table in the warehouse only","Use a macro in every model","Use `ref('payments')`"],
 "The `identifier` property maps the dbt-facing name to the real object name.");

/* ---------- TESTS ---------- */
Q('ts',1,"Which tests are built into dbt as generic data tests?",null,
 ["`unique`, `not_null`, `accepted_values`, `relationships`","`positive`, `negative`, `zero`, `null`","`primary_key`, `foreign_key`","`select`, `join`, `merge`"],
 "Declare them in YAML under `data_tests:` (named `tests:` before dbt 1.8, still accepted) on a model or column.");
Q('ts',2,"What is a singular test, and when does it pass?",null,
 ["A SQL file in `tests/` containing a query that returns the failing rows – it passes when the query returns zero rows","A Python function that returns True","A YAML key that returns a count","A macro that returns an integer"],
 "Singular tests are one-off business rules, for example `select * from orders where total < 0`.");
Q('ts',2,"How do you make a failing test produce a warning instead of failing the run?",null,
 ["Set `severity: warn` in the test's config","Delete the test","Use `--no-fail`","Add `warn_only: true` to `dbt_project.yml` globally only"],
 "`error_if` and `warn_if` thresholds allow 'warn above 10 failures, error above 100'.");
Q('ts',3,"How do you create your own reusable (custom generic) test?",null,
 ["Write a `{% test name(model, column_name) %}` Jinja block that returns failing rows, then use it in YAML","Write a Python class in `tests/`","Add a new materialization","It is impossible; only built-ins exist"],
 "Put it in `tests/generic/` or `macros/`. Like all dbt tests it must return the rows that violate the rule.");
Q('ts',3,"What is a dbt unit test (dbt 1.8+)?",null,
 ["A test of a model's SQL logic using small mocked input rows and expected output defined in YAML, instead of real warehouse data","A test that runs unit conversions","Another name for a singular test","A test of the warehouse's CPU speed"],
 "Data tests validate real data after it is built; unit tests validate transformation logic before you trust the data.");
Q('ts',2,"Where do you get extra ready-made tests such as `unique_combination_of_columns`?",null,
 ["From packages like `dbt_utils` or `dbt_expectations` listed in `packages.yml` and installed with `dbt deps`","They are built into every adapter","From the warehouse","By editing the dbt source code"],
 "Pin package versions for reproducible builds.");

/* ---------- MACROS ---------- */
Q('mc',1,"What is a dbt macro?",null,
 ["A reusable Jinja function defined in the `macros/` folder that generates SQL","A shortcut key in the editor","A materialization setting","A saved warehouse query"],
 "Example: `{% macro cents_to_dollars(col) %} ({{ col }} / 100)::numeric(16,2) {% endmacro %}`.");
Q('mc',2,"What do `{{ }}`, `{% %}` and `{# #}` mean in dbt Jinja?",null,
 ["Output an expression, run a statement (if/for/set/macro), and write a comment","Comment, statement, expression","Variable, loop, import","They are all equivalent"],
 "Comments written with `{# #}` are not part of the compiled SQL; SQL `--` comments are.");
Q('mc',2,"How do you pass a value into a model at run time, such as a start date?",null,
 ["`dbt run --vars '{start_date: 2025-01-01}'` and read it with `{{ var('start_date') }}`","Edit the compiled SQL in `target/`","Use `ref('start_date')`","Use a snapshot"],
 "Use `var()` with a default for optional values. `env_var('NAME')` reads environment variables (best for secrets).");
Q('mc',2,"What is `{{ target.name }}` typically used for?",null,
 ["Branching logic by environment, for example limiting data when the target is `dev`","Naming the model","Reading the source table","Setting the materialization"],
 "`target` exposes the active profile target: name, schema, type, and so on.");
Q('mc',3,"Why do macros that run queries (`run_query`) often check `{% if execute %}`?",null,
 ["Jinja is also rendered at parse time, when no warehouse query should run; `execute` is true only during the real run","`execute` enables the macro","It makes the query faster","It is required syntax for every macro"],
 "Without the guard, parsing can fail or return empty results.");
Q('mc',2,"What does `{{ dbt_utils.generate_surrogate_key(['order_id', 'line_id']) }}` do?",null,
 ["Builds a hashed key from the listed columns (a package macro, installed via `packages.yml`)","Creates a primary-key constraint","Generates random numbers","Declares a foreign key"],
 "It handles nulls and casts consistently, so keys are stable across warehouses.");

/* ---------- INCREMENTAL MODELS ---------- */
Q('im',1,"How does an incremental model behave across runs?",null,
 ["The first run builds the full table; later runs process only new/changed rows and add them to the existing table","It rebuilds everything on every run","It never builds anything","It only works with seeds"],
 "This saves time and cost on large, append-heavy tables.");
Q('im',2,"What does this code do, and what does `{{ this }}` refer to?",
`select * from {{ ref('stg_events') }}
{% if is_incremental() %}
where event_ts > (select max(event_ts) from {{ this }})
{% endif %}`,
 ["Filters to rows newer than what is already in the model's own table (`{{ this }}`) – but only on incremental runs","It always filters the data","`{{ this }}` is the source table","It only runs on the first run"],
 "`is_incremental()` is false on the first run and on `--full-refresh`, so the whole history is loaded then.");
Q('im',2,"What does `unique_key` do in an incremental model?",null,
 ["Lets dbt update or replace rows that already exist (merge/delete+insert) instead of inserting duplicates","Creates a primary key constraint","Sets the partition column","Orders the output"],
 "Without a unique key the default behaviour is to append rows.");
Q('im',3,"Which incremental strategies can UPDATE existing rows (adapter support varies)?",null,
 ["`merge` and `delete+insert`","`append` only","`ephemeral` and `view`","`snapshot` and `seed`"],
 "`append` just inserts; `insert_overwrite` replaces whole partitions; `microbatch` (1.9+) processes time-based batches.");
Q('im',2,"When must you run `dbt run --full-refresh` on an incremental model?",null,
 ["When its logic or columns changed and the existing table has to be rebuilt from scratch","Every day","Never","Only when tests fail"],
 "Otherwise old rows keep the old logic. See also `on_schema_change` for new columns.");
Q('im',3,"What does `on_schema_change='append_new_columns'` do?",null,
 ["New columns in the model's query are added to the existing table; old columns stay (the default `ignore` leaves the table unchanged)","The run fails if columns change","All columns are dropped and recreated","Columns are renamed automatically"],
 "Other values: `fail` and `sync_all_columns` (adds new columns and removes missing ones).");

/* ---------- DOCUMENTATION ---------- */
Q('dc',1,"Which commands generate and open the documentation site?",null,
 ["`dbt docs generate` then `dbt docs serve`","`dbt document` and `dbt open`","`dbt build --docs`","`dbt run --docs`"],
 "The site includes model descriptions, column details, tests and an interactive lineage graph.");
Q('dc',2,"How do you write a long, reusable description in Markdown?",null,
 ["A `{% docs name %} … {% enddocs %}` block in a .md file, referenced with `description: '{{ doc(\"name\") }}'`","Put it in a SQL comment","Store it in a seed","Use `dbt describe`"],
 "Short descriptions go directly in the YAML `description:` key.");
Q('dc',2,"Where does the lineage graph in dbt docs come from?",null,
 ["From the `ref()` and `source()` dependencies dbt parses in your project","From warehouse query history","From manual drawing","From Git history"],
 "That is why using `ref()` everywhere matters.");
Q('dc',3,"Which artifacts does `dbt docs generate` produce in `target/`?",null,
 ["`manifest.json` (project metadata) and `catalog.json` (warehouse metadata such as column types)","`schema.sql` only","`results.csv` only","A PDF report"],
 "`run_results.json` comes from runs/tests. These artifacts power state-based selection and external tools.");
Q('dc',2,"What does `persist_docs` do?",null,
 ["Writes model and column descriptions into the warehouse as comments, visible to BI tools","Saves docs to Git","Makes the docs site public","Exports lineage to Excel"],
 "Configure `persist_docs: {relation: true, columns: true}`.");
Q('dc',2,"What is an exposure?",null,
 ["A declaration of a downstream use of dbt models, such as a dashboard or ML app, so it appears in lineage and docs","A public test","A type of source","A model with no data"],
 "Exposures can be selected too, for example `dbt build --select +exposure:weekly_report`.");

/* ---------- CI/CD ---------- */
Q('ci',1,"What does a basic dbt CI job do on a pull request?",null,
 ["Builds and tests the changed code in an isolated, temporary schema before it is merged","Deploys straight to production","Only lints Markdown","Deletes the production schema"],
 "Run `dbt build` (models plus tests) against a CI target so mistakes are caught before they reach production.");
Q('ci',3,"What does Slim CI (`dbt build --select state:modified+ --defer --state prod-artifacts/`) achieve?",null,
 ["Builds only the changed models and their downstream nodes, reading unchanged upstream models from production via defer","Builds everything twice","Skips all tests","Deploys to production"],
 "It saves time and warehouse cost compared with rebuilding the whole project for each PR.");
Q('ci',3,"For `state:modified`, which file from a previous production run must you provide?",null,
 ["`manifest.json` (the previous project state)","`catalog.json` only","`profiles.yml`","`packages.yml`"],
 "Store it as a build artifact after each production run, and point `--state` to it.");
Q('ci',2,"How should credentials be handled in CI/CD?",null,
 ["Inject them as secrets/environment variables and read them with `{{ env_var('DBT_PASSWORD') }}` in `profiles.yml`; never commit them","Commit `profiles.yml` with passwords","Hard-code them in models","Put them in a seed"],
 "Use separate targets/credentials for dev, CI and prod.");
Q('ci',2,"Why give each pull request its own schema (for example `dbt_ci_pr_123`)?",null,
 ["To isolate concurrent CI builds from each other and from production, and drop the schema afterwards","To speed up queries","To save licence costs","To enable snapshots"],
 "dbt Cloud does this automatically for CI jobs; with dbt Core you set the schema from the PR number.");
Q('ci',2,"What are common CI checks besides `dbt build`?",null,
 ["SQL linting (for example SQLFluff), `dbt parse`/`dbt compile` to catch Jinja or reference errors, and docs/test coverage checks","Only manual review","Rebooting the warehouse","Dropping all tables"],
 "`dbt parse` is a fast check that the project is valid without hitting the warehouse for model data.");

/* ---------- MORE QUESTIONS ---------- */
Q('md',1,"What is a standard dbt model written as?",null,
 ["A SQL SELECT statement with optional Jinja","A CREATE TABLE script written by hand","A Java class","A CSV file"],
 "dbt wraps the SELECT in the DDL needed by the materialization. Python models also exist on some adapters.");
Q('md',2,"What is an `ephemeral` model?",null,
 ["It is not built in the warehouse; its SQL is inlined as a CTE in models that ref it","A table deleted after one day","A model that only runs in CI","A temporary seed"],
 "Useful for light reusable logic, but it cannot be queried directly.");
Q('md',3,"What does `dbt run --select +fct_orders` run?",null,
 ["`fct_orders` and all its upstream models","`fct_orders` and all downstream models","Only `fct_orders`","Every model except `fct_orders`"],
 "A leading `+` selects ancestors; a trailing `+` selects descendants.");
Q('sd',1,"Which command loads seed files into the warehouse?",null,
 ["`dbt seed`","`dbt load`","`dbt import`","`dbt source`"],
 "`dbt build` also includes seeds.");
Q('sd',2,"In which file format are seeds stored in the project?",null,
 ["CSV","Parquet","XLSX","JSON"],
 "They live in the seeds directory and are version controlled.");
Q('sd',3,"How do you force a seed table to be dropped and recreated?",null,
 ["`dbt seed --full-refresh`","`dbt seed --force-all`","`dbt clean`","`dbt run --seed`"],
 "Needed when the column structure changes.");
Q('sn',1,"Which SCD type do dbt snapshots implement?",null,
 ["Type 2","Type 0","Type 1","Type 6 only"],
 "Each change creates a new row with validity timestamps.");
Q('sn',2,"Which meta column shows when a snapshot row stopped being current?",null,
 ["`dbt_valid_to`","`dbt_expired`","`updated_on`","`dbt_end`"],
 "`dbt_valid_from` marks the start of validity.");
Q('sn',3,"When is the `check` strategy preferred over `timestamp`?",null,
 ["When the source has no reliable updated-at column","When the table has a trustworthy updated_at","When there is no unique key","When history is not wanted"],
 "`check` compares the listed columns (`check_cols`) to detect changes.");
Q('sr',1,"Where are sources declared?",null,
 ["In a YAML file in the models directory","In `profiles.yml`","In a seed CSV","In the macros folder only"],
 "You specify database, schema and tables, then use `{{ source(...) }}`.");
Q('sr',2,"What does `{{ source('shop', 'orders') }}` refer to?",null,
 ["The table `orders` in the source named `shop`","A model called shop_orders","A macro in package shop","A seed file only"],
 "It also adds the source to the lineage graph.");
Q('sr',3,"Which source property is used for freshness checks?",null,
 ["`loaded_at_field` with `warn_after` / `error_after`","`refresh_rate`","`max_rows`","`ttl`"],
 "`dbt source freshness` compares the latest loaded timestamp with those thresholds.");
Q('ts',1,"Which command runs only the tests?",null,
 ["`dbt test`","`dbt check`","`dbt verify`","`dbt assert`"],
 "`dbt build` runs tests in DAG order along with models.");
Q('ts',2,"Which generic test checks referential integrity between two models?",null,
 ["`relationships`","`unique`","`accepted_values`","`not_null`"],
 "It verifies that each value exists in a column of another model.");
Q('ts',3,"What does `store_failures: true` do?",null,
 ["Saves the failing rows to a table for inspection","Ignores all failures","Retries the test until it passes","Deletes the bad rows"],
 "The rows go into an audit schema.");
Q('mc',1,"Where are macros normally stored?",null,
 ["In the `macros/` directory","In `target/`","In `seeds/`","In `logs/`"],
 "They are defined with `{% macro name(args) %} ... {% endmacro %}`.");
Q('mc',2,"What does this Jinja produce?",`{% for c in ['a','b'] %}
  sum({{ c }}) as total_{{ c }}{% if not loop.last %},{% endif %}
{% endfor %}`,
 ["Two comma-separated sum expressions, without a trailing comma","A single sum of a and b","A syntax error","Only `sum(a)`"],
 "`loop.last` is a common way to avoid a trailing comma.");
Q('mc',3,"Which command runs a macro directly, without building a model?",null,
 ["`dbt run-operation`","`dbt macro`","`dbt exec`","`dbt call`"],
 "Handy for maintenance tasks such as granting permissions.");
Q('im',1,"Why use an incremental model?",null,
 ["To process only new or changed rows instead of rebuilding a large table","To make a view faster to define","To avoid writing SQL","To store CSV files"],
 "It saves time and compute on large fact tables.");
Q('im',2,"Which function is true only when an incremental model is updating an existing table?",null,
 ["`is_incremental()`","`is_new()`","`has_rows()`","`incremental_on()`"],
 "It is false on the first run and with `--full-refresh`.");
Q('im',3,"Why do incremental filters often reprocess a short lookback window?",null,
 ["To catch late-arriving records","To make queries slower on purpose","Because `ref()` requires it","To avoid needing a unique_key"],
 "Combine the lookback with `unique_key` so reprocessed rows do not duplicate.");
Q('dc',1,"Where do you add descriptions for models and columns?",null,
 ["In YAML property files","Only in the warehouse UI","In `profiles.yml`","In the README only"],
 "Use the `description:` key.");
Q('dc',2,"How do you reference a docs block named `order_status` in YAML?",null,
 ["`description: '{{ doc(\"order_status\") }}'`","`description: ref(order_status)`","`docs: order_status.md`","`description: @order_status`"],
 "The block is defined in a Markdown file with `{% docs order_status %} ... {% enddocs %}`.");
Q('dc',3,"Which command serves the generated documentation locally?",null,
 ["`dbt docs serve`","`dbt docs run`","`dbt serve`","`dbt web`"],
 "Run `dbt docs generate` first.");
Q('ci',1,"Why run dbt in CI before merging a pull request?",null,
 ["To catch broken models and failing tests before they reach production","To update production directly from the branch","To delete old schemas","To replace code review"],
 "CI builds into an isolated schema.");
Q('ci',2,"Which command checks that the project parses and SQL compiles without building models?",null,
 ["`dbt compile`","`dbt run`","`dbt seed`","`dbt snapshot`"],
 "Compiled SQL is written to the `target/` directory.");
Q('ci',3,"What does `--defer` do in a Slim CI run?",null,
 ["Lets unselected upstream refs resolve to objects from the production state","Delays the run until night","Skips all tests","Runs models in random order"],
 "So CI only needs to build what changed.");

const CFG={
 key:'dbtquiz.v1',hue:20,icon:'🔧',
 title:`dbt Knowledge Test &amp; Rating`,
 copy:`dbt knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or design dbt project standards and CI for a team.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official dbt docs, dbt Learn, the dbt Package Hub…). Questions assume dbt Core 1.8+; newer features such as unit tests (1.8) and microbatch (1.9) are labelled.`,
 note:`dbt evolves quickly (for example <code>tests:</code> became <code>data_tests:</code> in 1.8, and snapshots can be written in YAML from 1.9). Check the docs for your version if something differs. For free hands-on practice, run dbt Core locally with DuckDB and the Jaffle Shop project.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('im',2,"Complete the code for this incremental filter.",
`{% if ___() %}
  where updated_at > (select max(updated_at) from {{ ___ }})
{% endif %}`,
 [['is_incremental'],['this']],"`{{ this }}` is the existing target table."),
 BLANK('md',1,"Complete the query so that it references a model and then a declared source.",
`select *
from {{ ___('stg_orders') }}
join {{ ___('shop', 'customers') }} using (customer_id)`,
 [['ref'],['source']],"Both build lineage and resolve to the right schema per environment."),
 BUG('md',1,"Click the line that breaks lineage and environment switching.",
 ["{{ config(materialized='table') }}","select customer_id, sum(amount) as revenue","from analytics.prod.stg_orders","group by customer_id"],2,"from {{ ref('stg_orders') }}",
 "A hard-coded name points at production even when you run in development."),
 SQLQ('md',1,"Write the SELECT query for a model that returns `customer_id` and `revenue` from paid `orders`.",
 `SELECT customer_id, SUM(amount) AS revenue
FROM orders
WHERE status = 'paid'
GROUP BY customer_id`,
 "A dbt model is just a SELECT; dbt adds the CREATE statement.","Filter, then group."),
 ORDER('im',2,"Arrange the lines to build an incremental model.",
 ["{{ config(materialized='incremental', unique_key='order_id') }}","select order_id, status, updated_at","from {{ ref('stg_orders') }}","{% if is_incremental() %}","where updated_at > (select max(updated_at) from {{ this }})","{% endif %}"],
 "Config first, then the query, with the filter applied only on incremental runs."),
 BLANK('ts',1,"Add tests so that `order_id` must be unique and never null. Enter the tests in that order.",
`columns:
  - name: order_id
    data_tests:
      - ___
      - ___`,
 [['unique'],['not_null']],"These are two of dbt's built-in generic tests.")
];

registerSubject({id:'dbt',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
