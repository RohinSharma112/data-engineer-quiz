/* Apache Spark & Delta Lake: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (your 40+ items grouped into 19 topics)
   ============================================================ */
const SP='https://spark.apache.org/docs/latest/';
const DL_='https://docs.delta.io/latest/';
const TOPICS=[
 {id:'sa',name:'Spark Fundamentals & Architecture (Driver, Executors, SparkSession)',res:[
  ['Spark docs – Cluster mode overview',SP+'cluster-overview.html'],
  ['Spark docs – Quick start',SP+'quick-start.html'],
  ['Spark docs – Submitting applications',SP+'submitting-applications.html']]},
 {id:'dl',name:'DAG, Lazy Evaluation, Transformations & Actions',res:[
  ['Spark docs – RDD programming guide (transformations/actions)',SP+'rdd-programming-guide.html#rdd-operations'],
  ['Spark docs – Web UI (jobs, stages, DAG)',SP+'web-ui.html'],
  ['PySpark quickstart – DataFrame','https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html']]},
 {id:'rd',name:'RDD, DataFrame & Dataset',res:[
  ['Spark docs – RDD programming guide',SP+'rdd-programming-guide.html'],
  ['Spark docs – Spark SQL, DataFrames and Datasets guide',SP+'sql-programming-guide.html'],
  ['PySpark quickstart – DataFrame','https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html']]},
 {id:'df',name:'DataFrame API',res:[
  ['PySpark API reference – DataFrame','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/dataframe.html'],
  ['PySpark API reference – Functions','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/functions.html'],
  ['Spark By Examples – PySpark tutorial','https://sparkbyexamples.com/pyspark-tutorial/']]},
 {id:'jn',name:'Joins',res:[
  ['Spark SQL reference – JOIN',SP+'sql-ref-syntax-qry-select-join.html'],
  ['Spark SQL – Join strategy hints',SP+'sql-ref-syntax-qry-select-hints.html'],
  ['Spark SQL – Performance tuning (join strategies)',SP+'sql-performance-tuning.html']]},
 {id:'ag',name:'Aggregations',res:[
  ['Spark SQL reference – GROUP BY / ROLLUP / CUBE',SP+'sql-ref-syntax-qry-select-groupby.html'],
  ['PySpark API reference – GroupedData','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/grouping.html'],
  ['Spark SQL – Built-in aggregate functions',SP+'sql-ref-functions-builtin.html']]},
 {id:'wf',name:'Window Functions',res:[
  ['Spark SQL reference – Window functions',SP+'sql-ref-syntax-qry-select-window.html'],
  ['PySpark API reference – Window','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/window.html'],
  ['Spark SQL – Built-in window functions',SP+'sql-ref-functions-builtin.html']]},
 {id:'ud',name:'UDF & Pandas UDF',res:[
  ['PySpark docs – Apache Arrow & pandas UDFs','https://spark.apache.org/docs/latest/api/python/user_guide/sql/arrow_pandas.html'],
  ['Spark SQL – User-defined functions',SP+'sql-ref-functions-udf-scalar.html'],
  ['PySpark API reference – udf / pandas_udf','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/functions.html']]},
 {id:'as',name:'Arrays, Structs & explode()',res:[
  ['Spark SQL – Built-in functions (array / map / struct)',SP+'sql-ref-functions-builtin.html'],
  ['Spark SQL – LATERAL VIEW / generators',SP+'sql-ref-syntax-qry-select-lateral-view.html'],
  ['Spark By Examples – explode()','https://sparkbyexamples.com/pyspark/pyspark-explode-array-and-map-columns-to-rows/']]},
 {id:'ct',name:'Catalyst Optimizer, Tungsten & AQE',res:[
  ['Spark SQL – Performance tuning (incl. AQE)',SP+'sql-performance-tuning.html'],
  ['Spark SQL – EXPLAIN',SP+'sql-ref-syntax-qry-explain.html'],
  ['Databricks blog – Deep dive into Spark SQL\'s Catalyst optimizer','https://www.databricks.com/blog/2015/04/13/deep-dive-into-spark-sqls-catalyst-optimizer.html']]},
 {id:'pt',name:'Partitioning',res:[
  ['Spark docs – Tuning guide',SP+'tuning.html'],
  ['Spark SQL – Generic file source options / partition discovery',SP+'sql-data-sources-parquet.html#partition-discovery'],
  ['PySpark API reference – repartition / coalesce','https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.repartition.html']]},
 {id:'bj',name:'Broadcast Join',res:[
  ['Spark SQL – Join strategy hints',SP+'sql-ref-syntax-qry-select-hints.html'],
  ['Spark SQL – Performance tuning (broadcast threshold)',SP+'sql-performance-tuning.html'],
  ['Spark docs – Broadcast variables',SP+'rdd-programming-guide.html#broadcast-variables']]},
 {id:'ca',name:'Caching',res:[
  ['Spark SQL – Caching data',SP+'sql-performance-tuning.html#caching-data-in-memory'],
  ['Spark docs – RDD persistence',SP+'rdd-programming-guide.html#rdd-persistence'],
  ['PySpark API reference – StorageLevel','https://spark.apache.org/docs/latest/api/python/reference/api/pyspark.StorageLevel.html']]},
 {id:'sh',name:'Shuffle Optimization & Skew Handling',res:[
  ['Spark docs – Tuning guide',SP+'tuning.html'],
  ['Spark SQL – Performance tuning (AQE skew join)',SP+'sql-performance-tuning.html#optimizing-skew-join'],
  ['Spark docs – Monitoring and Web UI',SP+'monitoring.html']]},
 {id:'ss',name:'Structured Streaming & Kafka Integration',res:[
  ['Structured Streaming programming guide',SP+'structured-streaming-programming-guide.html'],
  ['Structured Streaming + Kafka integration guide',SP+'structured-streaming-kafka-integration.html'],
  ['Spark By Examples – Structured Streaming with Kafka','https://sparkbyexamples.com/spark/spark-streaming-with-kafka/']]},
 {id:'wm',name:'Watermarking, Checkpointing & Stateful Streaming',res:[
  ['Structured Streaming – Handling late data & watermarking',SP+'structured-streaming-programming-guide.html#handling-late-data-and-watermarking'],
  ['Structured Streaming – Recovering from failures with checkpointing',SP+'structured-streaming-programming-guide.html#recovering-from-failures-with-checkpointing'],
  ['Structured Streaming – Arbitrary stateful operations',SP+'structured-streaming-programming-guide.html#arbitrary-stateful-operations']]},
 {id:'dd',name:'Delta Lake: ACID & Time Travel',res:[
  ['Delta Lake docs – Introduction',DL_+'delta-intro.html'],
  ['Delta Lake docs – Table batch reads and writes (time travel)',DL_+'delta-batch.html'],
  ['Delta Lake docs – Concurrency control',DL_+'concurrency-control.html'],
  ['Delta Lake docs – Table utility commands (history, restore)',DL_+'delta-utility.html']]},
 {id:'dm',name:'Delta Lake: MERGE, VACUUM, OPTIMIZE & ZORDER',res:[
  ['Delta Lake docs – Table deletes, updates and merges',DL_+'delta-update.html'],
  ['Delta Lake docs – Optimizations (OPTIMIZE, Z-order)',DL_+'optimizations-oss.html'],
  ['Delta Lake docs – Table utility commands (VACUUM)',DL_+'delta-utility.html']]},
 {id:'se',name:'Schema Evolution & Enforcement',res:[
  ['Delta Lake docs – Table batch reads and writes (schema)',DL_+'delta-batch.html'],
  ['Delta Lake docs – Update table schema',DL_+'delta-batch.html#update-table-schema'],
  ['Spark SQL – Parquet schema merging',SP+'sql-data-sources-parquet.html#schema-merging']]}
];

const PRACTICE=[
 ['Spark quickstart (PySpark)','https://spark.apache.org/docs/latest/api/python/getting_started/quickstart_df.html'],
 ['Spark By Examples','https://sparkbyexamples.com/'],
 ['Delta Lake docs','https://docs.delta.io/latest/'],
 ['Databricks Free Edition','https://www.databricks.com/learn/free-edition'],
 ['Google Colab (pip install pyspark)','https://colab.research.google.com/'],
 ['Kaggle Notebooks','https://www.kaggle.com/code'],
 ['Spark UI guide',SP+'web-ui.html']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs/tutorials linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- ARCHITECTURE ---------- */
Q('sa',1,"What is the role of the Spark driver?",null,
 ["It runs your main program, creates the SparkSession, builds the plan/DAG, schedules tasks and coordinates executors","It stores all the data of the cluster","It runs every task of the job itself","It manages disk space on worker nodes"],
 "The driver is the coordinator. Executors do the distributed work. A driver crash fails the application.");
Q('sa',1,"What are executors?",null,
 ["JVM processes on worker nodes that run tasks and hold cached data for the application","Threads inside the driver","The cluster manager's scheduler","A kind of Spark RDD"],
 "Each application gets its own executors. Each executor has a number of cores, so it can run that many tasks in parallel.");
Q('sa',2,"Which snippet creates (or reuses) the unified entry point in PySpark 2.0+?",null,
 ["`SparkSession.builder.appName('x').getOrCreate()`","`new SparkContext('x')` only","`pyspark.start()`","`SQLContext.create()`"],
 "SparkSession unifies SparkContext, SQLContext and HiveContext. The underlying context is available as `spark.sparkContext`.");
Q('sa',2,"Why is calling `df.collect()` on a very large DataFrame dangerous?",null,
 ["It pulls all rows to the driver, which can run out of memory","It deletes the DataFrame","It shuffles data without a limit","It forces a cache on every executor"],
 "Use `limit`, `take`, `show`, write to storage, or aggregate first. `toPandas()` has the same risk.");
Q('sa',2,"Which of these is NOT a cluster manager that Spark can run on?",null,
 ["Hadoop MapReduce","YARN","Kubernetes","Spark Standalone"],
 "Spark runs on its own standalone manager, YARN and Kubernetes (Mesos support was deprecated and later removed). MapReduce is a different engine.");
Q('sa',2,"What is the difference between client and cluster deploy mode?",null,
 ["In cluster mode the driver runs inside the cluster; in client mode it runs on the machine that submitted the job","Client mode runs without executors","Cluster mode is only for streaming","They differ only in logging"],
 "Use cluster mode for production jobs so they do not depend on the submitting machine. Client mode is handy for interactive shells and notebooks.");

/* ---------- DAG / LAZY / TRANSFORMATIONS / ACTIONS ---------- */
Q('dl',1,"Which of these is an ACTION?",null,
 ["`df.count()`","`df.filter('a > 1')`","`df.select('a')`","`df.withColumn('b', F.lit(1))`"],
 "Actions (count, collect, show, write, take, reduce...) trigger execution. The others only extend the logical plan.");
Q('dl',1,"What does lazy evaluation mean in Spark?",null,
 ["Transformations only build a plan; nothing runs until an action is called","Spark runs queries slowly on purpose","Data is read only when a file is opened by hand","Spark skips transformations that look redundant"],
 "Laziness lets Catalyst see the whole plan and optimise it (reorder filters, prune columns) before running.");
Q('dl',2,"Which operation causes a shuffle (wide transformation)?",null,
 ["`df.groupBy('k').agg(F.sum('v'))`","`df.filter('v > 0')`","`df.select('k', 'v')`","`df.withColumn('x', F.col('v') * 2)`"],
 "Narrow transformations (filter, select, map) work partition-by-partition. Wide ones (groupBy, most joins, distinct, repartition) need data exchanged between partitions.");
Q('dl',2,"What creates a boundary between two stages in the DAG?",null,
 ["A shuffle (wide dependency)","Every transformation","Every call to `show()`","A change of column name"],
 "Narrow transformations are pipelined into one stage. Each stage is split into one task per partition.");
Q('dl',3,"You call `count()` and then `show()` on the same UNCACHED DataFrame built from a file. What happens?",null,
 ["The lineage is evaluated again for each action, including re-reading the file","The second action reuses the first result automatically","Spark raises an error","Only the first action runs"],
 "Spark does not remember results between actions. Use `cache()`/`persist()` if the DataFrame is reused.");
Q('dl',2,"What is lineage (the RDD/DataFrame dependency graph) mainly used for?",null,
 ["Fault tolerance: lost partitions can be recomputed from their parents","Encrypting data","Choosing column types","Counting rows faster"],
 "That is the \"resilient\" in RDD. Checkpointing truncates a long lineage.");

/* ---------- RDD / DATAFRAME / DATASET ---------- */
Q('rd',1,"What is an RDD?",null,
 ["An immutable, partitioned collection of records distributed across the cluster (Spark's low-level API)","A SQL table stored in Hive","A type of cluster manager","A streaming source"],
 "RDD = Resilient Distributed Dataset. Operations produce new RDDs; they never modify the old one.");
Q('rd',2,"What do DataFrames offer that raw RDDs do not?",null,
 ["A schema, so Catalyst and Tungsten can optimise execution","Lower-level control of every record","Automatic caching","Support for Python only"],
 "Because Spark knows column names and types, it can prune columns, push filters, pick join strategies and use compact binary memory formats.");
Q('rd',2,"Which statement about the typed Dataset API is true?",null,
 ["Typed Datasets are available in Scala and Java; in Python you use DataFrames (a Dataset of Row)","Datasets are available only in Python","Datasets cannot use Catalyst","Datasets replace Spark SQL"],
 "In Scala/Java, `DataFrame = Dataset[Row]`. PySpark has no compile-time typed Dataset.");
Q('rd',1,"Are RDDs and DataFrames mutable?",null,
 ["No – transformations return a new object and leave the original unchanged","Yes – `withColumn` modifies the DataFrame in place","Only RDDs are mutable","Only DataFrames are mutable"],
 "That is why you must assign the result: `df = df.withColumn(...)`.");
Q('rd',3,"Why can `df.rdd.map(lambda r: ...)` be slower than an equivalent column expression?",null,
 ["Catalyst/Tungsten cannot see inside the lambda, and rows must be serialised to Python and back","RDD maps are always single-threaded","The DataFrame is cached twice","Lambdas are not allowed in Spark"],
 "Column expressions stay inside the JVM optimiser. Opaque functions on RDDs (or typed Dataset lambdas) are black boxes.");
Q('rd',2,"When might you still choose RDDs?",null,
 ["For unstructured data or fine-grained control over partitioning and low-level operations","For all SQL analytics","To use Catalyst optimisations","To read Parquet efficiently"],
 "For most structured work, DataFrames/SQL are the better choice.");

/* ---------- DATAFRAME API ---------- */
Q('df',1,"What happens if you call `df.withColumn('x', F.col('a') * 2)` and `x` already exists?",null,
 ["The existing column `x` is replaced in the returned DataFrame","An error is raised","A second column named x is added","The original DataFrame is changed in place"],
 "`withColumn` adds a new column or replaces one with the same name, and returns a new DataFrame.");
Q('df',2,"Which filter correctly keeps the rows where a=1 AND b=2?",null,
 ["`df.filter((F.col('a') == 1) & (F.col('b') == 2))`","`df.filter(F.col('a') == 1 and F.col('b') == 2)`","`df.filter(F.col('a') == 1 & F.col('b') == 2)`","`df.filter(F.col('a') == 1, or, F.col('b') == 2)`"],
 "Use `&`, `|`, `~` on Columns, and wrap each comparison in parentheses (operator precedence). Python's `and` cannot combine Columns.");
Q('df',2,"When you call `df.dropDuplicates(['id'])`, which row is kept for each id?",null,
 ["An arbitrary one – it is not guaranteed which","The first by insertion order","The one with the largest value","The last one"],
 "To keep a specific row (e.g. the latest), use a window with `row_number()` ordered by timestamp and filter to 1.");
Q('df',2,"What happens to rows where status is NULL when you run `df.filter(F.col('status') != 'X')`?",null,
 ["They are excluded, because `NULL != 'X'` is NULL (not true)","They are included","An error is raised","They become 'X'"],
 "Spark follows SQL three-valued logic. Use `F.col('status').isNull() | (F.col('status') != 'X')`, or `eqNullSafe`.");
Q('df',3,"Adding hundreds of columns with `withColumn` in a Python loop is slow. Why is this, and what is a better approach?",null,
 ["Each call adds a projection and the plan analysis grows quickly; use a single `select`/`withColumns` (3.3+)","withColumn is deprecated","Python loops cannot run on Spark","Columns must be added in the executor"],
 "Build a list of expressions and apply them in one `select(*cols)`.");
Q('df',1,"How are `df.where(...)` and `df.filter(...)` related?",null,
 ["Aliases – they do exactly the same thing","Different: where is for SQL only","Different: filter is lazy, where is an action","Both removed in Spark 3"],
 "Both accept a Column expression or a SQL string.");

/* ---------- JOINS ---------- */
Q('jn',1,"What is the default join type for `df1.join(df2, 'id')`?",null,
 ["inner","left","outer","cross"],
 "Pass `how='left'`, `'full'`, `'left_semi'`, `'left_anti'` and so on to change it.");
Q('jn',2,"Which join type returns customers that have NO orders?",null,
 ["`customers.join(orders, 'cust_id', 'left_anti')`","`customers.join(orders, 'cust_id', 'left_semi')`","`customers.join(orders, 'cust_id', 'inner')`","`customers.join(orders, 'cust_id', 'full')`"],
 "left_anti returns only left rows with no match. left_semi returns left rows that do have a match (and only the left columns).");
Q('jn',2,"Which join strategy does Spark typically use for an equi-join of two LARGE tables?",null,
 ["Sort-merge join","Broadcast hash join","Broadcast nested loop join","Cartesian product"],
 "Both sides are shuffled and sorted by the join key. Broadcast hash join is chosen when one side is small enough.");
Q('jn',2,"After `df1.join(df2, df1.id == df2.id)` the result has two `id` columns. What problem does this cause?",null,
 ["Selecting `id` becomes ambiguous – join with `on='id'`, alias, or drop one","The join fails","Spark merges them automatically","Both columns are NULL"],
 "A join using the column NAME (`on='id'`) keeps a single id column for inner/left joins.");
Q('jn',3,"Two rows both have NULL join keys. Do they match in `df1.join(df2, df1.k == df2.k)`?",null,
 ["No – NULL == NULL is NULL; use `df1.k.eqNullSafe(df2.k)` to match NULLs","Yes, NULLs always match","Only in left joins","Only after caching"],
 "`eqNullSafe` (the `<=>` operator in SQL) treats NULL as equal to NULL.");
Q('jn',3,"Why is a non-equi (range) join often very slow?",null,
 ["Hash and sort-merge strategies need equality keys, so Spark may fall back to a nested-loop or cartesian-style join","Range joins always spill to disk","They cannot be executed","They disable AQE permanently"],
 "Consider bucketing the range, adding an equality key (such as a time bucket) or using a range-join hint on Databricks.");

/* ---------- AGGREGATIONS ---------- */
Q('ag',1,"What is required after `df.groupBy('dept')` to get a DataFrame?",null,
 ["An aggregation such as `.agg(...)`, `.count()` or `.sum('x')`","Nothing – it is already a DataFrame","`.collect()`","`.cache()`"],
 "`groupBy` returns a GroupedData object; aggregation turns it back into a DataFrame.");
Q('ag',2,"How do `F.count('*')` and `F.count('col')` differ?",null,
 ["`count('col')` ignores NULLs; `count('*')` counts all rows","`count('*')` ignores NULLs","They are identical","`count('col')` counts distinct values"],
 "Same behaviour as SQL.");
Q('ag',2,"What is `approx_count_distinct` for?",null,
 ["A fast, memory-friendly approximate distinct count (HyperLogLog++, default ~5% error)","An exact distinct count","Counting NULLs","Counting rows per partition"],
 "`countDistinct` is exact but needs more memory and a bigger shuffle.");
Q('ag',2,"What is the difference between `collect_list` and `collect_set`?",null,
 ["`collect_list` keeps duplicates; `collect_set` removes them (neither guarantees ordering)","`collect_set` keeps duplicates","`collect_list` sorts the output","Both return one scalar"],
 "Sort the array with `array_sort` or order within a window if order matters.");
Q('ag',2,"Why is `reduceByKey` generally better than `groupByKey` on RDDs?",null,
 ["It combines values on each partition (map-side) before shuffling, so less data moves","It avoids all shuffles","It sorts the data","It caches the RDD"],
 "DataFrame `groupBy().agg()` does the same with partial aggregation automatically.");
Q('ag',3,"How many grouping sets does `cube('a', 'b', 'c')` produce?",null,
 ["8 (2³: every combination)","4","3","7"],
 "`rollup(a,b,c)` gives n+1 = 4 hierarchical sets. `cube` gives 2ⁿ = 8.");

/* ---------- WINDOW FUNCTIONS ---------- */
Q('wf',1,"Which expression defines a window of rows for each department, ordered by salary?",null,
 ["`Window.partitionBy('dept').orderBy('salary')`","`Window.groupBy('dept').sort('salary')`","`df.window('dept')`","`F.window('dept', 'salary')`"],
 "Use it with `.over(w)`, for example `F.row_number().over(w)`.");
Q('wf',2,"What is the standard way to get the top 3 earners per department?",null,
 ["`row_number()` (or `dense_rank()`) over a window partitioned by dept and ordered by salary desc, then filter `<= 3`","`df.limit(3)`","`df.groupBy('dept').head(3)`","`df.orderBy('salary').take(3)`"],
 "`limit` is global, not per group. Use `dense_rank` if you want ties included.");
Q('wf',2,"A window has `orderBy` but no explicit frame. What is the default frame?",null,
 ["RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW (so aggregates become running values)","The whole partition","The current row only","The previous row only"],
 "Without orderBy, the frame is the entire partition.");
Q('wf',2,"What does `F.lag('x', 1).over(w)` return for the first row of each partition?",null,
 ["NULL (unless a default is given)","0","The row's own value","An error"],
 "`lag(col, offset, default)`. `lead` looks forward.");
Q('wf',3,"Which window gives a 3-row moving average (current row plus two before)?",null,
 ["`Window.orderBy('d').rowsBetween(-2, 0)`","`Window.orderBy('d').rangeBetween(-2, 0)`","`Window.orderBy('d').rowsBetween(0, 2)`","`Window.partitionBy('d')`"],
 "`rowsBetween` counts physical rows. `rangeBetween` uses value offsets on the ordering column (for example 2 days).");
Q('wf',3,"What is the problem with a window that has `orderBy` but NO `partitionBy`?",null,
 ["All data moves into a single partition, creating a bottleneck (Spark logs a warning)","The query is rejected","It returns wrong results","It forces a broadcast"],
 "Always partition by a key unless you truly need a global ordering over a small dataset.");

/* ---------- UDF / PANDAS UDF ---------- */
Q('ud',1,"Why should you prefer built-in functions over Python UDFs?",null,
 ["UDFs are opaque to Catalyst and incur JVM↔Python serialisation costs per row","Built-in functions are always written in Python","UDFs cannot return values","UDFs only work with RDDs"],
 "Built-ins are optimised and run inside the JVM.");
Q('ud',2,"How do you define a Python UDF that returns an integer?",null,
 ["`F.udf(lambda s: len(s), 'int')` (or `@F.udf('int')`)","`spark.define(len)`","`F.python(len)`","`df.udf(len)`"],
 "Use `spark.udf.register('name', fn, 'int')` to call it from SQL.");
Q('ud',2,"Why is a pandas UDF usually faster than a regular Python UDF?",null,
 ["It transfers columnar batches with Apache Arrow and processes whole pandas Series at once","It runs on the driver","It compiles to Scala","It avoids Python entirely"],
 "Regular UDFs pickle row by row. Vectorised pandas UDFs amortise the overhead across batches.");
Q('ud',2,"How do you apply an arbitrary pandas function to each group of a DataFrame?",null,
 ["`df.groupBy('k').applyInPandas(func, schema)`","`df.groupBy('k').mapPandas(func)`","`df.toPandas().groupby('k')` on the executors","`df.udf.groupBy('k')`"],
 "`func` receives a pandas DataFrame per group and returns a pandas DataFrame matching the declared schema.");
Q('ud',3,"A Python UDF does `s.upper()` and some input rows are NULL. What happens?",null,
 ["The UDF receives `None`, so `None.upper()` raises an exception and the task fails","Spark skips NULL rows automatically","NULL is converted to an empty string","The UDF returns NULL for those rows"],
 "Handle None inside the UDF, or filter/`coalesce` before calling it.");
Q('ud',3,"A UDF is declared with return type `IntegerType`, but your Python code returns the float 3.5. What does Spark give you?",null,
 ["NULL – a type mismatch silently produces null","3","3.5","A compile-time error"],
 "Spark does not raise on this mismatch. Cast results to the declared type inside the function.");

/* ---------- ARRAYS / STRUCTS / EXPLODE ---------- */
Q('as',1,"What does `explode` do to an array column?",null,
 ["It produces one output row per array element; rows with NULL or empty arrays disappear","It joins the array into a string","It sorts the array","It creates one column per element"],
 "The other columns of the row are repeated for each element.");
Q('as',2,"How do you keep rows whose array is NULL or empty when exploding?",null,
 ["`F.explode_outer`","`F.explode(..., keep=True)`","`F.posexplode_all`","`F.flatten`"],
 "`explode_outer` emits one row with NULL instead of dropping the row.");
Q('as',2,"What does `F.posexplode('arr')` return?",null,
 ["Two columns: the element position (`pos`) and the element (`col`)","Only the positions","The array length","One row per distinct value"],
 "Handy when the order of elements matters.");
Q('as',2,"How do you read the `city` field of a struct column `address`?",null,
 ["`F.col('address.city')` or `F.col('address')['city']`","`F.col('address').city()`","`F.col('address->city')`","`F.col('address[city]')`"],
 "Use `address.*` in a select to expand all fields.");
Q('as',1,"Which expression tests whether an array column `tags` contains 'spark'?",null,
 ["`F.array_contains('tags', 'spark')`","`F.col('tags').has('spark')`","`F.col('tags') == 'spark'`","`F.in_array('tags', 'spark')`"],
 "Returns a boolean column; NULL if the array is NULL.");
Q('as',3,"You want to keep only the positive numbers in an array column without exploding it. What should you use?",null,
 ["The higher-order function `F.filter('nums', lambda x: x > 0)` (Spark 3.1+)","`explode` then `groupBy`, as there is no alternative","`F.array_remove` with a lambda","`df.filter` on the array column"],
 "Higher-order functions (`transform`, `filter`, `exists`, `aggregate`) work on arrays in place and avoid a shuffle.");

/* ---------- CATALYST / TUNGSTEN / AQE ---------- */
Q('ct',1,"What does the Catalyst optimizer do?",null,
 ["It turns your query into a logical plan, applies rule-based/cost-based optimisations, and chooses a physical plan","It manages cluster resources","It stores data in Parquet","It encrypts shuffle files"],
 "Stages: parsed → analysed → optimised logical plan → physical plan → code generation.");
Q('ct',2,"What are predicate pushdown and column pruning?",null,
 ["Filters and column selections are pushed down to the data source so less data is read","Filters are moved to the driver","Columns are deleted after the shuffle","Predicates are cached"],
 "With Parquet, only the needed columns and row groups matching the filter are read.");
Q('ct',2,"Which of these best describes Tungsten?",null,
 ["An execution engine using compact binary memory management and whole-stage code generation","A SQL parser","A cluster manager","A streaming connector"],
 "It cuts JVM object overhead and garbage collection, and fuses operators into tight generated code.");
Q('ct',2,"Which of these is an Adaptive Query Execution (AQE) feature?",null,
 ["Coalescing small shuffle partitions, switching join strategy and splitting skewed partitions at runtime","Automatically adding indexes","Rewriting the user's Python code","Choosing the cluster size"],
 "AQE uses runtime shuffle statistics. It is on by default since Spark 3.2 (`spark.sql.adaptive.enabled`).");
Q('ct',3,"In `explain()` output you see `AdaptiveSparkPlan isFinalPlan=false`. What does it mean?",null,
 ["AQE is enabled and the plan may still change at runtime; the final plan is known after execution","The query failed","AQE is disabled","The plan is final and cached"],
 "Look at the Spark UI SQL tab after the query ends to see the final adaptive plan.");
Q('ct',2,"In a physical plan, what does the `*(1)` prefix on an operator mean?",null,
 ["The operator is part of whole-stage code generation (codegen stage 1)","The operator ran once","The operator uses 1 core","The operator is deprecated"],
 "Operators sharing the same number are fused into one generated function.");

/* ---------- PARTITIONING ---------- */
Q('pt',1,"What is the key difference between `repartition(n)` and `coalesce(n)`?",null,
 ["`repartition` does a full shuffle and can increase or decrease partitions; `coalesce` only decreases them and avoids a full shuffle","They are the same","`coalesce` increases partitions","`repartition` never shuffles"],
 "Use `coalesce` to cut partitions cheaply, for example before writing. Note it can produce uneven partitions.");
Q('pt',2,"What is the default value of `spark.sql.shuffle.partitions`?",null,
 ["200","8","1","Equal to the number of cores"],
 "Often too many for small data and too few for huge data. AQE can coalesce small ones automatically.");
Q('pt',2,"What does `df.write.partitionBy('date').parquet(path)` do?",null,
 ["Writes a directory per date value (`date=2025-01-01/`), enabling partition pruning on reads","Splits the DataFrame into exactly one file per row","Sorts the data globally","Encrypts each date"],
 "Queries filtering on `date` read only the matching directories.");
Q('pt',2,"Why is `partitionBy('user_id')` on a table with millions of users a bad idea?",null,
 ["It creates a huge number of tiny directories and files (small-file problem)","It is not allowed","It drops duplicates","It is faster than partitioning by date"],
 "Partition by low-to-medium cardinality columns (for example date or country).");
Q('pt',3,"What is the default of `spark.sql.files.maxPartitionBytes`, which controls input split size for file sources?",null,
 ["128 MB","1 MB","1 GB","10 MB"],
 "A common target for partition size is roughly 100–200 MB.");
Q('pt',2,"What does `df.repartition('key')` guarantee?",null,
 ["Rows with the same key land in the same partition (hash partitioning)","The data is sorted by key","Exactly one row per partition","The number of partitions is 1"],
 "`repartitionByRange` partitions into ordered key ranges instead.");

/* ---------- BROADCAST JOIN ---------- */
Q('bj',1,"What is a broadcast join?",null,
 ["The small table is copied to every executor so the large table does not need to be shuffled","Both tables are broadcast to the driver","A join over streaming data","A join that uses only the broadcast variable API"],
 "It turns a shuffle-based join into a map-side hash join.");
Q('bj',2,"How do you force a broadcast of the small DataFrame?",null,
 ["`big.join(F.broadcast(small), 'id')`","`big.join(small.cache(), 'id')`","`big.broadcast(small)`","`F.join(big, small, 'broadcast')`"],
 "The SQL equivalent is `/*+ BROADCAST(small) */`.");
Q('bj',2,"What is the default of `spark.sql.autoBroadcastJoinThreshold`?",null,
 ["10 MB (set to -1 to disable)","100 MB","1 GB","Unlimited"],
 "Spark broadcasts a side automatically if its estimated size is below this.");
Q('bj',3,"What can go wrong when you broadcast a table that is too large?",null,
 ["Driver/executor out-of-memory errors or a broadcast timeout (`spark.sql.broadcastTimeout`, 300 s default)","The join silently drops rows","Spark returns wrong results","Nothing; broadcast is always safe"],
 "The table is collected to the driver first, then sent to all executors.");
Q('bj',3,"For `small LEFT JOIN big`, can Spark broadcast the small (left) table?",null,
 ["No – in a left outer join only the right side can be broadcast","Yes, always","Yes, only with caching","No – broadcast works only for inner joins"],
 "The side that must be fully preserved cannot be the broadcast side. Rewrite the join or flip it to a right join if appropriate.");
Q('bj',2,"How does a broadcast VARIABLE (`sc.broadcast(x)`) differ from a broadcast join?",null,
 ["A broadcast variable ships a read-only value to executors for use in functions; a broadcast join is a SQL join strategy","They are identical","Broadcast variables are writeable by executors","Broadcast joins only work in Scala"],
 "Both avoid sending the same data with every task.");

/* ---------- CACHING ---------- */
Q('ca',1,"When is a DataFrame actually materialised after you call `df.cache()`?",null,
 ["On the first action that uses it – `cache()` itself is lazy","Immediately","Only after `unpersist()`","At cluster start"],
 "A common trick is to run `df.count()` to populate the cache.");
Q('ca',2,"What is the default storage level of `DataFrame.cache()`?",null,
 ["MEMORY_AND_DISK","MEMORY_ONLY","DISK_ONLY","OFF_HEAP"],
 "Partitions that do not fit in memory spill to disk. (The old RDD `cache()` default is MEMORY_ONLY.)");
Q('ca',2,"When is caching worthwhile?",null,
 ["When an expensive DataFrame is reused by several actions","For every DataFrame, always","When data is used only once","Only for streaming"],
 "Caching uses memory that other work could use, so cache selectively and `unpersist()` when finished.");
Q('ca',2,"How do you remove a DataFrame from the cache?",null,
 ["`df.unpersist()`","`df.drop()`","`df.clear()`","`spark.stop()` only"],
 "Cached data also gets evicted in LRU order when memory is needed.");
Q('ca',3,"With storage level MEMORY_ONLY, what happens to partitions that do not fit in memory?",null,
 ["They are not cached and are recomputed from lineage when needed","They are spilled to disk","The job fails","They are cached on the driver"],
 "MEMORY_AND_DISK spills them to disk instead.");
Q('ca',3,"How does `checkpoint()` differ from `cache()`?",null,
 ["Checkpoint writes to reliable storage and truncates the lineage; cache keeps the lineage and lives in executor storage","They are the same","Cache truncates lineage","Checkpoint is lazy and cache is eager"],
 "Checkpointing helps with very long lineages (iterative algorithms) and survives executor loss.");

/* ---------- SHUFFLE / SKEW ---------- */
Q('sh',1,"What is a shuffle?",null,
 ["Redistribution of data across partitions and executors, involving disk and network I/O","Randomly sorting a DataFrame","A caching strategy","A type of join hint"],
 "Shuffles are among the most expensive operations in Spark.");
Q('sh',2,"Which technique reduces shuffle cost?",null,
 ["Filter early, broadcast small tables and avoid unnecessary groupBy/distinct/repartition","Increase the number of columns","Disable AQE","Collect data to the driver first"],
 "Less data going into the shuffle, and fewer shuffles, means faster jobs.");
Q('sh',2,"What is bucketing (`bucketBy`) useful for?",null,
 ["Pre-distributing data by a key on write so joins/aggregations on that key can skip the shuffle","Making files smaller","Sorting output files by name","Caching data"],
 "Both tables need the same bucket column and compatible bucket counts, and be saved as tables (`saveAsTable`).");
Q('sh',2,"Which symptom in the Spark UI suggests data skew?",null,
 ["A few tasks in a stage take far longer or process far more data than the median task","All tasks finish at the same time","The driver has high memory","Stages are skipped"],
 "Check the stage's task-time and shuffle-read summary (min / median / max).");
Q('sh',3,"What is key salting?",null,
 ["Adding a random suffix to a hot key to spread it over several partitions (and replicating the other side), then aggregating again","Encrypting join keys","Removing NULL keys","Sorting keys alphabetically"],
 "Salting trades extra data volume for balanced work. AQE skew handling often avoids the need.");
Q('sh',2,"Which AQE setting splits oversized partitions in sort-merge joins?",null,
 ["`spark.sql.adaptive.skewJoin.enabled`","`spark.sql.skew.split`","`spark.shuffle.compress`","`spark.sql.broadcastTimeout`"],
 "Skewed partitions are split into smaller sub-partitions and the matching side is replicated.");

/* ---------- STRUCTURED STREAMING / KAFKA ---------- */
Q('ss',1,"What is the Structured Streaming programming model?",null,
 ["A stream is treated as an unbounded table, and your query is incrementally applied as new rows arrive","Spark reprocesses all history every second","A separate API unrelated to DataFrames","An RDD-only API"],
 "You write batch-like DataFrame code; the engine runs it incrementally.");
Q('ss',2,"Which output mode writes the ENTIRE result table on every trigger?",null,
 ["complete","append","update","overwrite"],
 "Append writes only new final rows, update writes changed rows, and complete requires aggregations.");
Q('ss',2,"A Kafka source DataFrame has binary `key` and `value` columns. How do you read the JSON payload?",null,
 ["Cast `value` to string and parse it, for example with `from_json(col('value').cast('string'), schema)`","`value` is already a struct","Use `explode('value')`","Call `spark.json('value')`"],
 "Other columns: topic, partition, offset, timestamp, timestampType.");
Q('ss',2,"Which options are essential to read from Kafka?",null,
 ["`kafka.bootstrap.servers` and one of `subscribe` / `subscribePattern` / `assign`","`kafka.url` and `kafka.table`","`zookeeper.connect` only","`path` and `format=json`"],
 "Use `.format('kafka')` with `readStream`.");
Q('ss',3,"What does `trigger(availableNow=True)` do (Spark 3.3+)?",null,
 ["Processes all currently available data in one or more batches and then stops the query","Runs the query forever as fast as possible","Triggers once per hour","Disables checkpointing"],
 "It is the recommended replacement for `Trigger.Once` for incremental batch-style jobs.");
Q('ss',3,"What is needed for end-to-end exactly-once semantics in Structured Streaming?",null,
 ["A replayable source (for example Kafka offsets), checkpointing, and an idempotent or transactional sink","Only a larger cluster","Only the update output mode","Nothing – it is automatic for any sink"],
 "The engine tracks offsets in the checkpoint and the sink must handle re-executed batches idempotently (Delta does).");

/* ---------- WATERMARK / CHECKPOINT / STATEFUL ---------- */
Q('wm',1,"What is stored in a streaming query's checkpoint location?",null,
 ["Source offsets, state store data and metadata, so the query can restart where it left off","Only the final output files","The user's Python code","Spark logs"],
 "Set it with `.option('checkpointLocation', path)`. Use a reliable (HDFS or cloud) path, one per query.");
Q('wm',2,"What does `withWatermark('eventTime', '10 minutes')` do?",null,
 ["Tells Spark how late data may arrive so old state can be dropped","Delays all output by 10 minutes","Limits the query to 10 minutes of runtime","Sorts data by eventTime"],
 "It bounds the state kept for windowed aggregations, deduplication and stream-stream joins.");
Q('wm',2,"The max event time seen is 12:30 and the delay threshold is 10 minutes. What is the watermark?",null,
 ["12:20","12:40","12:30","12:10"],
 "Watermark = max event time seen − delay threshold.");
Q('wm',3,"With a watermark of 12:20, an event with event time 12:15 arrives for a windowed aggregation. What can happen?",null,
 ["It is considered too late and may be dropped – results for windows older than the watermark are not guaranteed to include it","It is always included","The query fails","It is moved to 12:20 automatically"],
 "Watermarks guarantee that data within the threshold is processed; later data may or may not be.");
Q('wm',2,"What happens to the state of a streaming aggregation on event time when there is NO watermark?",null,
 ["It grows without bound, because Spark never knows when a window is finished","It is dropped every minute","It is stored only on the driver","Nothing; there is no state"],
 "Unbounded state eventually exhausts memory or the state store. Watermarks fix that.");
Q('wm',3,"Why is a watermark also needed for stream-stream joins and streaming deduplication on event time?",null,
 ["So Spark can discard old buffered rows/keys instead of keeping them forever","To change the join type","To order the output","To enable Kafka"],
 "Without it, Spark must remember every row (or key) it has seen, in case a match arrives later.");

/* ---------- DELTA: ACID & TIME TRAVEL ---------- */
Q('dd',1,"What is Delta Lake?",null,
 ["An open storage layer that adds ACID transactions and a transaction log on top of Parquet files in a data lake","A new cluster manager","A streaming source","A SQL dialect"],
 "Data is Parquet; the `_delta_log` directory records every commit.");
Q('dd',2,"How is the Delta transaction log stored?",null,
 ["Ordered JSON commit files in `_delta_log`, with periodic Parquet checkpoint files (every 10 commits)","In a separate relational database","In the driver's memory only","As one huge CSV file"],
 "Readers replay the log (starting from the latest checkpoint) to find the current set of data files.");
Q('dd',2,"How do you read a Delta table as it was at version 3?",null,
 ["`spark.read.format('delta').option('versionAsOf', 3).load(path)`","`spark.read.format('delta').option('snapshot', 3).load(path)`","`spark.read.delta(3, path)`","`df.rollback(3)`"],
 "SQL: `SELECT * FROM t VERSION AS OF 3`. You can also use `timestampAsOf`.");
Q('dd',2,"Which command shows the table's versions, operations and timestamps?",null,
 ["`DESCRIBE HISTORY t`","`SHOW VERSIONS t`","`SELECT * FROM t.history`","`EXPLAIN t`"],
 "The output includes version, timestamp, operation and operationParameters.");
Q('dd',3,"How does Delta Lake handle two concurrent writers?",null,
 ["Optimistic concurrency control: each commits if no conflict is detected, otherwise one fails (for example ConcurrentAppendException) and must retry","Writers take a global lock on the table","Last writer silently wins","Concurrent writes are not allowed"],
 "Conflicts depend on the isolation level (WriteSerializable is the default) and on which files each operation touched.");
Q('dd',2,"How do you roll back a Delta table to an earlier version?",null,
 ["`RESTORE TABLE t TO VERSION AS OF n`","`ROLLBACK TABLE t`","`UNDO t n`","`VACUUM t RETAIN n`"],
 "RESTORE creates a NEW commit that makes the table look like version n again.");

/* ---------- DELTA: MERGE / VACUUM / OPTIMIZE / ZORDER ---------- */
Q('dm',1,"What does this statement do?",
`MERGE INTO target t
USING updates s
ON t.id = s.id
WHEN MATCHED THEN UPDATE SET *
WHEN NOT MATCHED THEN INSERT *`,
 ["An upsert: updates existing rows and inserts new ones","Deletes all rows in target","Copies target into updates","Creates an index on id"],
 "Add `WHEN MATCHED AND ... THEN DELETE` to handle deletes. Newer versions also support `WHEN NOT MATCHED BY SOURCE`.");
Q('dm',3,"A MERGE fails because multiple source rows match the same target row. What is the usual fix?",null,
 ["Deduplicate the source on the merge key (for example with row_number) before merging","Increase executor memory","Run VACUUM first","Disable ACID"],
 "The result would be ambiguous, so Delta refuses to guess.");
Q('dm',2,"What does `VACUUM` do, and what is its default retention period?",null,
 ["Deletes data files no longer referenced by the table and older than the retention period – 7 days by default","Compacts small files, 1 GB target","Deletes old Delta log JSON files only","Reclaims driver memory"],
 "Shorter retention than the default is blocked unless you disable the safety check, because it can break concurrent readers and time travel.");
Q('dm',2,"After running `VACUUM` with the default retention, what is the effect on time travel?",null,
 ["You cannot time-travel to versions whose data files were removed (older than the retention period)","Nothing changes","All history is kept forever","Only the latest version remains and tables become read-only"],
 "Time travel depends on retaining old data files. Balance storage cost against how much history you need.");
Q('dm',2,"What problem does `OPTIMIZE` solve?",null,
 ["The small-files problem – it compacts many small files into fewer, larger ones","Duplicate rows","Schema drift","Slow Kafka reads"],
 "Compaction improves read performance. The target file size is about 1 GB by default.");
Q('dm',3,"What does `OPTIMIZE t ZORDER BY (country, device)` do?",null,
 ["Co-locates related values in the same files so data skipping works better for filters on those columns","Sorts the whole table by country only","Partitions the table by those columns","Adds a unique constraint"],
 "Z-ordering is multi-dimensional clustering. You cannot Z-order by partition columns. Newer Delta versions also offer liquid clustering as an alternative.");

/* ---------- SCHEMA EVOLUTION ---------- */
Q('se',1,"By default, what happens if you append a DataFrame with a different schema to a Delta table?",null,
 ["The write fails with a schema mismatch error (schema enforcement)","The new columns are added automatically","Extra columns are silently dropped","The table is recreated"],
 "Enforcement protects data quality. Evolution has to be requested explicitly.");
Q('se',2,"How do you allow a write to add new columns to a Delta table?",null,
 ["`.option('mergeSchema', 'true')` on the write","`.option('addColumns', 'true')`","`.mode('evolve')`","`.option('overwriteSchema', 'true')` with append"],
 "mergeSchema adds new columns (and allows some safe type widening).");
Q('se',2,"What is `overwriteSchema` used for?",null,
 ["Replacing the table's schema entirely together with `mode('overwrite')`","Merging schemas on append","Validating schemas","Renaming the table"],
 "It lets you make changes mergeSchema cannot, such as changing a column type, at the cost of rewriting the data.");
Q('se',2,"How do you enable automatic schema evolution for MERGE with `UPDATE SET *` / `INSERT *`?",null,
 ["Set `spark.databricks.delta.schema.autoMerge.enabled = true`","Add `WITH SCHEMA EVOLUTION` to every Spark job","It is always on","Use VACUUM first"],
 "Then new source columns are added to the target during the merge.");
Q('se',3,"Which change is handled by `mergeSchema` WITHOUT rewriting the table?",null,
 ["Adding a new nullable column","Changing a string column to int","Dropping a column","Renaming a column"],
 "Drops and renames need column mapping mode. Incompatible type changes need `overwriteSchema` (or a rewrite).");
Q('se',2,"How do you merge differing schemas across Parquet files when reading with plain Spark?",null,
 ["`spark.read.option('mergeSchema', 'true').parquet(path)`","It always happens automatically","`spark.read.parquet(path, merge=True)`","`df.mergeSchemas()`"],
 "Parquet schema merging is off by default because it is relatively expensive.");

/* ---------- MORE QUESTIONS ---------- */
Q('sa',1,"What is a task in Spark?",null,
 ["The smallest unit of work, processing one partition on an executor core","A whole application","A cluster manager","A SQL database"],
 "Jobs split into stages, and stages into tasks.");
Q('sa',2,"How many tasks can an executor with 4 cores run at once (with `spark.task.cpus=1`)?",null,
 ["4","1","8","Unlimited"],
 "Each task occupies one core by default.");
Q('dl',1,"Is `filter` a transformation or an action?",null,
 ["A transformation","An action","Both","Neither"],
 "It is lazy and only builds the plan.");
Q('dl',2,"Which of these is a narrow transformation?",null,
 ["`select`","`groupBy` aggregation","`distinct`","`orderBy`"],
 "Narrow transformations need no shuffle.");
Q('rd',1,"Which API is generally recommended for structured data?",null,
 ["DataFrame or Spark SQL","Raw RDDs","Accumulators","Broadcast variables"],
 "They benefit from Catalyst and Tungsten.");
Q('rd',2,"In which languages is the typed Dataset API available?",null,
 ["Scala and Java","Python only","R only","Python and R"],
 "PySpark users work with DataFrames.");
Q('df',1,"Which method renames a column?",null,
 ["`withColumnRenamed`","`renameCol`","`alterName`","`changeColumn`"],
 "`select(col('a').alias('b'))` works too.");
Q('df',2,"How do you express an if/else column?",null,
 ["`F.when(cond, a).otherwise(b)`","`F.if_else(cond, a, b)` only","`df.case(cond)`","A Python `if` on the Column"],
 "A Python `if` cannot evaluate a Column.");
Q('jn',1,"Which join keeps only rows that match on both sides?",null,
 ["inner","left","full","left_anti"],
 "`inner` is also the default.");
Q('jn',2,"What does a `left_semi` join return?",null,
 ["Left rows that have a match, with only left columns","All left and right columns","Left rows with no match","A cross product"],
 "It works like an EXISTS filter and does not duplicate left rows.");
Q('ag',1,"Which method gives basic statistics such as count, mean, min and max?",null,
 ["`describe()`","`explain()`","`printSchema()`","`collect()`"],
 "`summary()` adds percentiles.");
Q('ag',2,"What does `pivot` do after a `groupBy`?",null,
 ["Turns distinct values of a column into separate columns","Sorts the groups","Removes duplicates","Caches the result"],
 "Listing the values explicitly avoids an extra job.");
Q('wf',1,"Which import is used to build window specifications?",null,
 ["`from pyspark.sql.window import Window`","`from pyspark.window import Frame`","`import spark.window`","`from pyspark.sql import Partition`"],
 "Then use `Window.partitionBy(...).orderBy(...)`.");
Q('wf',2,"Which ranking function leaves no gaps after ties?",null,
 ["`dense_rank`","`rank`","`row_number`","`percent_rank`"],
 "`rank` skips numbers after ties; `row_number` never ties.");
Q('ud',1,"From the optimiser's point of view, what is the downside of a plain Python UDF?",null,
 ["It is a black box that Catalyst cannot look inside","It cannot return strings","It runs only on the driver","It needs Scala"],
 "That limits pushdown and other optimisations.");
Q('ud',2,"Which decorator creates a pandas UDF?",null,
 ["`@pandas_udf(returnType)`","`@vector_udf`","`@udf.pandas_only`","`@arrow`"],
 "Data is transferred with Apache Arrow in batches.");
Q('as',1,"Which function returns the number of elements in an array column?",null,
 ["`F.size`","`F.count_elements`","`F.len_rows`","`F.width`"],
 "`array_length` also exists in newer versions.");
Q('as',2,"Which function combines several columns into one struct column?",null,
 ["`F.struct`","`F.array_join`","`F.concat_ws`","`F.explode`"],
 "`F.array` creates an array instead.");
Q('ct',1,"Which method shows the physical plan of a DataFrame?",null,
 ["`explain()`","`show()`","`describe()`","`plan()`"],
 "`explain('formatted')` gives a readable layout.");
Q('ct',2,"What can AQE change at run time using shuffle statistics?",null,
 ["Coalesce shuffle partitions and switch a sort-merge join to a broadcast join","The number of physical servers in your data centre","The programming language","The source file format"],
 "It re-optimises between stages.");
Q('pt',1,"Which method returns the number of partitions of a DataFrame?",null,
 ["`df.rdd.getNumPartitions()`","`df.partitions()`","`df.count()`","`df.numParts`"],
 "Useful when tuning parallelism.");
Q('pt',2,"Which column is a sensible choice for `partitionBy` when writing event data?",null,
 ["Event date","A unique event ID","A free-text message","A timestamp with microseconds"],
 "Choose low-to-moderate cardinality columns used in filters.");
Q('bj',1,"Which join avoids shuffling the large side?",null,
 ["Broadcast hash join","Sort-merge join","Cartesian join","Full outer sort-merge join"],
 "The small side is copied to every executor.");
Q('bj',2,"How do you disable automatic broadcasting?",null,
 ["Set `spark.sql.autoBroadcastJoinThreshold` to -1","Set executor memory to 0","Call `df.unbroadcast()`","Use `coalesce(1)`"],
 "Explicit hints still apply.");
Q('ca',1,"Is `cache()` an action?",null,
 ["No, it is lazy and only marks the DataFrame for caching","Yes, it computes immediately","It deletes data","It writes to Delta"],
 "Run an action such as `count()` to materialise it.");
Q('ca',2,"What does `persist()` allow that `cache()` does not?",null,
 ["Choosing the storage level","Caching on the client's browser","Automatic schema evolution","Running without executors"],
 "For example `persist(StorageLevel.DISK_ONLY)`.");
Q('sh',1,"Why are shuffles expensive?",null,
 ["They involve disk I/O, serialisation and network transfer","They run on one core only by design","They delete the lineage","They recompile Spark"],
 "Reducing shuffled data is a key tuning goal.");
Q('sh',2,"Why should you filter rows and select columns early?",null,
 ["Less data needs to be shuffled and processed","It increases partition count","It disables AQE","It forces broadcast joins"],
 "Catalyst often pushes these down, but writing them early is good practice.");
Q('ss',1,"Which method starts a streaming read?",null,
 ["`spark.readStream`","`spark.read.stream_only`","`spark.listen`","`spark.kafka()`"],
 "Writing starts with `df.writeStream ... .start()`.");
Q('ss',2,"What does `foreachBatch` let you do?",null,
 ["Apply batch DataFrame operations, such as MERGE, to each micro-batch","Process exactly one row ever","Stop the stream after each row","Skip checkpoints"],
 "Make the logic idempotent because batches can be retried.");
Q('wm',1,"Why does a streaming query need a checkpoint location?",null,
 ["To recover offsets and state after a restart","To speed up the driver's CPU","To store the source code","To disable retries"],
 "Each query needs its own checkpoint directory.");
Q('wm',2,"What is a tumbling window?",null,
 ["Fixed-size, non-overlapping time intervals","Overlapping intervals that slide","A window that ends on inactivity","A window over row numbers only"],
 "Sliding windows overlap; session windows close after a gap.");
Q('dd',1,"What does ACID atomicity guarantee for a Delta write?",null,
 ["It either fully commits or has no visible effect","Half the files may appear","It is always faster","Only one user can ever read"],
 "Readers see only committed versions.");
Q('dd',2,"Which option reads a Delta table as of a time?",null,
 ["`.option('timestampAsOf', '2025-01-01')`","`.option('time', 'yesterday')`","`.option('rewind', True)`","`.asOfDate()`"],
 "`versionAsOf` selects by version number.");
Q('dm',1,"What happens to old files right after an `UPDATE` on a Delta table?",null,
 ["They remain on storage for time travel until vacuumed","They are deleted instantly","They are edited in place","They move to Kafka"],
 "Delta writes new files and records the change in the log.");
Q('dm',2,"Which command previews what `VACUUM` would delete?",null,
 ["`VACUUM t DRY RUN`","`VACUUM t PREVIEW`","`EXPLAIN VACUUM t`","`SHOW VACUUM t`"],
 "Use it before shortening retention.");
Q('se',1,"What is schema enforcement?",null,
 ["Rejecting writes whose data does not fit the table's schema","Adding any column automatically","Deleting the schema","Converting all columns to string"],
 "It protects tables from accidental bad writes.");
Q('se',2,"What does column mapping enable on a Delta table?",null,
 ["Renaming or dropping columns without rewriting data files","Faster network transfer","Automatic joins","Storing tables as CSV"],
 "It requires upgrading table protocol features, so check reader compatibility.");

const CFG={
 key:'sparkquiz.v1',hue:28,icon:'⚡',
 title:`Apache Spark &amp; Delta Lake Knowledge Test &amp; Rating`,
 copy:`Spark knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor others or dig into Spark internals and tuning at scale.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (official Apache Spark docs, the PySpark API reference, the Delta Lake docs, Spark By Examples…). Code uses PySpark; questions assume Spark 3.x and recent Delta Lake unless stated.`,
 note:`Related items are grouped into ${TOPICS.length} topics. For example, Driver, Executors and SparkSession sit together under Spark Fundamentals, and MERGE, VACUUM, OPTIMIZE and ZORDER sit under Delta Lake. Tip: try the snippets in a free Colab notebook with <code>pip install pyspark delta-spark</code> to see plans in the Spark UI.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 BLANK('ag',1,"Complete the code to calculate the average salary for each department.",
`df.groupBy("dept").agg(F.___("salary").alias("avg_salary"))`,
 [['avg','mean']],"`avg` and `mean` are the same function."),
 BLANK('wf',2,"Complete the code to keep the top 3 salaries in each department.",
`w = Window.___("dept").orderBy(F.col("salary").___())
top3 = df.withColumn("rn", F.row_number().over(w)).filter("rn <= 3")`,
 [['partitionBy'],['desc','desc_nulls_last']],"Partition by the group, order by the value descending."),
 ORDER('ss',3,"Arrange the lines to build a streaming count over time windows.",
 ["events = spark.readStream.table('clicks')","counts = (events","    .withWatermark('ts', '10 minutes')","    .groupBy(F.window('ts', '5 minutes'))","    .count())","query = (counts.writeStream.outputMode('append')","    .option('checkpointLocation', '/chk/clicks')","    .toTable('click_counts'))"],
 "The watermark comes before the aggregation that depends on it."),
 BUG('df',2,"One line in this code raises an error. Click that line.",
 ["from pyspark.sql import functions as F","df = spark.table('users')","adults = df.filter(F.col('age') >= 18 and F.col('country') == 'CA')","adults.show()"],2,"adults = df.filter((F.col('age') >= 18) & (F.col('country') == 'CA'))",
 "Column conditions use `&` and `|`, each side in parentheses."),
 BLANK('bj',2,"Complete the join so that the big table is not shuffled.",
`joined = orders.join(F.___(countries), "country_code")`,
 [['broadcast']],"The small table is copied to every executor."),
 BUG('sa',2,"This job makes the driver run out of memory. Click the line that causes it.",
 ["df = spark.table('events')   # 2 billion rows","rows = df.collect()","total = sum(r['bytes'] for r in rows)","print(total)"],1,"total = df.agg(F.sum('bytes')).first()[0]   # aggregate on the executors",
 "`collect` pulls every row to the driver.")
];

registerSubject({id:'spark',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
