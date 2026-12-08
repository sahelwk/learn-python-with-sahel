window.lessonData = window.lessonData || {};
window.lessonData[93] = {
  "id": 93,
  "title": "Foreign Keys",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "In a real database, information is usually stored in multiple related tables. For example, a school may store students in one table and their course enrollments in another. How can the database know which student belongs to each enrollment? A foreign key creates this connection between related tables.",
  "definition": "A foreign key is a column, or a group of columns, in one table that references a primary key or another eligible unique key in another table. It helps connect related records and maintain referential integrity.",
  "whyItMatters": "Foreign keys help organize data across multiple tables, prevent invalid relationships, reduce unnecessary data duplication, and maintain data consistency. They are essential in school systems, shops, banking applications, employee management systems, and other real-world applications.",
  "objectives": [
    "Understand what a foreign key is.",
    "Understand why databases need relationships between tables.",
    "Identify primary keys and foreign keys in related tables.",
    "Create a foreign key using SQL.",
    "Understand the relationship between parent and child tables.",
    "Understand referential integrity.",
    "Understand one-to-many relationships.",
    "Understand what happens when a referenced record is deleted.",
    "Understand ON DELETE CASCADE and ON DELETE SET NULL.",
    "Create and use foreign keys with Python and SQLite."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "Why Do We Need Foreign Keys?",
      "body": "Imagine a school has 100 students and 10 courses. We want to store students in one table and course registrations in another. We need a way to connect each registration to the correct student.",
      "bullets": [
        "Students are stored in the students table.",
        "Courses or registrations are stored in other tables.",
        "A registration must belong to a real student.",
        "A foreign key creates this connection."
      ]
    },
    {
      "kicker": "Real-Life Example",
      "title": "A Student Joins a Course",
      "body": "Ahmad joins a Python course. Instead of writing all of Ahmad's personal information again in the course registration table, we store his student ID.",
      "code": "students\nid | name\n---|-------\n1  | Ahmad\n2  | Sara\n\nregistrations\nid | student_id | course\n---|------------|--------\n1  | 1          | Python\n2  | 2          | SQL",
      "language": "text",
      "output": "Registration 1 belongs to student 1: Ahmad.\nRegistration 2 belongs to student 2: Sara."
    },
    {
      "kicker": "Definition",
      "title": "What Is a Foreign Key?",
      "body": "A foreign key is a column in one table that refers to a key in another table. It connects related records between tables.",
      "bullets": [
        "The referenced table is commonly called the parent table.",
        "The table containing the foreign key is commonly called the child table.",
        "The foreign key stores a reference to a record in the parent table.",
        "It helps maintain valid relationships."
      ]
    },
    {
      "kicker": "Connection",
      "title": "Primary Key vs Foreign Key",
      "body": "A primary key identifies records in its own table. A foreign key refers to a key in another table.",
      "bullets": [
        "PRIMARY KEY: Identifies a record.",
        "FOREIGN KEY: Connects a record to another table.",
        "A primary key must be unique and NOT NULL.",
        "A foreign key can contain repeated values.",
        "A foreign key can be NULL if the column allows it."
      ]
    },
    {
      "kicker": "Example",
      "title": "Understand the Two Tables",
      "body": "Look carefully at these tables. The id column in students is the primary key. The student_id column in registrations is the foreign key.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\nregistrations\nid | student_id | course\n---|------------|--------\n1  | 1          | Python\n2  | 1          | SQL\n3  | 2          | Python",
      "language": "text",
      "output": "Ahmad has two registrations.\nSara has one registration."
    },
    {
      "kicker": "Important",
      "title": "Foreign Key Values Can Repeat",
      "body": "Unlike a primary key, a foreign key does not need to be unique. One student can register for many courses, so the same student_id can appear in multiple registration records.",
      "code": "id | student_id | course\n---|------------|--------\n1  | 1          | Python\n2  | 1          | SQL\n3  | 1          | Django",
      "language": "text",
      "output": "Student ID 1 appears three times.\nThis is valid because student_id is a foreign key, not the primary key of this table."
    },
    {
      "kicker": "Important",
      "title": "Foreign Key Can Be NULL",
      "body": "A foreign key can contain NULL when the relationship is optional and the column allows NULL. NULL means that no related record is currently assigned.",
      "code": "employees\nid | name  | department_id\n---|-------|--------------\n1  | Ahmad | 1\n2  | Sara  | NULL",
      "language": "text",
      "output": "Ahmad belongs to department 1.\nSara currently has no department assigned."
    },
    {
      "kicker": "SQL",
      "title": "Create the Parent Table",
      "body": "First, create the students table. Its id column is the primary key. This table will be referenced by another table.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);",
      "language": "sql",
      "output": "The students table is created.\nIts id column is the primary key."
    },
    {
      "kicker": "SQL",
      "title": "Create the Child Table",
      "body": "Now create the registrations table. Its student_id column references students.id.",
      "code": "CREATE TABLE registrations (\n    id INTEGER PRIMARY KEY,\n    student_id INTEGER,\n    course TEXT,\n    FOREIGN KEY (student_id) REFERENCES students(id)\n);",
      "language": "sql",
      "output": "registrations.student_id references students.id."
    },
    {
      "kicker": "SQL Explanation",
      "title": "Understand the FOREIGN KEY Statement",
      "body": "The FOREIGN KEY statement defines which column creates the relationship and which table and column it references.",
      "bullets": [
        "FOREIGN KEY (student_id) identifies the child-table column.",
        "REFERENCES students identifies the parent table.",
        "(id) identifies the referenced key.",
        "The relationship connects registrations to students."
      ]
    },
    {
      "kicker": "Parent and Child",
      "title": "What Are Parent and Child Tables?",
      "body": "The parent table contains the referenced key. The child table contains the foreign key that refers to the parent.",
      "bullets": [
        "students is the parent table.",
        "registrations is the child table.",
        "students.id is the referenced primary key.",
        "registrations.student_id is the foreign key."
      ]
    },
    {
      "kicker": "Referential Integrity",
      "title": "What Is Referential Integrity?",
      "body": "Referential integrity means that a foreign key must refer to an existing eligible key in the parent table, or be NULL when NULL is allowed.",
      "bullets": [
        "A registration should belong to a real student.",
        "A department reference should point to an existing department.",
        "The database helps prevent invalid relationships.",
        "This protects data consistency."
      ]
    },
    {
      "kicker": "Example",
      "title": "A Valid Foreign Key Value",
      "body": "Student ID 1 exists in the students table. Therefore, using student_id 1 in registrations is valid.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\nregistrations\nstudent_id | course\n-----------|-------\n1          | Python",
      "language": "text",
      "output": "Valid: student_id 1 refers to Ahmad."
    },
    {
      "kicker": "Example",
      "title": "An Invalid Foreign Key Value",
      "body": "Imagine we try to register student ID 5, but there is no student with ID 5 in the parent table. With foreign key enforcement enabled, the database rejects this relationship.",
      "code": "INSERT INTO registrations (student_id, course)\nVALUES (5, 'Python');",
      "language": "sql",
      "output": "The insertion fails if student ID 5 does not exist and foreign key enforcement is enabled."
    },
    {
      "kicker": "Important SQLite Detail",
      "title": "Enable Foreign Keys in SQLite",
      "body": "SQLite supports foreign keys, but enforcement must be enabled for each database connection. We use PRAGMA foreign_keys = ON immediately after connecting.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\nconnection.execute('PRAGMA foreign_keys = ON')\n\nprint(connection.execute('PRAGMA foreign_keys').fetchone())\n\nconnection.close()",
      "language": "python",
      "output": "(1,)\nForeign key enforcement is enabled."
    },
    {
      "kicker": "Relationships",
      "title": "One-to-Many Relationship",
      "body": "One student can have many registrations. This is called a one-to-many relationship.",
      "bullets": [
        "One student can register for many courses.",
        "Each registration belongs to one student.",
        "The student's ID is stored in each registration.",
        "The foreign key creates this relationship."
      ]
    },
    {
      "kicker": "Relationships",
      "title": "More One-to-Many Examples",
      "body": "One-to-many relationships are common in real applications.",
      "bullets": [
        "One customer can have many orders.",
        "One department can have many employees.",
        "One category can contain many products.",
        "One user can write many posts.",
        "One supplier can have many purchases."
      ]
    },
    {
      "kicker": "Shop System",
      "title": "Customers and Orders",
      "body": "A shop stores customers in one table and their orders in another. Each order references the customer who placed it.",
      "code": "customers\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\norders\nid | customer_id | total\n---|-------------|------\n1  | 1           | 3000\n2  | 1           | 1500\n3  | 2           | 5000",
      "language": "text",
      "output": "Customer Ahmad has two orders.\nCustomer Sara has one order."
    },
    {
      "kicker": "SQL",
      "title": "Create Customers and Orders",
      "body": "The customer_id column in orders references the id column in customers.",
      "code": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL,\n    total REAL,\n    FOREIGN KEY (customer_id) REFERENCES customers(id)\n);",
      "language": "sql",
      "output": "orders.customer_id connects each order to a customer."
    },
    {
      "kicker": "SQL",
      "title": "Insert Parent Records First",
      "body": "When a foreign key is enforced, the referenced parent record must exist before a child record can refer to it.",
      "code": "INSERT INTO customers (id, name)\nVALUES (1, 'Ahmad');\n\nINSERT INTO orders (id, customer_id, total)\nVALUES (1, 1, 3000);",
      "language": "sql",
      "output": "Customer 1 is created first.\nOrder 1 then refers to customer 1."
    },
    {
      "kicker": "SQL",
      "title": "Find Related Records",
      "body": "We can use JOIN to display information from both related tables in one result.",
      "code": "SELECT orders.id, customers.name, orders.total\nFROM orders\nJOIN customers\nON orders.customer_id = customers.id;",
      "language": "sql",
      "output": "id | name  | total\n---|-------|------\n1  | Ahmad | 3000"
    },
    {
      "kicker": "SQL",
      "title": "Understand JOIN",
      "body": "JOIN combines related records from two tables. The ON condition tells SQL how the records are connected.",
      "bullets": [
        "FROM orders starts with the orders table.",
        "JOIN customers adds the customers table.",
        "ON orders.customer_id = customers.id defines the relationship.",
        "SELECT chooses the columns to display."
      ]
    },
    {
      "kicker": "Deleting Parent Records",
      "title": "What Happens When We Delete a Parent?",
      "body": "Suppose a customer has existing orders. If we try to delete that customer, the database may reject the deletion because orders still reference that customer. The result depends on the foreign key's delete rule.",
      "bullets": [
        "A customer has existing orders.",
        "Orders reference the customer.",
        "Deleting the customer may be restricted.",
        "We must choose an appropriate relationship rule."
      ]
    },
    {
      "kicker": "Delete Rule",
      "title": "ON DELETE RESTRICT",
      "body": "RESTRICT prevents deleting a parent record while child records still reference it. This protects related data.",
      "code": "FOREIGN KEY (customer_id)\nREFERENCES customers(id)\nON DELETE RESTRICT",
      "language": "sql",
      "output": "The customer cannot be deleted while referencing orders exist."
    },
    {
      "kicker": "Delete Rule",
      "title": "ON DELETE CASCADE",
      "body": "CASCADE automatically deletes related child records when the referenced parent record is deleted. Use it only when deleting the child records is genuinely appropriate.",
      "code": "FOREIGN KEY (customer_id)\nREFERENCES customers(id)\nON DELETE CASCADE",
      "language": "sql",
      "output": "Deleting a customer also deletes that customer's related orders."
    },
    {
      "kicker": "Delete Rule",
      "title": "ON DELETE SET NULL",
      "body": "SET NULL changes the child foreign key to NULL when the parent record is deleted. The child column must allow NULL.",
      "code": "FOREIGN KEY (department_id)\nREFERENCES departments(id)\nON DELETE SET NULL",
      "language": "sql",
      "output": "Deleting a department sets the related employees' department_id to NULL."
    },
    {
      "kicker": "Comparison",
      "title": "RESTRICT vs CASCADE vs SET NULL",
      "body": "These rules define what happens to child records when a referenced parent record is deleted.",
      "bullets": [
        "RESTRICT: Prevent the parent deletion while references exist.",
        "CASCADE: Delete related child records.",
        "SET NULL: Keep child records but clear their foreign key.",
        "Choose the rule according to the application's business requirements."
      ]
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create a School Database",
      "body": "Now we will build a small school database using Python and SQLite. We will create students and registrations tables and connect them with a foreign key.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school_foreign_keys.db')\nconnection.execute('PRAGMA foreign_keys = ON')\ncursor = connection.cursor()\n\nprint('Database connected')",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create the Students Table",
      "body": "The students table is the parent table. Its id column is the primary key.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')",
      "language": "python",
      "output": "The students table is ready."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create the Registrations Table",
      "body": "The registrations table is the child table. Its student_id column references students.id.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS registrations (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    student_id INTEGER NOT NULL,\n    course TEXT NOT NULL,\n    FOREIGN KEY (student_id) REFERENCES students(id)\n)\n''')\n\nconnection.commit()",
      "language": "python",
      "output": "The registrations table is ready."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Insert Students",
      "body": "Insert parent records first. Their IDs will be generated automatically.",
      "code": "cursor.executemany(\n    'INSERT INTO students (name) VALUES (?)',\n    [('Ahmad',), ('Sara',)]\n)\n\nconnection.commit()\n\ncursor.execute('SELECT * FROM students')\nprint(cursor.fetchall())",
      "language": "python",
      "output": "[(1, 'Ahmad'), (2, 'Sara')]"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Insert Registrations",
      "body": "Now we can insert registrations using existing student IDs. Ahmad registers for Python and SQL. Sara registers for Python.",
      "code": "registrations = [\n    (1, 'Python'),\n    (1, 'SQL'),\n    (2, 'Python')\n]\n\ncursor.executemany(\n    'INSERT INTO registrations (student_id, course) VALUES (?, ?)',\n    registrations\n)\n\nconnection.commit()\nprint('Registrations inserted')",
      "language": "python",
      "output": "Registrations inserted"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Display Registrations",
      "body": "We can display the registration records and see which student ID each registration belongs to.",
      "code": "cursor.execute('SELECT * FROM registrations')\n\nfor registration in cursor.fetchall():\n    print(registration)",
      "language": "python",
      "output": "(1, 1, 'Python')\n(2, 1, 'SQL')\n(3, 2, 'Python')"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Try an Invalid Foreign Key",
      "body": "There is no student with ID 99. Since foreign key enforcement is enabled, the database rejects this registration.",
      "code": "try:\n    cursor.execute(\n        'INSERT INTO registrations (student_id, course) VALUES (?, ?)',\n        (99, 'Django')\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Database error:', error)\n    connection.rollback()",
      "language": "python",
      "output": "Database error: FOREIGN KEY constraint failed"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Display Student Names with Their Courses",
      "body": "Use JOIN to combine students and registrations. This gives us readable student names instead of only IDs.",
      "code": "cursor.execute('''\nSELECT students.name, registrations.course\nFROM registrations\nJOIN students\nON registrations.student_id = students.id\n''')\n\nfor row in cursor.fetchall():\n    print(row)",
      "language": "python",
      "output": "('Ahmad', 'Python')\n('Ahmad', 'SQL')\n('Sara', 'Python')"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Close the Connection",
      "body": "After finishing database operations, close the connection to release database resources.",
      "code": "connection.close()\nprint('Database connection closed')",
      "language": "python",
      "output": "Database connection closed"
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Confusing Primary and Foreign Keys",
      "body": "A primary key identifies a record in its own table. A foreign key refers to a key in another table.",
      "bullets": [
        "students.id is a primary key.",
        "registrations.student_id is a foreign key.",
        "Primary key values must be unique.",
        "Foreign key values may repeat."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Inserting a Child Before Its Parent",
      "body": "When foreign key enforcement is active, a child record cannot refer to a parent record that does not exist.",
      "bullets": [
        "Create the parent record first.",
        "Get or know its primary key.",
        "Insert the child record using that key.",
        "The database checks the relationship."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Forgetting SQLite Foreign Key Enforcement",
      "body": "SQLite foreign key support must be enabled on every connection. Without PRAGMA foreign_keys = ON, foreign key constraints may not be enforced.",
      "code": "connection = sqlite3.connect('school.db')\nconnection.execute('PRAGMA foreign_keys = ON')",
      "language": "python",
      "output": "Foreign key enforcement is enabled for this connection."
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Making a Foreign Key Unique Unnecessarily",
      "body": "In a one-to-many relationship, many child records can refer to the same parent. Do not make the foreign key UNIQUE unless the relationship requires at most one child record for each parent.",
      "bullets": [
        "One student can have many registrations.",
        "The same student_id can appear many times.",
        "A foreign key does not have to be unique.",
        "UNIQUE changes the relationship's allowed structure."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 5: Using CASCADE Without Thinking",
      "body": "ON DELETE CASCADE can delete many child records automatically. In business systems, this may remove important history. Choose deletion rules carefully.",
      "bullets": [
        "CASCADE deletes related child records.",
        "RESTRICT protects referenced parent records.",
        "SET NULL keeps child records without the parent reference.",
        "Choose based on real business requirements."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: Departments and Employees",
      "body": "Create two tables: departments and employees. Connect them using a foreign key.",
      "bullets": [
        "departments: id, name.",
        "employees: id, name, department_id.",
        "departments.id is the primary key.",
        "employees.department_id references departments.id."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: Insert Related Records",
      "body": "Insert two departments and three employees. Two employees should belong to the same department.",
      "bullets": [
        "Create the departments first.",
        "Insert employees using valid department IDs.",
        "Display all employees.",
        "Explain why department_id can repeat."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Find Employee Departments",
      "body": "Use JOIN to display employee names with their department names.",
      "bullets": [
        "Select employees.name.",
        "Select departments.name.",
        "Join employees with departments.",
        "Use the matching department ID columns in ON."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Test Referential Integrity",
      "body": "Try inserting an employee with a department ID that does not exist. Enable foreign key enforcement and observe the error.",
      "bullets": [
        "Enable PRAGMA foreign_keys = ON.",
        "Insert a valid employee first.",
        "Try an invalid department ID.",
        "Catch sqlite3.IntegrityError."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "Foreign keys connect related records across database tables and help maintain data consistency.",
      "bullets": [
        "A foreign key refers to a key in another table.",
        "The referenced table is commonly called the parent table.",
        "The table containing the foreign key is commonly called the child table.",
        "Foreign key values can repeat.",
        "Foreign key columns can allow NULL.",
        "Referential integrity prevents invalid references.",
        "One-to-many relationships commonly use foreign keys.",
        "JOIN displays information from related tables.",
        "ON DELETE rules control what happens when a parent is deleted.",
        "SQLite foreign key enforcement must be enabled on each connection."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "A foreign key connects records in one table to related records in another table.",
      "bullets": [
        "PRIMARY KEY = Identifies a record.",
        "FOREIGN KEY = Connects related records.",
        "JOIN = Displays related information from multiple tables."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete, independent Python example. It creates a school database, enables SQLite foreign key enforcement, creates students and registrations tables, inserts students and their course registrations, displays the relationships using JOIN, and tests an invalid student ID. It clears old rows in the correct order so the example can be run repeatedly. This reset is only for classroom demonstration, not for a real business database.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect('foreign_key_demo.db')\n\n# 2. Enable foreign key enforcement for this connection\nconnection.execute('PRAGMA foreign_keys = ON')\n\ncursor = connection.cursor()\n\n# 3. Create the parent table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')\n\n# 4. Create the child table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS registrations (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    student_id INTEGER NOT NULL,\n    course TEXT NOT NULL,\n    FOREIGN KEY (student_id) REFERENCES students(id)\n)\n''')\n\n# 5. Clear old records for a repeatable classroom example\n# Delete child records before parent records\ncursor.execute('DELETE FROM registrations')\ncursor.execute('DELETE FROM students')\nconnection.commit()\n\n# 6. Insert parent records first\nstudents = [\n    ('Ahmad',),\n    ('Sara',),\n    ('Ali',)\n]\n\ncursor.executemany(\n    'INSERT INTO students (name) VALUES (?)',\n    students\n)\nconnection.commit()\n\n# 7. Insert child records using existing student IDs\nregistrations = [\n    (1, 'Python'),\n    (1, 'SQL'),\n    (2, 'Python'),\n    (3, 'Django')\n]\n\ncursor.executemany(\n    'INSERT INTO registrations (student_id, course) VALUES (?, ?)',\n    registrations\n)\nconnection.commit()\n\n# 8. Display students\nprint('All Students:')\ncursor.execute('SELECT * FROM students')\nfor student in cursor.fetchall():\n    print(student)\n\n# 9. Display registrations\nprint('\\nAll Registrations:')\ncursor.execute('SELECT * FROM registrations')\nfor registration in cursor.fetchall():\n    print(registration)\n\n# 10. Display student names with their courses using JOIN\nprint('\\nStudent Courses:')\ncursor.execute('''\nSELECT students.name, registrations.course\nFROM registrations\nJOIN students\nON registrations.student_id = students.id\nORDER BY registrations.id\n''')\n\nfor row in cursor.fetchall():\n    print(row)\n\n# 11. Try an invalid relationship\nprint('\\nTesting Invalid Foreign Key:')\ntry:\n    cursor.execute(\n        'INSERT INTO registrations (student_id, course) VALUES (?, ?)',\n        (99, 'Java')\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Error:', error)\n    connection.rollback()\n\n# 12. Close the connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "language": "python",
    "output": "All Students:\n(1, 'Ahmad')\n(2, 'Sara')\n(3, 'Ali')\n\nAll Registrations:\n(1, 1, 'Python')\n(2, 1, 'SQL')\n(3, 2, 'Python')\n(4, 3, 'Django')\n\nStudent Courses:\n('Ahmad', 'Python')\n('Ahmad', 'SQL')\n('Sara', 'Python')\n('Ali', 'Django')\n\nTesting Invalid Foreign Key:\nError: FOREIGN KEY constraint failed\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Confusing primary keys with foreign keys.",
    "Assuming foreign key values must always be unique.",
    "Assuming foreign keys cannot contain NULL.",
    "Inserting a child record that refers to a nonexistent parent record.",
    "Forgetting to enable foreign key enforcement in SQLite.",
    "Creating a foreign key that references an incompatible or unsuitable column.",
    "Using ON DELETE CASCADE without considering the effect on important records.",
    "Deleting parent records before child records when no suitable delete rule exists.",
    "Assuming a foreign key automatically displays information from another table without using JOIN.",
    "Making every foreign key UNIQUE even when a one-to-many relationship is needed."
  ],
  "exercise": {
    "question": "Build a small company database using Python and SQLite. Create a departments table and an employees table. The departments table must contain id and name. The employees table must contain id, name, salary, and department_id. Make departments.id a primary key and employees.department_id a foreign key referencing departments.id. Enable SQLite foreign key enforcement. Insert three departments and four employees. At least two employees must belong to the same department. Display employees with their department names using JOIN. Then try inserting an employee with a department ID that does not exist and handle the database error.",
    "hint": "Create the departments table first, then the employees table. Insert departments before employees. Use PRAGMA foreign_keys = ON after connecting. Use JOIN employees ON employees.department_id = departments.id to display related information."
  },
  "solution": {
    "explanation": "This solution creates a company database with departments as the parent table and employees as the child table. Each employee references an existing department. The JOIN query displays employee names alongside department names. Finally, the program tries an invalid department ID and catches the foreign key constraint error.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect('company_foreign_keys.db')\nconnection.execute('PRAGMA foreign_keys = ON')\ncursor = connection.cursor()\n\n# Create parent table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS departments (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')\n\n# Create child table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS employees (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    salary REAL,\n    department_id INTEGER NOT NULL,\n    FOREIGN KEY (department_id) REFERENCES departments(id)\n)\n''')\n\n# Clear old records for a repeatable classroom example\ncursor.execute('DELETE FROM employees')\ncursor.execute('DELETE FROM departments')\nconnection.commit()\n\n# Insert departments first\ndepartments = [\n    ('IT',),\n    ('Finance',),\n    ('Human Resources',)\n]\n\ncursor.executemany(\n    'INSERT INTO departments (name) VALUES (?)',\n    departments\n)\nconnection.commit()\n\n# Insert employees using existing department IDs\nemployees = [\n    ('Ahmad', 20000, 1),\n    ('Sara', 18000, 1),\n    ('Ali', 22000, 2),\n    ('Mina', 17000, 3)\n]\n\ncursor.executemany(\n    'INSERT INTO employees (name, salary, department_id) VALUES (?, ?, ?)',\n    employees\n)\nconnection.commit()\n\n# Display all employees with department names\nprint('Employees and Departments:')\ncursor.execute('''\nSELECT employees.id, employees.name, employees.salary, departments.name\nFROM employees\nJOIN departments\nON employees.department_id = departments.id\nORDER BY employees.id\n''')\n\nfor employee in cursor.fetchall():\n    print(employee)\n\n# Try an invalid department ID\nprint('\\nTesting Invalid Department:')\ntry:\n    cursor.execute(\n        'INSERT INTO employees (name, salary, department_id) VALUES (?, ?, ?)',\n        ('Omar', 15000, 99)\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Error:', error)\n    connection.rollback()\n\nconnection.close()\nprint('\\nDatabase connection closed')",
    "output": "Employees and Departments:\n(1, 'Ahmad', 20000.0, 'IT')\n(2, 'Sara', 18000.0, 'IT')\n(3, 'Ali', 22000.0, 'Finance')\n(4, 'Mina', 17000.0, 'Human Resources')\n\nTesting Invalid Department:\nError: FOREIGN KEY constraint failed\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is the main purpose of a foreign key?",
      "options": [
        "To rename a table",
        "To connect related records between tables",
        "To delete all records",
        "To create a Python function"
      ],
      "answer": 1,
      "explanation": "A foreign key creates a reference between related records in different tables."
    },
    {
      "question": "Which table contains the referenced primary key?",
      "options": [
        "Parent table",
        "Child table",
        "Temporary table",
        "Python table"
      ],
      "answer": 0,
      "explanation": "The parent table contains the key that the foreign key references."
    },
    {
      "question": "Can a foreign key value appear more than once?",
      "options": [
        "No",
        "Yes",
        "Only in Python",
        "Only when it is NULL"
      ],
      "answer": 1,
      "explanation": "Foreign keys can repeat, especially in one-to-many relationships."
    },
    {
      "question": "Can a foreign key contain NULL?",
      "options": [
        "Never",
        "Yes, if the column allows NULL",
        "Only if it is a primary key",
        "Only in text tables"
      ],
      "answer": 1,
      "explanation": "A foreign key can be NULL when the relationship is optional and the column permits it."
    },
    {
      "question": "What does referential integrity help prevent?",
      "options": [
        "Invalid references to nonexistent parent records",
        "Long table names",
        "Python syntax errors",
        "Duplicate database files"
      ],
      "answer": 0,
      "explanation": "Referential integrity helps ensure that foreign keys refer to valid parent keys."
    },
    {
      "question": "Which SQL statement defines a foreign key?",
      "options": [
        "CREATE FOREIGN",
        "FOREIGN KEY (...) REFERENCES ...",
        "MAKE RELATION",
        "CONNECT TABLE"
      ],
      "answer": 1,
      "explanation": "FOREIGN KEY and REFERENCES define the relationship."
    },
    {
      "question": "Which SQLite command enables foreign key enforcement?",
      "options": [
        "PRAGMA foreign_keys = ON",
        "ENABLE DATABASE",
        "SET FOREIGN KEY TRUE",
        "FOREIGN KEY START"
      ],
      "answer": 0,
      "explanation": "SQLite foreign key enforcement is enabled for a connection with PRAGMA foreign_keys = ON."
    },
    {
      "question": "What does ON DELETE CASCADE do?",
      "options": [
        "Prevents every deletion",
        "Deletes related child records when the parent is deleted",
        "Changes every foreign key to NULL",
        "Creates a new table"
      ],
      "answer": 1,
      "explanation": "CASCADE automatically deletes related child records."
    },
    {
      "question": "What does JOIN do?",
      "options": [
        "Deletes related tables",
        "Combines related data from multiple tables",
        "Creates a primary key automatically",
        "Changes a database password"
      ],
      "answer": 1,
      "explanation": "JOIN combines rows from related tables based on a matching condition."
    },
    {
      "question": "In a one-to-many relationship, what is usually true?",
      "options": [
        "One parent can have many child records",
        "Every child must have many parents",
        "Every foreign key must be unique",
        "A table cannot contain a primary key"
      ],
      "answer": 0,
      "explanation": "One parent record can be referenced by many child records."
    }
  ],
  "takeaways": [
    "A foreign key connects related records across tables.",
    "The parent table contains the referenced key.",
    "The child table contains the foreign key.",
    "Foreign key values can repeat.",
    "Foreign key columns can allow NULL.",
    "Referential integrity protects relationships between records.",
    "One-to-many relationships commonly use foreign keys.",
    "JOIN combines information from related tables.",
    "ON DELETE RESTRICT, CASCADE, and SET NULL define different deletion behaviors.",
    "SQLite foreign key enforcement must be enabled on each connection.",
    "Insert parent records before child records when creating a new relationship."
  ],
  "teacherNotes": "Teaching plan (65-80 minutes): Begin by reviewing the previous lesson on primary keys. Draw two tables on the board: students and registrations. Explain that a student can register for multiple courses. Show why copying the student's name into every registration is unnecessary and why storing student_id is better. Define parent and child tables. Explain the difference between primary key and foreign key, especially that foreign key values can repeat and may be NULL when allowed. Create both tables using SQL and explain FOREIGN KEY (...) REFERENCES ... line by line. Teach referential integrity by attempting to insert a registration for a nonexistent student. Important SQLite detail: immediately after connecting, execute PRAGMA foreign_keys = ON; this must be done for every connection. Demonstrate one-to-many relationships, then show JOIN to display student names with courses. Explain RESTRICT, CASCADE, and SET NULL with simple examples, warning students that CASCADE can delete important historical records. Finally, run the complete Python example in VS Code. Ask students to create departments and employees tables. For repeatable classroom demonstrations, old child records are deleted before parent records; explain that clearing business data is not appropriate in real applications.",
  "teachingTime": "65-80 minutes"
};