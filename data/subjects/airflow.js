/* Apache Airflow: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (14 topics, exactly as listed)
   ============================================================ */
const AF='https://airflow.apache.org/docs/apache-airflow/stable/';
const TOPICS=[
 {id:'dag',name:'DAG',res:[
  ['Airflow docs – DAGs',AF+'core-concepts/dags.html'],
  ['Airflow docs – Tutorial: fundamental concepts',AF+'tutorial/fundamentals.html'],
  ['Airflow docs – Best practices',AF+'best-practices.html']]},
 {id:'op',name:'Operators',res:[
  ['Airflow docs – Operators',AF+'core-concepts/operators.html'],
  ['Airflow docs – Hooks',AF+'core-concepts/hooks.html'],
  ['Airflow docs – Templates reference (Jinja)',AF+'templates-ref.html']]},
 {id:'sn',name:'Sensors',res:[
  ['Airflow docs – Sensors',AF+'core-concepts/sensors.html'],
  ['Airflow docs – Deferrable operators & triggers',AF+'authoring-and-scheduling/deferring.html'],
  ['Airflow docs – Cross-DAG dependencies',AF+'howto/operator/external_task_sensor.html']]},
 {id:'tf',name:'TaskFlow API',res:[
  ['Airflow docs – TaskFlow tutorial',AF+'tutorial/taskflow.html'],
  ['Airflow docs – TaskFlow concepts',AF+'core-concepts/taskflow.html'],
  ['Airflow docs – Branching',AF+'core-concepts/dags.html#branching']]},
 {id:'xc',name:'XCom',res:[
  ['Airflow docs – XComs',AF+'core-concepts/xcoms.html'],
  ['Airflow docs – Object storage XCom backend',AF+'core-concepts/xcoms.html#object-storage-xcom-backend'],
  ['Airflow docs – Best practices',AF+'best-practices.html']]},
 {id:'sc',name:'Scheduling',res:[
  ['Airflow docs – Running DAGs (schedule, catchup, data intervals)',AF+'core-concepts/dags.html#running-dags'],
  ['Airflow docs – Cron & timetables',AF+'authoring-and-scheduling/cron.html'],
  ['Airflow docs – Data-aware scheduling (datasets / assets)',AF+'authoring-and-scheduling/datasets.html']]},
 {id:'rt',name:'Retries',res:[
  ['Airflow docs – Tasks (retries, timeouts)',AF+'core-concepts/tasks.html'],
  ['Airflow docs – Trigger rules',AF+'core-concepts/dags.html#trigger-rules'],
  ['Airflow docs – Callbacks',AF+'administration-and-deployment/logging-monitoring/callbacks.html']]},
 {id:'pl',name:'Pools',res:[
  ['Airflow docs – Pools',AF+'administration-and-deployment/pools.html'],
  ['Airflow docs – Concurrency settings',AF+'core-concepts/dags.html#dag-run-concurrency'],
  ['Airflow docs – Scheduler',AF+'administration-and-deployment/scheduler.html']]},
 {id:'dd',name:'Dynamic DAGs',res:[
  ['Airflow docs – Dynamic DAG generation',AF+'howto/dynamic-dag-generation.html'],
  ['Airflow docs – Dynamic task mapping',AF+'authoring-and-scheduling/dynamic-task-mapping.html'],
  ['Airflow docs – Best practices (top-level code)',AF+'best-practices.html#top-level-python-code']]},
 {id:'tg',name:'Task Groups',res:[
  ['Airflow docs – TaskGroups',AF+'core-concepts/dags.html#taskgroups'],
  ['Airflow docs – Grouping tasks (UI)',AF+'ui.html'],
  ['Airflow docs – DAGs core concept',AF+'core-concepts/dags.html']]},
 {id:'vr',name:'Variables',res:[
  ['Airflow docs – Variables',AF+'core-concepts/variables.html'],
  ['Airflow docs – Secrets backends',AF+'security/secrets/secrets-backend/index.html'],
  ['Airflow docs – Best practices (Variables in DAGs)',AF+'best-practices.html']]},
 {id:'cn',name:'Connections',res:[
  ['Airflow docs – Connections & hooks',AF+'authoring-and-scheduling/connections.html'],
  ['Airflow docs – Managing connections',AF+'howto/connection.html'],
  ['Airflow docs – Fernet encryption',AF+'security/secrets/fernet.html']]},
 {id:'mo',name:'Monitoring',res:[
  ['Airflow docs – Logging & monitoring',AF+'administration-and-deployment/logging-monitoring/index.html'],
  ['Airflow docs – Metrics (StatsD / OpenTelemetry)',AF+'administration-and-deployment/logging-monitoring/metrics.html'],
  ['Airflow docs – UI overview',AF+'ui.html']]},
 {id:'dp',name:'Deployment',res:[
  ['Airflow docs – Production deployment',AF+'administration-and-deployment/production-deployment.html'],
  ['Airflow docs – Executors',AF+'core-concepts/executor/index.html'],
  ['Airflow docs – Running with Docker Compose',AF+'howto/docker-compose/index.html'],
  ['Airflow docs – Official Helm chart','https://airflow.apache.org/docs/helm-chart/stable/index.html']]}
];

const PRACTICE=[
 ['Airflow quick start (local)',AF+'start.html'],
 ['Airflow in Docker Compose',AF+'howto/docker-compose/index.html'],
 ['Astronomer Learn (free guides)','https://www.astronomer.io/docs/learn'],
 ['Astronomer Academy (free courses)','https://academy.astronomer.io/'],
 ['Astro CLI (free local dev)','https://www.astronomer.io/docs/astro/cli/overview'],
 ['Airflow example DAGs (GitHub)','https://github.com/apache/airflow/tree/main/airflow-core/src/airflow/example_dags'],
 ['GitHub Codespaces / Google Colab for experiments','https://colab.research.google.com/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs linked above.
   Assumes Airflow 2.7+; notable Airflow 3 differences are mentioned in explanations.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- DAG ---------- */
Q('dag',1,"What is a DAG in Airflow?",null,
 ["A Directed Acyclic Graph of tasks with dependencies and no cycles, plus scheduling and run settings","A database table of past runs","A single Python function that runs once","A cluster of workers"],
 "A DAG defines WHAT runs and in what order. The tasks themselves do the work. Cycles raise an `AirflowDagCycleException` when the file is parsed.");
Q('dag',1,"What does `extract >> transform >> load` mean?",null,
 ["transform runs after extract, and load runs after transform","The three tasks run in parallel","load runs first and extract runs last","The tasks are merged into one"],
 "`>>` sets downstream dependencies (`a >> b` = `a.set_downstream(b)`). Use a list to fan out: `a >> [b, c]`.");
Q('dag',2,"A DAG has `start_date=2024-01-01`, `schedule='@daily'`, `catchup=True`, and is first deployed months later. What happens?",null,
 ["The scheduler creates a run for every missed daily interval since the start date (a backfill)","Only the latest interval runs","No runs are created until midnight","The DAG fails to parse"],
 "Set `catchup=False` if you only want runs from now on. (Airflow 3 changes the default of `catchup` to False.)");
Q('dag',2,"Why should top-level code in a DAG file be lightweight?",null,
 ["The scheduler/DAG processor re-parses the file very often, so heavy API or database calls at import time slow everything down","Top-level code is not allowed","Python cannot import libraries at top level","It makes the UI show the wrong colours"],
 "Do expensive work inside tasks, not at module level. Import heavy libraries inside the task callable.");
Q('dag',2,"What is the difference between a DAG run and a task instance?",null,
 ["A DAG run is one execution of the whole DAG for a data interval; a task instance is one execution of a single task within a DAG run","They are the same","A task instance is a copy of the DAG file","A DAG run is one retry of a task"],
 "A task instance has a state (queued, running, success, failed, up_for_retry …) and a try number.");
Q('dag',2,"What does `max_active_runs=1` do on a DAG?",null,
 ["Allows only one DAG run of that DAG to be running at a time; others wait","Limits the DAG to one task","Runs the DAG only once ever","Disables retries"],
 "Useful for pipelines whose runs must not overlap, for example when they share a target table. `max_active_tasks` limits concurrent tasks.");

/* ---------- OPERATORS ---------- */
Q('op',1,"What is an operator in Airflow?",null,
 ["A template/class that defines a unit of work; instantiating it in a DAG creates a task","A user who runs DAGs","A Linux process manager","A scheduler plugin"],
 "Examples: BashOperator, PythonOperator, SQL operators, cloud operators.");
Q('op',2,"Which call runs a Python function with arguments?",null,
 ["`PythonOperator(task_id='t', python_callable=fn, op_kwargs={'x': 1})`","`PythonOperator(task_id='t', run=fn(x=1))`","`PythonOperator(fn, x=1)`","`BashOperator(python=fn)`"],
 "`op_args` and `op_kwargs` pass arguments to the callable.");
Q('op',2,"Where do operators for external systems (AWS, Google, Snowflake, Postgres …) live?",null,
 ["In separately installed provider packages such as `apache-airflow-providers-amazon`","In the Airflow core package","In the DAG folder automatically","In the metadata database"],
 "Since Airflow 2.0 integrations are shipped as providers with their own versions.");
Q('op',3,"`{{ ds }}` works in `BashOperator.bash_command` but NOT in a field of your custom operator. Why?",null,
 ["Only attributes listed in the operator's `template_fields` are rendered with Jinja","Custom operators cannot use Jinja at all","`ds` only exists in Bash","The field must be an integer"],
 "Add the attribute name to `template_fields = ('my_field',)` in your operator class.");
Q('op',1,"What must be unique within a DAG?",null,
 ["`task_id`","The operator class","The Python function name","The owner"],
 "Duplicate task_ids raise a `DuplicateTaskIdFound` error. (`dag_id` must be unique across the deployment.)");
Q('op',2,"What is the recommended role of Airflow regarding heavy data processing?",null,
 ["Orchestrate it: trigger Spark, a warehouse or other external engines instead of crunching big data inside worker tasks","Do all processing inside PythonOperator on the worker","Store the data in XCom","Use the scheduler for computation"],
 "Airflow is an orchestrator. Keep tasks idempotent and push heavy compute to the right engine.");

/* ---------- SENSORS ---------- */
Q('sn',1,"What does a sensor do?",null,
 ["It waits until a condition is met (file exists, partition arrives, other task finishes) and then succeeds so downstream tasks can run","It sends alerts","It scales the cluster","It reads logs"],
 "Sensors are a special kind of operator that repeatedly check a condition.");
Q('sn',2,"What is the difference between `mode='poke'` and `mode='reschedule'`?",null,
 ["`poke` keeps occupying a worker slot while sleeping between checks; `reschedule` frees the slot between checks","`reschedule` runs faster","`poke` is only for files","There is no difference"],
 "Use `reschedule` (or a deferrable sensor) for long waits to avoid exhausting worker slots.");
Q('sn',2,"What do `poke_interval` and `timeout` mean on a sensor?",null,
 ["Seconds between checks, and the maximum total time to wait before failing","The retry delay and the retry count","The schedule and the start date","CPU and memory limits"],
 "On timeout the sensor fails (or is skipped with `soft_fail=True`).");
Q('sn',3,"What is the advantage of a deferrable sensor/operator (`deferrable=True`)?",null,
 ["The wait is handed to the async triggerer process, releasing the worker slot entirely and allowing thousands of waits cheaply","It runs on the web server","It skips the waiting","It retries faster"],
 "It requires the triggerer component to be running and a provider that implements a trigger.");
Q('sn',3,"When you use `ExternalTaskSensor` to wait for a task in another DAG, what often goes wrong?",null,
 ["The two DAGs' logical dates/schedules do not line up, so the sensor looks for a run that doesn't exist – set `execution_delta` or `execution_date_fn`","It cannot see other DAGs at all","It always succeeds immediately","It modifies the other DAG"],
 "By default it waits for a run with the SAME logical date. Consider datasets/assets for data-aware dependencies instead.");
Q('sn',2,"What does `soft_fail=True` do on a sensor?",null,
 ["On timeout the sensor is marked skipped instead of failed","The sensor never times out","The sensor retries forever","The sensor ignores the condition"],
 "Downstream tasks with the default trigger rule are then skipped too.");

/* ---------- TASKFLOW ---------- */
Q('tf',1,"What do `@dag` and `@task` do?",null,
 ["`@task` turns a Python function into a task; `@dag` turns a function into a DAG definition","`@task` schedules a cron job","`@dag` deletes a DAG","They are only for documentation"],
 "TaskFlow lets you write DAGs as plain Python and removes most boilerplate.");
Q('tf',2,"In TaskFlow, how does data pass from `extract()` to `transform()`?",
`@task
def extract():
    return {'a': 1}

@task
def transform(data):
    return data['a'] * 2

with DAG('etl', schedule='@daily', start_date=...):
    transform(extract())`,
 ["The return value is stored as an XCom and pulled automatically; the call also sets the dependency","You must call `xcom_push` manually","Through a global variable","Through the file system only"],
 "Passing the output of one task call as an argument to another creates both the data flow and the dependency.");
Q('tf',2,"What does `@task(multiple_outputs=True)` do?",null,
 ["A returned dict is stored as separate XCom entries per key","The task runs several times","The task returns a list of tasks","It runs on several workers"],
 "Then `result['key']` can be passed to downstream tasks individually.");
Q('tf',2,"You define `@dag def my_pipeline(): ...` but the DAG never shows up in the UI. What is the likely mistake?",null,
 ["The decorated function was never called, for example `my_pipeline()` at module level","The function name is too long","`@dag` is not supported","Missing `import os`"],
 "The call creates the DAG object that the DAG processor discovers in the module's globals.");
Q('tf',2,"What does a `@task.branch` function return?",null,
 ["The `task_id` (or list of task_ids) to follow; the other downstream branches are skipped","A boolean","The DAG id","A list of XCom keys"],
 "Downstream joins after a branch need a trigger rule like `none_failed_min_one_success`.");
Q('tf',1,"How do you set retries on a TaskFlow task?",null,
 ["`@task(retries=3)`","`@task.retry(3)`","`retry(3)` inside the function","You cannot"],
 "Decorator arguments mirror the operator's arguments.");

/* ---------- XCOM ---------- */
Q('xc',1,"What is an XCom?",null,
 ["A mechanism for tasks to exchange small pieces of data, stored in the metadata database by default","A shared file system","An external cache for logs","A scheduler setting"],
 "XCom = cross-communication.");
Q('xc',1,"Which calls push and pull an XCom by key?",null,
 ["`ti.xcom_push(key='k', value=v)` and `ti.xcom_pull(task_ids='a', key='k')`","`xcom.set('k')` and `xcom.get('k')`","`Variable.set` and `Variable.get`","`ti.put` and `ti.fetch`"],
 "`ti` is the TaskInstance, available in the task context.");
Q('xc',2,"A PythonOperator callable returns a value. What happens to it by default?",null,
 ["It is automatically pushed as an XCom under the key `return_value`","It is discarded","It is written to the log only","It becomes a Variable"],
 "`do_xcom_push=False` disables this.");
Q('xc',2,"Why should you not pass large DataFrames through XCom?",null,
 ["The metadata database is not designed for big payloads; pass a reference (for example an S3 path) instead","XCom only accepts integers","Pandas cannot be serialised ever","XCom deletes data after 1 second"],
 "Store the data in object storage or a table, and pass its location.");
Q('xc',3,"How can you store large XCom values outside the metadata database?",null,
 ["Configure a custom or object-storage XCom backend (for example S3/GCS)","Increase the scheduler heartbeat","Use `Variable.set`","Switch to the SequentialExecutor"],
 "The XCom table then stores only a reference to the externally stored value.");
Q('xc',2,"How do you read an upstream XCom inside a templated field?",null,
 ["`{{ ti.xcom_pull(task_ids='extract') }}`","`{{ xcom.extract }}`","`${extract}`","`{{ var.value.extract }}`"],
 "Templates have access to `ti`, `ds`, `params`, `var`, `conn` and more.");

/* ---------- SCHEDULING ---------- */
Q('sc',1,"Which of these are valid values for `schedule`?",null,
 ["A cron string like `'0 6 * * *'`, a preset like `'@daily'`, a timedelta, `None`, or a timetable/dataset list","Only `'daily'` and `'hourly'`","Only integers of seconds","Only a start date"],
 "`schedule=None` means the DAG runs only when triggered manually or via the API. (`schedule_interval` is the older name, removed in Airflow 3.)");
Q('sc',2,"What does a run's `logical_date` (formerly `execution_date`) represent in a scheduled run?",null,
 ["The START of the data interval the run covers","The moment the run actually began","The end of the data interval","The time the DAG file was saved"],
 "`data_interval_start` and `data_interval_end` are available too. Airflow 3 no longer exposes `execution_date`.");
Q('sc',3,"A DAG has `start_date=2025-01-01` and `schedule='@daily'`. When does its FIRST scheduled run start, and what is that run's logical date?",null,
 ["On 2025-01-02 00:00, with logical date 2025-01-01 – runs start after the interval ends","On 2025-01-01 00:00, with logical date 2025-01-01","On 2025-01-01 12:00","On 2025-01-03 00:00"],
 "Cron-based schedules run at the END of the data interval. Newer timetables such as `CronTriggerTimetable` run at the cron time itself.");
Q('sc',1,"What does `schedule=None` mean?",null,
 ["The DAG is never scheduled automatically – only manual or API triggers","The DAG is paused forever","The DAG runs every second","The DAG is deleted"],
 "Great for event-driven or externally triggered DAGs.");
Q('sc',3,"What is data-aware scheduling (datasets, called assets in Airflow 3)?",null,
 ["A DAG is triggered when upstream tasks update a declared dataset, instead of on a time schedule","The scheduler reads your data to pick a time","DAGs are scheduled by file size","It lets sensors run faster"],
 "Producer tasks declare `outlets=[Dataset('s3://...')]`; consumer DAGs use `schedule=[that_dataset]`.");
Q('sc',2,"How should you handle time zones in a DAG that must run at 06:00 local time?",null,
 ["Use a timezone-aware `start_date` (for example with `pendulum`) – Airflow stores timestamps in UTC internally","Use naive datetimes only","Change the server's clock","Time zones are not supported"],
 "Beware daylight-saving shifts with cron schedules in local time.");

/* ---------- RETRIES ---------- */
Q('rt',1,"How do you make a task retry 3 times with 5 minutes between attempts?",null,
 ["`retries=3, retry_delay=timedelta(minutes=5)`","`attempts=3, wait=300`","`max_retry=3, sleep=5`","`retry(3, 5)`"],
 "These are usually set in `default_args` so all tasks inherit them.");
Q('rt',2,"What does `retry_exponential_backoff=True` do?",null,
 ["Increases the wait between retries exponentially, capped by `max_retry_delay`","Retries as fast as possible","Doubles the number of retries","Retries only once"],
 "Helps with rate limits and transient outages.");
Q('rt',2,"Which callback runs when a task has failed for good (no retries left)?",null,
 ["`on_failure_callback`","`on_retry_callback`","`on_success_callback`","`on_skipped_callback` only"],
 "`on_retry_callback` fires when a retry is scheduled. Use callbacks to send Slack, PagerDuty or email alerts.");
Q('rt',2,"What does `execution_timeout=timedelta(hours=1)` do on a task?",null,
 ["The task is failed (and may retry) if a single attempt runs longer than one hour","The DAG is paused after an hour","It delays the task by an hour","It sets the schedule"],
 "`dagrun_timeout` limits the whole DAG run.");
Q('rt',3,"Which setting runs a cleanup task even when upstream tasks failed?",null,
 ["`trigger_rule='all_done'`","`trigger_rule='all_success'`","`retries=99`","`depends_on_past=True`"],
 "Other rules: `one_failed`, `none_failed`, `none_failed_min_one_success`, `always`. `all_success` is the default.");
Q('rt',2,"Why must tasks be idempotent when retries are enabled?",null,
 ["A retried or re-run task may execute again for the same interval, so it must produce the same end state (overwrite or upsert rather than append duplicates)","Retries only work on idempotent operators","Idempotent tasks run faster","Airflow deduplicates the data automatically"],
 "Examples: write to a partition keyed by the logical date, use MERGE/upsert, or delete-then-insert for the interval.");

/* ---------- POOLS ---------- */
Q('pl',1,"What is a pool used for?",null,
 ["Limiting how many tasks that share a scarce resource (for example a database) can run at the same time, using slots","Pooling Python processes","Storing connections","Grouping DAGs in the UI"],
 "Assign with `pool='db_pool'`; create it in the UI, CLI or API.");
Q('pl',2,"Which pool do tasks use when none is specified, and how big is it by default?",null,
 ["`default_pool` with 128 slots","`main` with 1 slot","`global` with unlimited slots","`default` with 16 slots"],
 "Tasks wait if all slots are in use.");
Q('pl',2,"What does `pool_slots=3` mean for a task?",null,
 ["The task occupies 3 slots of its pool while it runs","The task runs 3 times","The pool is split into 3 parts","The task has priority 3"],
 "Use it for heavier tasks that should count more against the limit.");
Q('pl',3,"Which task-level argument limits concurrent instances of THAT task across DAG runs?",null,
 ["`max_active_tis_per_dag`","`max_active_runs`","`parallelism`","`pool_slots`"],
 "`parallelism` is a global limit; `max_active_tasks` limits tasks per DAG; `max_active_runs` limits DAG runs.");
Q('pl',2,"What does `priority_weight` influence?",null,
 ["The order in which waiting tasks get free pool/executor slots – higher weight goes first","The task's CPU priority","The DAG schedule","The log level"],
 "By default the effective weight also sums downstream weights (`weight_rule='downstream'`).");
Q('pl',2,"All slots of a pool are taken. What happens to additional tasks that need that pool?",null,
 ["They wait (scheduled/queued) until a slot becomes free","They fail immediately","They run anyway","They are deleted"],
 "The Pools page in the UI shows running, queued and open slots.");

/* ---------- DYNAMIC DAGS ---------- */
Q('dd',1,"What is the classic way to create many similar DAGs from a config?",null,
 ["Loop over the config in one Python file and create a DAG object for each, exposing each one in the module's `globals()`","Copy and paste the file","Use the REST API to create DAG files","It is not possible"],
 "The DAG processor finds every `DAG` object at module level. Keep configs in static files for fast parsing.");
Q('dd',3,"How does dynamic task mapping differ from creating tasks in a Python `for` loop?",null,
 ["Mapping decides the NUMBER of task instances at runtime from upstream output; a loop fixes the tasks when the file is parsed","They are identical","A loop is evaluated at run time","Mapping works only for sensors"],
 "Example: `process.expand(file=list_files())` creates one task instance per file found in that run.");
Q('dd',3,"Why is calling `Variable.get('x')` or an API at the top level of a DAG file a problem?",null,
 ["It runs on every parse (very frequently), hammering the database or API – use Jinja `{{ var.value.x }}` or fetch inside tasks","Variables cannot be read in DAG files","It changes the DAG id","It breaks XCom"],
 "Templates are rendered only when the task runs.");
Q('dd',3,"What does this code do?",
`add.partial(y=10).expand(x=[1, 2, 3])`,
 ["Creates 3 mapped task instances with x=1, 2, 3 and the constant y=10","Creates 1 task with x=[1, 2, 3]","Adds 10 to the list","Raises a syntax error"],
 "`partial` supplies the same arguments to every instance; `expand` supplies the varying ones.");
Q('dd',3,"What is the default limit on the number of mapped task instances created by one `expand()`?",null,
 ["1024 (`max_map_length`)","10","128","Unlimited"],
 "Exceeding it fails the mapped task. The limit is configurable (`[core] max_map_length`).");
Q('dd',3,"What does a downstream task receive from a mapped upstream task?",null,
 ["A lazy sequence of all the mapped results that it can iterate over","Only the first result","A single concatenated string","Nothing; mapped tasks cannot return values"],
 "Use it to reduce, for example `def combine(results): return sum(results)`.");

/* ---------- TASK GROUPS ---------- */
Q('tg',1,"What are TaskGroups for?",null,
 ["Visually and logically grouping tasks in the UI (collapsible); scheduling semantics stay unchanged","Running tasks on a separate scheduler","Limiting concurrency","Sharing XCom automatically"],
 "A group's tasks are still ordinary tasks of the same DAG.");
Q('tg',2,"How do you define a TaskGroup?",null,
 ["`with TaskGroup('extract') as tg:` (or the `@task_group` decorator)","`TaskGroup.create('extract')`","`dag.group('extract')`","`@group('extract')` on a DAG"],
 "Tasks created inside the `with` block belong to the group.");
Q('tg',2,"A task `load_a` is inside the TaskGroup `extract`. What is its `task_id` by default?",null,
 ["`extract.load_a`","`load_a`","`extract_load_a`","`extract/load_a`"],
 "The prefix avoids clashes; disable with `prefix_group_id=False` if you must.");
Q('tg',2,"Why were TaskGroups introduced to replace SubDAGs?",null,
 ["SubDAGs ran as separate DAG runs with their own scheduling and could cause deadlocks and executor issues; TaskGroups are purely UI/logical grouping","SubDAGs were faster","TaskGroups need no Python","SubDAGs were never supported"],
 "SubDAGs are deprecated in Airflow 2 and removed in Airflow 3.");
Q('tg',2,"What does `start >> my_group >> end` do?",null,
 ["`start` runs before the group's first tasks, and `end` runs after its last tasks","Only the first task of the group is linked","It is invalid","All tasks of the group run before start"],
 "Dependencies inside the group are defined within it.");
Q('tg',3,"What does `TaskGroup('g', prefix_group_id=False)` change?",null,
 ["Task ids inside the group are NOT prefixed with the group id","The group becomes hidden","The group runs on its own pool","The group cannot have dependencies"],
 "You then have to keep task_ids unique across the whole DAG yourself.");

/* ---------- VARIABLES ---------- */
Q('vr',1,"What is an Airflow Variable?",null,
 ["A global key-value setting stored in the metadata DB (or a secrets backend), read with `Variable.get('key')`","A Python variable inside a task","A DAG parameter that cannot change","A log level"],
 "Use Variables for small configuration values, not for data or secrets that need strong governance.");
Q('vr',2,"What is the recommended way to use a Variable inside an operator argument?",null,
 ["A Jinja template such as `{{ var.value.my_key }}` (or `{{ var.json.cfg.field }}`) so it is read when the task runs","`Variable.get()` at the top of the DAG file","Hard-code it","Read it from `os.environ` in the scheduler"],
 "Top-level `Variable.get` hits the database on each file parse.");
Q('vr',3,"What happens to a Variable whose key contains words such as `password`, `secret` or `api_key`?",null,
 ["Its value is automatically masked in the UI and task logs","It cannot be created","It is deleted after one use","It is encrypted but shown in logs"],
 "The secrets masker redacts the value; it is not a substitute for proper access control.");
Q('vr',2,"How can you define a Variable `region` without touching the database?",null,
 ["Set the environment variable `AIRFLOW_VAR_REGION`","Set `AIRFLOW__VARS__REGION`","Create `region.txt` in the DAG folder","Use `os.putenv('region')` in the DAG"],
 "Environment variables and secrets backends are looked up before the metadata DB.");
Q('vr',3,"In what order does Airflow look for a Variable or Connection?",null,
 ["Secrets backend, then environment variables, then the metadata database","Metadata DB, then environment variables, then secrets backend","Environment variables only","Alphabetical by source"],
 "The first match wins, so a secrets backend can override DB values.");
Q('vr',2,"What happens when you call `Variable.get('missing_key')` without a default?",null,
 ["Raises a `KeyError`","Returns None","Returns an empty string","Creates the variable"],
 "Provide a default (`default_var=` in Airflow 2, `default=` in Airflow 3) or handle the exception.");

/* ---------- CONNECTIONS ---------- */
Q('cn',1,"What is a Connection?",null,
 ["Stored credentials and endpoint details for an external system, referenced by `conn_id`","A dependency between two tasks","A network socket of the scheduler","A DAG-to-DAG link"],
 "Operators and hooks take a `conn_id` argument, for example `postgres_conn_id='my_pg'`.");
Q('cn',2,"What is a hook?",null,
 ["A reusable interface to an external system that uses a Connection; operators use hooks internally and you can use them in your own tasks","A webhook receiver","A git hook","A kind of sensor"],
 "Example: `PostgresHook(postgres_conn_id='my_pg').get_pandas_df(sql)`.");
Q('cn',2,"How can a Connection be defined without the UI?",null,
 ["Via the CLI (`airflow connections add`), the API, a secrets backend, or an env var like `AIRFLOW_CONN_MY_PG` in URI or JSON form","Only by editing the database tables","Only inside DAG files","It must be in a cloud console"],
 "Env var and secrets-backend connections do not appear in the metadata DB UI list.");
Q('cn',2,"What is the `Extra` field of a connection for?",null,
 ["JSON with additional, provider-specific parameters such as region, role or SSL options","A comment for humans","A second password","The retry policy"],
 "Check the provider docs for supported keys.");
Q('cn',2,"How are connection passwords protected in the metadata database?",null,
 ["They are encrypted with the Fernet key (`fernet_key` setting)","They are stored in plain text","They are hashed irreversibly","They are not stored"],
 "Rotate and protect the Fernet key, because losing it makes the stored secrets unreadable.");
Q('cn',1,"What is the best practice for credentials used by DAGs?",null,
 ["Store them in Connections or a secrets backend, never hard-coded in DAG files or Git","Put them in the DAG file","Pass them as plain DAG params","Store them in XCom"],
 "Secrets backends: AWS Secrets Manager, GCP Secret Manager, HashiCorp Vault, and others.");

/* ---------- MONITORING ---------- */
Q('mo',1,"Which UI view helps you find slow tasks and see which task runs overlap in time?",null,
 ["Gantt chart (and the task duration view)","Code view","Calendar view","Audit log"],
 "Grid view shows run/task history, Graph view shows the dependency structure.");
Q('mo',2,"Why configure remote logging (S3, GCS, Azure Blob …) in production?",null,
 ["Workers can be ephemeral (containers/pods), so local log files disappear when they stop","It makes tasks run faster","It is required for the scheduler to start","Local logs are never created"],
 "The UI then reads logs from the remote store.");
Q('mo',2,"How can Airflow's internal metrics (scheduler heartbeat, queued tasks, DAG run duration) be exported?",null,
 ["Via StatsD (or OpenTelemetry) to systems such as Prometheus or Grafana","Only through the UI","Via XCom","Metrics are not available"],
 "Enable in `[metrics]` configuration, then alert on scheduler health and task failures.");
Q('mo',2,"What does the `/health` endpoint report?",null,
 ["Status of the metadata database, scheduler heartbeat (and triggerer/DAG processor where applicable)","The result of the last DAG run","Cluster CPU usage","Disk space of the logs"],
 "Use it for load-balancer and Kubernetes probes. (In Airflow 3 it lives under the API server's monitor endpoint.)");
Q('mo',2,"What does the task state `upstream_failed` mean?",null,
 ["The task did not run because an upstream task failed and the trigger rule was not satisfied","The task failed on its own","The upstream DAG failed","The task is retrying"],
 "`skipped` means it was skipped by branching or a sensor soft-fail.");
Q('mo',3,"What is a \"zombie\" task?",null,
 ["A running task instance whose heartbeat stopped (for example the worker died), so the scheduler marks it failed or retries it","A task that never finishes by design","A deleted DAG's leftover task","A task with no upstream"],
 "Tune `scheduler_zombie_task_threshold` and look at worker memory or OOM kills.");

/* ---------- DEPLOYMENT ---------- */
Q('dp',1,"Which Airflow component schedules DAG runs and queues tasks for execution?",null,
 ["The scheduler","The webserver / API server","The triggerer","The metadata database"],
 "Other components: webserver/API server (UI and API), executor + workers, triggerer (deferrable tasks), DAG processor, metadata DB.");
Q('dp',2,"Which executor runs each task in its own Kubernetes pod?",null,
 ["KubernetesExecutor","LocalExecutor","SequentialExecutor","CeleryExecutor"],
 "CeleryExecutor uses long-running workers fed by a message broker (Redis/RabbitMQ). LocalExecutor runs tasks as processes on the scheduler's machine.");
Q('dp',2,"What should the metadata database be in production?",null,
 ["PostgreSQL or MySQL – not SQLite","SQLite","A CSV file","Redis"],
 "SQLite supports only the SequentialExecutor and is for local experiments.");
Q('dp',2,"How do DAG files reach the scheduler and workers in a distributed deployment?",null,
 ["They must be synchronised to all components, for example with git-sync, a shared volume, or baked into the image","Automatically over the metadata DB","Uploaded by the browser to each worker","They are only needed on the webserver"],
 "Every component that parses or runs the DAG needs the same version of the code.");
Q('dp',2,"How can CI catch broken DAG files (import errors) before deployment?",null,
 ["Load the folder with `DagBag` in a test and assert there are no `import_errors` (or run `airflow dags list-import-errors`)","By deploying and watching the UI","With a SQL query","It is impossible"],
 "Add tests for DAG structure too, for example expected task ids and dependencies.");
Q('dp',3,"After upgrading the Airflow version, what must you do before starting the new components?",null,
 ["Run the database migration (`airflow db migrate`, formerly `db upgrade`)","Delete all DAG files","Reset all Variables","Nothing; migration is automatic"],
 "Back up the metadata DB first, and check provider version constraints.");

/* ---------- MORE QUESTIONS ---------- */
Q('dag',1,"What does the acronym DAG stand for?",null,
 ["Directed Acyclic Graph","Data Aggregation Gateway","Dynamic Airflow Generator","Distributed Access Group"],
 "Directed means dependencies have a direction; acyclic means there are no loops.");
Q('dag',2,"What does `catchup=False` do when a DAG is switched on long after its `start_date`?",null,
 ["Only the most recent data interval is scheduled, not all the missed ones","No run is ever scheduled","All missed intervals run at once","The start_date is deleted"],
 "You can still backfill older periods explicitly.");
Q('op',1,"Which operator is commonly used as a no-op placeholder to join or split branches?",null,
 ["EmptyOperator","BashOperator","PythonOperator","EmailOperator"],
 "`EmptyOperator` (formerly DummyOperator) does no work and is useful for structure.");
Q('op',2,"After a `BranchPythonOperator`, a join task is always skipped. Which trigger rule usually fixes it?",null,
 ["`none_failed_min_one_success`","`all_success`","`all_failed`","`one_failed`"],
 "With the default `all_success`, the skipped branch causes the join to be skipped too.");
Q('sn',1,"Which sensor waits for a file to appear on a filesystem?",null,
 ["FileSensor","TimeDeltaSensor","HttpOperator","SQLExecuteQueryOperator"],
 "Object stores have their own sensors, such as `S3KeySensor`.");
Q('sn',3,"Why can many long-waiting sensors in poke mode stall a deployment?",null,
 ["Each occupies a worker slot the whole time it waits","They delete the metadata database","They disable the scheduler permanently","They compile every DAG again"],
 "Use reschedule mode or deferrable sensors, which free the slot while waiting.");
Q('tf',1,"Which decorator turns a Python function into an Airflow task?",null,
 ["`@task`","`@job`","`@operator_only`","`@airflow`"],
 "Calling the decorated function inside a DAG creates a task instance definition.");
Q('tf',2,"How do you run a task in its own virtual environment with TaskFlow?",null,
 ["`@task.virtualenv(requirements=[...])`","`@task(env='new')`","`pip install` inside the DAG top-level code","It is not possible"],
 "There are also `@task.external_python`, `@task.docker` and `@task.kubernetes` variants.");
Q('xc',1,"Where are XCom values stored by default?",null,
 ["In the Airflow metadata database","In the DAG file","In worker memory only","In the browser"],
 "That is why XCom is meant for small values such as paths, IDs and counts.");
Q('xc',2,"A task needs to hand 5 GB of data to the next one. What is the recommended approach?",null,
 ["Write it to object storage or a table and pass only the path or name through XCom","Push the whole DataFrame to XCom","Store it in an Airflow Variable","Print it to the logs"],
 "Orchestrate references, not data.");
Q('sc',1,"Which cron expression runs a DAG every day at 02:30?",null,
 ["`30 2 * * *`","`2 30 * * *`","`* * 30 2 *`","`30 * 2 * *`"],
 "Cron order is minute, hour, day of month, month, day of week.");
Q('sc',3,"What is a custom Timetable used for?",null,
 ["Schedules that cron or timedelta cannot express, such as skipping company holidays","Changing the database schema","Encrypting connections","Sizing the worker pool"],
 "A timetable controls data intervals and when runs are created.");
Q('rt',1,"Which state does a task enter while waiting for its next retry attempt?",null,
 ["`up_for_retry`","`upstream_failed`","`skipped`","`deferred`"],
 "After `retry_delay` passes it is scheduled again.");
Q('rt',2,"Which exception makes a task fail immediately without using its remaining retries?",null,
 ["`AirflowFailException`","`AirflowSkipException`","`KeyError`","`TimeoutError`"],
 "Use it when retrying cannot help, such as invalid input. `AirflowSkipException` marks the task skipped.");
Q('pl',1,"Where can you create and size a pool?",null,
 ["In the UI under Admin → Pools, or with the CLI or API","Only by editing Airflow source code","In the DAG's `tags`","In the operator's docstring"],
 "Then reference it with `pool='name'` on tasks.");
Q('pl',2,"You must allow no more than 3 concurrent calls to a fragile API across many DAGs. What should you use?",null,
 ["A pool with 3 slots assigned to all the tasks that call it","`max_active_runs=3` on one DAG","`retries=3`","A TaskGroup"],
 "Pools are shared across DAGs, unlike per-DAG limits.");
Q('dd',1,"What method creates dynamically mapped task instances?",null,
 ["`.expand()`","`.repeat()`","`.clone_all()`","`.loop()`"],
 "`.partial()` supplies constant arguments and `.expand()` the ones to map over.");
Q('dd',3,"Why should generated DAG IDs and task IDs be deterministic across parses?",null,
 ["Airflow tracks history by these IDs, so changing them creates new objects and orphans history","Random IDs run faster","The UI requires alphabetical order","Otherwise Python cannot import the file"],
 "Sort the config input so ordering is stable.");
Q('tg',1,"Do TaskGroups change how tasks are executed?",null,
 ["No, they are a way to organise tasks in the UI and in task IDs","Yes, each group runs on a separate cluster","Yes, grouped tasks run strictly one by one","Yes, they share one process"],
 "Unlike old SubDAGs, the tasks remain ordinary tasks of the parent DAG.");
Q('tg',2,"Which decorator creates a task group in TaskFlow style?",null,
 ["`@task_group`","`@group_tasks`","`@dag.group`","`@task.group_only`"],
 "Groups can also be mapped dynamically with `.expand()`.");
Q('vr',1,"How do you read a JSON Variable as a Python dict?",null,
 ["`Variable.get('cfg', deserialize_json=True)`","`Variable.json('cfg')`","`Variable.cfg`","`eval(Variable('cfg'))`"],
 "In templates you can use `{{ var.json.cfg }}`.");
Q('vr',2,"Which of these is the best use of Variables?",null,
 ["Small runtime configuration values that may change without a code deployment","Passing data between tasks","Storing large datasets","Replacing version control for DAG code"],
 "Data between tasks belongs in XCom or external storage.");
Q('cn',1,"How do operators usually refer to a stored Connection?",null,
 ["By its `conn_id`","By the password","By the DAG file name","By an IP address hard-coded in the DAG"],
 "For example `postgres_conn_id='warehouse'` or `conn_id=...`.");
Q('cn',2,"What is the advantage of configuring an external secrets backend?",null,
 ["Credentials live in a managed store such as Vault or a cloud secrets manager instead of only the Airflow database","DAGs parse twice as fast","It removes the need for any permissions","It replaces the scheduler"],
 "Airflow can look up both Connections and Variables there.");
Q('mo',1,"Which UI view shows the status of each task across many DAG runs as a matrix?",null,
 ["Grid view","Code view","Connections view","Pools view"],
 "Grid view makes patterns of failure easy to spot.");
Q('mo',3,"How can you be alerted when a pipeline finishes much later than expected?",null,
 ["Use SLA or deadline alerting, or an external check on freshness","Set `retries=0`","Disable logging","Increase `pool_slots`"],
 "The SLA feature changed in Airflow 3, so check the docs for your version. Data freshness monitoring is a robust complement.");
Q('dp',1,"Which component serves the Airflow web interface?",null,
 ["The webserver (called the API server in Airflow 3)","The triggerer","The DAG processor","The executor queue"],
 "The scheduler, database and executor/workers do the orchestration behind it.");
Q('dp',2,"What is the triggerer component needed for?",null,
 ["Running the async triggers of deferred tasks","Parsing cron expressions in the UI","Backing up the database","Building Docker images"],
 "Without a running triggerer, deferrable operators stay deferred.");

const CFG={
 key:'airflowquiz.v1',hue:188,icon:'🌬️',
 title:`Apache Airflow Knowledge Test &amp; Rating`,
 copy:`Airflow knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or design large-scale orchestration platforms.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official Apache Airflow docs, Astronomer's free guides…). Questions assume Airflow 2.7+; notable Airflow 3 differences are mentioned in the explanations.`,
 note:`Version note: Airflow 3 renamed or removed a few things (for example <code>schedule_interval</code> and <code>execution_date</code> are gone, SubDAGs are removed, datasets became assets). The questions use the names that work in both where possible. Try the snippets locally with the free Airflow quick start or Astro CLI.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 ORDER('tf',2,"Arrange the lines to build a TaskFlow DAG. Define the tasks in the order they run.",
 ["@dag(schedule='@daily', start_date=datetime(2026, 1, 1), catchup=False)","def sales_pipeline():","    @task","    def extract():","        return [120, 80, 200]","    @task","    def total(values):","        print(sum(values))","    total(extract())","sales_pipeline()"],
 "Calling the DAG function at the end is what registers it."),
 BLANK('rt',1,"Complete the code to give the task 3 retries, 5 minutes apart.",
`@task(___=3, retry_delay=timedelta(___=5))
def load():
    ...`,
 [['retries'],['minutes']],"`retry_delay` takes a timedelta."),
 BLANK('dag',1,"Complete the line so that `extract` runs first, then both load tasks, and then `check`.",
`extract ___ [load_a, load_b] ___ check`,
 [['>>'],['>>']],"`>>` sets downstream dependencies."),
 BUG('dag',2,"Click the line that slows the scheduler on every DAG parse.",
 ["import requests","from datetime import datetime","from airflow import DAG","rates = requests.get('https://api.example.com/rates').json()","with DAG('fx', start_date=datetime(2026, 1, 1), schedule='@daily') as dag:","    ..."],3,"# make the request inside a task instead",
 "Top-level code runs every time the file is parsed."),
 BLANK('dd',2,"Complete the code to create one mapped task instance for each file.",
`files = list_files()
process.___(path=files)`,
 [['expand']],"Dynamic task mapping decides the count at run time."),
 BLANK('sn',2,"Complete the sensor so that it frees the worker slot between checks.",
`FileSensor(task_id="wait", filepath="/data/in.csv",
           poke_interval=300, mode="___")`,
 [['reschedule']],"In reschedule mode the slot is released while waiting.")
];

registerSubject({id:'airflow',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
