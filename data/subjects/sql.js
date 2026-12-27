/* SQL: topics, multiple-choice questions and hands-on labs */
(()=>{

/* ============================================================
   TOPICS  (your list had duplicates: "Temp Tables"/"Temporary Tables",
   "Dynamic SQL" x2 and "Recursive CTE"/"Recursive Queries" overlap,
   so they are merged into 17 distinct topics)
   ============================================================ */
const TOPICS=[
 {id:'j',name:'Joins (Inner, Left, Right, Full, Self)',res:[
  ['W3Schools – SQL Joins','https://www.w3schools.com/sql/sql_join.asp'],
  ['W3Schools – Self Join','https://www.w3schools.com/sql/sql_join_self.asp'],
  ['PostgreSQL docs – Joined tables','https://www.postgresql.org/docs/current/queries-table-expressions.html'],
  ['SQLBolt – Multi-table queries (interactive)','https://sqlbolt.com/lesson/select_queries_with_joins']]},
 {id:'w',name:'Window Functions',res:[
  ['Mode – SQL Window Functions','https://mode.com/sql-tutorial/sql-window-functions/'],
  ['PostgreSQL docs – Window function tutorial','https://www.postgresql.org/docs/current/tutorial-window.html'],
  ['PostgreSQL docs – Window function reference','https://www.postgresql.org/docs/current/functions-window.html']]},
 {id:'r',name:'Ranking',res:[
  ['PostgreSQL docs – ROW_NUMBER / RANK / DENSE_RANK / NTILE','https://www.postgresql.org/docs/current/functions-window.html'],
  ['Mode – ROW_NUMBER, RANK, DENSE_RANK','https://mode.com/sql-tutorial/sql-window-functions/'],
  ['LeetCode – Database problems (free tier)','https://leetcode.com/problemset/database/']]},
 {id:'rc',name:'Recursive CTEs',res:[
  ['PostgreSQL docs – WITH queries (recursive)','https://www.postgresql.org/docs/current/queries-with.html'],
  ['SQLite docs – Recursive CTEs','https://www.sqlite.org/lang_with.html'],
  ['Microsoft Learn – WITH common_table_expression','https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql']]},
 {id:'mc',name:'Multiple CTEs',res:[
  ['PostgreSQL docs – WITH queries (CTEs)','https://www.postgresql.org/docs/current/queries-with.html'],
  ['Microsoft Learn – WITH common_table_expression','https://learn.microsoft.com/en-us/sql/t-sql/queries/with-common-table-expression-transact-sql'],
  ['SQLite docs – WITH clause','https://www.sqlite.org/lang_with.html']]},
 {id:'cs',name:'Correlated Subqueries',res:[
  ['PostgreSQL docs – Subquery expressions','https://www.postgresql.org/docs/current/functions-subquery.html'],
  ['W3Schools – SQL EXISTS','https://www.w3schools.com/sql/sql_exists.asp'],
  ['SQLZoo – SELECT within SELECT','https://sqlzoo.net/wiki/SELECT_within_SELECT_Tutorial']]},
 {id:'pv',name:'Pivot / Unpivot',res:[
  ['Microsoft Learn – PIVOT and UNPIVOT','https://learn.microsoft.com/en-us/sql/t-sql/queries/from-using-pivot-and-unpivot'],
  ['PostgreSQL docs – tablefunc (crosstab)','https://www.postgresql.org/docs/current/tablefunc.html'],
  ['W3Schools – SQL CASE (conditional aggregation basis)','https://www.w3schools.com/sql/sql_case.asp']]},
 {id:'mg',name:'MERGE',res:[
  ['Microsoft Learn – MERGE (T-SQL)','https://learn.microsoft.com/en-us/sql/t-sql/statements/merge-transact-sql'],
  ['PostgreSQL docs – MERGE (v15+)','https://www.postgresql.org/docs/current/sql-merge.html']]},
 {id:'up',name:'Upsert',res:[
  ['PostgreSQL docs – INSERT … ON CONFLICT','https://www.postgresql.org/docs/current/sql-insert.html'],
  ['MySQL docs – INSERT … ON DUPLICATE KEY UPDATE','https://dev.mysql.com/doc/refman/8.0/en/insert-on-duplicate.html'],
  ['SQLite docs – UPSERT','https://www.sqlite.org/lang_upsert.html']]},
 {id:'sp',name:'Stored Procedures',res:[
  ['PostgreSQL docs – CREATE PROCEDURE','https://www.postgresql.org/docs/current/sql-createprocedure.html'],
  ['Microsoft Learn – Stored procedures','https://learn.microsoft.com/en-us/sql/relational-databases/stored-procedures/stored-procedures-database-engine'],
  ['PostgreSQL docs – PL/pgSQL','https://www.postgresql.org/docs/current/plpgsql.html']]},
 {id:'qo',name:'Query Optimization',res:[
  ['Use The Index, Luke! (free book)','https://use-the-index-luke.com/'],
  ['PostgreSQL docs – Performance tips','https://www.postgresql.org/docs/current/performance-tips.html'],
  ['Modern SQL','https://modern-sql.com/']]},
 {id:'ep',name:'Execution Plans',res:[
  ['PostgreSQL docs – Using EXPLAIN','https://www.postgresql.org/docs/current/using-explain.html'],
  ['Microsoft Learn – Execution plans','https://learn.microsoft.com/en-us/sql/relational-databases/performance/execution-plans'],
  ['Use The Index, Luke! – Execution plans','https://use-the-index-luke.com/sql/explain-plan']]},
 {id:'ix',name:'Indexing',res:[
  ['Use The Index, Luke! – Anatomy of an index','https://use-the-index-luke.com/sql/anatomy'],
  ['PostgreSQL docs – Indexes','https://www.postgresql.org/docs/current/indexes.html'],
  ['Microsoft Learn – Index design guide','https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide']]},
 {id:'tx',name:'Transactions',res:[
  ['PostgreSQL docs – Transactions tutorial','https://www.postgresql.org/docs/current/tutorial-transactions.html'],
  ['PostgreSQL docs – Transaction isolation','https://www.postgresql.org/docs/current/transaction-iso.html'],
  ['PostgreSQL docs – Explicit locking & deadlocks','https://www.postgresql.org/docs/current/explicit-locking.html']]},
 {id:'pt',name:'Partitioning',res:[
  ['PostgreSQL docs – Table partitioning','https://www.postgresql.org/docs/current/ddl-partitioning.html'],
  ['Microsoft Learn – Partitioned tables and indexes','https://learn.microsoft.com/en-us/sql/relational-databases/partitions/partitioned-tables-and-indexes']]},
 {id:'tt',name:'Temporary Tables',res:[
  ['PostgreSQL docs – CREATE TABLE (TEMPORARY)','https://www.postgresql.org/docs/current/sql-createtable.html'],
  ['Microsoft Learn – CREATE TABLE (temporary tables)','https://learn.microsoft.com/en-us/sql/t-sql/statements/create-table-transact-sql'],
  ['SQLite docs – CREATE TABLE (TEMP)','https://www.sqlite.org/lang_createtable.html']]},
 {id:'ds',name:'Dynamic SQL',res:[
  ['PostgreSQL docs – Executing dynamic commands','https://www.postgresql.org/docs/current/plpgsql-statements.html'],
  ['Microsoft Learn – sp_executesql','https://learn.microsoft.com/en-us/sql/relational-databases/system-stored-procedures/sp-executesql-transact-sql'],
  ['Erland Sommarskog – The Curse and Blessings of Dynamic SQL','https://www.sommarskog.se/dynamic_sql.html']]}
];

const PRACTICE=[
 ['SQLZoo','https://sqlzoo.net/'],['SQLBolt','https://sqlbolt.com/'],['PG Exercises','https://pgexercises.com/'],
 ['LeetCode Database','https://leetcode.com/problemset/database/'],['HackerRank SQL','https://www.hackerrank.com/domains/sql'],
 ['DB Fiddle (free sandbox)','https://www.db-fiddle.com/'],['W3Schools SQL','https://www.w3schools.com/sql/']];

/* ============================================================
   QUESTION BANK
   Q(topic, difficulty 1-3, question, codeOrNull, [correct, wrong, wrong, wrong], explanation)
   The CORRECT answer is always written first; options are shuffled at runtime.
   Backticks in text render as inline code.
   Questions are original, written to match concepts in the free docs/tutorials linked above.
   ============================================================ */
const BANK=[];
const Q=(t,d,q,c,o,e)=>BANK.push({t,d,q,c,o,e});

/* ---------- JOINS ---------- */
Q('j',1,'Table A has ids {1, 2, 3} and table B has ids {2, 3, 4}. How many rows does `A FULL OUTER JOIN B ON A.id = B.id` return?',null,
 ['4','3','5','6'],
 'Matched: 2 and 3 (2 rows) + unmatched from A: 1 + unmatched from B: 4 = 4 rows.');
Q('j',2,'What does this query return?',
`SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL;`,
 ['Customers who have never placed an order','Customers who have placed at least one order','Every customer, with NULL order columns','Orders that have no matching customer'],
 'This is the classic LEFT JOIN anti-join: unmatched left rows come back with NULLs on the right, and the WHERE keeps only those.');
Q('j',2,'Which type of join does this query effectively behave like, and why?',
`SELECT c.name, o.total
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'shipped';`,
 ['An INNER JOIN – the WHERE filter on the right table removes the NULL-extended rows','A LEFT JOIN – unchanged','A FULL OUTER JOIN','A CROSS JOIN'],
 'For customers with no match, o.status is NULL and `NULL = \'shipped\'` is UNKNOWN, so the row is filtered out. Put the predicate in the ON clause to keep the outer-join behaviour.');
Q('j',2,'Given `employees(emp_id, name, manager_id)`, which query lists EVERY employee with their manager\'s name, including the CEO who has no manager?',null,
 ['`SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id`',
  '`SELECT e.name, m.name FROM employees e INNER JOIN employees m ON e.manager_id = m.emp_id`',
  '`SELECT e.name, m.name FROM employees e LEFT JOIN employees m ON e.emp_id = m.manager_id`',
  '`SELECT e.name, m.name FROM employees e CROSS JOIN employees m WHERE e.manager_id = m.emp_id`'],
 'A self join needs two aliases. LEFT JOIN keeps the CEO (whose manager_id is NULL). Joining on `e.emp_id = m.manager_id` reverses the keys and lists subordinates instead, while INNER JOIN, or CROSS JOIN with a WHERE filter, drops the CEO.');
Q('j',2,'Column A.id contains the values 1, 1 and 2, and column B.id contains 1, 1 and 3. How many rows does `A INNER JOIN B ON A.id = B.id` return?',null,
 ['4','2','3','5'],
 'Each of the two 1s in A pairs with each of the two 1s in B: 2 × 2 = 4. Values 2 and 3 have no match. Duplicate keys multiply rows.');
Q('j',3,'Customer 7 has only \'pending\' orders. What happens to customer 7 in this query?',
`SELECT c.id, o.id AS order_id
FROM customers c
LEFT JOIN orders o
       ON o.customer_id = c.id
      AND o.status = 'shipped';`,
 ['Appears once, with NULL in order_id','Is excluded from the result','Appears once per pending order','The query raises an error'],
 'In an outer join the ON clause decides which rows MATCH, not which left rows survive. No shipped order matches, so customer 7 is still returned once, NULL-extended.');

/* ---------- WINDOW FUNCTIONS ---------- */
Q('w',1,'What distinguishes a window function from an aggregate used with GROUP BY?',null,
 ['A window function computes across related rows but keeps every input row in the output','A window function can only be used together with ORDER BY','Window functions collapse rows into one row per group','Window functions are always faster'],
 'GROUP BY collapses rows; `OVER (...)` calculates over a "window" of rows while leaving each row intact.');
Q('w',2,'What does this compute?',
`SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date) AS running
FROM sales;`,
 ['A running total ordered by date (frame: UNBOUNDED PRECEDING to CURRENT ROW)','The grand total repeated on every row','The total for that single date only','A syntax error – PARTITION BY is required'],
 'With ORDER BY and no explicit frame, the default is RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW. Rows sharing the same date are peers and get the same running value.');
Q('w',2,'For the first month, what does `prev` contain?',
`SELECT month, revenue,
       LAG(revenue, 1, 0) OVER (ORDER BY month) AS prev
FROM monthly;`,
 ['0','NULL','The same month\'s revenue','An error'],
 'LAG(expr, offset, default): there is no previous row for the first month, so the third argument (0) is returned. Without it you would get NULL.');
Q('w',2,'Why does `SELECT * FROM t WHERE ROW_NUMBER() OVER (ORDER BY id) = 1` fail?',null,
 ['Window functions are evaluated after WHERE, so they can\'t be used there – wrap in a subquery/CTE','ROW_NUMBER requires PARTITION BY','The = operator can\'t be used with window functions','ROW_NUMBER is not standard SQL'],
 'Logical order: FROM → WHERE → GROUP BY → HAVING → window functions → SELECT → ORDER BY. Filter on window results in an outer query/CTE (or use QUALIFY in Snowflake/BigQuery/Teradata).');
Q('w',3,'Column x contains the values 10, 20, 30 and 40. What is `a` for the row where x = 10?',
`SELECT x,
       AVG(x) OVER (ORDER BY x
                    ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) AS a
FROM t;`,
 ['15','10','20','25'],
 'For the first row there is no preceding row, so the frame holds only 10 and 20 → average 15.');
Q('w',3,'`LAST_VALUE(salary) OVER (PARTITION BY dept ORDER BY hire_date)` often returns the current row\'s salary instead of the department\'s last. Why, and what is the fix?',null,
 ['The default frame stops at CURRENT ROW; add ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING','LAST_VALUE is buggy; use MAX instead','PARTITION BY resets the window on every row','You must add DISTINCT'],
 'The default frame (with ORDER BY) ends at the current row (and its peers), so the "last" value in the frame is the current one. Extend the frame to UNBOUNDED FOLLOWING.');

/* ---------- RANKING ---------- */
Q('r',1,'Scores sorted in descending order are 100, 90, 90 and 80. What values does `RANK()` return for them?',null,
 ['1, 2, 2, 4','1, 2, 3, 4','1, 2, 2, 3','1, 1, 2, 3'],
 'RANK gives ties the same rank and then skips numbers (a gap): 1, 2, 2, 4.');
Q('r',1,'Which function returns 1, 2, 2, 3 for scores 100, 90, 90, 80 (ties share a rank, no gaps)?',null,
 ['DENSE_RANK()','RANK()','ROW_NUMBER()','NTILE(3)'],
 'DENSE_RANK never leaves gaps after ties. ROW_NUMBER would give 1,2,3,4.');
Q('r',2,'`NTILE(4)` is applied to 10 ordered rows. How many rows land in each bucket (1 → 4)?',null,
 ['3, 3, 2, 2','2, 2, 3, 3','3, 3, 3, 1','2, 3, 3, 2'],
 '10 / 4 = 2 remainder 2. The extra rows go to the first buckets, so sizes are 3,3,2,2.');
Q('r',2,'Two employees tie on salary. Which one does `ROW_NUMBER() OVER (ORDER BY salary DESC)` number first?',null,
 ['It is non-deterministic unless you add a tie-breaker column to ORDER BY','Both get 1','The one with the lower id, always','An error is raised'],
 'ROW_NUMBER always assigns unique numbers, but tied rows are ordered arbitrarily. Add a tie-breaker, e.g. `ORDER BY salary DESC, emp_id`.');
Q('r',2,'You need the 2nd-highest salary in each department, INCLUDING everyone tied at that salary. What is the best approach?',null,
 ['DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) = 2, filtered in an outer query/CTE','ROW_NUMBER() … = 2','RANK() … = 2','LIMIT 1 OFFSET 1'],
 'DENSE_RANK has no gaps (so a 2nd value always exists) and keeps ties. RANK may skip 2 (1,1,3) and ROW_NUMBER would drop tied rows. LIMIT/OFFSET isn\'t per-group.');
Q('r',3,'`PERCENT_RANK()` is applied to 5 rows with distinct values. What is its value for the 3rd-ranked row?',null,
 ['0.5','0.6','0.4','0.75'],
 'PERCENT_RANK = (rank − 1) / (rows − 1) = (3 − 1) / (5 − 1) = 0.5. The first row is always 0 and the last is 1.');

/* ---------- RECURSIVE CTE ---------- */
Q('rc',1,'What is a recursive CTE made of?',null,
 ['An anchor (non-recursive) member combined by UNION ALL with a recursive member that references the CTE','Two independent SELECTs combined with INTERSECT','A subquery in FROM plus a HAVING clause','A WHILE loop and a cursor'],
 'The anchor seeds the first rows; the recursive member repeatedly joins to the previous iteration\'s output.');
Q('rc',2,'When does a recursive CTE stop iterating?',null,
 ['When the recursive member returns no (new) rows','After exactly 100 iterations in every database','When COMMIT is issued','When UNION ALL is replaced by UNION'],
 'Recursion ends when an iteration produces an empty set. Some engines also impose a safety limit (SQL Server defaults to 100).');
Q('rc',2,'What does this return?',
`WITH RECURSIVE n(x) AS (
  SELECT 1
  UNION ALL
  SELECT x + 1 FROM n WHERE x < 5
)
SELECT SUM(x) FROM n;`,
 ['15','10','5','21'],
 'n produces 1,2,3,4,5 – the sum is 15.');
Q('rc',2,'In SQL Server, a recursive CTE needs more than 100 levels of recursion. What happens by default, and how do you change the limit?',null,
 ['Error 530 is raised; add OPTION (MAXRECURSION n) – 0 means unlimited','It is silently truncated at 100 rows','It switches to a temp table automatically','Nothing – there is no limit'],
 'The default MAXRECURSION is 100. Use `OPTION (MAXRECURSION 0)` with care – a cyclic graph would then loop forever.');
Q('rc',3,'A graph contains a cycle (A → B → A) and the recursive query never ends. How can you prevent this?',null,
 ['Track the visited path (as an array or string) and skip nodes already in it, or use PostgreSQL\'s CYCLE clause','Add ORDER BY to the outer query','Add DISTINCT to the outer SELECT','Add an index on the table'],
 'The cycle must be detected inside the recursion. Outer DISTINCT/ORDER BY run only after recursion has finished (if ever).');
Q('rc',2,'Which join condition completes this org-chart traversal that computes each employee\'s depth?',
`WITH RECURSIVE org AS (
  SELECT emp_id, name, 0 AS lvl
  FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.emp_id, e.name, o.lvl + 1
  FROM employees e
  JOIN org o ON ______
)
SELECT * FROM org;`,
 ['e.manager_id = o.emp_id','e.emp_id = o.emp_id','e.manager_id IS NULL','e.emp_id = o.lvl'],
 'Each new row is an employee whose manager is already in the previous iteration: `e.manager_id = o.emp_id`.');

/* ---------- MULTIPLE CTEs ---------- */
Q('mc',1,'What is the correct syntax for defining two CTEs in one statement?',null,
 ['`WITH a AS (...), b AS (...) SELECT ...`','`WITH a AS (...) WITH b AS (...) SELECT ...`','`WITH a AS (...); WITH b AS (...) SELECT ...`','`WITH a, b AS (...) SELECT ...`'],
 'One WITH keyword, CTE definitions separated by commas, followed by the main statement.');
Q('mc',2,'Within one WITH clause, what is allowed?',null,
 ['A later CTE can reference an earlier CTE','An earlier CTE can reference a later CTE (non-recursive)','CTEs are isolated and can never reference each other','A CTE can be referenced from the next, separate statement'],
 'CTEs are processed top-to-bottom; later ones can build on earlier ones – a handy way to layer logic.');
Q('mc',2,'What is the scope of a CTE?',null,
 ['Only the single statement that immediately follows the WITH clause','The whole session','The whole transaction','Until it is explicitly dropped'],
 'A CTE is not a stored object. If you need to reuse a result across statements, use a temp table or view.');
Q('mc',2,'Which statement about CTEs is FALSE?',null,
 ['A CTE always caches its result, so it is computed once and is always faster than a subquery','CTEs can make complex queries more readable','A CTE can be referenced several times in the main query','A non-recursive CTE may be inlined by the optimizer'],
 'Materialization depends on the engine. SQL Server generally re-expands a CTE at each reference; PostgreSQL 12+ may inline it. A CTE is not a performance guarantee.');
Q('mc',3,'In PostgreSQL 12+, what happens by default to a non-recursive, side-effect-free CTE that is referenced only once?',null,
 ['Inlined into the parent query (unless you specify MATERIALIZED)','Always materialized into a temp area','Executed first, as a separate plan','Rejected with an error'],
 'Before v12 CTEs were an optimization fence. Now you can force either behaviour with `MATERIALIZED` / `NOT MATERIALIZED`.');
Q('mc',3,'What does this PostgreSQL statement do?',
`WITH moved AS (
  DELETE FROM orders
  WHERE order_date < '2020-01-01'
  RETURNING *
)
INSERT INTO orders_archive
SELECT * FROM moved;`,
 ['Atomically moves old orders into the archive using a data-modifying CTE','Fails – DELETE is not allowed inside a CTE','Copies the rows without deleting them','Deletes the rows and discards them'],
 'PostgreSQL supports data-modifying CTEs with RETURNING. The whole statement is atomic.');

/* ---------- CORRELATED SUBQUERIES ---------- */
Q('cs',1,'What makes a subquery "correlated"?',null,
 ['It references columns of the outer query, so it is logically evaluated per outer row','It contains a JOIN','It returns more than one row','It appears in the FROM clause'],
 'The inner query depends on the outer row (e.g. `e.dept_id`), so it can\'t be run on its own.');
Q('cs',2,'Which query returns employees earning more than the average of THEIR OWN department?',null,
 ['`SELECT * FROM emp e WHERE salary > (SELECT AVG(salary) FROM emp WHERE dept_id = e.dept_id)`',
  '`SELECT * FROM emp WHERE salary > (SELECT AVG(salary) FROM emp)`',
  '`SELECT * FROM emp e WHERE salary > (SELECT AVG(salary) FROM emp GROUP BY dept_id)`',
  '`SELECT dept_id FROM emp GROUP BY dept_id HAVING salary > AVG(salary)`'],
 'Comparing with `(SELECT AVG(salary) FROM emp)` uses the company-wide average. A subquery with `GROUP BY dept_id` returns several rows, which raises an error. `HAVING salary > AVG(salary)` is invalid because salary is neither grouped nor aggregated.');
Q('cs',2,'Which query correctly returns customers with at least one order?',null,
 ['`SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`',
  '`SELECT * FROM customers c WHERE c.id = (SELECT customer_id FROM orders)`',
  '`SELECT * FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.id)`',
  '`SELECT * FROM customers c WHERE EXISTS (SELECT 1 FROM orders)`'],
 '`EXISTS (SELECT 1 FROM orders)` is not correlated, so it returns ALL customers if ANY order exists. `NOT EXISTS` is the anti-join (customers without orders).');
Q('cs',3,'`SELECT * FROM customers WHERE id NOT IN (SELECT customer_id FROM orders)` returns zero rows even though some customers have no orders. What is the most likely cause?',null,
 ['orders.customer_id contains a NULL, so NOT IN evaluates to UNKNOWN – use NOT EXISTS','NOT IN can\'t be used with subqueries','The orders table has duplicate customer_id values','A missing DISTINCT'],
 '`x NOT IN (1, NULL)` = `x<>1 AND x<>NULL` → UNKNOWN. NOT EXISTS (or filtering NULLs) avoids the trap.');
Q('cs',3,'Why can this query fail for some departments?',
`SELECT *
FROM emp e
WHERE salary = (SELECT salary
                FROM emp
                WHERE dept_id = e.dept_id);`,
 ['The scalar subquery returns more than one row for departments with several different salaries','Correlated subqueries are not allowed in WHERE','The alias e is out of scope','= cannot compare numeric values'],
 'A subquery used with `=` must return at most one row. Use an aggregate (MAX/AVG) or IN/ANY.');
Q('cs',2,'A correlated subquery recomputes an aggregate for every row and is slow. How is it typically rewritten?',null,
 ['Join to a pre-aggregated derived table/CTE, or use a window function like AVG() OVER (PARTITION BY …)','Nest it inside more subqueries','Replace with SELECT *','Convert it to a cursor loop'],
 'Set-based rewrites let the optimizer aggregate once per group instead of once per row (although modern optimizers can sometimes decorrelate automatically).');

/* ---------- PIVOT / UNPIVOT ---------- */
Q('pv',1,'What do PIVOT and UNPIVOT do?',null,
 ['PIVOT rotates row values into columns; UNPIVOT rotates columns into rows','PIVOT sorts rows; UNPIVOT unsorts them','PIVOT joins tables; UNPIVOT splits them','They only handle NULL values'],
 'PIVOT: long → wide. UNPIVOT: wide → long.');
Q('pv',2,'What is this portable pivot technique called?',
`SELECT prod,
       SUM(CASE WHEN qtr = 'Q1' THEN amt END) AS q1,
       SUM(CASE WHEN qtr = 'Q2' THEN amt END) AS q2
FROM sales
GROUP BY prod;`,
 ['Conditional aggregation','Recursive unpivot','CROSS APPLY','A window frame'],
 'Works in every database, including those with no PIVOT keyword (MySQL, PostgreSQL, SQLite…).');
Q('pv',3,'The `sales` table contains the rows (A,Q1,10), (A,Q2,20) and (B,Q1,5). What value does this query return in column `q2` for product B?',
`SELECT prod,
       SUM(CASE WHEN qtr = 'Q1' THEN amt END) AS q1,
       SUM(CASE WHEN qtr = 'Q2' THEN amt END) AS q2
FROM sales
GROUP BY prod;`,
 ['NULL','0','5','Row B is omitted'],
 'The CASE yields NULL when the condition fails; SUM of only NULLs is NULL (not 0). Wrap in COALESCE(…, 0) if needed.');
Q('pv',2,'What is a key limitation of this SQL Server syntax: `PIVOT (SUM(amt) FOR qtr IN ([Q1],[Q2],[Q3],[Q4]))`?',null,
 ['The pivot column values must be listed explicitly; a dynamic list needs dynamic SQL','The IN list may be omitted to auto-detect values','The pivoted column must be numeric','No aggregate function is needed'],
 'The output columns must be known at compile time. For unknown/changing values you build the statement as a string.');
Q('pv',2,'How does SQL Server\'s UNPIVOT treat NULL values in the source columns?',null,
 ['Rows with NULL values are dropped from the result','NULLs are converted to 0','It raises an error','NULLs are preserved as rows'],
 'If you need those rows, use CROSS APPLY (VALUES …) instead, which preserves NULLs.');
Q('pv',2,'MySQL and SQLite have no UNPIVOT. What is one way to turn the columns q1, q2 and q3 into rows?',null,
 ['UNION ALL of one SELECT per column (or CROSS JOIN LATERAL / VALUES where supported)','GROUP BY ROLLUP','Use LEAD() window function','SELECT DISTINCT'],
 'e.g. `SELECT id,\'q1\' AS qtr,q1 AS amt FROM t UNION ALL SELECT id,\'q2\',q2 FROM t …`.');

/* ---------- MERGE ---------- */
Q('mg',1,'What does MERGE do?',null,
 ['Compares source and target on a key and performs INSERT / UPDATE / DELETE in one statement','Physically concatenates two tables','Is identical to UNION','Merges two indexes'],
 'MERGE is a single-statement "synchronise target with source" operation.');
Q('mg',2,'In T-SQL MERGE, which clause deletes target rows that no longer exist in the source?',null,
 ['WHEN NOT MATCHED BY SOURCE THEN DELETE','WHEN NOT MATCHED THEN DELETE','WHEN MATCHED THEN DELETE','ON DELETE CASCADE'],
 '`WHEN NOT MATCHED [BY TARGET]` is for source rows missing in the target (INSERT). `NOT MATCHED BY SOURCE` handles target rows missing in the source.');
Q('mg',2,'Which MERGE clause inserts source rows that have no match in the target?',null,
 ['WHEN NOT MATCHED [BY TARGET] THEN INSERT','WHEN MATCHED THEN INSERT','WHEN NOT MATCHED BY SOURCE THEN INSERT','ON INSERT'],
 'No target match ⇒ the row is new ⇒ INSERT.');
Q('mg',3,'SQL Server raises the error "The MERGE statement attempted to UPDATE or DELETE the same row more than once." What causes it?',null,
 ['Multiple source rows match the same target row','A missing semicolon','A trigger on the target','Too many columns in the SET list'],
 'The source must be unique on the join key (dedupe it first, e.g. with ROW_NUMBER) or the outcome would be ambiguous.');
Q('mg',3,'In a T-SQL `MERGE … OUTPUT $action, inserted.*, deleted.*`, what does `$action` return?',null,
 ['The text \'INSERT\', \'UPDATE\' or \'DELETE\' for each affected row','The number of rows affected','The transaction id','The error code'],
 'Great for auditing/logging what a MERGE actually did.');
Q('mg',2,'In which PostgreSQL major version was MERGE introduced?',null,
 ['15','12','9.5','17'],
 'PostgreSQL 15 (2022). Before that, PostgreSQL users relied on INSERT … ON CONFLICT.');

/* ---------- UPSERT ---------- */
Q('up',1,'What is an "upsert"?',null,
 ['Insert a row if it does not exist, otherwise update it','Update rows only','Always delete and re-insert','Upload data from a file'],
 'UPDATE + INSERT, done atomically.');
Q('up',2,'In this PostgreSQL statement, what does EXCLUDED refer to?',
`INSERT INTO users (id, name)
VALUES (1, 'Ann')
ON CONFLICT (id)
DO UPDATE SET name = EXCLUDED.name;`,
 ['The row that was proposed for insertion','The existing row in the table','Rows that were deleted','A temporary table'],
 '`EXCLUDED.col` = value you tried to insert; `users.col` = the current stored value.');
Q('up',2,'What is the MySQL upsert syntax?',null,
 ['`INSERT … ON DUPLICATE KEY UPDATE …`','`INSERT … ON CONFLICT … DO UPDATE`','`UPSERT INTO …`','`REPLACE ON MATCH …`'],
 'MySQL triggers the UPDATE on a PRIMARY KEY or UNIQUE violation. (`ON CONFLICT` is PostgreSQL/SQLite.)');
Q('up',2,'`ON CONFLICT (email)` raises "there is no unique or exclusion constraint matching the ON CONFLICT specification". How do you fix it?',null,
 ['Create a UNIQUE constraint/index on email','Add a non-unique index on email','Switch to DO NOTHING','Run VACUUM'],
 'The conflict target must match a unique index/constraint – otherwise the database cannot detect a conflict.');
Q('up',3,'What can go wrong with `IF EXISTS (SELECT …) UPDATE … ELSE INSERT …` under concurrency?',null,
 ['Two sessions both see no row and both insert → duplicate or key violation (race condition)','Nothing – it is fully safe','Only deadlocks, never duplicates','It always runs slower but is safe'],
 'Check-then-act is not atomic. Use a native upsert (ON CONFLICT / MERGE with HOLDLOCK / ON DUPLICATE KEY) or lock explicitly.');
Q('up',3,'SQLite `INSERT OR REPLACE` hits a conflict on the primary key. What happens?',null,
 ['The existing row is deleted and a new row is inserted (unspecified columns revert to defaults)','Only the supplied columns are updated','The new row is ignored','The transaction is rolled back'],
 'REPLACE = DELETE + INSERT. For a true in-place update use `INSERT … ON CONFLICT DO UPDATE`.');

/* ---------- STORED PROCEDURES ---------- */
Q('sp',1,'What is the typical difference between a stored procedure and a function?',null,
 ['A procedure is run with CALL/EXEC and need not return a value; a function returns a value usable inside queries','Functions cannot take parameters','Procedures cannot contain SQL statements','There is no difference'],
 'Details vary by engine, but functions are used in expressions (SELECT list, WHERE), procedures are invoked as standalone actions and can generally do more (e.g. transaction control).');
Q('sp',2,'Which parameter modes exist in standard SQL / PostgreSQL procedures?',null,
 ['IN, OUT, INOUT','READ, WRITE, EXEC','GET, SET','INPUT only'],
 'T-SQL expresses OUT with the `OUTPUT` keyword.');
Q('sp',2,'What does `SET NOCOUNT ON` do in a T-SQL stored procedure?',null,
 ['Stops the "n rows affected" messages being sent, reducing network chatter','Disables COUNT() aggregation','Turns off transactions','Prevents rows from being counted for statistics'],
 'It does not change results or @@ROWCOUNT; it just suppresses the DONE_IN_PROC messages.');
Q('sp',2,'Which of these is NOT a benefit of stored procedures?',null,
 ['They remove the need for indexes','They encapsulate business logic server-side','Access can be granted via EXECUTE without table permissions','They reduce client/server round trips'],
 'Procedures do not replace indexes; poorly indexed tables are slow no matter how you call them.');
Q('sp',3,'Which T-SQL construct handles runtime errors?',null,
 ['BEGIN TRY … END TRY BEGIN CATCH … END CATCH','ON ERROR GOTO','EXCEPTION WHEN … THEN','TRY … FINALLY'],
 'Inside CATCH you can use ERROR_MESSAGE(), THROW, and check XACT_STATE(). (PostgreSQL PL/pgSQL uses `EXCEPTION WHEN`.)');
Q('sp',3,'What is "parameter sniffing"?',null,
 ['The plan is compiled using the first call\'s parameter values and reused, which may be bad for later values','The engine logs parameter values','Parameters are validated for injection','Type inference of parameters'],
 'Mitigations: OPTION (RECOMPILE), OPTIMIZE FOR, local variables, or splitting logic for skewed data.');

/* ---------- QUERY OPTIMIZATION ---------- */
Q('qo',1,'Which is generally faster, UNION or UNION ALL, and why?',null,
 ['UNION ALL – it skips duplicate elimination (sort/hash)','UNION – it removes rows early','They perform identically','UNION ALL – because it sorts results'],
 'Use UNION ALL unless you truly need de-duplication.');
Q('qo',2,'Which rewrite makes `WHERE YEAR(order_date) = 2024` sargable (index-friendly)?',null,
 ['`WHERE order_date >= \'2024-01-01\' AND order_date < \'2025-01-01\'`','`WHERE YEAR(order_date) + 0 = 2024`','`WHERE CAST(order_date AS CHAR) LIKE \'2024%\'`','`WHERE order_date LIKE \'%2024%\'`'],
 'Wrapping a column in a function usually blocks an index seek. Compare the raw column to a range.');
Q('qo',2,'Which predicate can use a B-tree index for a seek?',null,
 ['`name LIKE \'abc%\'`','`name LIKE \'%abc\'`','`name LIKE \'%abc%\'`','`name LIKE \'_abc\'`'],
 'A fixed leading prefix gives a range on the sorted index. A leading wildcard forces a scan (consider trigram/full-text indexes).');
Q('qo',3,'In SQL Server, comparing a VARCHAR column with an NVARCHAR parameter can turn an index seek into a scan. Why?',null,
 ['Data-type precedence converts the column side to NVARCHAR row by row (implicit conversion)','NVARCHAR is slower to read','Parameter sniffing','The collation changes'],
 'Match parameter types to column types; check plans for CONVERT_IMPLICIT warnings.');
Q('qo',2,'`OFFSET 1000000 LIMIT 20` is slow. What is the better pagination approach?',null,
 ['Keyset pagination: `WHERE id > :last_seen_id ORDER BY id LIMIT 20`','Use a bigger OFFSET','SELECT * and filter in the app','Add DISTINCT'],
 'OFFSET must read and discard all skipped rows. Keyset (seek) pagination jumps straight to the right place via the index.');
Q('qo',2,'Why avoid `SELECT *` in production queries?',null,
 ['Extra I/O and network, prevents covering-index plans, and breaks when the schema changes','It is invalid SQL','It is always slower on small tables','It disables all indexes'],
 'Select only the columns you need.');

/* ---------- EXECUTION PLANS ---------- */
Q('ep',1,'In PostgreSQL, what is the difference between EXPLAIN and EXPLAIN ANALYZE?',null,
 ['EXPLAIN shows the estimated plan; ANALYZE actually runs the query and adds real timings and row counts','They are identical','EXPLAIN runs the query; ANALYZE does not','ANALYZE only refreshes statistics'],
 'Compare estimated vs actual rows to find optimizer mistakes.');
Q('ep',2,'You want the real plan of a DELETE in PostgreSQL. What is the safe way?',null,
 ['Wrap it: BEGIN; EXPLAIN ANALYZE DELETE …; ROLLBACK;','EXPLAIN ANALYZE never executes anything','It auto-rolls back','Use EXPLAIN VERBOSE'],
 'EXPLAIN ANALYZE really executes the statement, including data changes.');
Q('ep',2,'Which join algorithm needs both inputs sorted on the join keys?',null,
 ['Merge join','Hash join','Nested loops join','Cross join'],
 'Merge join walks two sorted inputs in step. It is efficient when inputs are already sorted (e.g. via an index).');
Q('ep',2,'How does a hash join generally work?',null,
 ['Builds an in-memory hash table on the smaller input and probes it with the other – good for large unsorted equi-joins','Only works for non-equality joins','Requires indexes on both tables','Is the same as nested loops'],
 'Nested loops suit small outer sets with an indexed inner side; hash suits big sets; merge suits sorted sets.');
Q('ep',3,'A plan shows estimated rows = 1 but actual rows = 500,000. What is the most likely reason?',null,
 ['Stale/missing statistics (or data skew) misled the optimizer','Too many indexes','The query is already optimal','The plan was cached'],
 'Bad cardinality estimates cause bad join/index choices. Update statistics (ANALYZE / UPDATE STATISTICS).');
Q('ep',3,'A SQL Server plan shows an Index Seek followed by many Key Lookups. What is the typical remedy?',null,
 ['Add the missing columns as INCLUDE columns to make the index covering (or select fewer columns)','Drop the index','Add NOLOCK','Convert the table to a heap'],
 'Key Lookup = nonclustered index didn\'t contain all required columns, so each row goes back to the clustered index.');

/* ---------- INDEXING ---------- */
Q('ix',1,'In SQL Server, which statement about a clustered index is true?',null,
 ['It defines the logical order of the table\'s data, and there can be only one per table','A table can have many of them','It is a separate structure holding only pointers','It can only be created on primary keys'],
 'Nonclustered indexes are separate structures that point back to the rows (many allowed).');
Q('ix',2,'A table has an index on (a, b, c). Which predicate can use it for an efficient seek?',null,
 ['`WHERE a = 1 AND b = 2`','`WHERE b = 2 AND c = 3`','`WHERE c = 3`','`WHERE b = 2`'],
 'The leftmost-prefix rule: the index is sorted by a, then b, then c. Skipping the leading column makes it unsuitable for a seek.');
Q('ix',2,'What is a covering index?',null,
 ['An index that contains every column a query needs, so no table lookup is required','An index covering all rows','An index on every column of the table','A unique index'],
 'Add non-key columns with `INCLUDE (…)` (SQL Server / PostgreSQL 11+) to cover queries without widening the key.');
Q('ix',2,'What is the main cost of adding many indexes?',null,
 ['Slower INSERT/UPDATE/DELETE and more storage','Slower SELECTs','No cost at all','They stop transactions from committing'],
 'Every write must maintain every index.');
Q('ix',3,'What is the best composite index for a query with `WHERE status = \'A\' AND created_at > \'2025-01-01\' ORDER BY created_at`?',null,
 ['(status, created_at)','(created_at, status)','(created_at) only','No index – a scan is best'],
 'Equality columns first, then the range/sort column. The index then returns rows already ordered by created_at.');
Q('ix',3,'Which column is the poorest candidate for a standalone B-tree index?',null,
 ['`gender` with two values split ~50/50 (very low selectivity)','`order_id` (unique)','`email` (unique)','`created_at` (timestamp)'],
 'An index is useful when it narrows the result to a small fraction of rows. Low-selectivity columns work better in a composite index or as a partial/filtered index.');

/* ---------- TRANSACTIONS ---------- */
Q('tx',1,'What does ACID stand for?',null,
 ['Atomicity, Consistency, Isolation, Durability','Availability, Consistency, Integrity, Distribution','Atomicity, Concurrency, Isolation, Delay','Accuracy, Control, Isolation, Durability'],
 'Atomic (all or nothing), Consistent (valid state to valid state), Isolated (concurrent txns don\'t interfere), Durable (committed = permanent).');
Q('tx',2,'What is the default transaction isolation level in PostgreSQL (and SQL Server)?',null,
 ['READ COMMITTED','REPEATABLE READ','SERIALIZABLE','READ UNCOMMITTED'],
 'Each statement sees only data committed before it began.');
Q('tx',2,'Per the SQL standard, which isolation level permits dirty reads?',null,
 ['READ UNCOMMITTED','READ COMMITTED','REPEATABLE READ','SERIALIZABLE'],
 'A dirty read sees another transaction\'s uncommitted changes. (PostgreSQL treats READ UNCOMMITTED as READ COMMITTED.)');
Q('tx',3,'Your transaction runs the same query twice and the second run returns extra rows inserted and committed by another transaction. What is this called?',null,
 ['A phantom read','A dirty read','A lost update','A deadlock'],
 'Non-repeatable read = the same row changes; phantom read = the set of rows matching a predicate changes.');
Q('tx',2,'What is a SAVEPOINT for?',null,
 ['To roll back part of a transaction without aborting the whole thing','To commit part of a transaction permanently','To back up the database','To lock a table'],
 '`SAVEPOINT s1; … ROLLBACK TO s1;` undoes work after s1 while the transaction stays open.');
Q('tx',3,'What is the best way to reduce deadlocks?',null,
 ['Access tables/rows in a consistent order and keep transactions short','Hold locks longer so work finishes','Access objects in random order','Disable the deadlock detector'],
 'Deadlocks need a cycle of waits. Consistent ordering breaks the cycle; short transactions shrink the window. The DB resolves one by killing a victim – retry it.');

/* ---------- PARTITIONING ---------- */
Q('pt',1,'What is table partitioning?',null,
 ['Splitting a large table into smaller physical pieces by a key, while it is still queried as one table','Spreading a database across many servers (sharding)','Compressing a table','Making a backup copy'],
 'Partitioning is within one database; sharding spreads data across servers.');
Q('pt',2,'Which scheme fits time-series data such as orders by month?',null,
 ['Range partitioning on the date column','List partitioning on customer name','Hash partitioning on a random id','No partitioning scheme fits'],
 'Range partitions map naturally to periods and make archiving simple.');
Q('pt',2,'What is partition pruning?',null,
 ['The optimizer skips partitions that cannot contain matching rows, based on predicates on the partition key','Deleting old partitions','Merging small partitions','Compressing partitions'],
 'Check plans for the number of partitions actually scanned.');
Q('pt',3,'A table is partitioned by order_date, but a query filters only on customer_id. What is the effect?',null,
 ['No pruning – every partition must be searched (an index on customer_id may still help)','Automatically faster','The query fails','Pruning happens via customer_id'],
 'Partitioning helps only when queries filter on the partition key. Choose the key based on access patterns.');
Q('pt',2,'Why do partitions help data archival?',null,
 ['Detaching/dropping an old partition is nearly instant compared with DELETE-ing millions of rows','They eliminate backups','They automatically add indexes','They disable the transaction log'],
 'Partition drop/switch is a metadata operation – no row-by-row delete, minimal logging and bloat.');
Q('pt',3,'On a PostgreSQL partitioned table, a PRIMARY KEY or UNIQUE constraint must:',null,
 ['Include all the partition key columns','Exclude the partition key columns','Be on a hash-partitioned table only','Not exist'],
 'Uniqueness is enforced per partition, so the key must contain the partition columns.');

/* ---------- TEMP TABLES ---------- */
Q('tt',1,'In T-SQL, what is the difference between `#orders` and `##orders`?',null,
 ['#orders is local to the creating session; ##orders is global and visible to all sessions','#orders is permanent; ##orders is temporary','There is no difference','##orders is local; #orders is global'],
 'Global temp tables vanish when the creating session ends and no one else is using them.');
Q('tt',2,'When is a local temp table dropped?',null,
 ['Automatically when the session ends (or the creating stored procedure finishes), or earlier by DROP','Only when you drop it manually','At midnight','Never'],
 'Still, drop explicitly in long-running sessions to free tempdb space.');
Q('tt',3,'In T-SQL, which statement about temp tables and table variables is correct?',null,
 ['Temp tables get statistics and can be freely indexed, giving better plans for large sets; table variables historically estimate ~1 row','Table variables are always faster','Temp tables can\'t have indexes','They are identical'],
 'Use table variables for tiny row counts, temp tables for larger or reused intermediate results.');
Q('tt',2,'In PostgreSQL, what does `CREATE TEMP TABLE t (...) ON COMMIT DROP` do?',null,
 ['Drops the table at the end of the current transaction','Drops it when the session ends','Prevents the transaction from committing','Makes the table permanent'],
 'Other options: `PRESERVE ROWS` (default) and `DELETE ROWS`.');
Q('tt',2,'Which T-SQL statement creates AND populates a temp table in one step?',null,
 ['`SELECT col1, col2 INTO #t FROM src`','`INSERT INTO #t` alone (without creating it first)','`SELECT #t FROM src`','`CREATE #t FROM src`'],
 'SELECT … INTO creates the table from the result shape. (PostgreSQL: `CREATE TEMP TABLE t AS SELECT …`.)');
Q('tt',2,'When is a temp table a better choice than a CTE?',null,
 ['When an intermediate result is large or reused several times and benefits from indexes/statistics','Always','When the result is used once and is tiny','Never'],
 'A CTE lives for one statement and may be re-evaluated per reference; a temp table is materialised once and can be indexed.');

/* ---------- DYNAMIC SQL ---------- */
Q('ds',1,'What is dynamic SQL?',null,
 ['SQL text built as a string at runtime and then executed','Precompiled static SQL','A kind of view','A trigger type'],
 'Useful for variable table/column names, optional filters and dynamic pivots – but riskier than static SQL.');
Q('ds',2,'In T-SQL, what is preferred over `EXEC(@sql)` for dynamic statements with values?',null,
 ['`sp_executesql` with parameters','`EXECUTE IMMEDIATE`','`xp_cmdshell`','`OPENROWSET`'],
 'sp_executesql supports typed parameters, allowing plan reuse and avoiding injection through values.');
Q('ds',2,'What is the main security risk of dynamic SQL, and the mitigation?',null,
 ['SQL injection from concatenated input – use parameters and quote identifiers (QUOTENAME / format %I)','Deadlocks – use NOLOCK','Index fragmentation – rebuild indexes','There is no risk'],
 'Never concatenate untrusted values straight into SQL text.');
Q('ds',2,'In PostgreSQL, what does `%I` do in `format()`?',
`EXECUTE format('SELECT count(*) FROM %I WHERE id = $1', tbl_name)
INTO n
USING p_id;`,
 ['Quotes the argument safely as an SQL identifier','Inserts an integer','Quotes it as a literal (that is %L)','Inserts the raw text unescaped (that is %s)'],
 '%I → identifier, %L → literal, %s → plain string. The `$1` placeholder is bound with USING.');
Q('ds',3,'In T-SQL, why does the final SELECT fail?',
`EXEC('CREATE TABLE #t (id int)');
SELECT * FROM #t;`,
 ['A temp table created inside the dynamic batch is dropped when that batch ends','A GO is missing','# is not allowed in dynamic SQL','Temp tables must be ##'],
 'Create the temp table outside the dynamic batch (the inner batch can still use it), or use a global temp table.');
Q('ds',2,'Which of these CANNOT be passed as a bind parameter?',null,
 ['A table or column name (identifier)','An integer value','A string value','A date value'],
 'Parameters carry values only. Identifiers must be validated/quoted and concatenated into the statement.');

/* ---------- MORE QUESTIONS ---------- */
Q('j',1,"How many rows does a CROSS JOIN of a 4-row table and a 5-row table produce?",null,
 ["20","9","5","4"],
 "Every row of one is paired with every row of the other.");
Q('j',2,"Which pattern finds rows in A with no match in B?",null,
 ["`A LEFT JOIN B ON ... WHERE B.id IS NULL`","`A INNER JOIN B ON ... WHERE B.id IS NULL`","`A CROSS JOIN B`","`A LEFT JOIN B ON ... AND B.id IS NULL`"],
 "This is an anti-join. `NOT EXISTS` is an equally good form.");
Q('w',1,"Which clause defines the groups that a window function works within?",null,
 ["`PARTITION BY`","`GROUP BY`","`HAVING`","`LIMIT`"],
 "Unlike GROUP BY, it does not collapse the rows.");
Q('w',2,"Which function returns the value from the next row in the window order?",null,
 ["`LEAD`","`LAG`","`FIRST_VALUE`","`NTILE`"],
 "`LAG` looks backwards.");
Q('r',1,"Which function gives every row a unique sequential number within its partition?",null,
 ["`ROW_NUMBER()`","`RANK()`","`DENSE_RANK()`","`COUNT(*)`"],
 "Add a tie-breaker to ORDER BY for deterministic results.");
Q('r',2,"Which approach keeps only the latest row for each customer?",null,
 ["Number rows with `ROW_NUMBER() OVER (PARTITION BY customer_id ORDER BY created_at DESC)` and filter to 1","`GROUP BY customer_id` while selecting all columns","`ORDER BY created_at DESC LIMIT 1`","`SELECT DISTINCT *`"],
 "This is the standard de-duplication pattern.");
Q('rc',1,"Which keyword starts a CTE, including a recursive one?",null,
 ["`WITH`","`LOOP`","`DECLARE`","`CONNECT`"],
 "PostgreSQL and MySQL also require `RECURSIVE`; SQL Server does not use it.");
Q('rc',2,"Which part of a recursive CTE runs only once?",null,
 ["The anchor member","The recursive member","The outer query for each level","The termination predicate"],
 "The recursive member then repeats using the previous iteration's rows.");
Q('mc',1,"How are multiple CTEs separated in one WITH clause?",null,
 ["With commas","With semicolons","By repeating WITH","With UNION"],
 "`WITH a AS (...), b AS (...) SELECT ...`.");
Q('mc',2,"What is the main benefit of breaking a query into several CTEs?",null,
 ["Readability: each step has a name","They always make it faster","They create permanent tables","They add indexes"],
 "Performance depends on whether the optimiser inlines or materialises them.");
Q('cs',1,"Which operator tests whether a subquery returns at least one row?",null,
 ["`EXISTS`","`ANY_ROW`","`CONTAINS`","`HAS`"],
 "It can stop at the first match.");
Q('cs',2,"What is a common set-based alternative to a correlated aggregate subquery?",null,
 ["Join to a pre-aggregated derived table or use a window function","Use a cursor","Add `DISTINCT`","Use `ORDER BY`"],
 "It computes each group's aggregate once.");
Q('pv',1,"What does PIVOT turn into columns?",null,
 ["Row values","Table names","Indexes","Constraints"],
 "It rotates long data into a wide layout.");
Q('pv',2,"In conditional aggregation, what does `SUM(CASE WHEN q='Q1' THEN amt END)` return when a group has no Q1 rows?",null,
 ["NULL","0","An error","The total of all quarters"],
 "Add `ELSE 0` or wrap in `COALESCE` if you want 0.");
Q('mg',1,"In a MERGE statement, what decides whether a row is matched?",null,
 ["The condition in the `ON` clause","The column order","The primary key name only","The `ORDER BY`"],
 "Make the condition match on a unique key.");
Q('mg',2,"Why de-duplicate the source before a MERGE?",null,
 ["Several source rows matching one target row causes an error","MERGE cannot read more than 100 rows","Duplicates drop the target table","It is needed to create an index"],
 "Use ROW_NUMBER to keep one row per key.");
Q('up',1,"In PostgreSQL, which clause makes an INSERT skip conflicting rows?",null,
 ["`ON CONFLICT DO NOTHING`","`IGNORE ERRORS`","`ON ERROR CONTINUE`","`INSERT IF NEW`"],
 "`ON CONFLICT ... DO UPDATE` performs the upsert.");
Q('up',2,"What does an upsert need to detect an existing row reliably?",null,
 ["A unique constraint or unique index on the key","A view","An ORDER BY","A temporary table"],
 "Without uniqueness, duplicates can slip in.");
Q('sp',1,"Which statement runs a stored procedure in PostgreSQL and MySQL?",null,
 ["`CALL proc_name()`","`SELECT PROCEDURE proc_name`","`RUN proc_name`","`START proc_name`"],
 "SQL Server uses `EXEC`.");
Q('sp',2,"Why pass values as parameters to a procedure instead of building SQL strings?",null,
 ["It prevents SQL injection and helps plan reuse","It removes the need for permissions","It makes results random","It creates indexes"],
 "Parameters are treated as data, not code.");
Q('qo',1,"Which clause filters rows before aggregation?",null,
 ["`WHERE`","`HAVING`","`ORDER BY`","`LIMIT`"],
 "Filtering early reduces the rows that must be grouped.");
Q('qo',2,"What should you usually check first when a query is slow?",null,
 ["Its execution plan","The table's comment","The column order in SELECT","The length of the table name"],
 "The plan shows scans, joins and row estimates.");
Q('ep',1,"What does a sequential (table) scan do?",null,
 ["Reads every row of the table","Reads only the index root","Sorts the table first","Reads one random row"],
 "It can be the best choice when most rows are needed.");
Q('ep',2,"Which join algorithm suits a small outer input with an indexed inner table?",null,
 ["Nested loop","Merge join, sorting both inputs first","Hash join of two huge inputs","Cross join"],
 "Each outer row does a cheap index lookup.");
Q('ix',1,"What is the main purpose of an index?",null,
 ["To find rows faster without scanning the whole table","To encrypt a table","To back up data","To enforce column order"],
 "The cost is extra storage and slower writes.");
Q('ix',2,"Why might the optimiser ignore an index?",null,
 ["The predicate matches a large share of the table, so a scan is cheaper","Indexes can only be used on primary key columns","The query uses a WHERE clause","The table has a primary key"],
 "Functions on the column and stale statistics are other causes.");
Q('tx',1,"Which command permanently saves the changes of a transaction?",null,
 ["`COMMIT`","`ROLLBACK`","`SAVEPOINT`","`BEGIN`"],
 "`ROLLBACK` undoes them.");
Q('tx',2,"What is a deadlock?",null,
 ["Two transactions each waiting for a lock the other holds","A query with no result","A dropped index","A full disk"],
 "The database aborts one of them; the application should retry.");
Q('pt',1,"Which column is most often used to range-partition a large fact table?",null,
 ["A date column","A free-text note","A boolean flag","A random UUID"],
 "It matches common filters and makes archiving easy.");
Q('pt',2,"What is hash partitioning mainly used for?",null,
 ["Spreading rows evenly across partitions by key","Keeping months together","Sorting results","Compressing text"],
 "It does not help range filters.");
Q('tt',1,"Who can see a local temporary table?",null,
 ["Only the session that created it","Every user","Only administrators","Only other databases"],
 "Each session gets its own.");
Q('tt',2,"Why might you index a temp table?",null,
 ["To speed up later joins or lookups on a large intermediate result","It is mandatory","To make it permanent","To share it with all users"],
 "Unlike a CTE, a temp table can have indexes and statistics.");
Q('ds',1,"When is dynamic SQL most useful?",null,
 ["When object names or the structure of the query are not known until run time","When the query never changes","When no database is available","When you want to avoid parameters"],
 "Use static SQL when it can express the need.");
Q('ds',2,"How should a user-supplied table name be handled in T-SQL dynamic SQL?",null,
 ["Validate it against an allow-list and wrap it with `QUOTENAME`","Concatenate it directly","Bind it as an ordinary `@` parameter in FROM","Convert it to upper case"],
 "Identifiers cannot be bound as parameters.");

const CFG={
 key:'sqlquiz.v1',hue:245,icon:'🗄️',
 title:`SQL Knowledge Test &amp; Rating`,
 copy:`SQL knowledge test`,
 expert:'You handle the tricky edge cases. Time to mentor or tackle vendor-specific internals.',
 foot:`Questions are original and written around concepts covered in the free docs/tutorials linked per topic (PostgreSQL, Microsoft Learn, SQLite, MySQL, W3Schools, Use The Index Luke…). Dialect-specific questions say which database they apply to.`,
 note:`This subject covers ${TOPICS.length} topics. Some questions apply to one database only, such as PostgreSQL or SQL Server, and say so.`
};

/* ============================================================
   HANDS-ON LABS
   ============================================================ */
const HANDS=[
 SQLQ('j',1,"Return every customer's `name` and `total_paid` (the sum of their paid orders, 0 if none), ordered by name.",
 `SELECT c.name, COALESCE(SUM(o.amount), 0) AS total_paid
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id AND o.status = 'paid'
GROUP BY c.id, c.name
ORDER BY c.name`,
 "The status filter belongs in `ON`. Putting it in `WHERE` would drop customers with no paid orders.","Start FROM customers and LEFT JOIN orders.",true),
 SQLQ('j',1,"Return the `name` of every customer who has never placed an order.",
 `SELECT c.name
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.id IS NULL`,
 "This is an anti-join. `NOT EXISTS` works just as well.","LEFT JOIN, then keep the rows where the order side is NULL."),
 SQLQ('j',2,"Return the `name` of each employee who earns more than their manager.",
 `SELECT e.name
FROM employees e
JOIN employees m ON m.id = e.manager_id
WHERE e.salary > m.salary`,
 "A self join gives the employee and manager rows side by side.","Join employees to itself on manager_id."),
 SQLQ('r',3,"Return `name`, `dept`, `salary` for everyone with the second-highest salary in their department (include ties).",
 `SELECT name, dept, salary
FROM (
  SELECT name, dept, salary,
         DENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC) AS rnk
  FROM employees
) ranked
WHERE rnk = 2`,
 "`DENSE_RANK` keeps ties together and leaves no gaps.","Rank salaries inside each department, then filter in an outer query."),
 SQLQ('w',2,"For paid orders return `order_date`, `amount` and `running_total`, ordered by date.",
 `SELECT order_date, amount,
       SUM(amount) OVER (ORDER BY order_date) AS running_total
FROM orders
WHERE status = 'paid'
ORDER BY order_date`,
 "An ordered `SUM() OVER` accumulates row by row.","SUM(amount) OVER (ORDER BY ...)",true),
 SQLQ('w',2,"Return `customer_id`, `order_date`, `amount` and `prev_amount` (that customer's previous order amount), ordered by customer then date.",
 `SELECT customer_id, order_date, amount,
       LAG(amount) OVER (PARTITION BY customer_id ORDER BY order_date) AS prev_amount
FROM orders
ORDER BY customer_id, order_date`,
 "`LAG` returns NULL for the first order of each customer.","Use LAG with PARTITION BY customer_id.",true),
 SQLQ('cs',2,"Return the `name` of employees paid more than the average of their own department.",
 `SELECT e.name
FROM employees e
WHERE e.salary > (SELECT AVG(salary) FROM employees x WHERE x.dept = e.dept)`,
 "The subquery refers to the outer row, so it is evaluated per department.","Compare each salary with a correlated AVG subquery."),
 SQLQ('mg',2,"Before a MERGE, de-duplicate `raw_orders`: return `order_id` and `status` of the latest row for each order.",
 `SELECT order_id, status
FROM (
  SELECT order_id, status,
         ROW_NUMBER() OVER (PARTITION BY order_id ORDER BY updated_at DESC) AS rn
  FROM raw_orders
) x
WHERE rn = 1`,
 "One row per key stops MERGE failing on multiple matches.","ROW_NUMBER ordered by updated_at descending."),
 SQLQ('pv',2,"For each `customer_id` with orders, return two columns, `paid_orders` and `cancelled_orders`, in that order.",
 `SELECT customer_id,
       SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_orders,
       SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_orders
FROM orders
GROUP BY customer_id`,
 "Conditional aggregation is the portable way to pivot.","SUM(CASE WHEN ... THEN 1 ELSE 0 END)"),
 SQLQ('rc',3,"Using a recursive CTE, return each employee's `name` and `level` in the org chart (the top manager is level 0).",
 `WITH RECURSIVE org AS (
  SELECT id, name, 0 AS level FROM employees WHERE manager_id IS NULL
  UNION ALL
  SELECT e.id, e.name, org.level + 1
  FROM employees e JOIN org ON e.manager_id = org.id
)
SELECT name, level FROM org`,
 "The anchor picks the root; the recursive part adds one level each pass.","Anchor on manager_id IS NULL."),
 SQLQ('mc',2,"Using CTEs, return `dept` and `avg_salary` for departments whose average is above the company average.",
 `WITH dept_avg AS (
  SELECT dept, AVG(salary) AS avg_salary FROM employees GROUP BY dept
),
company AS (
  SELECT AVG(salary) AS a FROM employees
)
SELECT d.dept, d.avg_salary
FROM dept_avg d CROSS JOIN company c
WHERE d.avg_salary > c.a`,
 "Each CTE names one step of the logic.","One CTE per average."),
 ORDER('qo',2,"Arrange these clauses in the order the database logically processes them.",
 ["FROM orders","WHERE status = 'paid'","GROUP BY customer_id","HAVING SUM(amount) > 100","SELECT customer_id, SUM(amount) AS total","ORDER BY total DESC","LIMIT 5"],
 "That is why a column alias from SELECT can be used in ORDER BY but not in WHERE."),
 BUG('qo',1,"This query fails. Click the faulty line.",
 ["SELECT dept, COUNT(*) AS people","FROM employees","WHERE COUNT(*) > 2","GROUP BY dept;"],2,"HAVING COUNT(*) > 2   -- after GROUP BY",
 "`WHERE` runs before grouping, so it cannot use aggregates."),
 BLANK('up',2,"Complete this PostgreSQL upsert.",
`INSERT INTO users (email, name) VALUES ('a@x.com', 'Asha')
ON ___ (email) DO UPDATE SET name = ___.name;`,
 [['CONFLICT'],['EXCLUDED']],"`EXCLUDED` is the row that was proposed for insertion.",true)
];

registerSubject({id:'sql',cfg:CFG,topics:TOPICS,practice:PRACTICE,bank:BANK,hands:HANDS});
})();
