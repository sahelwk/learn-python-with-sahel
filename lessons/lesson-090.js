window.lessonData = window.lessonData || {};
window.lessonData[90] = {
  "id": 90,
  "title": "What is a Database?",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "Every day, applications store information about users, products, students, employees, and sales. But where is this information kept? A database is an organized place where information can be stored, managed, searched, and updated. In this lesson, students will learn what a database is and why applications need databases.",
  "definition": "A database is an organized collection of data that can be stored, accessed, managed, and updated easily.",
  "whyItMatters": "Almost every modern application needs to store information. A school system stores students, a shopping application stores products and orders, and a banking system stores accounts and transactions. Understanding databases is an essential step toward building real-world applications.",
  "objectives": [
    "Understand what a database is.",
    "Understand why applications need databases.",
    "Understand the difference between data and information.",
    "Understand tables, rows, and columns.",
    "Recognize common types of databases.",
    "Understand what DBMS and SQL mean.",
    "Create a simple database using Python and SQLite."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "Where Does an Application Store Its Information?",
      "body": "Imagine that you create a school management system. You need to save student names, ages, phone numbers, and grades. If you close the application, this information should still be available when you open it again. Where should you store it?",
      "bullets": [
        "Student information",
        "Employee information",
        "Product information",
        "Customer information",
        "Sales and payment records",
        "All these records need a place for storage."
      ]
    },
    {
      "kicker": "Definition",
      "title": "What Is a Database?",
      "body": "A database is an organized collection of data. It allows us to store information and find it whenever we need it.",
      "bullets": [
        "Store information.",
        "Find information.",
        "Add new information.",
        "Update existing information.",
        "Delete information when necessary."
      ]
    },
    {
      "kicker": "Daily Life",
      "title": "A Database Is Like an Organized Register",
      "body": "Think about a school that keeps a register of all students. The register contains student names, ages, classes, and phone numbers. A database does something similar, but it can store and manage information electronically.",
      "bullets": [
        "A school register stores student records.",
        "A hospital register stores patient records.",
        "A shop register stores product information.",
        "A database stores these records electronically."
      ]
    },
    {
      "kicker": "Simple Example",
      "title": "Student Information Without a Database",
      "body": "Imagine storing student information in separate variables. This works for a very small example, but becomes difficult when we have hundreds or thousands of students.",
      "code": "student1_name = \"Ahmad\"\nstudent1_age = 20\n\nstudent2_name = \"Sara\"\nstudent2_age = 19\n\nstudent3_name = \"Ali\"\nstudent3_age = 21\n\nprint(student1_name, student1_age)\nprint(student2_name, student2_age)\nprint(student3_name, student3_age)",
      "language": "python",
      "output": "Ahmad 20\nSara 19\nAli 21"
    },
    {
      "kicker": "Problem",
      "title": "Why Are Separate Variables Not Enough?",
      "body": "What happens when a school has 5,000 students? Creating separate variables for every student is not a good way to manage information.",
      "bullets": [
        "Too many variables.",
        "Difficult to search for one student.",
        "Difficult to update information.",
        "Difficult to organize records.",
        "Information may be lost when the program ends if it is only stored in memory."
      ]
    },
    {
      "kicker": "Better Organization",
      "title": "Store Students in a List",
      "body": "Python lists and dictionaries help us organize information in memory. They are useful, but a normal list disappears when the program ends unless we save it somewhere.",
      "code": "students = [\n    {\"name\": \"Ahmad\", \"age\": 20},\n    {\"name\": \"Sara\", \"age\": 19},\n    {\"name\": \"Ali\", \"age\": 21}\n]\n\nfor student in students:\n    print(student[\"name\"], student[\"age\"])",
      "language": "python",
      "output": "Ahmad 20\nSara 19\nAli 21"
    },
    {
      "kicker": "Important",
      "title": "A Python List Is Not Automatically a Database",
      "body": "A list stores information while the program is running. A database provides a structured way to store and manage information persistently, so it can be used again later.",
      "bullets": [
        "A list is a Python data structure.",
        "A database is a system for organized data storage and management.",
        "A list in memory normally disappears when the program ends.",
        "A database can preserve information after the application closes."
      ]
    },
    {
      "kicker": "Database Example",
      "title": "A Student Table",
      "body": "A database can organize student information in a table. Each student has a row, and each type of information has a column.",
      "bullets": [
        "ID identifies a student.",
        "Name stores the student's name.",
        "Age stores the student's age.",
        "Class stores the student's class.",
        "Each row represents one student."
      ]
    },
    {
      "kicker": "Database Structure",
      "title": "Understand a Table",
      "body": "A table organizes related information into rows and columns. The following is an example of a Students table.",
      "code": "ID | Name  | Age | Class\n---|-------|-----|------\n1  | Ahmad | 20  | A\n2  | Sara  | 19  | B\n3  | Ali   | 21  | A",
      "language": "text",
      "output": "One table contains three student records and four columns."
    },
    {
      "kicker": "Terminology",
      "title": "What Is a Row?",
      "body": "A row is one complete record in a table. It contains information about one item, person, or transaction.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20\n2  | Sara  | 19\n3  | Ali   | 21",
      "language": "text",
      "output": "The first row of data: 1 | Ahmad | 20"
    },
    {
      "kicker": "Terminology",
      "title": "What Is a Column?",
      "body": "A column represents one type of information. For example, Name stores names, Age stores ages, and ID stores student identifiers.",
      "bullets": [
        "ID is a column.",
        "Name is a column.",
        "Age is a column.",
        "Each column has a name and a defined or expected data type."
      ]
    },
    {
      "kicker": "Terminology",
      "title": "What Is a Record?",
      "body": "A record is a collection of related values describing one item. In a relational table, one row commonly represents one record.",
      "code": "ID | Name  | Age\n---|-------|----\n1  | Ahmad | 20",
      "language": "text",
      "output": "This row is one student record: ID 1, Name Ahmad, Age 20."
    },
    {
      "kicker": "Terminology",
      "title": "What Is a Field?",
      "body": "A field is one individual value in a record, or a particular data item in a table. For example, Ahmad's age value is 20.",
      "bullets": [
        "A row contains multiple values.",
        "Each value belongs to a field or column.",
        "Ahmad is a value in the Name column.",
        "20 is a value in the Age column."
      ]
    },
    {
      "kicker": "Summary",
      "title": "Database Table Vocabulary",
      "body": "These four terms are important when learning databases.",
      "bullets": [
        "Table: An organized collection of related records.",
        "Row: One record in a table.",
        "Column: One category of information.",
        "Field: An individual data item or value."
      ]
    },
    {
      "kicker": "Real Application",
      "title": "Example: A Shop Database",
      "body": "A shop needs to store information about its products. A Products table can contain product ID, name, price, and quantity.",
      "code": "ID | Product  | Price | Quantity\n---|----------|-------|--------\n1  | Keyboard | 1000  | 10\n2  | Mouse    | 500   | 20\n3  | Monitor  | 5000  | 5",
      "language": "text",
      "output": "The Products table contains three products."
    },
    {
      "kicker": "Real Application",
      "title": "A Database Can Have Multiple Tables",
      "body": "A real application usually needs more than one table. A shop system may have separate tables for products, customers, sales, and suppliers.",
      "bullets": [
        "Products table: Product information.",
        "Customers table: Customer information.",
        "Sales table: Sales records.",
        "Suppliers table: Supplier information.",
        "These tables can be related to each other."
      ]
    },
    {
      "kicker": "Why Databases?",
      "title": "Why Do We Need a Database?",
      "body": "Databases help applications manage large amounts of information in an organized and reliable way.",
      "bullets": [
        "Store large amounts of data.",
        "Search for records quickly.",
        "Update information.",
        "Delete unnecessary records.",
        "Reduce unnecessary duplication through good design.",
        "Allow applications to work with stored information."
      ]
    },
    {
      "kicker": "CRUD",
      "title": "Four Basic Database Operations",
      "body": "Most database applications perform four basic operations. These operations are commonly called CRUD.",
      "bullets": [
        "Create: Add new information.",
        "Read: View or search information.",
        "Update: Change existing information.",
        "Delete: Remove information."
      ]
    },
    {
      "kicker": "CRUD Example",
      "title": "CRUD in a Student System",
      "body": "Imagine that you manage a school database. You can use CRUD operations to manage student records.",
      "bullets": [
        "Create: Register a new student named Ahmad.",
        "Read: Search for Ahmad's information.",
        "Update: Change Ahmad's phone number.",
        "Delete: Remove a student record when appropriate."
      ]
    },
    {
      "kicker": "Important Term",
      "title": "What Is a DBMS?",
      "body": "DBMS means Database Management System. It is software used to create, store, organize, and manage databases.",
      "bullets": [
        "Create databases.",
        "Create and manage tables.",
        "Insert and search records.",
        "Update and delete records.",
        "Control access and help protect data."
      ]
    },
    {
      "kicker": "Examples",
      "title": "Popular Database Management Systems",
      "body": "Different applications use different database management systems depending on their needs.",
      "bullets": [
        "MySQL",
        "PostgreSQL",
        "SQLite",
        "Microsoft SQL Server",
        "Oracle Database"
      ]
    },
    {
      "kicker": "Important Difference",
      "title": "Database vs DBMS",
      "body": "A database is the organized collection of data. A DBMS is the software that manages that database.",
      "bullets": [
        "Database: The stored information.",
        "DBMS: The software used to manage the information.",
        "Example: A student database is managed using MySQL.",
        "MySQL is a DBMS, not the student records themselves."
      ]
    },
    {
      "kicker": "SQL",
      "title": "What Is SQL?",
      "body": "SQL stands for Structured Query Language. It is a language used to communicate with relational databases.",
      "bullets": [
        "Create tables.",
        "Insert records.",
        "Read information.",
        "Update records.",
        "Delete records."
      ]
    },
    {
      "kicker": "SQL Example",
      "title": "Read Student Information",
      "body": "The SELECT statement is used to retrieve information from a database table.",
      "code": "SELECT * FROM students;",
      "language": "sql",
      "output": "This query requests all columns and all records from the students table."
    },
    {
      "kicker": "SQL Example",
      "title": "Add a New Student",
      "body": "The INSERT statement adds a new record to a table.",
      "code": "INSERT INTO students (name, age)\nVALUES ('Ahmad', 20);",
      "language": "sql",
      "output": "A new student record is inserted into the students table, assuming the table and columns exist."
    },
    {
      "kicker": "SQL Example",
      "title": "Update a Student",
      "body": "The UPDATE statement changes information in existing records. A WHERE condition helps identify which record should be changed.",
      "code": "UPDATE students\nSET age = 21\nWHERE id = 1;",
      "language": "sql",
      "output": "The age of the student whose ID is 1 is changed to 21."
    },
    {
      "kicker": "SQL Example",
      "title": "Delete a Student",
      "body": "The DELETE statement removes records. Be careful: without a WHERE condition, it can delete every record in the table.",
      "code": "DELETE FROM students\nWHERE id = 1;",
      "language": "sql",
      "output": "The student record with ID 1 is deleted."
    },
    {
      "kicker": "Database Types",
      "title": "What Is a Relational Database?",
      "body": "A relational database stores data in tables. Tables can be connected using relationships, such as a customer ID in a sales table.",
      "bullets": [
        "Data is organized in tables.",
        "Tables contain rows and columns.",
        "Tables can be related to each other.",
        "SQL is commonly used to work with relational databases."
      ]
    },
    {
      "kicker": "Database Types",
      "title": "What Is a NoSQL Database?",
      "body": "NoSQL databases use different data models instead of relying only on traditional relational tables. Some store documents, key-value pairs, graphs, or wide-column data.",
      "bullets": [
        "Can store flexible document structures.",
        "Can support different ways of organizing data.",
        "MongoDB is a popular document database.",
        "Not every NoSQL database works in the same way."
      ]
    },
    {
      "kicker": "Comparison",
      "title": "SQL and NoSQL",
      "body": "SQL databases commonly organize data into related tables. NoSQL databases can organize data using documents and other models.",
      "bullets": [
        "Relational example: MySQL.",
        "Relational example: PostgreSQL.",
        "Document database example: MongoDB.",
        "The best choice depends on the application's requirements.",
        "SQL is a query language; NoSQL refers to a group of database approaches."
      ]
    },
    {
      "kicker": "Local Database",
      "title": "What Is SQLite?",
      "body": "SQLite is a lightweight relational database engine. It stores a database in a file and does not require a separate database server for ordinary local use.",
      "bullets": [
        "Small and lightweight.",
        "Useful for learning and small applications.",
        "Stores data in a database file.",
        "Python includes SQLite support through the sqlite3 module."
      ]
    },
    {
      "kicker": "Python Connection",
      "title": "Python Can Work with Databases",
      "body": "Python applications can connect to databases, create tables, insert records, search information, and update data.",
      "bullets": [
        "Python provides the sqlite3 module.",
        "We can create a database file.",
        "We can create tables.",
        "We can insert and read records.",
        "We can build real applications using Python and databases."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Create Your First Database with Python",
      "body": "The sqlite3.connect() function opens a database connection. If the database file does not exist, SQLite creates it.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\n\nprint(\"Database connected successfully\")\n\nconnection.close()",
      "language": "python",
      "output": "Database connected successfully"
    },
    {
      "kicker": "Explanation",
      "title": "Understand the Database Connection",
      "body": "The connect() function opens or creates the database file. The connection object lets us communicate with the database. We close the connection when we finish.",
      "bullets": [
        "import sqlite3 imports Python's SQLite module.",
        "connect() opens or creates the database.",
        "connection stores the database connection.",
        "close() closes the connection."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Create a Students Table",
      "body": "A table is created using SQL. Here we create a table with an ID, student name, and age.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY,\n    name TEXT,\n    age INTEGER\n)\n\"\"\")\n\nconnection.commit()\nconnection.close()\n\nprint(\"Students table created\")",
      "language": "python",
      "output": "Students table created"
    },
    {
      "kicker": "Important Terms",
      "title": "What Are Connection and Cursor?",
      "body": "A connection represents communication with the database. A cursor is an object used to execute SQL statements and retrieve results.",
      "bullets": [
        "connection = sqlite3.connect(...) opens the database.",
        "cursor = connection.cursor() creates a cursor.",
        "cursor.execute(...) runs an SQL statement.",
        "connection.commit() saves changes.",
        "connection.close() closes the connection."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Insert a Student Record",
      "body": "We can use INSERT to add a student. Parameterized queries use placeholders instead of putting user values directly into SQL strings.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\n    \"INSERT INTO students (name, age) VALUES (?, ?)\",\n    (\"Ahmad\", 20)\n)\n\nconnection.commit()\nconnection.close()\n\nprint(\"Student added successfully\")",
      "language": "python",
      "output": "Student added successfully"
    },
    {
      "kicker": "Practical Example",
      "title": "Read Student Records",
      "body": "The SELECT statement retrieves records. fetchall() returns all rows from the query result.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\"SELECT * FROM students\")\nstudents = cursor.fetchall()\n\nfor student in students:\n    print(student)\n\nconnection.close()",
      "language": "python",
      "output": "(1, 'Ahmad', 20)"
    },
    {
      "kicker": "Practical Example",
      "title": "Search for One Student",
      "body": "We can use a WHERE condition to find a particular student. Here we search for a student whose name is Ahmad.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\ncursor.execute(\n    \"SELECT * FROM students WHERE name = ?\",\n    (\"Ahmad\",)\n)\n\nstudent = cursor.fetchone()\nprint(student)\n\nconnection.close()",
      "language": "python",
      "output": "(1, 'Ahmad', 20)"
    },
    {
      "kicker": "Safety",
      "title": "Why Use SQL Placeholders?",
      "body": "Never build SQL statements by directly joining untrusted user input into the query. Use placeholders and pass values separately.",
      "bullets": [
        "Use ? placeholders with SQLite.",
        "Pass values as a tuple or sequence.",
        "This helps prevent SQL injection.",
        "It also handles values safely."
      ]
    },
    {
      "kicker": "Database Files",
      "title": "Where Is the SQLite Database Stored?",
      "body": "When we use a relative file name such as school.db, SQLite creates or opens that file relative to the program's current working directory.",
      "bullets": [
        "school.db is a database file.",
        "The file can remain after the Python program closes.",
        "The next run can open the same file.",
        "Do not confuse the database file with a Python source file."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Thinking a Database Is a Programming Language",
      "body": "A database is an organized collection of data. SQL is a language used to work with many relational databases.",
      "bullets": [
        "Database: Stores organized data.",
        "DBMS: Manages the database.",
        "SQL: Communicates with relational databases.",
        "Python: Can connect to and work with databases."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Confusing Rows and Columns",
      "body": "A row represents one record, while a column represents one type of information.",
      "bullets": [
        "A student's complete information is one row.",
        "The Age column stores ages.",
        "The Name column stores names.",
        "Do not call a row a column."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Forgetting to Save Changes",
      "body": "When using a SQLite connection, changes made through INSERT, UPDATE, or DELETE should be committed when using the normal transaction workflow.",
      "code": "connection.commit()",
      "language": "python",
      "output": "Saves the pending transaction changes."
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Forgetting to Close a Connection",
      "body": "Close database connections when they are no longer needed. For larger programs, context managers can help manage connections and transactions.",
      "code": "connection = sqlite3.connect(\"school.db\")\n\ntry:\n    cursor = connection.cursor()\n    cursor.execute(\"SELECT * FROM students\")\n    print(cursor.fetchall())\nfinally:\n    connection.close()",
      "language": "python",
      "output": "The connection is closed even if an error occurs."
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: Create a Database",
      "body": "Create a database named college.db using Python and sqlite3.",
      "bullets": [
        "Import sqlite3.",
        "Connect to college.db.",
        "Print a success message.",
        "Close the connection."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: Create an Employees Table",
      "body": "Create an employees table inside college.db.",
      "bullets": [
        "Add an id column.",
        "Add a name column.",
        "Add an age column.",
        "Add a salary column.",
        "Use appropriate SQLite data types."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Insert and Read Employees",
      "body": "Insert two employees into the employees table and display all employee records.",
      "bullets": [
        "Create two employee records.",
        "Use INSERT with placeholders.",
        "Commit the changes.",
        "Use SELECT to read all employees.",
        "Print each record."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Build a Product Table",
      "body": "Create a products table for a small shop.",
      "bullets": [
        "Product ID",
        "Product name",
        "Price",
        "Quantity",
        "Insert three products and display them."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "A database is an organized collection of data. Applications use databases to store and manage information even after the application closes.",
      "bullets": [
        "A database stores organized information.",
        "A table contains rows and columns.",
        "A row represents a record.",
        "A column represents a type of information.",
        "A DBMS manages databases.",
        "SQL is used to work with relational databases.",
        "SQLite is a lightweight relational database engine.",
        "Python can work with SQLite using sqlite3."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "A database is an organized place to store, search, update, and manage information.",
      "bullets": [
        "Database = Organized data.",
        "DBMS = Database management software.",
        "SQL = Language for relational databases.",
        "SQLite = A lightweight relational database engine."
      ]
    }
  ],
  "example": {
    "explanation": "This complete beginner-friendly example creates a SQLite database file, creates a students table, inserts three student records, displays all students, searches for one student, and updates a student's age. Run the entire code in one Python file. It uses parameterized queries and closes the connection after completing the operations.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect(\"school.db\")\ncursor = connection.cursor()\n\n# 2. Create the students table\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER NOT NULL\n)\n\"\"\")\n\n# 3. Insert three students\nstudents = [\n    (\"Ahmad\", 20),\n    (\"Sara\", 19),\n    (\"Ali\", 21)\n]\n\ncursor.executemany(\n    \"INSERT INTO students (name, age) VALUES (?, ?)\",\n    students\n)\n\nconnection.commit()\n\n# 4. Display all students\nprint(\"All Students:\")\ncursor.execute(\"SELECT * FROM students\")\n\nfor student in cursor.fetchall():\n    print(student)\n\n# 5. Search for one student\nprint(\"\\nSearch Result:\")\ncursor.execute(\n    \"SELECT * FROM students WHERE name = ?\",\n    (\"Sara\",)\n)\nprint(cursor.fetchone())\n\n# 6. Update a student's age\ncursor.execute(\n    \"UPDATE students SET age = ? WHERE name = ?\",\n    (20, \"Sara\")\n)\nconnection.commit()\n\nprint(\"\\nAfter Update:\")\ncursor.execute(\"SELECT * FROM students\")\n\nfor student in cursor.fetchall():\n    print(student)\n\n# 7. Close the connection\nconnection.close()\nprint(\"\\nDatabase connection closed\")",
    "language": "python",
    "output": "All Students:\n(1, 'Ahmad', 20)\n(2, 'Sara', 19)\n(3, 'Ali', 21)\n\nSearch Result:\n(2, 'Sara', 19)\n\nAfter Update:\n(1, 'Ahmad', 20)\n(2, 'Sara', 20)\n(3, 'Ali', 21)\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Thinking that a database and a programming language are the same thing.",
    "Confusing a database with a DBMS.",
    "Confusing SQL with a database management system.",
    "Confusing rows with columns.",
    "Thinking that a Python list is automatically a persistent database.",
    "Forgetting to commit database changes.",
    "Forgetting to close a database connection.",
    "Using direct string formatting to insert user input into SQL queries instead of parameterized queries.",
    "Assuming that SQLite requires a separate database server for ordinary local use.",
    "Assuming that every database system uses exactly the same features and syntax."
  ],
  "exercise": {
    "question": "Create a simple Library Database using Python and SQLite. Create a database named library.db and a table named books. The table should contain id, title, author, and price. Insert three books, display all books, search for one book by title, and update the price of one book. Finally, close the database connection.",
    "hint": "Use sqlite3.connect() to create the database, CREATE TABLE to create the table, INSERT to add books, SELECT to display and search, and UPDATE to change a price. Use ? placeholders for values and call commit() after changes."
  },
  "solution": {
    "explanation": "This solution creates a library database and a books table. It inserts three books, displays them, searches for one book, updates its price, and displays the updated records.",
    "code": "import sqlite3\n\n# Connect to the database\nconnection = sqlite3.connect(\"library.db\")\ncursor = connection.cursor()\n\n# Create the books table\ncursor.execute(\"\"\"\nCREATE TABLE IF NOT EXISTS books (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL,\n    author TEXT NOT NULL,\n    price REAL NOT NULL\n)\n\"\"\")\n\n# Insert three books\nbooks = [\n    (\"Python Basics\", \"Ahmad\", 500),\n    (\"Learn SQL\", \"Sara\", 700),\n    (\"Web Development\", \"Ali\", 900)\n]\n\ncursor.executemany(\n    \"INSERT INTO books (title, author, price) VALUES (?, ?, ?)\",\n    books\n)\nconnection.commit()\n\n# Display all books\nprint(\"All Books:\")\ncursor.execute(\"SELECT * FROM books\")\nfor book in cursor.fetchall():\n    print(book)\n\n# Search for a book\nprint(\"\\nSearch Result:\")\ncursor.execute(\n    \"SELECT * FROM books WHERE title = ?\",\n    (\"Learn SQL\",)\n)\nprint(cursor.fetchone())\n\n# Update the price of a book\ncursor.execute(\n    \"UPDATE books SET price = ? WHERE title = ?\",\n    (800, \"Learn SQL\")\n)\nconnection.commit()\n\n# Display updated books\nprint(\"\\nUpdated Books:\")\ncursor.execute(\"SELECT * FROM books\")\nfor book in cursor.fetchall():\n    print(book)\n\n# Close the connection\nconnection.close()\nprint(\"\\nDatabase connection closed\")",
    "output": "All Books:\n(1, 'Python Basics', 'Ahmad', 500.0)\n(2, 'Learn SQL', 'Sara', 700.0)\n(3, 'Web Development', 'Ali', 900.0)\n\nSearch Result:\n(2, 'Learn SQL', 'Sara', 700.0)\n\nUpdated Books:\n(1, 'Python Basics', 'Ahmad', 500.0)\n(2, 'Learn SQL', 'Sara', 800.0)\n(3, 'Web Development', 'Ali', 900.0)\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is a database?",
      "options": [
        "A programming language",
        "An organized collection of data",
        "A computer monitor",
        "A Python function"
      ],
      "answer": 1,
      "explanation": "A database is an organized collection of data that can be stored and managed."
    },
    {
      "question": "What is a table in a relational database?",
      "options": [
        "A collection of related records organized in rows and columns",
        "A Python loop",
        "A computer file containing only images",
        "A programming language"
      ],
      "answer": 0,
      "explanation": "A relational database table organizes related information into rows and columns."
    },
    {
      "question": "What does one row usually represent?",
      "options": [
        "A database server",
        "One record",
        "One programming language",
        "One database application"
      ],
      "answer": 1,
      "explanation": "A row usually represents one complete record, such as one student."
    },
    {
      "question": "What does one column represent?",
      "options": [
        "A category of information",
        "An entire database",
        "A Python class",
        "A computer program"
      ],
      "answer": 0,
      "explanation": "A column represents one type of information, such as name or age."
    },
    {
      "question": "What does DBMS stand for?",
      "options": [
        "Database Management System",
        "Data Basic Machine Software",
        "Database Main Storage",
        "Digital Backup Management Service"
      ],
      "answer": 0,
      "explanation": "DBMS stands for Database Management System."
    },
    {
      "question": "What is SQL used for?",
      "options": [
        "Designing computer hardware",
        "Communicating with relational databases",
        "Creating images",
        "Running a web browser"
      ],
      "answer": 1,
      "explanation": "SQL is a language used to create, query, and manage data in relational databases."
    },
    {
      "question": "Which Python module provides built-in SQLite support?",
      "options": [
        "random",
        "math",
        "sqlite3",
        "turtle"
      ],
      "answer": 2,
      "explanation": "Python provides the sqlite3 module for working with SQLite databases."
    },
    {
      "question": "Which SQL command is used to retrieve records?",
      "options": [
        "INSERT",
        "UPDATE",
        "DELETE",
        "SELECT"
      ],
      "answer": 3,
      "explanation": "SELECT retrieves information from database tables."
    },
    {
      "question": "What does connection.commit() do?",
      "options": [
        "Closes Python",
        "Saves pending transaction changes",
        "Deletes the database",
        "Creates a new class"
      ],
      "answer": 1,
      "explanation": "commit() saves pending transaction changes to the database."
    },
    {
      "question": "Why should we use SQL placeholders with user input?",
      "options": [
        "To make queries safer and handle values correctly",
        "To delete all tables",
        "To avoid using a database",
        "To create Python variables automatically"
      ],
      "answer": 0,
      "explanation": "Parameterized queries help protect against SQL injection and safely pass values."
    }
  ],
  "takeaways": [
    "A database is an organized collection of data.",
    "Databases help applications store and manage information.",
    "A relational table contains rows and columns.",
    "A row usually represents one record.",
    "A column represents a category of information.",
    "A DBMS is software used to manage databases.",
    "SQL is a language used to work with relational databases.",
    "SQLite is a lightweight relational database engine.",
    "Python can work with SQLite using the sqlite3 module.",
    "CRUD means Create, Read, Update, and Delete."
  ],
  "teacherNotes": "Teaching plan (70-85 minutes): Begin by asking students where a school application should store 5,000 student records. Compare separate variables, a Python list, and a database. Explain that a normal in-memory list is not persistent. Introduce the database table using a simple student table. Draw a table on screen and clearly identify table, row, column, record, and field. Next explain Database vs DBMS vs SQL using simple examples. Introduce relational databases and NoSQL briefly, without going deeply into database architecture. Then introduce SQLite as a beginner-friendly local database engine included with Python's sqlite3 module. Run the connection example, create the students table, insert one student, and read the record. Explain connection, cursor, execute, commit, fetchall, fetchone, and close. Demonstrate parameterized queries and explain why they are safer than joining user input into SQL strings. Finish with the Library Database exercise. Important: the complete example inserts three new records each time it runs. If students run it repeatedly, duplicate records will appear. For repeated classroom demonstrations, delete school.db before rerunning, clear the table first with a carefully explained DELETE statement, or use a separate fresh database file. Ensure students understand that SQL is a language, SQLite is a database engine, and school.db is the database file.",
  "teachingTime": "70-85 minutes"
};