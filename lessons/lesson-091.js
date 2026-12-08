window.lessonData = window.lessonData || {};
window.lessonData[91] = {
  "id": 91,
  "title": "Tables and Records",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "A database stores information in an organized way. In a relational database, information is commonly organized into tables. Each table contains columns and rows. In this lesson, students will learn how tables and records work and how to create and manage them using SQL and Python.",
  "definition": "A table is an organized structure in a relational database that stores related information in rows and columns. A record is one complete row of information in a table.",
  "whyItMatters": "Tables and records are the foundation of relational databases. Every school, shop, hospital, and banking application uses tables to organize information. Understanding tables, columns, records, and keys helps students design and manage real databases.",
  "objectives": [
    "Understand what a database table is.",
    "Understand rows, columns, records, and fields.",
    "Create a table using SQL.",
    "Insert new records into a table.",
    "Read, search, update, and delete records.",
    "Understand primary keys and auto-increment IDs.",
    "Understand basic data types and NOT NULL constraints.",
    "Manage tables and records using Python and SQLite."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "How Is Information Organized in a Database?",
      "body": "Imagine a school with hundreds of students. The school needs to store each student's ID, name, age, and class. If all information is mixed together, it becomes difficult to find and manage. A database table organizes this information.",
      "bullets": [
        "Student information belongs in a Students table.",
        "Product information belongs in a Products table.",
        "Customer information belongs in a Customers table.",
        "Each table stores one main category of related information."
      ]
    },
    {
      "kicker": "Definition",
      "title": "What Is a Table?",
      "body": "A table is a structure used to organize related information in a relational database. It has columns and rows.",
      "bullets": [
        "A table has a name.",
        "A table contains columns.",
        "A table contains records.",
        "Each column represents one type of information.",
        "Each row represents one record."
      ]
    },
    {
      "kicker": "Visual Example",
      "title": "A Students Table",
      "body": "Look at this simple example. The Students table stores information about three students.",
      "code": "ID | Name  | Age | City\n---|-------|-----|------\n1  | Ahmad | 20  | Kabul\n2  | Sara  | 19  | Herat\n3  | Ali   | 21  | Kandahar",
      "language": "text",
      "output": "Table name: Students\nColumns: ID, Name, Age, City\nRecords: 3"
    },
    {
      "kicker": "Structure",
      "title": "What Is a Column?",
      "body": "A column represents one category of information in a table. For example, the Name column stores student names, and the Age column stores student ages.",
      "bullets": [
        "ID is a column.",
        "Name is a column.",
        "Age is a column.",
        "City is a column.",
        "Every column has a name and a data type."
      ]
    },
    {
      "kicker": "Structure",
      "title": "What Is a Row?",
      "body": "A row is one horizontal set of values in a table. It represents one complete record.",
      "code": "ID | Name  | Age | City\n---|-------|-----|------\n1  | Ahmad | 20  | Kabul",
      "language": "text",
      "output": "This row contains one student's information."
    },
    {
      "kicker": "Important Term",
      "title": "What Is a Record?",
      "body": "A record is a complete set of related information about one item or person. In a relational table, one row normally represents one record.",
      "bullets": [
        "Record 1 belongs to Ahmad.",
        "Record 2 belongs to Sara.",
        "Record 3 belongs to Ali.",
        "Each record contains values for the table's columns."
      ]
    },
    {
      "kicker": "Important Term",
      "title": "What Is a Field?",
      "body": "A field is an individual data item in a record. For example, Ahmad's name is one value, and his age is another value.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20",
      "language": "text",
      "output": "Name field value: Ahmad\nAge field value: 20"
    },
    {
      "kicker": "Understand the Difference",
      "title": "Table, Row, Column, and Record",
      "body": "These terms describe different parts of a table. Learn their meanings before writing SQL.",
      "bullets": [
        "Table: The complete organized structure.",
        "Column: A category such as Name or Age.",
        "Row: One horizontal record.",
        "Record: The complete information for one item or person.",
        "Field: An individual value in a record."
      ]
    },
    {
      "kicker": "Real Example",
      "title": "A Products Table",
      "body": "A shop needs a table to store information about its products. Each product has an ID, name, price, and quantity.",
      "code": "ID | Product  | Price | Quantity\n---|----------|-------|--------\n1  | Keyboard | 1000  | 10\n2  | Mouse    | 500   | 20\n3  | Monitor  | 5000  | 5",
      "language": "text",
      "output": "Table name: Products\nNumber of records: 3"
    },
    {
      "kicker": "Real Example",
      "title": "A Customers Table",
      "body": "A business can use a Customers table to store customer information. Each customer has a separate record.",
      "code": "ID | Name  | Phone\n---|-------|------------\n1  | Ahmad | 0700000001\n2  | Sara  | 0700000002\n3  | Ali   | 0700000003",
      "language": "text",
      "output": "Three customers are stored in the table."
    },
    {
      "kicker": "Database Design",
      "title": "Why Use Separate Tables?",
      "body": "A database can contain multiple tables. Instead of mixing every kind of information into one large table, we organize information into separate tables.",
      "bullets": [
        "Students table stores students.",
        "Teachers table stores teachers.",
        "Courses table stores courses.",
        "Products table stores products.",
        "Sales table stores sales."
      ]
    },
    {
      "kicker": "SQL",
      "title": "What Is CREATE TABLE?",
      "body": "CREATE TABLE is an SQL command used to create a new table inside a database.",
      "code": "CREATE TABLE students (\n    id INTEGER,\n    name TEXT,\n    age INTEGER\n);",
      "language": "sql",
      "output": "A table named students is created with three columns."
    },
    {
      "kicker": "SQL Explanation",
      "title": "Understand CREATE TABLE",
      "body": "The command begins with CREATE TABLE, followed by the table name and its column definitions.",
      "bullets": [
        "CREATE TABLE tells the database to create a table.",
        "students is the table name.",
        "id is the first column.",
        "name is the second column.",
        "age is the third column.",
        "INTEGER and TEXT describe the expected data types."
      ]
    },
    {
      "kicker": "Data Types",
      "title": "What Is a Data Type?",
      "body": "A data type describes the kind of value a column is designed to store.",
      "bullets": [
        "INTEGER: Whole numbers.",
        "TEXT: Text values.",
        "REAL: Numbers that can contain decimal parts.",
        "BLOB: Binary data.",
        "Different database systems have different data type rules."
      ]
    },
    {
      "kicker": "Data Types",
      "title": "Examples of Data Types",
      "body": "Look at the following examples to understand which data type is suitable for each column.",
      "code": "id INTEGER\nname TEXT\nage INTEGER\nprice REAL\nphone TEXT",
      "language": "sql",
      "output": "id: 1\nname: Ahmad\nage: 20\nprice: 1500.5\nphone: 0700000000"
    },
    {
      "kicker": "Important",
      "title": "Why Is Phone Number TEXT?",
      "body": "A phone number is not normally used for mathematical calculations. It may also start with zero or contain a country code. Therefore, storing it as TEXT is usually more suitable.",
      "bullets": [
        "Phone numbers are identifiers, not quantities.",
        "A leading zero should be preserved.",
        "A phone number may contain a plus sign.",
        "Use TEXT for phone numbers in this example."
      ]
    },
    {
      "kicker": "Primary Key",
      "title": "What Is a Primary Key?",
      "body": "A primary key is a column or combination of columns that uniquely identifies each record in a table.",
      "bullets": [
        "Every record should have a unique identifier.",
        "A primary key cannot contain duplicate values.",
        "A primary key cannot be NULL.",
        "An ID column is commonly used as a primary key."
      ]
    },
    {
      "kicker": "Primary Key Example",
      "title": "Why Do We Need an ID?",
      "body": "Imagine two students have the same name. Searching only by name may not identify the correct student. A unique ID helps us distinguish them.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20\n2  | Ahmad | 22\n3  | Sara  | 19",
      "language": "text",
      "output": "ID 1 and ID 2 identify two different students named Ahmad."
    },
    {
      "kicker": "SQL",
      "title": "Create a Table with a Primary Key",
      "body": "We can define a primary key when creating a table.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT,\n    age INTEGER\n);",
      "language": "sql",
      "output": "The id column uniquely identifies each student."
    },
    {
      "kicker": "SQLite",
      "title": "What Is AUTOINCREMENT?",
      "body": "In SQLite, INTEGER PRIMARY KEY automatically generates an integer ID when a value is not provided. AUTOINCREMENT can be added when you specifically need SQLite not to reuse previously deleted row IDs.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT,\n    age INTEGER\n);",
      "language": "sql",
      "output": "SQLite automatically assigns an ID when a new record is inserted without an ID."
    },
    {
      "kicker": "Constraints",
      "title": "What Is NOT NULL?",
      "body": "NOT NULL is a constraint that prevents a column from storing NULL values.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    age INTEGER\n);",
      "language": "sql",
      "output": "The name column must have a non-NULL value."
    },
    {
      "kicker": "Constraints",
      "title": "What Is UNIQUE?",
      "body": "UNIQUE prevents duplicate values in a column or combination of columns, subject to the database system's NULL rules.",
      "code": "CREATE TABLE users (\n    id INTEGER PRIMARY KEY,\n    email TEXT UNIQUE\n);",
      "language": "sql",
      "output": "The same non-NULL email value cannot be stored twice."
    },
    {
      "kicker": "Constraints",
      "title": "What Is DEFAULT?",
      "body": "DEFAULT gives a column a value when an INSERT statement does not provide a value for that column.",
      "code": "CREATE TABLE products (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    quantity INTEGER DEFAULT 0\n);",
      "language": "sql",
      "output": "If quantity is omitted during insertion, its default value is 0."
    },
    {
      "kicker": "Practical Python",
      "title": "Connect to a Database",
      "body": "Python includes the sqlite3 module. We can use it to create a database file and communicate with SQLite.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\nprint(\"Database connected\")\n\nconnection.close()",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "Practical Python",
      "title": "Create a Students Table with Python",
      "body": "We can execute an SQL CREATE TABLE statement from Python using cursor.execute().",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER\n)\n\"\"\")\n\nconnection.commit()\nconnection.close()\n\nprint(\"Students table created\")",
      "language": "python",
      "output": "Students table created"
    },
    {
      "kicker": "Explanation",
      "title": "What Does IF NOT EXISTS Mean?",
      "body": "IF NOT EXISTS tells SQLite to create the table only when a table with that name does not already exist in the database.",
      "bullets": [
        "If the table does not exist, SQLite creates it.",
        "If the table already exists, SQLite does not create it again.",
        "It helps avoid an error when running the same setup code again.",
        "It does not automatically change an existing table's structure."
      ]
    },
    {
      "kicker": "Practical Python",
      "title": "Insert One Record",
      "body": "INSERT INTO adds a new record to a table. We use placeholders to pass values safely.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\n    \"INSERT INTO students (name, age) VALUES (?, ?)\",\n    (\"Ahmad\", 20)\n)\n\nconnection.commit()\nconnection.close()\n\nprint(\"Student inserted\")",
      "language": "python",
      "output": "Student inserted"
    },
    {
      "kicker": "Explanation",
      "title": "Understand the INSERT Statement",
      "body": "The SQL statement identifies the table and columns. The values are passed separately as a tuple.",
      "bullets": [
        "INSERT INTO students identifies the table.",
        "(name, age) identifies the columns.",
        "VALUES (?, ?) contains two placeholders.",
        "(\"Ahmad\", 20) provides the values.",
        "commit() saves the change."
      ]
    },
    {
      "kicker": "Practical SQL",
      "title": "Insert Multiple Records",
      "body": "executemany() allows us to insert several records using one parameterized SQL statement.",
      "code": "students = [\n    (\"Sara\", 19),\n    (\"Ali\", 21),\n    (\"Mina\", 20)\n]\n\ncursor.executemany(\n    \"INSERT INTO students (name, age) VALUES (?, ?)\",\n    students\n)\n\nconnection.commit()",
      "language": "python",
      "output": "Three student records are inserted."
    },
    {
      "kicker": "Practical SQL",
      "title": "Read All Records with SELECT",
      "body": "SELECT retrieves records from a table. The star symbol means all columns.",
      "code": "SELECT * FROM students;",
      "language": "sql",
      "output": "Returns all columns and all records from students."
    },
    {
      "kicker": "Practical Python",
      "title": "Display Records with Python",
      "body": "We can execute SELECT and use fetchall() to retrieve all rows returned by the query.",
      "code": "cursor.execute(\"SELECT * FROM students\")\n\nstudents = cursor.fetchall()\n\nfor student in students:\n    print(student)",
      "language": "python",
      "output": "(1, 'Ahmad', 20)\n(2, 'Sara', 19)\n(3, 'Ali', 21)"
    },
    {
      "kicker": "Practical SQL",
      "title": "Read Specific Columns",
      "body": "We do not always need every column. We can select only the information we want.",
      "code": "SELECT name, age\nFROM students;",
      "language": "sql",
      "output": "Returns only the name and age columns."
    },
    {
      "kicker": "Practical SQL",
      "title": "Search Records with WHERE",
      "body": "WHERE filters records based on a condition. In this example, we search for students whose age is 20.",
      "code": "SELECT *\nFROM students\nWHERE age = 20;",
      "language": "sql",
      "output": "Returns students whose age is 20."
    },
    {
      "kicker": "Practical Python",
      "title": "Search for One Student",
      "body": "fetchone() retrieves one row from the query result. We can use a parameterized query to search by name.",
      "code": "cursor.execute(\n    \"SELECT * FROM students WHERE name = ?\",\n    (\"Ahmad\",)\n)\n\nstudent = cursor.fetchone()\nprint(student)",
      "language": "python",
      "output": "(1, 'Ahmad', 20)"
    },
    {
      "kicker": "Practical SQL",
      "title": "Update a Record",
      "body": "UPDATE changes existing values. WHERE identifies which record should be changed.",
      "code": "UPDATE students\nSET age = 22\nWHERE id = 1;",
      "language": "sql",
      "output": "The age of the student with ID 1 becomes 22."
    },
    {
      "kicker": "Practical Python",
      "title": "Update a Record with Python",
      "body": "We can execute UPDATE from Python and pass the new value and the record ID as parameters.",
      "code": "cursor.execute(\n    \"UPDATE students SET age = ? WHERE id = ?\",\n    (22, 1)\n)\n\nconnection.commit()\nprint(\"Student updated\")",
      "language": "python",
      "output": "Student updated"
    },
    {
      "kicker": "Practical SQL",
      "title": "Delete a Record",
      "body": "DELETE removes records from a table. Always use the correct WHERE condition when you want to delete only one record.",
      "code": "DELETE FROM students\nWHERE id = 1;",
      "language": "sql",
      "output": "The record with ID 1 is deleted."
    },
    {
      "kicker": "Important Warning",
      "title": "What Happens Without WHERE?",
      "body": "An UPDATE or DELETE statement without a WHERE condition can affect every record in the table. Always check the condition before running these statements.",
      "code": "DELETE FROM students;",
      "language": "sql",
      "output": "Deletes all records from students. The table itself remains."
    },
    {
      "kicker": "Database Design",
      "title": "What Is a Foreign Key?",
      "body": "A foreign key is a column or group of columns that refers to a primary key or other eligible unique key in another table. It helps connect related records.",
      "bullets": [
        "A Students table can have a primary key called id.",
        "An Enrollments table can store student_id.",
        "student_id can refer to students.id.",
        "This creates a relationship between the tables."
      ]
    },
    {
      "kicker": "Foreign Key Example",
      "title": "Two Related Tables",
      "body": "A school can store students in one table and their courses in another table. The student_id in enrollments identifies the student who joined a course.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\nenrollments\nid | student_id | course\n---|------------|--------\n1  | 1          | Python\n2  | 2          | SQL",
      "language": "text",
      "output": "Enrollment 1 belongs to Ahmad.\nEnrollment 2 belongs to Sara."
    },
    {
      "kicker": "Important",
      "title": "A Table Can Be Empty",
      "body": "A table can exist without containing any records. Its columns and structure are defined even before we insert data.",
      "bullets": [
        "CREATE TABLE creates the table structure.",
        "INSERT adds records.",
        "An empty table has zero records.",
        "The table can still be queried."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Confusing Table and Record",
      "body": "A table is the complete structure. A record is one row inside that structure.",
      "bullets": [
        "Students is a table.",
        "Ahmad's information is one record.",
        "Name is a column.",
        "Ahmad is a value in that column."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Forgetting the Primary Key",
      "body": "A primary key helps uniquely identify each record. Without a suitable identifier, it can be difficult to distinguish records that contain similar information.",
      "bullets": [
        "Use a unique ID for each record.",
        "Do not use a person's name as the only identifier.",
        "Two people can have the same name.",
        "A primary key must be unique and not NULL."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Using the Wrong Data Type",
      "body": "Choose a data type that matches the kind of information being stored.",
      "bullets": [
        "Age: INTEGER.",
        "Name: TEXT.",
        "Price: REAL or an appropriate numeric representation.",
        "Phone: TEXT.",
        "Do not store phone numbers as numbers just because they contain digits."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Forgetting WHERE",
      "body": "An UPDATE or DELETE statement without WHERE can change or remove every record in a table.",
      "code": "UPDATE students\nSET age = 25\nWHERE id = 2;",
      "language": "sql",
      "output": "Only the record with ID 2 is updated."
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: Create an Employees Table",
      "body": "Create a table named employees with the following columns.",
      "bullets": [
        "id: INTEGER primary key.",
        "name: TEXT and NOT NULL.",
        "age: INTEGER.",
        "phone: TEXT.",
        "salary: REAL."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: Insert Employee Records",
      "body": "Insert three employees into the employees table.",
      "bullets": [
        "Ahmad, age 25, phone 0700000001, salary 15000.",
        "Sara, age 23, phone 0700000002, salary 18000.",
        "Ali, age 28, phone 0700000003, salary 20000."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Search and Update",
      "body": "Use SQL to find employees and change their information.",
      "bullets": [
        "Display all employees.",
        "Display only employee names and salaries.",
        "Find the employee whose ID is 2.",
        "Change employee 1's salary to 17000.",
        "Display the updated records."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Delete One Record",
      "body": "Delete the employee whose ID is 3. Then display the remaining records.",
      "bullets": [
        "Use DELETE FROM.",
        "Add WHERE id = 3.",
        "Commit the change.",
        "Run SELECT to check the remaining records."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "Tables organize information in relational databases. Records are stored as rows, and each column represents a category of information.",
      "bullets": [
        "A table stores related information.",
        "A row represents one record.",
        "A column represents one category of information.",
        "A field is an individual data item.",
        "A primary key uniquely identifies records.",
        "A foreign key connects related tables.",
        "CREATE TABLE creates a table.",
        "INSERT adds records.",
        "SELECT reads records.",
        "UPDATE changes records.",
        "DELETE removes records."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "A table organizes data into columns and rows. Each row represents a record, and each column describes one type of information.",
      "bullets": [
        "Table = Organized structure.",
        "Row = Record.",
        "Column = Data category.",
        "Primary Key = Unique identifier.",
        "Foreign Key = Reference to related data."
      ]
    }
  ],
  "example": {
    "explanation": "This complete example creates a database named company.db, creates an employees table, inserts three employees, displays all records, searches for one employee, updates a salary, and deletes one employee. Run the complete code in one Python file. The table is created only if it does not already exist. The example clears existing employee records first so that it produces predictable output every time it runs.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect(\"company.db\")\ncursor = connection.cursor()\n\n# 2. Create the employees table\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS employees (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    phone TEXT,\n    salary REAL\n)\n\"\"\")\n\n# 3. Clear old records for this repeatable classroom example\ncursor.execute(\"DELETE FROM employees\")\n\n# 4. Insert three employees\nemployees = [\n    (\"Ahmad\", 25, \"0700000001\", 15000),\n    (\"Sara\", 23, \"0700000002\", 18000),\n    (\"Ali\", 28, \"0700000003\", 20000)\n]\n\ncursor.executemany(\n    \"INSERT INTO employees (name, age, phone, salary) VALUES (?, ?, ?, ?)\",\n    employees\n)\nconnection.commit()\n\n# 5. Display all employees\nprint(\"All Employees:\")\ncursor.execute(\"SELECT * FROM employees\")\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 6. Search for one employee\nprint(\"\\nSearch Employee:\")\ncursor.execute(\n    \"SELECT * FROM employees WHERE id = ?\",\n    (2,)\n)\nprint(cursor.fetchone())\n\n# 7. Update an employee's salary\ncursor.execute(\n    \"UPDATE employees SET salary = ? WHERE id = ?\",\n    (19000, 2)\n)\nconnection.commit()\n\nprint(\"\\nAfter Update:\")\ncursor.execute(\"SELECT * FROM employees\")\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 8. Delete one employee\ncursor.execute(\n    \"DELETE FROM employees WHERE id = ?\",\n    (3,)\n)\nconnection.commit()\n\nprint(\"\\nAfter Delete:\")\ncursor.execute(\"SELECT * FROM employees\")\nfor employee in cursor.fetchall():\n    print(employee)\n\n# 9. Close the connection\nconnection.close()\nprint(\"\\nDatabase connection closed\")",
    "language": "python",
    "output": "All Employees:\n(1, 'Ahmad', 25, '0700000001', 15000.0)\n(2, 'Sara', 23, '0700000002', 18000.0)\n(3, 'Ali', 28, '0700000003', 20000.0)\n\nSearch Employee:\n(2, 'Sara', 23, '0700000002', 18000.0)\n\nAfter Update:\n(1, 'Ahmad', 25, '0700000001', 15000.0)\n(2, 'Sara', 23, '0700000002', 19000.0)\n(3, 'Ali', 28, '0700000003', 20000.0)\n\nAfter Delete:\n(1, 'Ahmad', 25, '0700000001', 15000.0)\n(2, 'Sara', 23, '0700000002', 19000.0)\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Confusing a table with a record.",
    "Confusing rows with columns.",
    "Thinking that a field and an entire record are the same thing.",
    "Using a person's name as the only unique identifier.",
    "Choosing an unsuitable data type for a column.",
    "Forgetting to define a primary key when one is needed.",
    "Assuming IF NOT EXISTS changes an existing table's structure.",
    "Forgetting to commit INSERT, UPDATE, and DELETE operations.",
    "Running UPDATE or DELETE without checking the WHERE condition.",
    "Using direct string formatting instead of parameterized SQL queries.",
    "Forgetting that deleting records does not delete the table itself."
  ],
  "exercise": {
    "question": "Build a small Library Database using Python and SQLite. Create a database named library.db and a table named books. The table must have id, title, author, price, and quantity columns. Insert four books. Display all books. Search for a book using its ID. Update the price of one book. Delete one book and display the remaining records.",
    "hint": "Use INTEGER PRIMARY KEY AUTOINCREMENT for id, TEXT for title and author, REAL for price, and INTEGER for quantity. Use CREATE TABLE, executemany(), SELECT, UPDATE, and DELETE. Use ? placeholders and commit after changes."
  },
  "solution": {
    "explanation": "The solution creates a library database and a books table. It inserts four books, displays all records, searches by ID, updates one price, deletes one book, and displays the final records.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect(\"library.db\")\ncursor = connection.cursor()\n\n# Create the books table\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS books (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL,\n    author TEXT NOT NULL,\n    price REAL,\n    quantity INTEGER\n)\n\"\"\")\n\n# Clear old records for a repeatable classroom result\ncursor.execute(\"DELETE FROM books\")\n\n# Insert four books\nbooks = [\n    (\"Python Basics\", \"Ahmad\", 500, 10),\n    (\"Learn SQL\", \"Sara\", 700, 8),\n    (\"Web Development\", \"Ali\", 900, 5),\n    (\"Database Design\", \"Mina\", 800, 7)\n]\n\ncursor.executemany(\n    \"INSERT INTO books (title, author, price, quantity) VALUES (?, ?, ?, ?)\",\n    books\n)\nconnection.commit()\n\n# Display all books\nprint(\"All Books:\")\ncursor.execute(\"SELECT * FROM books\")\nfor book in cursor.fetchall():\n    print(book)\n\n# Search for book with ID 2\nprint(\"\\nSearch Result:\")\ncursor.execute(\"SELECT * FROM books WHERE id = ?\", (2,))\nprint(cursor.fetchone())\n\n# Update the price of book with ID 2\ncursor.execute(\n    \"UPDATE books SET price = ? WHERE id = ?\",\n    (750, 2)\n)\nconnection.commit()\n\n# Delete book with ID 4\ncursor.execute(\"DELETE FROM books WHERE id = ?\", (4,))\nconnection.commit()\n\n# Display final records\nprint(\"\\nFinal Books:\")\ncursor.execute(\"SELECT * FROM books\")\nfor book in cursor.fetchall():\n    print(book)\n\nconnection.close()\nprint(\"\\nDatabase connection closed\")",
    "output": "All Books:\n(1, 'Python Basics', 'Ahmad', 500.0, 10)\n(2, 'Learn SQL', 'Sara', 700.0, 8)\n(3, 'Web Development', 'Ali', 900.0, 5)\n(4, 'Database Design', 'Mina', 800.0, 7)\n\nSearch Result:\n(2, 'Learn SQL', 'Sara', 700.0, 8)\n\nFinal Books:\n(1, 'Python Basics', 'Ahmad', 500.0, 10)\n(2, 'Learn SQL', 'Sara', 750.0, 8)\n(3, 'Web Development', 'Ali', 900.0, 5)\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is a table in a relational database?",
      "options": [
        "A Python function",
        "An organized structure of related data in rows and columns",
        "A computer screen",
        "A programming language"
      ],
      "answer": 1,
      "explanation": "A table organizes related data into rows and columns."
    },
    {
      "question": "What does one row usually represent?",
      "options": [
        "One record",
        "One database",
        "One column",
        "One SQL command"
      ],
      "answer": 0,
      "explanation": "One row usually represents one complete record."
    },
    {
      "question": "What does a column represent?",
      "options": [
        "A complete database",
        "A category of information",
        "A Python loop",
        "A database connection"
      ],
      "answer": 1,
      "explanation": "A column stores one category of information, such as name or age."
    },
    {
      "question": "What is a primary key?",
      "options": [
        "A column that stores only text",
        "A unique identifier for each record",
        "A table name",
        "A Python variable"
      ],
      "answer": 1,
      "explanation": "A primary key uniquely identifies each record in a table."
    },
    {
      "question": "Which SQL command creates a table?",
      "options": [
        "INSERT",
        "SELECT",
        "CREATE TABLE",
        "DELETE"
      ],
      "answer": 2,
      "explanation": "CREATE TABLE defines a new table and its columns."
    },
    {
      "question": "Which data type is generally suitable for phone numbers?",
      "options": [
        "TEXT",
        "BOOLEAN",
        "BLOB",
        "DATE only"
      ],
      "answer": 0,
      "explanation": "Phone numbers are identifiers and may contain leading zeros or symbols, so TEXT is suitable."
    },
    {
      "question": "What does NOT NULL mean?",
      "options": [
        "The column must contain a non-NULL value",
        "The column must always contain zero",
        "The table must be empty",
        "The column cannot store text"
      ],
      "answer": 0,
      "explanation": "NOT NULL prevents a column from storing NULL values."
    },
    {
      "question": "Which command is used to add a record?",
      "options": [
        "CREATE",
        "INSERT",
        "UPDATE",
        "DROP"
      ],
      "answer": 1,
      "explanation": "INSERT adds new records to a table."
    },
    {
      "question": "What can happen if DELETE is used without WHERE?",
      "options": [
        "Only the first record is deleted",
        "The table is renamed",
        "All records in the table can be deleted",
        "The database is automatically closed"
      ],
      "answer": 2,
      "explanation": "DELETE without WHERE removes all records from the table."
    },
    {
      "question": "What is the purpose of a foreign key?",
      "options": [
        "To connect related records between tables",
        "To format Python code",
        "To create a database file only",
        "To store passwords automatically"
      ],
      "answer": 0,
      "explanation": "A foreign key references a key in another table and helps establish a relationship."
    }
  ],
  "takeaways": [
    "A table organizes related information in a relational database.",
    "A row represents one record.",
    "A column represents one category of information.",
    "A field is an individual data item.",
    "A primary key uniquely identifies a record.",
    "A foreign key helps connect related tables.",
    "Data types describe the kind of values stored in columns.",
    "CREATE TABLE creates a table.",
    "INSERT adds records.",
    "SELECT reads records.",
    "UPDATE changes records.",
    "DELETE removes records but does not remove the table itself."
  ],
  "teacherNotes": "Teaching plan (70-85 minutes): Begin by drawing a Students table with ID, Name, Age, and City. Ask students to identify the table, rows, columns, records, and individual field values. Make the distinction between a row and a column very clear. Next show a Products table and explain why applications use separate tables for different categories of information. Introduce CREATE TABLE and explain each column definition. Teach INTEGER, TEXT, and REAL using familiar examples. Explain why phone numbers are generally stored as TEXT. Then introduce primary keys using two students with the same name and show why a unique ID is needed. Briefly explain NOT NULL, UNIQUE, DEFAULT, and foreign keys. Move to VS Code and execute the SQLite examples one by one: connect, create table, insert one record, insert multiple records, select, search with WHERE, update, and delete. Explain cursor, execute, executemany, fetchall, fetchone, and commit when they appear. Emphasize that UPDATE and DELETE without WHERE can affect every record. Finish with the Library Database exercise. The complete example clears the table before inserting records so repeated runs produce predictable output. Explain that this is only for a classroom demonstration; real applications should not delete existing business records just to make an example repeatable.",
  "teachingTime": "70-85 minutes"
};