window.lessonData = window.lessonData || {};
window.lessonData[92] = {
  "id": 92,
  "title": "Primary Keys",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "When a database stores hundreds or thousands of records, we need a reliable way to identify each record. Imagine two students have the same name. How can we find the correct student? A primary key solves this problem by giving every record a unique identifier.",
  "definition": "A primary key is a column, or a combination of columns, that uniquely identifies each record in a database table. A primary key must contain unique values and cannot contain NULL.",
  "whyItMatters": "Primary keys help databases identify records correctly. They prevent duplicate identifiers, make searching and updating records reliable, and allow tables to be connected through foreign keys. They are essential in real applications such as school systems, shops, banking systems, and employee management systems.",
  "objectives": [
    "Understand what a primary key is.",
    "Understand why every record needs a unique identifier.",
    "Identify primary keys in database tables.",
    "Create a primary key using SQL.",
    "Understand INTEGER PRIMARY KEY in SQLite.",
    "Understand AUTOINCREMENT in SQLite.",
    "Understand the difference between PRIMARY KEY and UNIQUE.",
    "Understand why primary keys cannot contain NULL.",
    "Understand how foreign keys refer to primary keys.",
    "Use primary keys in Python and SQLite CRUD operations."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "Why Do We Need a Primary Key?",
      "body": "Imagine a school has 500 students. Two students may have exactly the same name. If we search only by name, how can we know which student is the correct one? We need a unique number for every student.",
      "bullets": [
        "Two students can have the same name.",
        "Two students can have the same age.",
        "Names are not always unique.",
        "A unique ID helps us identify each student correctly."
      ]
    },
    {
      "kicker": "Real-Life Example",
      "title": "Two Students with the Same Name",
      "body": "Look at this table. There are two students named Ahmad. If we search for Ahmad, we may get two records. But if we search by ID, we can identify exactly one student.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20\n2  | Ahmad | 22\n3  | Sara  | 19",
      "language": "text",
      "output": "ID 1 = Ahmad, age 20\nID 2 = Ahmad, age 22\nThe ID identifies each student separately."
    },
    {
      "kicker": "Definition",
      "title": "What Is a Primary Key?",
      "body": "A primary key is a column, or a combination of columns, that uniquely identifies each record in a table.",
      "bullets": [
        "Every primary key value must be unique.",
        "A primary key cannot contain NULL.",
        "A table can have only one primary key constraint.",
        "That primary key can contain one or multiple columns."
      ]
    },
    {
      "kicker": "Simple Explanation",
      "title": "Primary Key Is Like an ID Card",
      "body": "Think about an ID card. Each person has an identification number. Even if two people have the same name, their ID numbers can distinguish them. A primary key works in a similar way inside a database.",
      "bullets": [
        "A person has an ID number.",
        "A student record has a student ID.",
        "A product record has a product ID.",
        "An employee record has an employee ID."
      ]
    },
    {
      "kicker": "Example",
      "title": "Primary Key in a Students Table",
      "body": "In this table, the ID column is the primary key. Every student has a different ID.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20\n2  | Sara  | 19\n3  | Ali   | 21",
      "language": "text",
      "output": "Primary Key: ID\nAll ID values are unique."
    },
    {
      "kicker": "Rule 1",
      "title": "Primary Key Values Must Be Unique",
      "body": "Unique means that the same primary key value cannot be used for two different records in the same table.",
      "code": "ID | Name\n---|------\n1  | Ahmad\n2  | Sara\n3  | Ali",
      "language": "text",
      "output": "Correct: 1, 2, 3\nIncorrect: 1, 2, 2\nThe second table contains a duplicate primary key."
    },
    {
      "kicker": "Rule 2",
      "title": "Primary Key Cannot Be NULL",
      "body": "NULL means a missing or unknown value in a database. A primary key cannot be NULL because every record must have an identifier.",
      "code": "ID | Name\n---|------\n1  | Ahmad\n2  | Sara\nNULL | Ali",
      "language": "text",
      "output": "The third record has no valid primary key.\nThis is not allowed for a primary key."
    },
    {
      "kicker": "Important",
      "title": "A Table Has One Primary Key Constraint",
      "body": "A table can have only one PRIMARY KEY constraint. However, that primary key can consist of one column or several columns together.",
      "bullets": [
        "A single-column primary key uses one column.",
        "A composite primary key uses multiple columns.",
        "A table cannot define two separate primary key constraints.",
        "A primary key identifies records in that table."
      ]
    },
    {
      "kicker": "SQL",
      "title": "Create a Table with PRIMARY KEY",
      "body": "We use the PRIMARY KEY keyword when creating a table. Here, id is the primary key of students.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT,\n    age INTEGER\n);",
      "language": "sql",
      "output": "A table named students is created.\nThe id column is its primary key."
    },
    {
      "kicker": "SQL Explanation",
      "title": "Understand Each Line",
      "body": "Let's understand the table creation command one line at a time.",
      "bullets": [
        "CREATE TABLE students creates a table named students.",
        "id defines the identifier column.",
        "INTEGER means the ID is a whole number.",
        "PRIMARY KEY makes id the unique identifier.",
        "name TEXT stores the student's name.",
        "age INTEGER stores the student's age."
      ]
    },
    {
      "kicker": "SQLite",
      "title": "What Is INTEGER PRIMARY KEY?",
      "body": "In SQLite, a column declared INTEGER PRIMARY KEY is an alias for the rowid. If we omit its value or provide NULL during insertion, SQLite automatically assigns an integer identifier.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);",
      "language": "sql",
      "output": "SQLite can automatically assign IDs such as 1, 2, and 3."
    },
    {
      "kicker": "SQLite",
      "title": "What Is AUTOINCREMENT?",
      "body": "SQLite can use AUTOINCREMENT with INTEGER PRIMARY KEY. It prevents SQLite from reusing previously generated row IDs that were deleted. It is not required for ordinary automatic ID generation.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n);",
      "language": "sql",
      "output": "New records receive automatically generated integer IDs."
    },
    {
      "kicker": "Practical SQL",
      "title": "Insert Records Without Providing an ID",
      "body": "Because SQLite can generate the ID, we only need to provide the student's name.",
      "code": "INSERT INTO students (name)\nVALUES ('Ahmad');\n\nINSERT INTO students (name)\nVALUES ('Sara');",
      "language": "sql",
      "output": "id | name\n---|------\n1  | Ahmad\n2  | Sara"
    },
    {
      "kicker": "Practical SQL",
      "title": "Insert Another Student",
      "body": "We can insert another record without manually writing its ID. SQLite generates the next available ID.",
      "code": "INSERT INTO students (name)\nVALUES ('Ali');",
      "language": "sql",
      "output": "id | name\n---|------\n1  | Ahmad\n2  | Sara\n3  | Ali"
    },
    {
      "kicker": "Practical SQL",
      "title": "Find a Record Using Its Primary Key",
      "body": "A primary key makes it easy to search for one exact record. We use WHERE with the ID.",
      "code": "SELECT *\nFROM students\nWHERE id = 2;",
      "language": "sql",
      "output": "2 | Sara"
    },
    {
      "kicker": "Practical SQL",
      "title": "Update a Record Using Its ID",
      "body": "If we want to change Sara's name, we can identify her record by its primary key.",
      "code": "UPDATE students\nSET name = 'Sara Ahmad'\nWHERE id = 2;",
      "language": "sql",
      "output": "The record with ID 2 now has the name Sara Ahmad."
    },
    {
      "kicker": "Practical SQL",
      "title": "Delete a Record Using Its ID",
      "body": "We can delete one specific student by using the primary key in the WHERE condition.",
      "code": "DELETE FROM students\nWHERE id = 3;",
      "language": "sql",
      "output": "Only the record with ID 3 is deleted."
    },
    {
      "kicker": "Important Warning",
      "title": "Why Should We Use WHERE id?",
      "body": "The primary key helps us target exactly one record. Without WHERE, an UPDATE or DELETE statement may affect every record.",
      "code": "DELETE FROM students\nWHERE id = 2;",
      "language": "sql",
      "output": "Only the record with ID 2 is deleted."
    },
    {
      "kicker": "Comparison",
      "title": "PRIMARY KEY vs UNIQUE",
      "body": "Both PRIMARY KEY and UNIQUE prevent duplicate non-NULL values. However, they are not the same. A primary key is the main identifier of records and cannot be NULL. UNIQUE is used to enforce uniqueness on another column.",
      "bullets": [
        "PRIMARY KEY identifies each record.",
        "PRIMARY KEY does not allow NULL.",
        "UNIQUE prevents duplicate values.",
        "A table has one primary key constraint.",
        "A table can have multiple UNIQUE constraints.",
        "In SQLite, a UNIQUE column can generally contain multiple NULL values."
      ]
    },
    {
      "kicker": "Comparison Example",
      "title": "ID and Email",
      "body": "A user table can use ID as the primary key and email as a unique column. Each user has a unique ID, and duplicate email addresses are not allowed.",
      "code": "CREATE TABLE users (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    email TEXT UNIQUE\n);",
      "language": "sql",
      "output": "id = PRIMARY KEY\nemail = UNIQUE"
    },
    {
      "kicker": "Example",
      "title": "What Happens with Duplicate IDs?",
      "body": "If we try to insert two records with the same primary key, SQLite rejects the second insertion.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT\n);\n\nINSERT INTO students VALUES (1, 'Ahmad');\nINSERT INTO students VALUES (1, 'Sara');",
      "language": "sql",
      "output": "The second INSERT fails because ID 1 already exists."
    },
    {
      "kicker": "Example",
      "title": "What Happens with a NULL ID?",
      "body": "A primary key cannot store NULL. In SQLite, however, an INTEGER PRIMARY KEY automatically generates an ID when NULL is supplied.",
      "code": "INSERT INTO students (id, name)\nVALUES (NULL, 'Ali');",
      "language": "sql",
      "output": "SQLite automatically assigns an integer ID to Ali."
    },
    {
      "kicker": "Database Relationships",
      "title": "What Is a Foreign Key?",
      "body": "A foreign key is a column that refers to a key in another table. It allows us to connect related records between tables.",
      "bullets": [
        "The Students table has id as its primary key.",
        "The Enrollments table has student_id.",
        "student_id refers to students.id.",
        "This connects an enrollment to a student."
      ]
    },
    {
      "kicker": "Foreign Key Example",
      "title": "Students and Enrollments",
      "body": "A student can join a course. Instead of copying all student information into the enrollment table, we store the student's ID.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\nenrollments\nid | student_id | course\n---|------------|--------\n1  | 1          | Python\n2  | 2          | SQL",
      "language": "text",
      "output": "Enrollment 1 belongs to student 1: Ahmad.\nEnrollment 2 belongs to student 2: Sara."
    },
    {
      "kicker": "SQL",
      "title": "Create Tables with a Foreign Key",
      "body": "We can create two tables and define a foreign key that references the primary key in the students table.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);\n\nCREATE TABLE enrollments (\n    id INTEGER PRIMARY KEY,\n    student_id INTEGER,\n    course TEXT,\n    FOREIGN KEY (student_id) REFERENCES students(id)\n);",
      "language": "sql",
      "output": "enrollments.student_id references students.id."
    },
    {
      "kicker": "Composite Key",
      "title": "What Is a Composite Primary Key?",
      "body": "Sometimes one column alone is not enough to identify a record. We can use two or more columns together as one primary key. This is called a composite primary key.",
      "bullets": [
        "A student can join many courses.",
        "A course can contain many students.",
        "The student ID alone is not unique in enrollments.",
        "The course ID alone is not unique either.",
        "Together, student_id and course_id can identify one enrollment."
      ]
    },
    {
      "kicker": "Composite Key Example",
      "title": "Student Course Enrollment",
      "body": "The combination of student_id and course_id must be unique. A student cannot have the same course enrollment inserted twice.",
      "code": "CREATE TABLE enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    enrollment_date TEXT,\n    PRIMARY KEY (student_id, course_id)\n);",
      "language": "sql",
      "output": "The combination of student_id and course_id is the primary key."
    },
    {
      "kicker": "Real Application",
      "title": "Primary Key in a Shop",
      "body": "A shop system can have separate primary keys for products, customers, and sales. This helps the application identify each item correctly.",
      "code": "products\nid | name\n---|---------\n1  | Keyboard\n2  | Mouse\n\ncustomers\nid | name\n---|-------\n1  | Ahmad\n2  | Sara",
      "language": "text",
      "output": "Product ID 1 and Customer ID 1 are different records in different tables."
    },
    {
      "kicker": "Real Application",
      "title": "Primary Keys in an Employee System",
      "body": "An employee management system needs a unique identifier for every employee. Names and phone numbers can change, but the employee ID can remain the same.",
      "code": "CREATE TABLE employees (\n    employee_id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL,\n    department TEXT,\n    salary REAL\n);",
      "language": "sql",
      "output": "employee_id uniquely identifies each employee."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create a Database Connection",
      "body": "Python includes sqlite3, which allows us to work with SQLite databases. We begin by importing the module and connecting to a database file.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\ncursor = connection.cursor()\n\nprint('Database connected')\n\nconnection.close()",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create a Table with a Primary Key",
      "body": "We can create a students table from Python. SQLite will generate an ID for every inserted student.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\ncursor = connection.cursor()\n\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER\n)\n''')\n\nconnection.commit()\nconnection.close()\n\nprint('Students table created')",
      "language": "python",
      "output": "Students table created"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Insert a Student Without an ID",
      "body": "We do not need to create an ID manually. SQLite automatically generates it because id is an INTEGER PRIMARY KEY AUTOINCREMENT.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\ncursor = connection.cursor()\n\ncursor.execute(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    ('Ahmad', 20)\n)\n\nconnection.commit()\nconnection.close()\n\nprint('Student inserted')",
      "language": "python",
      "output": "Student inserted"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Display the Student ID",
      "body": "After inserting a record, cursor.lastrowid gives us the row ID assigned by SQLite for that insertion.",
      "code": "cursor.execute(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    ('Sara', 19)\n)\n\nprint('New student ID:', cursor.lastrowid)",
      "language": "python",
      "output": "New student ID: 2"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Find a Student Using the Primary Key",
      "body": "We can search for one student by providing the ID. The question mark is a placeholder for a parameter.",
      "code": "cursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (1,)\n)\n\nstudent = cursor.fetchone()\nprint(student)",
      "language": "python",
      "output": "(1, 'Ahmad', 20)"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Update a Student Using the Primary Key",
      "body": "We can change a student's age by identifying the record through its ID.",
      "code": "cursor.execute(\n    'UPDATE students SET age = ? WHERE id = ?',\n    (21, 1)\n)\n\nconnection.commit()\nprint('Student updated')",
      "language": "python",
      "output": "Student updated"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Delete a Student Using the Primary Key",
      "body": "We can remove a specific student by using the ID in the WHERE condition.",
      "code": "cursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (1,)\n)\n\nconnection.commit()\nprint('Student deleted')",
      "language": "python",
      "output": "Student deleted"
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Using Name as the Primary Key",
      "body": "Names are not guaranteed to be unique. Two different people can have the same name. Use a separate ID for reliable identification.",
      "bullets": [
        "Ahmad can be the name of many students.",
        "Names can sometimes change.",
        "An ID is a more reliable identifier.",
        "Use a primary key to identify records."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Repeating Primary Key Values",
      "body": "Every primary key value must be unique. Two records cannot use the same primary key value.",
      "code": "id | name\n---|------\n1  | Ahmad\n1  | Sara",
      "language": "text",
      "output": "Incorrect: ID 1 is repeated."
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Confusing PRIMARY KEY and UNIQUE",
      "body": "Both enforce uniqueness, but a primary key is the table's main record identifier and cannot be NULL. UNIQUE is used to enforce uniqueness on other columns.",
      "bullets": [
        "PRIMARY KEY: Main identifier.",
        "UNIQUE: Prevents duplicate values.",
        "A table has one primary key constraint.",
        "A table can have multiple UNIQUE constraints."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Forgetting WHERE",
      "body": "A primary key is especially useful when updating or deleting one exact record. Always check the WHERE condition.",
      "code": "UPDATE students\nSET age = 22\nWHERE id = 2;",
      "language": "sql",
      "output": "Only the student with ID 2 is updated."
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: Create a Products Table",
      "body": "Create a products table with a primary key.",
      "bullets": [
        "id: INTEGER PRIMARY KEY AUTOINCREMENT.",
        "name: TEXT NOT NULL.",
        "price: REAL.",
        "quantity: INTEGER."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: Insert Products",
      "body": "Insert three products without manually providing their IDs.",
      "code": "Keyboard, 1000, 10\nMouse, 500, 20\nMonitor, 5000, 5",
      "language": "text",
      "output": "SQLite should generate IDs automatically."
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Search and Update",
      "body": "Use the primary key to find and update one product.",
      "bullets": [
        "Display all products.",
        "Find the product with ID 2.",
        "Change its price to 600.",
        "Display the updated record."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Understand Foreign Keys",
      "body": "Create a categories table and a products table. Give categories a primary key and use category_id in products as a foreign key.",
      "bullets": [
        "categories: id, name.",
        "products: id, name, category_id.",
        "Make categories.id the primary key.",
        "Make products.category_id reference categories.id."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "A primary key is a reliable way to identify every record in a database table.",
      "bullets": [
        "A primary key uniquely identifies each record.",
        "Primary key values must be unique.",
        "A primary key cannot be NULL.",
        "A table has one primary key constraint.",
        "A primary key can contain multiple columns.",
        "INTEGER PRIMARY KEY generates IDs automatically in SQLite when omitted.",
        "AUTOINCREMENT prevents reuse of previously generated row IDs in SQLite.",
        "UNIQUE prevents duplicate values in another column.",
        "Foreign keys refer to keys in related tables.",
        "Primary keys make searching, updating, and deleting records reliable."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "A primary key is the unique identity of a record in a database table.",
      "bullets": [
        "One record = One unique identity.",
        "PRIMARY KEY = Unique and NOT NULL.",
        "FOREIGN KEY = Reference to a related table."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete, independent Python example. It creates a database named primary_key_demo.db, creates a students table with an automatic primary key, inserts three students, displays their IDs, searches for one student, updates one student, and deletes one student. The example clears the table first so the same output is produced when students run it more than once. This clearing step is only for classroom demonstration.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect('primary_key_demo.db')\ncursor = connection.cursor()\n\n# 2. Create the students table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER\n)\n''')\n\n# 3. Clear old records for a repeatable classroom example\ncursor.execute('DELETE FROM students')\n\n# 4. Insert three students without writing IDs manually\nstudents = [\n    ('Ahmad', 20),\n    ('Sara', 19),\n    ('Ali', 21)\n]\n\ncursor.executemany(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    students\n)\nconnection.commit()\n\n# 5. Display all students\nprint('All Students:')\ncursor.execute('SELECT * FROM students')\nfor student in cursor.fetchall():\n    print(student)\n\n# 6. Search for the student with ID 2\nprint('\\nSearch Student:')\ncursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (2,)\n)\nprint(cursor.fetchone())\n\n# 7. Update the student with ID 2\ncursor.execute(\n    'UPDATE students SET age = ? WHERE id = ?',\n    (20, 2)\n)\nconnection.commit()\n\nprint('\\nAfter Update:')\ncursor.execute('SELECT * FROM students')\nfor student in cursor.fetchall():\n    print(student)\n\n# 8. Delete the student with ID 3\ncursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (3,)\n)\nconnection.commit()\n\nprint('\\nAfter Delete:')\ncursor.execute('SELECT * FROM students')\nfor student in cursor.fetchall():\n    print(student)\n\n# 9. Close the database connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "language": "python",
    "output": "All Students:\n(1, 'Ahmad', 20)\n(2, 'Sara', 19)\n(3, 'Ali', 21)\n\nSearch Student:\n(2, 'Sara', 19)\n\nAfter Update:\n(1, 'Ahmad', 20)\n(2, 'Sara', 20)\n(3, 'Ali', 21)\n\nAfter Delete:\n(1, 'Ahmad', 20)\n(2, 'Sara', 20)\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Thinking that two people cannot have the same name.",
    "Using a name or age as the only primary key.",
    "Allowing duplicate primary key values.",
    "Assuming a primary key can contain NULL.",
    "Confusing a primary key with a foreign key.",
    "Thinking that PRIMARY KEY and UNIQUE are exactly the same.",
    "Thinking that every table can have several separate primary key constraints.",
    "Thinking that AUTOINCREMENT is required for every SQLite integer primary key.",
    "Forgetting to use WHERE when updating or deleting a specific record.",
    "Assuming an ID in one table must be different from an ID in every other table."
  ],
  "exercise": {
    "question": "Create a database named shop.db and a table named customers. The table must have customer_id as an automatically generated primary key, name as required text, phone as text, and city as text. Insert four customers, including two customers with the same name. Display all customers, search for one customer using customer_id, update one customer's city, and delete one customer using customer_id. Finally, explain why the two customers can have the same name but must have different primary key values.",
    "hint": "Use INTEGER PRIMARY KEY AUTOINCREMENT for customer_id. Use TEXT NOT NULL for name. Insert records without providing customer_id. Use WHERE customer_id = ? when searching, updating, and deleting."
  },
  "solution": {
    "explanation": "This solution creates a customers table with an automatically generated primary key. It inserts four customers, including two people named Ahmad. The database assigns a different ID to each record, so the two customers can be identified separately.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect('shop.db')\ncursor = connection.cursor()\n\n# Create the customers table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS customers (\n    customer_id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    phone TEXT,\n    city TEXT\n)\n''')\n\n# Clear old records for a repeatable classroom example\ncursor.execute('DELETE FROM customers')\n\n# Insert four customers, including two named Ahmad\ncustomers = [\n    ('Ahmad', '0700000001', 'Kabul'),\n    ('Sara', '0700000002', 'Herat'),\n    ('Ahmad', '0700000003', 'Mazar'),\n    ('Ali', '0700000004', 'Kandahar')\n]\n\ncursor.executemany(\n    'INSERT INTO customers (name, phone, city) VALUES (?, ?, ?)',\n    customers\n)\nconnection.commit()\n\n# Display all customers\nprint('All Customers:')\ncursor.execute('SELECT * FROM customers')\nfor customer in cursor.fetchall():\n    print(customer)\n\n# Search for customer ID 3\nprint('\\nSearch Customer:')\ncursor.execute(\n    'SELECT * FROM customers WHERE customer_id = ?',\n    (3,)\n)\nprint(cursor.fetchone())\n\n# Update the city of customer ID 3\ncursor.execute(\n    'UPDATE customers SET city = ? WHERE customer_id = ?',\n    ('Kabul', 3)\n)\nconnection.commit()\n\nprint('\\nAfter Update:')\ncursor.execute('SELECT * FROM customers')\nfor customer in cursor.fetchall():\n    print(customer)\n\n# Delete customer ID 4\ncursor.execute(\n    'DELETE FROM customers WHERE customer_id = ?',\n    (4,)\n)\nconnection.commit()\n\nprint('\\nAfter Delete:')\ncursor.execute('SELECT * FROM customers')\nfor customer in cursor.fetchall():\n    print(customer)\n\nconnection.close()\nprint('\\nDatabase connection closed')",
    "output": "All Customers:\n(1, 'Ahmad', '0700000001', 'Kabul')\n(2, 'Sara', '0700000002', 'Herat')\n(3, 'Ahmad', '0700000003', 'Mazar')\n(4, 'Ali', '0700000004', 'Kandahar')\n\nSearch Customer:\n(3, 'Ahmad', '0700000003', 'Mazar')\n\nAfter Update:\n(1, 'Ahmad', '0700000001', 'Kabul')\n(2, 'Sara', '0700000002', 'Herat')\n(3, 'Ahmad', '0700000003', 'Kabul')\n(4, 'Ali', '0700000004', 'Kandahar')\n\nAfter Delete:\n(1, 'Ahmad', '0700000001', 'Kabul')\n(2, 'Sara', '0700000002', 'Herat')\n(3, 'Ahmad', '0700000003', 'Kabul')\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is the main purpose of a primary key?",
      "options": [
        "To change the table name",
        "To uniquely identify each record",
        "To store only text",
        "To delete duplicate tables"
      ],
      "answer": 1,
      "explanation": "A primary key uniquely identifies every record in a table."
    },
    {
      "question": "Can two records have the same primary key value?",
      "options": [
        "Yes, always",
        "Only if they have the same name",
        "No",
        "Only if their ages are different"
      ],
      "answer": 2,
      "explanation": "Primary key values must be unique."
    },
    {
      "question": "Can a primary key contain NULL?",
      "options": [
        "Yes",
        "No",
        "Only in Python",
        "Only in text columns"
      ],
      "answer": 1,
      "explanation": "A primary key cannot contain NULL."
    },
    {
      "question": "Which SQL keyword defines a primary key?",
      "options": [
        "UNIQUE",
        "FOREIGN",
        "PRIMARY KEY",
        "DEFAULT"
      ],
      "answer": 2,
      "explanation": "PRIMARY KEY defines the primary key constraint."
    },
    {
      "question": "Why is ID better than name as a primary key?",
      "options": [
        "Names can be repeated",
        "Names are always numbers",
        "IDs must contain text",
        "Names cannot be displayed"
      ],
      "answer": 0,
      "explanation": "Different people can have the same name, while a primary key must be unique."
    },
    {
      "question": "How many primary key constraints can a table have?",
      "options": [
        "One",
        "Two",
        "Five",
        "Unlimited"
      ],
      "answer": 0,
      "explanation": "A table has one primary key constraint, which can contain multiple columns."
    },
    {
      "question": "What is a composite primary key?",
      "options": [
        "A key made from two or more columns together",
        "A key that stores only numbers",
        "A key used only in Python",
        "A key that can contain duplicate values"
      ],
      "answer": 0,
      "explanation": "A composite primary key uses multiple columns together to uniquely identify a record."
    },
    {
      "question": "What does a foreign key do?",
      "options": [
        "Deletes a primary key",
        "References a key in another table",
        "Creates a Python class",
        "Changes a column's data type"
      ],
      "answer": 1,
      "explanation": "A foreign key creates a reference between related tables."
    },
    {
      "question": "In SQLite, what happens when an INTEGER PRIMARY KEY is omitted during insertion?",
      "options": [
        "The record is always rejected",
        "SQLite can automatically assign an integer ID",
        "The table is deleted",
        "The name becomes the ID"
      ],
      "answer": 1,
      "explanation": "SQLite automatically assigns an integer rowid when an INTEGER PRIMARY KEY value is omitted."
    },
    {
      "question": "What is the difference between PRIMARY KEY and UNIQUE?",
      "options": [
        "They are always identical",
        "PRIMARY KEY identifies records and cannot be NULL; UNIQUE enforces uniqueness on other columns",
        "UNIQUE deletes records",
        "PRIMARY KEY can contain duplicates"
      ],
      "answer": 1,
      "explanation": "A primary key is the table's main identifier and cannot be NULL. UNIQUE is another uniqueness constraint."
    }
  ],
  "takeaways": [
    "A primary key uniquely identifies every record in a table.",
    "Primary key values must be unique and cannot be NULL.",
    "A table has one primary key constraint.",
    "A primary key can consist of one column or multiple columns.",
    "SQLite INTEGER PRIMARY KEY can automatically generate an ID when omitted.",
    "AUTOINCREMENT is optional in SQLite and prevents reuse of previously generated row IDs.",
    "UNIQUE prevents duplicate values in another column.",
    "A foreign key references a key in a related table.",
    "Primary keys make searching, updating, and deleting individual records reliable.",
    "Two records can have the same name but must have different primary key values."
  ],
  "teacherNotes": "Teaching plan (60-75 minutes): Start by asking students whether two people can have the same name. Draw a table containing two students named Ahmad and show that searching by name may return more than one record. Introduce ID as a unique identifier and compare it to an identity card. Define primary key and teach the two essential rules: unique and NOT NULL. Show a small SQL CREATE TABLE statement and explain every line. Explain SQLite INTEGER PRIMARY KEY and show that IDs are generated when omitted. Then explain AUTOINCREMENT accurately: it is optional and prevents reuse of previously generated row IDs; ordinary INTEGER PRIMARY KEY already generates IDs automatically. Demonstrate INSERT, SELECT, UPDATE, and DELETE using the ID. Compare PRIMARY KEY and UNIQUE using an ID and email example. Introduce foreign keys by drawing students and enrollments tables. Explain composite primary keys using student_id and course_id together. Finally, run the complete Python example in VS Code and ask students to modify it. Emphasize that two customers may share a name but cannot share the same primary key. The examples clear old rows only to make classroom output repeatable; explain that real business applications should not delete existing data to reset an example.",
  "teachingTime": "60-75 minutes"
};