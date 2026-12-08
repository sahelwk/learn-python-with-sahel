window.lessonData = window.lessonData || {};
window.lessonData[95] = {
  "id": 95,
  "title": "SQL Basics",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "SQL is the standard language used to communicate with relational databases. It allows us to create tables, insert records, read data, update information, and delete records. In this lesson, students learn the most important SQL commands and practice them using Python and SQLite.",
  "definition": "SQL (Structured Query Language) is a language used to create, manage, and retrieve information from relational databases.",
  "whyItMatters": "Most real-world applications need to store and manage information. SQL helps developers work with users, products, orders, employees, payments, and many other types of data. Learning SQL is an essential step toward building database-driven applications.",
  "objectives": [
    "Understand what SQL means and why it is used.",
    "Understand the difference between SQL and SQLite.",
    "Recognize SQL statements and basic syntax.",
    "Create a database table using CREATE TABLE.",
    "Insert records using INSERT INTO.",
    "Retrieve records using SELECT.",
    "Filter records using WHERE.",
    "Sort records using ORDER BY.",
    "Limit the number of returned records using LIMIT.",
    "Update records using UPDATE.",
    "Delete records using DELETE.",
    "Use comparison and logical operators in SQL.",
    "Use aggregate functions such as COUNT, SUM, AVG, MIN, and MAX.",
    "Connect Python to SQLite and execute SQL statements."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Is SQL?",
      "body": "SQL stands for Structured Query Language. It is used to communicate with relational databases. We use SQL to create tables, add information, search for records, update data, and delete information.",
      "bullets": [
        "SQL means Structured Query Language.",
        "SQL works with relational databases.",
        "It helps us manage structured information.",
        "It is widely used in web applications and business systems."
      ]
    },
    {
      "kicker": "Real-Life Example",
      "title": "Where Do We Use SQL?",
      "body": "Imagine an online shopping system. It needs to store customers, products, orders, and payments. SQL helps the application manage all this information.",
      "bullets": [
        "A school stores students and courses.",
        "A shop stores products and sales.",
        "A bank stores accounts and transactions.",
        "A company stores employees and salaries."
      ]
    },
    {
      "kicker": "Database Tools",
      "title": "SQL vs SQLite",
      "body": "SQL is a language. SQLite is a database engine that understands and executes SQL statements. Other database systems also use SQL, including MySQL and PostgreSQL.",
      "bullets": [
        "SQL: The language used to communicate with a database.",
        "SQLite: A lightweight database engine.",
        "MySQL: A popular database management system.",
        "PostgreSQL: A powerful relational database system."
      ]
    },
    {
      "kicker": "How It Works",
      "title": "How Does SQL Work?",
      "body": "We write an SQL statement and send it to the database. The database executes the statement and returns a result or confirms that the operation was completed.",
      "code": "SQL Statement\n      |\n      v\nDatabase Engine\n      |\n      v\nResult or Confirmation",
      "language": "text",
      "output": "We use SQL statements to communicate with the database."
    },
    {
      "kicker": "SQL Categories",
      "title": "Main Categories of SQL Commands",
      "body": "SQL commands are commonly grouped by their purpose. Beginners should first understand the commands used to define tables and manage records.",
      "bullets": [
        "DDL: Defines database structures. Example: CREATE, ALTER, DROP.",
        "DML: Changes records. Example: INSERT, UPDATE, DELETE.",
        "DQL: Retrieves records. Example: SELECT.",
        "TCL: Controls transactions. Example: COMMIT, ROLLBACK.",
        "DCL: Controls permissions. Example: GRANT, REVOKE."
      ]
    },
    {
      "kicker": "First Database",
      "title": "Our Practice Database",
      "body": "Throughout this lesson, we will use a small company database. It contains an employees table with employee information.",
      "code": "employees\n\nid | name  | age | salary\n---|-------|-----|-------\n1  | Ahmad | 25  | 15000\n2  | Sara  | 23  | 18000\n3  | Ali   | 28  | 20000",
      "language": "text",
      "output": "We will create and manage this table using SQL."
    },
    {
      "kicker": "SQL Syntax",
      "title": "Basic SQL Statement Structure",
      "body": "An SQL statement is an instruction sent to the database. SQL keywords are commonly written in uppercase for readability, but SQLite does not require uppercase keywords.",
      "code": "SELECT name\nFROM employees;",
      "language": "sql",
      "output": "This statement retrieves the name column from employees."
    },
    {
      "kicker": "Important",
      "title": "SQL Semicolon",
      "body": "A semicolon is commonly used to mark the end of an SQL statement. It is especially useful when writing multiple SQL statements together.",
      "code": "SELECT * FROM employees;\nSELECT * FROM products;",
      "language": "sql",
      "output": "Two separate SQL statements."
    },
    {
      "kicker": "DDL",
      "title": "CREATE TABLE",
      "body": "CREATE TABLE creates a new table inside a database. We specify the table name, column names, and their data types.",
      "code": "CREATE TABLE employees (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    age INTEGER,\n    salary REAL\n);",
      "language": "sql",
      "output": "A table named employees is created with four columns."
    },
    {
      "kicker": "SQL Data Types",
      "title": "Common Data Types",
      "body": "Columns have declared data types that describe the kind of information they are intended to store. SQLite uses flexible typing, but these common types are useful to understand.",
      "bullets": [
        "INTEGER: Whole numbers, such as 25.",
        "REAL: Decimal numbers, such as 1500.50.",
        "TEXT: Text values, such as Ahmad.",
        "BLOB: Binary data, such as image or file content."
      ]
    },
    {
      "kicker": "DML",
      "title": "INSERT INTO",
      "body": "INSERT INTO adds a new record to a table. We specify the columns and the values that belong to them.",
      "code": "INSERT INTO employees (name, age, salary)\nVALUES ('Ahmad', 25, 15000);",
      "language": "sql",
      "output": "A new employee record is inserted."
    },
    {
      "kicker": "INSERT Example",
      "title": "Insert Multiple Records",
      "body": "We can insert several records by executing multiple INSERT statements. Each statement adds one record.",
      "code": "INSERT INTO employees (name, age, salary)\nVALUES ('Sara', 23, 18000);\n\nINSERT INTO employees (name, age, salary)\nVALUES ('Ali', 28, 20000);",
      "language": "sql",
      "output": "Two employee records are inserted."
    },
    {
      "kicker": "DQL",
      "title": "SELECT",
      "body": "SELECT retrieves information from a table. It is one of the most frequently used SQL commands.",
      "code": "SELECT * FROM employees;",
      "language": "sql",
      "output": "Returns all columns and all records from employees."
    },
    {
      "kicker": "SELECT Columns",
      "title": "Select Specific Columns",
      "body": "The asterisk selects all columns. We can also specify only the columns we need.",
      "code": "SELECT name, salary\nFROM employees;",
      "language": "sql",
      "output": "name  | salary\n------|-------\nAhmad | 15000\nSara  | 18000\nAli   | 20000"
    },
    {
      "kicker": "Filtering",
      "title": "WHERE",
      "body": "WHERE filters records according to a condition. Only records that satisfy the condition are returned.",
      "code": "SELECT *\nFROM employees\nWHERE age > 25;",
      "language": "sql",
      "output": "Only employees older than 25 are returned.\nAli | 28 | 20000"
    },
    {
      "kicker": "Comparison Operators",
      "title": "SQL Comparison Operators",
      "body": "Comparison operators help us compare values inside conditions.",
      "bullets": [
        "= : Equal to.",
        "!= or <> : Not equal to.",
        "> : Greater than.",
        "< : Less than.",
        ">= : Greater than or equal to.",
        "<= : Less than or equal to."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Find Employees by Salary",
      "body": "We can use WHERE with comparison operators to find employees whose salary is greater than or equal to 18000.",
      "code": "SELECT name, salary\nFROM employees\nWHERE salary >= 18000;",
      "language": "sql",
      "output": "Sara | 18000\nAli  | 20000"
    },
    {
      "kicker": "Logical Operators",
      "title": "AND",
      "body": "AND combines two or more conditions. A record must satisfy every condition to be returned.",
      "code": "SELECT *\nFROM employees\nWHERE age > 24 AND salary >= 15000;",
      "language": "sql",
      "output": "Only records satisfying both conditions are returned."
    },
    {
      "kicker": "Logical Operators",
      "title": "OR",
      "body": "OR combines conditions. A record is returned when at least one condition is true.",
      "code": "SELECT *\nFROM employees\nWHERE age < 24 OR salary > 19000;",
      "language": "sql",
      "output": "Sara and Ali match at least one condition."
    },
    {
      "kicker": "Logical Operators",
      "title": "NOT",
      "body": "NOT reverses a condition. It returns records that do not satisfy the condition.",
      "code": "SELECT *\nFROM employees\nWHERE NOT age > 25;",
      "language": "sql",
      "output": "Returns employees whose age is not greater than 25."
    },
    {
      "kicker": "Filtering",
      "title": "BETWEEN",
      "body": "BETWEEN checks whether a value is within a range. Both the starting and ending values are included.",
      "code": "SELECT *\nFROM employees\nWHERE salary BETWEEN 15000 AND 18000;",
      "language": "sql",
      "output": "Returns employees with salary from 15000 through 18000."
    },
    {
      "kicker": "Filtering",
      "title": "IN",
      "body": "IN checks whether a value matches any value in a specified list.",
      "code": "SELECT *\nFROM employees\nWHERE name IN ('Ahmad', 'Sara');",
      "language": "sql",
      "output": "Returns Ahmad and Sara."
    },
    {
      "kicker": "Pattern Matching",
      "title": "LIKE",
      "body": "LIKE searches text using patterns. The percent sign matches zero or more characters, and the underscore matches one character.",
      "code": "SELECT *\nFROM employees\nWHERE name LIKE 'A%';",
      "language": "sql",
      "output": "Returns names starting with A, such as Ahmad and Ali."
    },
    {
      "kicker": "Sorting",
      "title": "ORDER BY",
      "body": "ORDER BY sorts query results by one or more columns. ASC sorts in ascending order, while DESC sorts in descending order.",
      "code": "SELECT name, salary\nFROM employees\nORDER BY salary DESC;",
      "language": "sql",
      "output": "Employees are displayed from highest salary to lowest salary."
    },
    {
      "kicker": "Sorting",
      "title": "ASC and DESC",
      "body": "ASC means ascending order and is the default sorting direction. DESC means descending order.",
      "code": "SELECT * FROM employees\nORDER BY name ASC;\n\nSELECT * FROM employees\nORDER BY salary DESC;",
      "language": "sql",
      "output": "First query sorts names A to Z.\nSecond query sorts salaries from high to low."
    },
    {
      "kicker": "Limiting Results",
      "title": "LIMIT",
      "body": "LIMIT controls how many records are returned. It is useful when displaying only a small number of results.",
      "code": "SELECT *\nFROM employees\nLIMIT 2;",
      "language": "sql",
      "output": "Returns at most two records."
    },
    {
      "kicker": "Updating",
      "title": "UPDATE",
      "body": "UPDATE changes existing records. Always use WHERE when you intend to update only specific records.",
      "code": "UPDATE employees\nSET salary = 19000\nWHERE id = 2;",
      "language": "sql",
      "output": "The salary of employee with id 2 becomes 19000."
    },
    {
      "kicker": "Important Warning",
      "title": "UPDATE Without WHERE",
      "body": "If WHERE is omitted, every record in the table is updated. This is a common and dangerous beginner mistake.",
      "code": "UPDATE employees\nSET salary = 10000;",
      "language": "sql",
      "output": "Every employee's salary becomes 10000."
    },
    {
      "kicker": "Deleting",
      "title": "DELETE",
      "body": "DELETE removes records from a table. WHERE selects which records should be removed.",
      "code": "DELETE FROM employees\nWHERE id = 3;",
      "language": "sql",
      "output": "The employee whose id is 3 is deleted."
    },
    {
      "kicker": "Important Warning",
      "title": "DELETE Without WHERE",
      "body": "DELETE without WHERE removes every record from the table. The table itself remains.",
      "code": "DELETE FROM employees;",
      "language": "sql",
      "output": "All records are removed, but the table structure remains."
    },
    {
      "kicker": "Aggregate Functions",
      "title": "COUNT",
      "body": "COUNT counts records or non-NULL values. COUNT(*) counts all rows in the result.",
      "code": "SELECT COUNT(*)\nFROM employees;",
      "language": "sql",
      "output": "3"
    },
    {
      "kicker": "Aggregate Functions",
      "title": "SUM",
      "body": "SUM calculates the total of numeric values in a column.",
      "code": "SELECT SUM(salary)\nFROM employees;",
      "language": "sql",
      "output": "53000"
    },
    {
      "kicker": "Aggregate Functions",
      "title": "AVG",
      "body": "AVG calculates the average of non-NULL numeric values.",
      "code": "SELECT AVG(salary)\nFROM employees;",
      "language": "sql",
      "output": "17666.6666666667"
    },
    {
      "kicker": "Aggregate Functions",
      "title": "MIN and MAX",
      "body": "MIN returns the smallest value, while MAX returns the largest value.",
      "code": "SELECT\n    MIN(salary),\n    MAX(salary)\nFROM employees;",
      "language": "sql",
      "output": "15000 | 20000"
    },
    {
      "kicker": "Grouping",
      "title": "GROUP BY",
      "body": "GROUP BY groups records that share the same value. It is commonly used with aggregate functions.",
      "code": "SELECT department, COUNT(*)\nFROM employees\nGROUP BY department;",
      "language": "sql",
      "output": "Groups employees by department and counts each group.\nThe department column must exist in the table."
    },
    {
      "kicker": "Grouping",
      "title": "HAVING",
      "body": "HAVING filters groups after GROUP BY. WHERE filters individual rows before grouping.",
      "code": "SELECT department, COUNT(*)\nFROM employees\nGROUP BY department\nHAVING COUNT(*) > 2;",
      "language": "sql",
      "output": "Only departments with more than two employees are returned."
    },
    {
      "kicker": "NULL Values",
      "title": "IS NULL and IS NOT NULL",
      "body": "NULL represents a missing or unknown value. Use IS NULL or IS NOT NULL to check it. Do not compare NULL using = NULL.",
      "code": "SELECT *\nFROM employees\nWHERE phone IS NULL;",
      "language": "sql",
      "output": "Returns employees whose phone value is missing."
    },
    {
      "kicker": "Removing Structure",
      "title": "DROP TABLE",
      "body": "DROP TABLE removes the table structure and its stored records. It is different from DELETE, which removes records but keeps the table.",
      "code": "DROP TABLE employees;",
      "language": "sql",
      "output": "The employees table is removed."
    },
    {
      "kicker": "SQL Safety",
      "title": "Why Parameterized Queries Matter",
      "body": "When using SQL from Python, do not build queries by directly joining user input into SQL strings. Use placeholders and pass values separately. This helps prevent SQL injection and handles values safely.",
      "code": "name = input('Enter employee name: ')\n\ncursor.execute(\n    'SELECT * FROM employees WHERE name = ?',\n    (name,)\n)",
      "language": "python",
      "output": "The user value is passed safely as a parameter."
    },
    {
      "kicker": "Python Integration",
      "title": "Connect Python to SQLite",
      "body": "Python includes the sqlite3 module. We can use it to connect to a database and execute SQL statements without installing an additional package.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('company.db')\ncursor = connection.cursor()\n\nprint('Database connected')",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "Python Integration",
      "title": "Create a Table with Python",
      "body": "We can execute CREATE TABLE using cursor.execute(). The SQL statement is passed as a string.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS employees (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    salary REAL\n)\n''')\n\nconnection.commit()",
      "language": "python",
      "output": "The employees table is created if it does not already exist."
    },
    {
      "kicker": "Python Integration",
      "title": "Insert Data with Python",
      "body": "Use question mark placeholders for values. Pass the values as a tuple. The comma is necessary when a tuple contains only one value.",
      "code": "cursor.execute(\n    'INSERT INTO employees (name, age, salary) VALUES (?, ?, ?)',\n    ('Ahmad', 25, 15000)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "One employee record is inserted."
    },
    {
      "kicker": "Python Integration",
      "title": "Read Data with Python",
      "body": "fetchall() returns all remaining matching rows as a list. We can loop through that list and print each record.",
      "code": "cursor.execute('SELECT * FROM employees')\n\nemployees = cursor.fetchall()\n\nfor employee in employees:\n    print(employee)",
      "language": "python",
      "output": "(1, 'Ahmad', 25, 15000.0)"
    },
    {
      "kicker": "Python Integration",
      "title": "Update Data with Python",
      "body": "We can use UPDATE with placeholders to change a selected employee's salary.",
      "code": "cursor.execute(\n    'UPDATE employees SET salary = ? WHERE id = ?',\n    (18000, 1)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The salary for employee 1 is updated."
    },
    {
      "kicker": "Python Integration",
      "title": "Delete Data with Python",
      "body": "We can use DELETE with a parameterized condition to remove a selected employee.",
      "code": "cursor.execute(\n    'DELETE FROM employees WHERE id = ?',\n    (1,)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "Employee 1 is deleted."
    },
    {
      "kicker": "Python Integration",
      "title": "Close the Connection",
      "body": "After finishing database operations, close the connection to release database resources.",
      "code": "connection.close()\nprint('Database connection closed')",
      "language": "python",
      "output": "Database connection closed"
    },
    {
      "kicker": "Practical Project",
      "title": "Build an Employee Database",
      "body": "Now combine the SQL commands in one complete program. The program creates a table, inserts employees, searches records, updates a salary, deletes a record, and displays the final result.",
      "bullets": [
        "Connect to SQLite.",
        "Create the employees table.",
        "Insert three employees.",
        "Read all employees.",
        "Search for one employee.",
        "Update a salary.",
        "Delete one employee.",
        "Display the final records."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Forgetting WHERE",
      "body": "Forgetting WHERE in UPDATE or DELETE can change or remove every record in a table.",
      "bullets": [
        "Check your condition before running UPDATE.",
        "Check your condition before running DELETE.",
        "Use SELECT first to inspect the target records.",
        "Use transactions when appropriate."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Using = with NULL",
      "body": "NULL represents an unknown or missing value. SQL uses IS NULL and IS NOT NULL to check it.",
      "code": "SELECT * FROM employees\nWHERE phone IS NULL;",
      "language": "sql",
      "output": "Correct way to find missing phone values."
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Unsafe Python Queries",
      "body": "Do not insert user input directly into SQL using string formatting or concatenation.",
      "bullets": [
        "Avoid building SQL with f-strings and user values.",
        "Use ? placeholders in SQLite.",
        "Pass values separately as a tuple.",
        "Parameterized queries help prevent SQL injection."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Forgetting Commit",
      "body": "When using Python SQLite, commit successful changes when you want them saved to the database.",
      "code": "cursor.execute(\n    'INSERT INTO employees (name) VALUES (?)',\n    ('Sara',)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The insertion is committed."
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 5: Confusing DELETE and DROP",
      "body": "DELETE removes records, while DROP TABLE removes the entire table structure.",
      "bullets": [
        "DELETE FROM employees; removes all rows.",
        "DROP TABLE employees; removes the table.",
        "TRUNCATE TABLE is supported by some database systems but not SQLite.",
        "Choose the command carefully."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: Create a Products Table",
      "body": "Create a products table with id, name, price, and quantity.",
      "bullets": [
        "id must be a primary key.",
        "name must be TEXT and NOT NULL.",
        "price should be REAL.",
        "quantity should be INTEGER."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: Insert Products",
      "body": "Insert at least four products into your products table.",
      "bullets": [
        "Add product names.",
        "Add prices.",
        "Add quantities.",
        "Use INSERT INTO."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Search and Sort",
      "body": "Write queries to find products with a price greater than 100, sort products by price from highest to lowest, and display only the first two results.",
      "bullets": [
        "Use SELECT.",
        "Use WHERE.",
        "Use ORDER BY DESC.",
        "Use LIMIT."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Update and Delete",
      "body": "Change the quantity of one product and delete another product using its ID.",
      "bullets": [
        "Use UPDATE and SET.",
        "Use WHERE to select one product.",
        "Use DELETE FROM.",
        "Verify the result using SELECT."
      ]
    },
    {
      "kicker": "Summary",
      "title": "SQL Commands to Remember",
      "body": "These are the most important SQL commands covered in this lesson.",
      "bullets": [
        "CREATE TABLE: Creates a table.",
        "INSERT INTO: Adds records.",
        "SELECT: Retrieves records.",
        "WHERE: Filters records.",
        "ORDER BY: Sorts records.",
        "LIMIT: Limits returned records.",
        "UPDATE: Changes existing records.",
        "DELETE: Removes records.",
        "GROUP BY: Groups records.",
        "HAVING: Filters groups.",
        "DROP TABLE: Removes a table.",
        "JOIN: Combines related records from multiple tables."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "SQL is the language we use to communicate with relational databases.",
      "bullets": [
        "CREATE = Create structure.",
        "INSERT = Add data.",
        "SELECT = Read data.",
        "UPDATE = Change data.",
        "DELETE = Remove data.",
        "WHERE = Choose which records."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete, independent Python program using SQLite. It creates an employees table, inserts three employees, displays all records, searches for an employee, filters and sorts results, counts employees, calculates the average salary, updates one employee, deletes another employee, and displays the final table. The program clears old sample records so it can be run repeatedly. This reset is only for classroom demonstration; never clear real business data without an explicit reason and backup.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect('sql_basics_demo.db')\ncursor = connection.cursor()\n\n# 2. Create the employees table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS employees (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    salary REAL\n)\n''')\n\n# 3. Reset old sample records for this classroom demonstration\ncursor.execute('DELETE FROM employees')\nconnection.commit()\n\n# 4. Insert three employees\nemployees = [\n    ('Ahmad', 25, 15000),\n    ('Sara', 23, 18000),\n    ('Ali', 28, 20000)\n]\n\ncursor.executemany(\n    'INSERT INTO employees (name, age, salary) VALUES (?, ?, ?)',\n    employees\n)\nconnection.commit()\n\n# 5. Display all employees\nprint('All Employees:')\ncursor.execute('SELECT * FROM employees')\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 6. Select specific columns\nprint('\\nEmployee Names and Salaries:')\ncursor.execute('SELECT name, salary FROM employees')\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 7. Search for one employee\nprint('\\nSearch Employee with ID 2:')\ncursor.execute(\n    'SELECT * FROM employees WHERE id = ?',\n    (2,)\n)\nprint(cursor.fetchone())\n\n# 8. Find employees with salary greater than 16000\nprint('\\nEmployees with Salary Greater Than 16000:')\ncursor.execute(\n    'SELECT name, salary FROM employees WHERE salary > ?',\n    (16000,)\n)\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 9. Sort employees by salary from highest to lowest\nprint('\\nEmployees Sorted by Salary:')\ncursor.execute(\n    'SELECT name, salary FROM employees ORDER BY salary DESC'\n)\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 10. Count employees\ncursor.execute('SELECT COUNT(*) FROM employees')\nprint('\\nTotal Employees:', cursor.fetchone()[0])\n\n# 11. Calculate average salary\ncursor.execute('SELECT AVG(salary) FROM employees')\nprint('Average Salary:', cursor.fetchone()[0])\n\n# 12. Update Sara salary\ncursor.execute(\n    'UPDATE employees SET salary = ? WHERE id = ?',\n    (19000, 2)\n)\nconnection.commit()\nprint('\\nSara salary updated')\n\n# 13. Delete Ali\ncursor.execute(\n    'DELETE FROM employees WHERE id = ?',\n    (3,)\n)\nconnection.commit()\nprint('Ali deleted')\n\n# 14. Display final records\nprint('\\nFinal Employees:')\ncursor.execute('SELECT * FROM employees')\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 15. Close the connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "language": "python",
    "output": "All Employees:\n(1, 'Ahmad', 25, 15000.0)\n(2, 'Sara', 23, 18000.0)\n(3, 'Ali', 28, 20000.0)\n\nEmployee Names and Salaries:\n('Ahmad', 15000.0)\n('Sara', 18000.0)\n('Ali', 20000.0)\n\nSearch Employee with ID 2:\n(2, 'Sara', 23, 18000.0)\n\nEmployees with Salary Greater Than 16000:\n('Sara', 18000.0)\n('Ali', 20000.0)\n\nEmployees Sorted by Salary:\n('Ali', 20000.0)\n('Sara', 18000.0)\n('Ahmad', 15000.0)\n\nTotal Employees: 3\nAverage Salary: 17666.6666666667\n\nSara salary updated\nAli deleted\n\nFinal Employees:\n(1, 'Ahmad', 25, 15000.0)\n(2, 'Sara', 23, 19000.0)\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Thinking SQL and SQLite are the same thing. SQL is a language, while SQLite is a database engine.",
    "Forgetting to specify the correct table or column names.",
    "Using SELECT * when only a few columns are needed in a real application.",
    "Forgetting WHERE in UPDATE or DELETE and unintentionally affecting every row.",
    "Using = NULL instead of IS NULL.",
    "Building SQL statements by directly inserting user input into strings.",
    "Forgetting to call commit() after database changes in Python SQLite.",
    "Confusing DELETE with DROP TABLE.",
    "Using ORDER BY without understanding ASC and DESC.",
    "Expecting GROUP BY and HAVING to work without the required grouping logic.",
    "Forgetting that SQLite uses flexible typing and may not enforce declared types as strictly as other database systems.",
    "Assuming CREATE TABLE IF NOT EXISTS changes an existing table structure."
  ],
  "exercise": {
    "question": "Build a simple product management database using Python and SQLite. Create a products table with id, name, price, and quantity. Insert at least four products. Then write SQL queries to: display all products, display only product names and prices, find products with price greater than 100, find products with quantity less than 10, sort products by price from highest to lowest, display only two products, count all products, calculate the total quantity, update one product's price, and delete one product using its ID. Finally, display the remaining products.",
    "hint": "Use CREATE TABLE, INSERT INTO, SELECT, WHERE, ORDER BY, LIMIT, COUNT, SUM, UPDATE, and DELETE. In Python, use cursor.execute() and cursor.executemany() with ? placeholders. Call connection.commit() after changes."
  },
  "solution": {
    "explanation": "This solution creates a products table, inserts four sample products, performs different SELECT queries, uses COUNT and SUM, updates a product price, deletes one product, and displays the final records. It uses parameterized queries to safely pass values to SQLite.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect('products_practice.db')\ncursor = connection.cursor()\n\n# Create products table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS products (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    price REAL NOT NULL,\n    quantity INTEGER NOT NULL\n)\n''')\n\n# Reset sample data for repeatable classroom practice\ncursor.execute('DELETE FROM products')\nconnection.commit()\n\n# Insert products\nproducts = [\n    ('Keyboard', 800, 15),\n    ('Mouse', 300, 8),\n    ('Monitor', 4500, 5),\n    ('USB Cable', 150, 25)\n]\n\ncursor.executemany(\n    'INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)',\n    products\n)\nconnection.commit()\n\n# Display all products\nprint('All Products:')\ncursor.execute('SELECT * FROM products')\nfor product in cursor.fetchall():\n    print(product)\n\n# Display only names and prices\nprint('\\nNames and Prices:')\ncursor.execute('SELECT name, price FROM products')\nfor product in cursor.fetchall():\n    print(product)\n\n# Find products with price greater than 100\nprint('\\nProducts with Price Greater Than 100:')\ncursor.execute(\n    'SELECT * FROM products WHERE price > ?',\n    (100,)\n)\nfor product in cursor.fetchall():\n    print(product)\n\n# Find products with quantity less than 10\nprint('\\nProducts with Quantity Less Than 10:')\ncursor.execute(\n    'SELECT * FROM products WHERE quantity < ?',\n    (10,)\n)\nfor product in cursor.fetchall():\n    print(product)\n\n# Sort products by price\nprint('\\nProducts Sorted by Price:')\ncursor.execute(\n    'SELECT name, price FROM products ORDER BY price DESC'\n)\nfor product in cursor.fetchall():\n    print(product)\n\n# Display only two products\nprint('\\nFirst Two Products:')\ncursor.execute('SELECT * FROM products ORDER BY id LIMIT 2')\nfor product in cursor.fetchall():\n    print(product)\n\n# Count products\ncursor.execute('SELECT COUNT(*) FROM products')\nprint('\\nTotal Products:', cursor.fetchone()[0])\n\n# Calculate total quantity\ncursor.execute('SELECT SUM(quantity) FROM products')\nprint('Total Quantity:', cursor.fetchone()[0])\n\n# Update the mouse price\ncursor.execute(\n    'UPDATE products SET price = ? WHERE id = ?',\n    (350, 2)\n)\nconnection.commit()\nprint('\\nMouse price updated')\n\n# Delete USB Cable\ncursor.execute(\n    'DELETE FROM products WHERE id = ?',\n    (4,)\n)\nconnection.commit()\nprint('USB Cable deleted')\n\n# Display final products\nprint('\\nFinal Products:')\ncursor.execute('SELECT * FROM products')\nfor product in cursor.fetchall():\n    print(product)\n\nconnection.close()\nprint('\\nDatabase connection closed')",
    "output": "All Products:\n(1, 'Keyboard', 800.0, 15)\n(2, 'Mouse', 300.0, 8)\n(3, 'Monitor', 4500.0, 5)\n(4, 'USB Cable', 150.0, 25)\n\nNames and Prices:\n('Keyboard', 800.0)\n('Mouse', 300.0)\n('Monitor', 4500.0)\n('USB Cable', 150.0)\n\nProducts with Price Greater Than 100:\n(1, 'Keyboard', 800.0, 15)\n(2, 'Mouse', 300.0, 8)\n(3, 'Monitor', 4500.0, 5)\n(4, 'USB Cable', 150.0, 25)\n\nProducts with Quantity Less Than 10:\n(2, 'Mouse', 300.0, 8)\n(3, 'Monitor', 4500.0, 5)\n\nProducts Sorted by Price:\n('Monitor', 4500.0)\n('Keyboard', 800.0)\n('Mouse', 300.0)\n('USB Cable', 150.0)\n\nFirst Two Products:\n(1, 'Keyboard', 800.0, 15)\n(2, 'Mouse', 300.0, 8)\n\nTotal Products: 4\nTotal Quantity: 53\n\nMouse price updated\nUSB Cable deleted\n\nFinal Products:\n(1, 'Keyboard', 800.0, 15)\n(2, 'Mouse', 350.0, 8)\n(3, 'Monitor', 4500.0, 5)\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What does SQL stand for?",
      "options": [
        "Structured Query Language",
        "Simple Question List",
        "System Quick Language",
        "Standard Python Library"
      ],
      "answer": 0,
      "explanation": "SQL stands for Structured Query Language."
    },
    {
      "question": "What is SQL used for?",
      "options": [
        "Designing images",
        "Communicating with relational databases",
        "Creating Python loops",
        "Formatting computer screens"
      ],
      "answer": 1,
      "explanation": "SQL is used to create, manage, and retrieve data from relational databases."
    },
    {
      "question": "What is the difference between SQL and SQLite?",
      "options": [
        "They are exactly the same",
        "SQL is a language and SQLite is a database engine",
        "SQLite is a Python loop",
        "SQL is an operating system"
      ],
      "answer": 1,
      "explanation": "SQL is the language; SQLite is a database engine that executes SQL."
    },
    {
      "question": "Which command creates a table?",
      "options": [
        "INSERT",
        "SELECT",
        "CREATE TABLE",
        "DELETE"
      ],
      "answer": 2,
      "explanation": "CREATE TABLE defines a new table."
    },
    {
      "question": "Which command adds a new record?",
      "options": [
        "INSERT INTO",
        "ORDER BY",
        "DROP TABLE",
        "WHERE"
      ],
      "answer": 0,
      "explanation": "INSERT INTO adds records to a table."
    },
    {
      "question": "Which command retrieves records?",
      "options": [
        "UPDATE",
        "SELECT",
        "DELETE",
        "DROP"
      ],
      "answer": 1,
      "explanation": "SELECT retrieves data from database tables."
    },
    {
      "question": "What does WHERE do?",
      "options": [
        "Creates a table",
        "Filters records using a condition",
        "Deletes a database",
        "Sorts records"
      ],
      "answer": 1,
      "explanation": "WHERE selects records that satisfy a condition."
    },
    {
      "question": "Which command sorts query results?",
      "options": [
        "ORDER BY",
        "INSERT INTO",
        "CREATE TABLE",
        "DROP TABLE"
      ],
      "answer": 0,
      "explanation": "ORDER BY sorts the returned records."
    },
    {
      "question": "What happens when UPDATE is used without WHERE?",
      "options": [
        "Only the first record changes",
        "All records are updated",
        "The table is deleted",
        "Nothing happens"
      ],
      "answer": 1,
      "explanation": "Without WHERE, UPDATE applies to every row in the table."
    },
    {
      "question": "What happens when DELETE is used without WHERE?",
      "options": [
        "All records are deleted but the table remains",
        "Only one record is deleted",
        "The database file is deleted",
        "The table structure is removed"
      ],
      "answer": 0,
      "explanation": "DELETE without WHERE removes all rows but keeps the table."
    },
    {
      "question": "Which condition correctly checks for a missing value?",
      "options": [
        "phone = NULL",
        "phone IS NULL",
        "phone == None",
        "phone LIKE NULL"
      ],
      "answer": 1,
      "explanation": "SQL uses IS NULL to check for NULL values."
    },
    {
      "question": "Which function counts rows?",
      "options": [
        "SUM(*)",
        "COUNT(*)",
        "TOTAL ROWS",
        "NUMBER(*)"
      ],
      "answer": 1,
      "explanation": "COUNT(*) counts rows in the query result."
    },
    {
      "question": "Which command groups records?",
      "options": [
        "GROUP BY",
        "ORDER BY",
        "LIMIT",
        "INSERT INTO"
      ],
      "answer": 0,
      "explanation": "GROUP BY groups rows that share values."
    },
    {
      "question": "Which clause filters grouped results?",
      "options": [
        "WHERE",
        "HAVING",
        "LIMIT",
        "CREATE"
      ],
      "answer": 1,
      "explanation": "HAVING filters groups after GROUP BY."
    },
    {
      "question": "Why should we use parameterized queries in Python?",
      "options": [
        "To make the code longer",
        "To safely pass values and help prevent SQL injection",
        "To delete all records",
        "To create HTML pages"
      ],
      "answer": 1,
      "explanation": "Parameterized queries separate SQL instructions from supplied values."
    }
  ],
  "takeaways": [
    "SQL means Structured Query Language.",
    "SQL is a language, while SQLite is a database engine.",
    "CREATE TABLE creates a table.",
    "INSERT INTO adds records.",
    "SELECT retrieves records.",
    "WHERE filters records.",
    "ORDER BY sorts records.",
    "LIMIT controls the number of returned records.",
    "UPDATE changes existing records.",
    "DELETE removes records but keeps the table.",
    "DROP TABLE removes the table structure.",
    "COUNT, SUM, AVG, MIN, and MAX are aggregate functions.",
    "GROUP BY groups records and HAVING filters groups.",
    "IS NULL checks missing values.",
    "Python's sqlite3 module allows us to execute SQL statements.",
    "Parameterized queries help protect applications from SQL injection.",
    "Always be careful with UPDATE and DELETE statements without WHERE."
  ],
  "teacherNotes": "Teaching plan (75-90 minutes): Begin by asking students what a database is and reviewing tables, records, primary keys, foreign keys, and relationships from previous lessons. Explain that SQL is a language and SQLite is a database engine. Introduce SQL statement structure and common data types. Teach CREATE TABLE and INSERT INTO first, then SELECT and selecting specific columns. Spend time on WHERE and comparison operators using simple employee examples. Explain AND, OR, NOT, BETWEEN, IN, and LIKE with small queries. Teach ORDER BY and LIMIT. Then demonstrate UPDATE and DELETE, emphasizing the danger of forgetting WHERE. Introduce COUNT, SUM, AVG, MIN, MAX, GROUP BY, and HAVING as an overview; do not spend too long on advanced grouping if students are beginners. Explain NULL and IS NULL. Finally, connect Python to SQLite and show cursor.execute(), parameterized queries, fetchall(), fetchone(), commit(), and close(). Run the complete employee example in VS Code. For practice, ask students to build the products table and perform the required queries. Important: the aggregate examples using salary assume the original three sample salaries before the update and deletion. In the complete runnable example, the output is shown in the exact order of operations.",
  "teachingTime": "75-90 minutes"
};