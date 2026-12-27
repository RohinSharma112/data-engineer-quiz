/* Sample database used by the SQL labs (SQLite). */
const SCHEMA={
 customers:['id','name','city'],
 orders:['id','customer_id','amount','status','order_date'],
 employees:['id','name','dept','salary','manager_id'],
 raw_orders:['order_id','status','updated_at'],
 dim_customer:['customer_key','customer_id','city','valid_from','valid_to'],
 sales:['sale_id','customer_id','sale_date','amount'],
 events:['user_id','minute'],
 txns:['txn_id','card_id','minute','amount'],
 src_ledger:['account','amount'],
 tgt_ledger:['account','amount']
};
const SEED=`
CREATE TABLE customers(id INTEGER, name TEXT, city TEXT);
INSERT INTO customers VALUES (1,'Asha','Toronto'),(2,'Ben','Halifax'),(3,'Chen','Toronto'),(4,'Dina','Montreal'),(5,'Eli','Halifax');
CREATE TABLE orders(id INTEGER, customer_id INTEGER, amount INTEGER, status TEXT, order_date TEXT);
INSERT INTO orders VALUES (101,1,120,'paid','2026-01-05'),(102,1,80,'paid','2026-02-10'),(103,2,220,'paid','2026-01-20'),
 (104,2,50,'cancelled','2026-03-02'),(105,3,300,'paid','2026-02-15'),(106,3,40,'pending','2026-03-10'),(107,1,60,'cancelled','2026-03-15');
CREATE TABLE employees(id INTEGER, name TEXT, dept TEXT, salary INTEGER, manager_id INTEGER);
INSERT INTO employees VALUES (1,'Maya','Data',150,NULL),(2,'Noah','Data',120,1),(3,'Omar','Data',120,1),(4,'Priya','Data',100,1),
 (5,'Quinn','Web',130,1),(6,'Rosa','Web',110,5),(7,'Sam','Web',135,5),(8,'Tara','Ops',95,1);
CREATE TABLE raw_orders(order_id INTEGER, status TEXT, updated_at TEXT);
INSERT INTO raw_orders VALUES (1,'created','2026-01-01 10:00'),(1,'paid','2026-01-01 11:00'),(1,'shipped','2026-01-02 09:00'),
 (2,'created','2026-01-03 08:00'),(2,'cancelled','2026-01-03 09:30'),(3,'created','2026-01-04 12:00');
CREATE TABLE dim_customer(customer_key INTEGER, customer_id INTEGER, city TEXT, valid_from TEXT, valid_to TEXT);
INSERT INTO dim_customer VALUES (10,1,'Pune','2025-01-01','2026-02-01'),(11,1,'Toronto','2026-02-01','9999-12-31'),(20,2,'Halifax','2025-01-01','9999-12-31');
CREATE TABLE sales(sale_id INTEGER, customer_id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO sales VALUES (1,1,'2026-01-15',100),(2,1,'2026-02-20',70),(3,2,'2026-01-30',50),(4,2,'2026-03-05',25);
CREATE TABLE events(user_id TEXT, minute INTEGER);
INSERT INTO events VALUES ('u1',0),('u1',10),('u1',25),('u1',70),('u1',80),('u1',200),('u2',5),('u2',35),('u2',66),('u3',100);
CREATE TABLE txns(txn_id INTEGER, card_id TEXT, minute INTEGER, amount INTEGER);
INSERT INTO txns VALUES (1,'A',1,20),(2,'A',3,35),(3,'A',8,900),(4,'A',50,15),(5,'B',5,40),(6,'B',20,45),(7,'B',40,50),
 (8,'C',100,5),(9,'C',104,6),(10,'C',109,7),(11,'C',111,8);
CREATE TABLE src_ledger(account TEXT, amount INTEGER);
INSERT INTO src_ledger VALUES ('X',100),('X',50),('Y',200),('Z',75);
CREATE TABLE tgt_ledger(account TEXT, amount INTEGER);
INSERT INTO tgt_ledger VALUES ('X',150),('Y',180);
`;
