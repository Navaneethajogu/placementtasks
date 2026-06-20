Task 1: Employee Table Creation
#############################################
create database company123;
CREATE TABLE employees (
    emp_id INT PRIMARY KEY,
    name VARCHAR(50),
    age INT,
    department VARCHAR(50),
    salary DECIMAL(10,2) NOT NULL
);
INSERT INTO employees
(emp_id, name, age, department, salary)
VALUES
(101, 'Ram', 25, 'IT', 50000.00);
SELECT * FROM employees;



############################################################

Task 2: Table Modification

##########################################################
1. Add Email Column with UNIQUE Constraint
2. Add Default Value to Department
3. Drop an Unused Column
1.ALTER TABLE employees
ADD email VARCHAR(100) UNIQUE;
2.ALTER TABLE employees
ALTER COLUMN department
SET DEFAULT 'IT';
3.ALTER TABLE employees
DROP COLUMN age;

# DESC employees;

##################################################################

Task 3: Employee Data Management

###############################################################
1. Insert 10 Employee Records
INSERT INTO employees
(emp_id, name,  department, salary, email)
VALUES

(102, 'navya',  'HR', 45000, 'navya@gmail.com'),
(103, 'akky',  'Finance', 55000, 'akkya@gmail.com'),
(104, 'tinku',  'IT', 60000, 'tinku@gmail.com'),
(105, 'Priya',  'Marketing', 48000, 'priya@gmail.com'),
(106, 'Ajay',  NULL, 52000, 'ajay@gmail.com'),
(107, 'Anu',  'HR', 47000, 'anu@gmail.com'),
(108, 'mani',  'IT', 65000, 'mani@gmail.com'),
(109, 'Divya',  NULL, 43000, 'divya@gmail.com'),
(110, 'rishi', 'Finance', 70000, 'rishi@gmail.com');
2. Update Salary of IT Department
UPDATE employees
SET salary = salary + 5000
WHERE emp_id = 101;
3. Delete Employees with NULL Department
DELETE FROM employees
WHERE emp_id IN (106, 109);
#####################################################################

Task 4: Employee Filtering Queries

####################################################################
1. Find Employees with Salary Between a Range
2. Search Names Using LIKE
3. Categorize Employees Using CASE
SELECT *
FROM employees
WHERE salary BETWEEN 40000 AND 60000;
SELECT *
FROM employees
WHERE name LIKE 'R%';
SELECT
    emp_id,
    name,
    salary,
    CASE
        WHEN salary >= 60000 THEN 'High Salary'
        WHEN salary >= 50000 THEN 'Medium Salary'
        ELSE 'Low Salary'
    END AS Salary_Category
FROM employees;

##############################################################

Task 5: Salary Analysis

##############################################################

1. Find Average Salary Per Department
2. Show Departments with Average Salary Above a Threshold
SELECT department,
       AVG(salary) AS Average_Salary
FROM employees
GROUP BY department;
SELECT department,
       AVG(salary) AS Average_Salary
FROM employees
GROUP BY department
HAVING AVG(salary) > 50000;

##########################################################################

Task 6: Employee & Department Join

#############################################################

Step 1: Create Departments Table
Step 2: Insert Department Records
Step 3: Add department_id to Employees Table
Step 4: Update Employee Departments
1: Fetch Employee Names with Department Names
2: Include Employees Without Department
LEFT JOIN
CREATE TABLE departments (
    department_id INT PRIMARY KEY,
    department_name VARCHAR(50)
);
INSERT INTO departments
(department_id, department_name)
VALUES
(1, 'IT'),
(2, 'HR'),
(3, 'Finance'),
(4, 'Marketing');
ALTER TABLE employees
ADD department_id INT;
UPDATE employees
SET department_id = 1
WHERE emp_id IN (101,104,108);

UPDATE employees
SET department_id = 2
WHERE emp_id IN (102,107);

UPDATE employees
SET department_id = 3
WHERE emp_id IN (103,110);

UPDATE employees
SET department_id = 4
WHERE emp_id = 105;
SELECT e.emp_id,
       e.name,
       d.department_name
FROM employees e
INNER JOIN departments d
ON e.department_id = d.department_id;
SELECT e.emp_id,
       e.name,
       d.department_name
FROM employees e
LEFT JOIN departments d
ON e.department_id = d.department_id;

##################################################################

Task 7: Advanced Salary Queries

###########################################################
1: Find Employees Earning More Than Average Salary
Using Subquery
2: Use CTE to Rank Salaries
Using ROW_NUMBER()
SELECT emp_id,
       name,
       salary
FROM employees
WHERE salary >
(
    SELECT AVG(salary)
    FROM employees
);
WITH SalaryRank AS
(
    SELECT
        emp_id,
        name,
        salary,
        ROW_NUMBER() OVER (ORDER BY salary DESC) AS Rank_No
    FROM employees
)
SELECT *
FROM SalaryRank;

#################################################################

Task 8: Query Optimization

###########################################################

1: Create Index on Salary
2: Compare Query Performance Before and After Index
CREATE INDEX idx_salary
ON employees(salary);
EXPLAIN
SELECT *
FROM employees
WHERE salary > 50000;
EXPLAIN
SELECT *
FROM employees
WHERE salary > 50000;


############################################################

Task 9: Transaction Simulation

#################################################
1: Update Salary and Rollback
2: Use Savepoint and Commit Partially
START TRANSACTION;

# Update Employee 101
UPDATE employees
SET salary = salary + 3000
WHERE emp_id = 101;

# Create Savepoint
SAVEPOINT sp1;

# Update Employee 102
UPDATE employees
SET salary = salary + 4000
WHERE emp_id = 102;

# Undo Employee 102 update
ROLLBACK TO sp1;

# Save remaining changes
COMMIT;

########################################################

Task 10: Automation Using SQL Objects

#######################################################
1: Create a View for High-Salary Employees
2: Create a Trigger to Log Salary Changes
# Create View
CREATE VIEW HighSalaryEmployees AS
SELECT emp_id,
       name,
       department,
       salary
FROM employees
WHERE salary > 60000;

# Create Log Table
CREATE TABLE salary_log (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_id INT,
    old_salary DECIMAL(10,2),
    new_salary DECIMAL(10,2),
    changed_on TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# Create Trigger
DELIMITER $$

CREATE TRIGGER trg_salary_update
AFTER UPDATE
ON employees
FOR EACH ROW
BEGIN
    IF OLD.salary <> NEW.salary THEN
        INSERT INTO salary_log
        (emp_id, old_salary, new_salary)
        VALUES
        (OLD.emp_id, OLD.salary, NEW.salary);
    END IF;
END $$

DELIMITER ;

##################################################
Task 11: Secure Database Setup

##################################################
use college;
select * from lokesh;
CREATE USER 'user1'@'localhost' IDENTIFIED BY '1234';
select * from lokesh;
GRANT SELECT, INSERT ON college.lokesh to 'user1'@'localhost';
FLUSH PRIVILEGES;
SELECT user, host FROM mysql.user;
SHOW GRANTS FOR 'user1'@'localhost';
CREATE USER 'navya'@'localhost' IDENTIFIED BY '4444';
SELECT user, host FROM mysql.user;
GRANT SELECT, INSERT ON college.lokesh to 'navya'@'localhost';
SHOW GRANTS FOR 'navya'@'localhost';
FLUSH PRIVILEGES;
REVOKE INSERT ON college.lokesh FROM 'user1'@'localhost';
SHOW GRANTS FOR 'user1'@'localhost';
REVOKE select ON college.lokesh FROM 'user1'@'localhost';
SHOW GRANTS FOR 'user1'@'localhost';
DROP USER 'user1'@'localhost';
SELECT user, host FROM mysql.user;

#######################################################################

Task 12: End-to-End SQL Case Study

################################################################

Step 1: Design Schema
create database E_Commerce;
CREATE TABLE customers (
    customer_id INT PRIMARY KEY,
    customer_name VARCHAR(100),
    email VARCHAR(100)
);
CREATE TABLE products (
    product_id INT PRIMARY KEY,
    product_name VARCHAR(100),
    price DECIMAL(10,2)
);
CREATE TABLE orders (
    order_id INT PRIMARY KEY,
    customer_id INT,
    order_date DATE,
    FOREIGN KEY(customer_id)
    REFERENCES customers(customer_id)
);
CREATE TABLE order_items (
    item_id INT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    FOREIGN KEY(order_id)
    REFERENCES orders(order_id),
    FOREIGN KEY(product_id)
    REFERENCES products(product_id)
);
SHOW TABLES;
SELECT * FROM order_items;
