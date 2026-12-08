window.lessonData = window.lessonData || {};
window.lessonData[97] = {
  "id": 97,
  "title": "SQLite",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "SQLite is a lightweight, serverless, self-contained relational database engine. It stores an entire database in a single file and allows Python applications to create, read, update, and delete information. Python includes the sqlite3 module, so students can start working with SQLite without installing a separate database server.",
  "definition": "SQLite is a lightweight relational database engine that stores data in a file and uses SQL to create, retrieve, and manage information.",
  "whyItMatters": "SQLite is an excellent database for learning SQL and building small applications. It does not require a separate database server, and Python provides built-in support through sqlite3. Understanding SQLite helps students learn database concepts before working with larger database systems such as MySQL and PostgreSQL.",
  "objectives": [
    "Explain what SQLite is.",
    "Understand the difference between SQL and SQLite.",
    "Understand what a relational database is.",
    "Identify the main features of SQLite.",
    "Compare SQLite with MySQL and PostgreSQL.",
    "Understand how SQLite stores database information.",
    "Import the sqlite3 module in Python.",
    "Create and connect to an SQLite database.",
    "Create tables using SQL.",
    "Insert records into an SQLite database.",
    "Retrieve records using SELECT.",
    "Update and delete records.",
    "Understand connection, cursor, execute(), fetchall(), commit(), and close().",
    "Use parameterized queries safely.",
    "Build a small database application using Python and SQLite."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is SQLite?",
      "body": "SQLite is a lightweight relational database engine. It allows applications to store information in tables and manage that information using SQL.",
      "bullets": [
        "SQLite is a database engine.",
        "It uses SQL commands.",
        "It stores a database in a file.",
        "It does not require a separate database server.",
        "It is commonly used in small applications and embedded systems."
      ]
    },
    {
      "kicker": "02 · Important Difference",
      "title": "SQL vs SQLite",
      "body": "SQL and SQLite are not the same thing. SQL is a language, while SQLite is a database engine that understands and executes SQL statements.",
      "bullets": [
        "SQL: Structured Query Language.",
        "SQLite: A database engine.",
        "Python: A programming language.",
        "sqlite3: Python's built-in module for working with SQLite."
      ]
    },
    {
      "kicker": "03 · Database Concept",
      "title": "What Is a Relational Database?",
      "body": "A relational database stores structured information in tables. Tables contain columns and rows, and relationships can connect records across different tables.",
      "code": "students\n\nid | name  | age\n---|-------|----\n1  | Ahmad | 22\n2  | Sara  | 21\n3  | Mina  | 20",
      "language": "text",
      "output": "The students table contains three records and three columns."
    },
    {
      "kicker": "04 · SQLite Features",
      "title": "Main Features of SQLite",
      "body": "SQLite is designed to be simple to use and easy to include inside applications.",
      "bullets": [
        "Lightweight: Requires relatively few resources.",
        "Serverless: No separate database server process is required.",
        "Self-contained: The database engine is included in the application environment.",
        "File-based: The database is normally stored in one file.",
        "Transactional: Supports reliable database transactions.",
        "Cross-platform: Works on major operating systems."
      ]
    },
    {
      "kicker": "05 · Serverless",
      "title": "What Does Serverless Mean?",
      "body": "Serverless means SQLite does not require a separate database server that must be installed and managed. The application accesses the database file through the SQLite library.",
      "code": "Python Application\n       |\n       v\n   sqlite3 Module\n       |\n       v\n   SQLite Engine\n       |\n       v\n  database.db",
      "language": "text",
      "output": "The application works directly with the SQLite database file."
    },
    {
      "kicker": "06 · File Storage",
      "title": "How Does SQLite Store Data?",
      "body": "An SQLite database is usually stored as a file on the computer. When we connect to a database filename that does not exist, SQLite creates the file automatically.",
      "code": "school.db\n\nThis file contains:\n- Database tables\n- Records\n- Indexes\n- Other database structures",
      "language": "text",
      "output": "The database is stored in a file named school.db."
    },
    {
      "kicker": "07 · File Extension",
      "title": "SQLite Database File Names",
      "body": "SQLite database files commonly use the .db, .sqlite, or .sqlite3 extension. These extensions are naming conventions; SQLite does not require one specific extension.",
      "bullets": [
        "school.db",
        "company.sqlite",
        "library.sqlite3",
        "inventory.db"
      ]
    },
    {
      "kicker": "08 · Comparison",
      "title": "SQLite vs MySQL vs PostgreSQL",
      "body": "All three are relational database systems and use SQL, but they have different designs and common use cases.",
      "bullets": [
        "SQLite: Lightweight, file-based, and serverless.",
        "MySQL: Commonly used with web applications and database servers.",
        "PostgreSQL: A powerful database server with advanced relational features.",
        "The best choice depends on the application's requirements."
      ]
    },
    {
      "kicker": "09 · Use Cases",
      "title": "Where Is SQLite Used?",
      "body": "SQLite is useful when an application needs local storage without managing a separate database server.",
      "bullets": [
        "Desktop applications.",
        "Mobile applications.",
        "Small business applications.",
        "Learning and teaching SQL.",
        "Local testing and prototypes.",
        "Embedded devices and software."
      ]
    },
    {
      "kicker": "10 · Limitations",
      "title": "When Is SQLite Not the Best Choice?",
      "body": "SQLite is not designed to solve every database problem. Applications with many simultaneous writers or centralized multi-user database requirements may need a database server.",
      "bullets": [
        "Many users writing at the same time.",
        "Large systems requiring centralized database administration.",
        "Applications needing advanced server-side user permissions.",
        "Systems requiring database access across multiple application servers.",
        "Complex production requirements that are better served by a database server."
      ]
    },
    {
      "kicker": "11 · Python Integration",
      "title": "Python and SQLite",
      "body": "Python includes the sqlite3 module in its standard library. We can import it and start working with SQLite without installing a separate Python package.",
      "code": "import sqlite3\n\nprint('SQLite is ready')",
      "language": "python",
      "output": "SQLite is ready"
    },
    {
      "kicker": "12 · Import",
      "title": "What Is sqlite3?",
      "body": "sqlite3 is a Python module that provides an interface for connecting to SQLite databases and executing SQL statements.",
      "code": "import sqlite3",
      "language": "python",
      "output": "The sqlite3 module is imported and ready to use."
    },
    {
      "kicker": "13 · Connection",
      "title": "Create a Database Connection",
      "body": "The connect() function opens a connection to an SQLite database. If the specified file does not exist, SQLite normally creates it.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\n\nprint('Database connected')",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "14 · Database File",
      "title": "Where Is the Database File Created?",
      "body": "If we use a relative filename such as school.db, SQLite creates or opens the file relative to the program's current working directory.",
      "bullets": [
        "The database file is created automatically if it does not exist.",
        "If it exists, SQLite opens the existing database.",
        "A relative path depends on the current working directory.",
        "An absolute path can be used when a specific location is required."
      ]
    },
    {
      "kicker": "15 · Cursor",
      "title": "What Is a Cursor?",
      "body": "A cursor is an object used to execute SQL statements and retrieve query results through a database connection.",
      "code": "cursor = connection.cursor()",
      "language": "python",
      "output": "A cursor object is created."
    },
    {
      "kicker": "16 · Connection vs Cursor",
      "title": "Connection and Cursor",
      "body": "The connection represents the connection to the database. The cursor is used to execute SQL statements and retrieve their results.",
      "bullets": [
        "connection = Connects to the database.",
        "cursor = Executes SQL statements.",
        "cursor.execute() = Runs an SQL statement.",
        "connection.commit() = Saves transaction changes."
      ]
    },
    {
      "kicker": "17 · Create Table",
      "title": "Create a Table in SQLite",
      "body": "We use CREATE TABLE to define a table. Here we create a students table with an automatically generated ID, a required name, and an age.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER\n)\n''')\n\nconnection.commit()",
      "language": "python",
      "output": "The students table is created if it does not already exist."
    },
    {
      "kicker": "18 · Insert",
      "title": "Insert Data into SQLite",
      "body": "INSERT INTO adds a new record. In Python SQLite, question mark placeholders are used to pass values separately.",
      "code": "cursor.execute(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    ('Ahmad', 22)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "Ahmad is inserted into the students table."
    },
    {
      "kicker": "19 · Read",
      "title": "Read Data from SQLite",
      "body": "SELECT retrieves records. The fetchall() method returns all remaining matching rows as a list.",
      "code": "cursor.execute('SELECT * FROM students')\n\nstudents = cursor.fetchall()\n\nfor student in students:\n    print(student)",
      "language": "python",
      "output": "(1, 'Ahmad', 22)"
    },
    {
      "kicker": "20 · One Record",
      "title": "fetchone()",
      "body": "fetchone() retrieves the next available row from the query result. It returns None if there are no more matching rows.",
      "code": "cursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (1,)\n)\n\nstudent = cursor.fetchone()\nprint(student)",
      "language": "python",
      "output": "(1, 'Ahmad', 22)"
    },
    {
      "kicker": "21 · Update",
      "title": "Update Data in SQLite",
      "body": "UPDATE changes existing records. We use WHERE to identify which record should be changed.",
      "code": "cursor.execute(\n    'UPDATE students SET age = ? WHERE id = ?',\n    (23, 1)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The age of student 1 is changed to 23."
    },
    {
      "kicker": "22 · Delete",
      "title": "Delete Data from SQLite",
      "body": "DELETE removes records from a table. Always use a condition when you intend to delete only a specific record.",
      "code": "cursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (1,)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The student whose ID is 1 is deleted."
    },
    {
      "kicker": "23 · Commit",
      "title": "What Does commit() Do?",
      "body": "commit() saves changes made during the current transaction. It is commonly used after INSERT, UPDATE, and DELETE operations.",
      "code": "cursor.execute(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    ('Sara', 21)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The new record is committed to the database."
    },
    {
      "kicker": "24 · Rollback",
      "title": "What Does rollback() Do?",
      "body": "rollback() cancels uncommitted changes in the current transaction. It is useful when an operation fails and we do not want partial changes to remain.",
      "code": "try:\n    cursor.execute(\n        'INSERT INTO students (name, age) VALUES (?, ?)',\n        ('Mina', 20)\n    )\n    connection.commit()\nexcept sqlite3.Error:\n    connection.rollback()\n    print('Operation cancelled')",
      "language": "python",
      "output": "If a database error occurs, uncommitted transaction changes are rolled back."
    },
    {
      "kicker": "25 · Close",
      "title": "Close the Database Connection",
      "body": "After finishing database operations, close the connection to release resources.",
      "code": "connection.close()\n\nprint('Database connection closed')",
      "language": "python",
      "output": "Database connection closed"
    },
    {
      "kicker": "26 · Context Manager",
      "title": "Using with for Database Transactions",
      "body": "A connection can be used as a context manager to commit a successful transaction or roll it back if an exception occurs. Note that the with statement does not automatically close the SQLite connection.",
      "code": "with connection:\n    cursor.execute(\n        'INSERT INTO students (name, age) VALUES (?, ?)',\n        ('Zahra', 24)\n    )\n\nconnection.close()",
      "language": "python",
      "output": "The transaction is committed if the block succeeds. The connection is closed explicitly afterward."
    },
    {
      "kicker": "27 · Database Inspection",
      "title": "View All Tables",
      "body": "SQLite stores information about database objects in a special internal table named sqlite_master. We can query it to see tables and other objects.",
      "code": "cursor.execute('''\nSELECT name\nFROM sqlite_master\nWHERE type = 'table'\n''')\n\nfor table in cursor.fetchall():\n    print(table[0])",
      "language": "python",
      "output": "students"
    },
    {
      "kicker": "28 · Schema",
      "title": "View a Table Structure",
      "body": "PRAGMA table_info() provides information about a table's columns, including column names, declared types, and primary key information.",
      "code": "cursor.execute('PRAGMA table_info(students)')\n\nfor column in cursor.fetchall():\n    print(column)",
      "language": "python",
      "output": "Displays the column information for the students table."
    },
    {
      "kicker": "29 · Data Types",
      "title": "SQLite Data Types",
      "body": "SQLite uses storage classes and type affinity. Its common declared type names include INTEGER, REAL, TEXT, BLOB, and NUMERIC.",
      "bullets": [
        "INTEGER: Integer values.",
        "REAL: Floating-point values.",
        "TEXT: Text values.",
        "BLOB: Binary data.",
        "NUMERIC: Values that may be stored using an appropriate numeric representation."
      ]
    },
    {
      "kicker": "30 · Primary Key",
      "title": "Primary Keys in SQLite",
      "body": "A primary key uniquely identifies records in a table. In SQLite, INTEGER PRIMARY KEY is a special column that aliases the internal rowid and automatically receives a value when omitted.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);",
      "language": "sql",
      "output": "Each student can be identified by a unique ID."
    },
    {
      "kicker": "31 · Foreign Key",
      "title": "Foreign Keys in SQLite",
      "body": "Foreign keys connect related tables and help maintain referential integrity. In SQLite, foreign key enforcement should be enabled for each database connection.",
      "code": "connection.execute('PRAGMA foreign_keys = ON')",
      "language": "python",
      "output": "Foreign key enforcement is enabled for this connection."
    },
    {
      "kicker": "32 · Relationships",
      "title": "Connect Two Tables",
      "body": "A school database may have students and courses. A foreign key or junction table can connect related records.",
      "code": "CREATE TABLE students (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);\n\nCREATE TABLE courses (\n    id INTEGER PRIMARY KEY,\n    title TEXT NOT NULL\n);",
      "language": "sql",
      "output": "Two separate tables are created. A relationship can be added using foreign keys in another table."
    },
    {
      "kicker": "33 · Indexes",
      "title": "What Is an Index?",
      "body": "An index can help the database find records faster for certain queries. However, indexes require storage and can make INSERT, UPDATE, and DELETE operations slower because the index must also be maintained.",
      "code": "CREATE INDEX idx_students_name\nON students(name);",
      "language": "sql",
      "output": "An index named idx_students_name is created."
    },
    {
      "kicker": "34 · Transactions",
      "title": "What Is a Transaction?",
      "body": "A transaction is a group of database operations treated as one unit. A transaction can be committed or rolled back.",
      "bullets": [
        "BEGIN: Starts a transaction.",
        "COMMIT: Saves the transaction.",
        "ROLLBACK: Cancels uncommitted changes.",
        "Transactions help keep related database changes consistent."
      ]
    },
    {
      "kicker": "35 · Security",
      "title": "Parameterized Queries",
      "body": "Always use placeholders when passing user input into SQL statements. This helps prevent SQL injection and ensures values are handled separately from SQL instructions.",
      "code": "name = input('Enter student name: ')\n\ncursor.execute(\n    'SELECT * FROM students WHERE name = ?',\n    (name,)\n)",
      "language": "python",
      "output": "The input is passed safely as a query parameter."
    },
    {
      "kicker": "36 · Practical Application",
      "title": "Build a Student Database",
      "body": "We will now combine the concepts in a small application that stores student information in an SQLite database.",
      "bullets": [
        "Import sqlite3.",
        "Connect to school.db.",
        "Create the students table.",
        "Insert student records.",
        "Display all students.",
        "Update a student.",
        "Delete a student.",
        "Close the connection."
      ]
    },
    {
      "kicker": "37 · Common Mistakes",
      "title": "Mistakes to Avoid",
      "body": "Understanding common mistakes helps students build more reliable database applications.",
      "bullets": [
        "Thinking SQL and SQLite are the same thing.",
        "Forgetting that connect() creates a file if it does not exist.",
        "Assuming a relative database path always refers to the script folder.",
        "Forgetting commit() after database changes.",
        "Using unsafe SQL string formatting.",
        "Forgetting to close the connection.",
        "Assuming CREATE TABLE IF NOT EXISTS modifies an existing table.",
        "Forgetting to enable foreign key enforcement.",
        "Deleting real records during practice."
      ]
    },
    {
      "kicker": "38 · Practice",
      "title": "Exercise: Library Database",
      "body": "Create a simple library database using Python and SQLite.",
      "bullets": [
        "Create a database named library.db.",
        "Create a books table with id, title, author, and year.",
        "Insert at least four books.",
        "Display all books.",
        "Search for a book using its ID.",
        "Update the publication year of one book.",
        "Delete one book using its ID.",
        "Display the final records."
      ]
    },
    {
      "kicker": "39 · Review",
      "title": "SQLite Review",
      "body": "Ask students to explain how Python communicates with SQLite and what each database method does.",
      "bullets": [
        "What is SQLite?",
        "What is sqlite3?",
        "What does connect() do?",
        "What is a cursor?",
        "What does execute() do?",
        "What does fetchall() return?",
        "Why do we use commit()?",
        "Why should we close the connection?"
      ]
    },
    {
      "kicker": "40 · Key Takeaway",
      "title": "Remember SQLite",
      "body": "SQLite provides a simple way to store and manage relational data directly from Python.",
      "bullets": [
        "SQLite is a relational database engine.",
        "SQL is the language used to communicate with it.",
        "Python includes the sqlite3 module.",
        "connect() opens or creates a database file.",
        "cursor.execute() runs SQL statements.",
        "commit() saves transaction changes.",
        "Parameterized queries help protect database operations.",
        "close() releases the database connection."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete, repeatable Python program for practicing SQLite in VS Code. It creates a database file named school_demo.db, creates a students table, inserts three sample students, displays all records, searches for one student, updates a student's age, deletes one student, and displays the final records. It resets only the sample students table at startup so the same output can be demonstrated each time. This reset is strictly for classroom practice; never use it with real application data.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect('school_demo.db')\ncursor = connection.cursor()\n\n# 2. Enable foreign key enforcement for this connection\ncursor.execute('PRAGMA foreign_keys = ON')\n\n# 3. Create the students table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    phone TEXT\n)\n''')\n\n# 4. Reset sample records for repeatable classroom practice\ncursor.execute('DELETE FROM students')\nconnection.commit()\n\n# 5. Insert sample students\nstudents = [\n    ('Ahmad', 22, '0700000001'),\n    ('Sara', 21, '0700000002'),\n    ('Mina', 20, '0700000003')\n]\n\ncursor.executemany(\n    'INSERT INTO students (name, age, phone) VALUES (?, ?, ?)',\n    students\n)\nconnection.commit()\n\n# 6. Display all students\nprint('All Students:')\ncursor.execute('SELECT * FROM students ORDER BY id')\nfor student in cursor.fetchall():\n    print(student)\n\n# 7. Search for a student by ID\nprint('\\nSearch Student with ID 2:')\ncursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (2,)\n)\nprint(cursor.fetchone())\n\n# 8. Update Sara's age\ncursor.execute(\n    'UPDATE students SET age = ? WHERE id = ?',\n    (22, 2)\n)\nconnection.commit()\nprint('\\nStudent updated successfully')\n\n# 9. Delete Mina\ncursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (3,)\n)\nconnection.commit()\nprint('Student deleted successfully')\n\n# 10. Display final records\nprint('\\nFinal Students:')\ncursor.execute('SELECT * FROM students ORDER BY id')\nfor student in cursor.fetchall():\n    print(student)\n\n# 11. Close the connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "language": "python",
    "output": "All Students:\n(1, 'Ahmad', 22, '0700000001')\n(2, 'Sara', 21, '0700000002')\n(3, 'Mina', 20, '0700000003')\n\nSearch Student with ID 2:\n(2, 'Sara', 21, '0700000002')\n\nStudent updated successfully\nStudent deleted successfully\n\nFinal Students:\n(1, 'Ahmad', 22, '0700000001')\n(2, 'Sara', 22, '0700000002')\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Confusing SQL with SQLite. SQL is a language, while SQLite is a database engine.",
    "Thinking sqlite3 is a separate database server. It is a Python module that provides access to SQLite.",
    "Assuming connect() only opens existing files. SQLite normally creates a database file when it does not exist.",
    "Assuming a relative database path always points to the Python script directory. It depends on the current working directory.",
    "Forgetting to call connection.commit() after changes.",
    "Using string concatenation or f-strings with untrusted values in SQL statements.",
    "Confusing connection with cursor.",
    "Expecting fetchall() to return one row. It returns a list of remaining rows.",
    "Expecting fetchone() to always return a row. It returns None when no row is available.",
    "Thinking CREATE TABLE IF NOT EXISTS changes the structure of an existing table. It does not.",
    "Forgetting to enable PRAGMA foreign_keys = ON for each SQLite connection when foreign key enforcement is needed.",
    "Assuming the with connection: block automatically closes the connection. It manages transaction behavior, but the connection should still be closed explicitly.",
    "Creating unnecessary indexes on every column. Indexes use storage and can slow down data modifications.",
    "Deleting sample data from a real database while practicing."
  ],
  "exercise": {
    "question": "Build a Library Database using Python and SQLite. Create a database named library.db and a books table with id, title, author, and publication_year. Insert at least four books. Display all books, search for a book by ID, find books published after 2020, sort books by publication year from newest to oldest, update the year of one book, delete one book by ID, and display the final records. Make sure the program uses parameterized queries and saves changes correctly.",
    "hint": "Start with import sqlite3 and connect to library.db. Create a cursor, execute CREATE TABLE IF NOT EXISTS, insert sample data with executemany(), retrieve data with SELECT and fetchall(), and use UPDATE and DELETE with WHERE. Call commit() after changes and close the connection when finished."
  },
  "solution": {
    "explanation": "This complete solution creates a library database and books table, inserts four books, displays records, searches by ID, filters books by year, sorts the results, updates one book, deletes another, and displays the final data. It uses placeholders to safely pass values into SQL statements.",
    "code": "import sqlite3\n\n# Connect to the library database\nconnection = sqlite3.connect('library.db')\ncursor = connection.cursor()\n\n# Create the books table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS books (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL,\n    author TEXT NOT NULL,\n    publication_year INTEGER\n)\n''')\nconnection.commit()\n\n# Insert sample records only if the table is empty\ncursor.execute('SELECT COUNT(*) FROM books')\nbook_count = cursor.fetchone()[0]\n\nif book_count == 0:\n    books = [\n        ('Python Basics', 'John Smith', 2021),\n        ('Database Design', 'Sara Ahmed', 2022),\n        ('Web Development', 'Ali Khan', 2020),\n        ('Advanced Python', 'Mina Noor', 2024)\n    ]\n\n    cursor.executemany(\n        'INSERT INTO books (title, author, publication_year) VALUES (?, ?, ?)',\n        books\n    )\n    connection.commit()\n\n# Display all books\nprint('All Books:')\ncursor.execute('SELECT * FROM books ORDER BY id')\nfor book in cursor.fetchall():\n    print(book)\n\n# Search for a book by ID\nprint('\\nSearch Book with ID 2:')\ncursor.execute(\n    'SELECT * FROM books WHERE id = ?',\n    (2,)\n)\nprint(cursor.fetchone())\n\n# Find books published after 2020\nprint('\\nBooks Published After 2020:')\ncursor.execute(\n    'SELECT title, publication_year FROM books WHERE publication_year > ?',\n    (2020,)\n)\nfor book in cursor.fetchall():\n    print(book)\n\n# Sort books from newest to oldest\nprint('\\nBooks Sorted by Year:')\ncursor.execute(\n    'SELECT title, publication_year FROM books ORDER BY publication_year DESC'\n)\nfor book in cursor.fetchall():\n    print(book)\n\n# Update the publication year of book ID 1\ncursor.execute(\n    'UPDATE books SET publication_year = ? WHERE id = ?',\n    (2023, 1)\n)\nconnection.commit()\nprint('\\nBook updated successfully')\n\n# Delete book ID 3\ncursor.execute(\n    'DELETE FROM books WHERE id = ?',\n    (3,)\n)\nconnection.commit()\nprint('Book deleted successfully')\n\n# Display final records\nprint('\\nFinal Books:')\ncursor.execute('SELECT * FROM books ORDER BY id')\nfor book in cursor.fetchall():\n    print(book)\n\n# Close the database connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "output": "All Books:\n(1, 'Python Basics', 'John Smith', 2021)\n(2, 'Database Design', 'Sara Ahmed', 2022)\n(3, 'Web Development', 'Ali Khan', 2020)\n(4, 'Advanced Python', 'Mina Noor', 2024)\n\nSearch Book with ID 2:\n(2, 'Database Design', 'Sara Ahmed', 2022)\n\nBooks Published After 2020:\n('Python Basics', 2021)\n('Database Design', 2022)\n('Advanced Python', 2024)\n\nBooks Sorted by Year:\n('Advanced Python', 2024)\n('Database Design', 2022)\n('Python Basics', 2021)\n('Web Development', 2020)\n\nBook updated successfully\nBook deleted successfully\n\nFinal Books:\n(1, 'Python Basics', 'John Smith', 2023)\n(2, 'Database Design', 'Sara Ahmed', 2022)\n(4, 'Advanced Python', 'Mina Noor', 2024)\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is SQLite?",
      "options": [
        "A programming language",
        "A lightweight relational database engine",
        "A Python web framework",
        "An operating system"
      ],
      "answer": 1,
      "explanation": "SQLite is a lightweight relational database engine."
    },
    {
      "question": "What is SQL?",
      "options": [
        "A database file",
        "A programming editor",
        "A language used to communicate with relational databases",
        "A Python module"
      ],
      "answer": 2,
      "explanation": "SQL stands for Structured Query Language."
    },
    {
      "question": "Which Python module is used to work with SQLite?",
      "options": [
        "sqlite3",
        "django",
        "random",
        "turtle"
      ],
      "answer": 0,
      "explanation": "Python provides sqlite3 as part of its standard library."
    },
    {
      "question": "Does SQLite require a separate database server?",
      "options": [
        "Yes, always",
        "No, it is serverless",
        "Only on Windows",
        "Only when using Python"
      ],
      "answer": 1,
      "explanation": "SQLite is serverless and does not require a separate database server process."
    },
    {
      "question": "What does sqlite3.connect('school.db') do?",
      "options": [
        "Creates a Python class",
        "Opens or creates an SQLite database file",
        "Deletes the database",
        "Creates a table automatically"
      ],
      "answer": 1,
      "explanation": "connect() opens the database file or creates it if it does not exist."
    },
    {
      "question": "What is the purpose of a cursor?",
      "options": [
        "To style a website",
        "To execute SQL statements and retrieve results",
        "To create Python variables",
        "To close the computer"
      ],
      "answer": 1,
      "explanation": "A cursor executes SQL statements and retrieves query results."
    },
    {
      "question": "Which method executes an SQL statement?",
      "options": [
        "print()",
        "append()",
        "execute()",
        "input()"
      ],
      "answer": 2,
      "explanation": "cursor.execute() executes an SQL statement."
    },
    {
      "question": "What does fetchall() return?",
      "options": [
        "All remaining matching rows as a list",
        "Only the database filename",
        "A new database",
        "A cursor object"
      ],
      "answer": 0,
      "explanation": "fetchall() returns all remaining matching rows."
    },
    {
      "question": "What is the purpose of commit()?",
      "options": [
        "To close Python",
        "To save transaction changes",
        "To create a table",
        "To retrieve records"
      ],
      "answer": 1,
      "explanation": "commit() saves changes made in the current transaction."
    },
    {
      "question": "Which statement is correct about SQLite database files?",
      "options": [
        "They must always use .db",
        "They can use .db, .sqlite, or .sqlite3 extensions",
        "They cannot be copied",
        "They only work on Linux"
      ],
      "answer": 1,
      "explanation": "These are common file extensions, but SQLite does not require one specific extension."
    },
    {
      "question": "What does CREATE TABLE IF NOT EXISTS do?",
      "options": [
        "Always deletes the old table",
        "Creates a table only if it does not already exist",
        "Updates every existing column",
        "Deletes all table records"
      ],
      "answer": 1,
      "explanation": "It avoids an error when the table already exists, but it does not modify the existing table."
    },
    {
      "question": "How do we enable foreign key enforcement in SQLite?",
      "options": [
        "PRAGMA foreign_keys = ON",
        "SELECT foreign_keys",
        "CREATE FOREIGN KEY",
        "ENABLE TABLE"
      ],
      "answer": 0,
      "explanation": "PRAGMA foreign_keys = ON enables enforcement for the current connection."
    },
    {
      "question": "Does the with connection: statement automatically close the SQLite connection?",
      "options": [
        "Yes, always",
        "No, it manages transaction behavior, not automatic connection closing",
        "It deletes the database",
        "It creates a cursor only"
      ],
      "answer": 1,
      "explanation": "The connection context manager handles commit or rollback behavior; close the connection separately."
    },
    {
      "question": "Which SQLite declaration is commonly used for a whole-number ID?",
      "options": [
        "TEXT PRIMARY KEY",
        "INTEGER PRIMARY KEY",
        "BLOB PRIMARY KEY",
        "REAL PRIMARY KEY"
      ],
      "answer": 1,
      "explanation": "INTEGER PRIMARY KEY is commonly used for an automatically generated row identifier in SQLite."
    },
    {
      "question": "Why are parameterized queries important?",
      "options": [
        "They make all queries faster",
        "They help safely pass values and prevent SQL injection",
        "They automatically create tables",
        "They remove the need for SQL"
      ],
      "answer": 1,
      "explanation": "Parameterized queries separate values from SQL instructions and help protect against SQL injection."
    }
  ],
  "takeaways": [
    "SQLite is a lightweight relational database engine.",
    "SQL is a language, while SQLite is a database engine.",
    "Python provides the sqlite3 module in its standard library.",
    "SQLite normally stores a database in a single file.",
    "SQLite does not require a separate database server.",
    "connect() opens or creates a database file.",
    "cursor() creates a cursor for executing SQL statements.",
    "execute() runs an SQL statement.",
    "fetchall() retrieves all remaining matching rows.",
    "fetchone() retrieves the next matching row or None.",
    "commit() saves transaction changes.",
    "rollback() cancels uncommitted transaction changes.",
    "close() closes the database connection.",
    "Use parameterized queries instead of inserting user input into SQL strings.",
    "Enable foreign key enforcement when using SQLite foreign keys.",
    "SQLite is useful for learning, desktop applications, mobile applications, and local data storage."
  ],
  "teacherNotes": "Teaching plan (75-90 minutes): Start by asking students what they understand by a database and SQL. Explain that SQL is a language, while SQLite is a database engine. Compare SQLite with MySQL and PostgreSQL, focusing on the fact that SQLite is file-based and serverless. Show the students a database file and explain that connecting to a new filename creates it automatically. Then introduce the sqlite3 module, connect(), cursor(), execute(), fetchall(), fetchone(), commit(), rollback(), and close(). Create the students table live in VS Code. Insert a few records and display them. Demonstrate UPDATE and DELETE with WHERE conditions. Explain primary keys and foreign keys briefly, including that SQLite foreign key enforcement must be enabled for each connection. Introduce indexes and transactions at a conceptual level without going too deeply into optimization. Run the complete school_demo.py example and ask students to predict the output before running it. Finish with the Library Database exercise. Important: SQLite is not simply a file format; it is a database engine that reads and writes its database file. The file extension is a naming convention. The relative path used by connect() is based on the current working directory, not necessarily the script's directory. The connection context manager does not close the connection automatically. The classroom example resets only its sample table; do not use reset operations on real business databases.",
  "teachingTime": "75-90 minutes"
};