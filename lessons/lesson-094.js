window.lessonData = window.lessonData || {};
window.lessonData[94] = {
  "id": 94,
  "title": "Relationships",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "In a database, information is usually divided into multiple tables. However, these tables often need to work together. For example, a school has students, courses, and registrations. Database relationships explain how records in different tables are connected.",
  "definition": "A database relationship is a logical connection between records in two or more tables. Relationships are commonly implemented using primary keys and foreign keys.",
  "whyItMatters": "Relationships help organize information, reduce unnecessary data duplication, maintain data consistency, and make it possible to retrieve related information from multiple tables. They are essential for building real applications such as school systems, shops, banking systems, and employee management systems.",
  "objectives": [
    "Understand what database relationships are.",
    "Understand why databases use multiple related tables.",
    "Identify parent and child tables.",
    "Understand one-to-one relationships.",
    "Understand one-to-many relationships.",
    "Understand many-to-many relationships.",
    "Understand how primary keys and foreign keys create relationships.",
    "Create a junction table for many-to-many relationships.",
    "Understand optional and mandatory relationships.",
    "Use SQL JOIN to retrieve related information.",
    "Build database relationships using Python and SQLite."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Are Database Relationships?",
      "body": "Imagine a school database. It stores students, teachers, courses, and registrations. These tables are separate, but their information is connected. Database relationships describe how records in these tables are related.",
      "bullets": [
        "Students are stored in a students table.",
        "Courses are stored in a courses table.",
        "Registrations connect students to courses.",
        "Relationships help tables work together."
      ]
    },
    {
      "kicker": "Real-Life Example",
      "title": "A School Database",
      "body": "A student can register for different courses. A course can also have many students. We need a database structure that represents these connections correctly.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\ncourses\nid | title\n---|--------\n1  | Python\n2  | SQL",
      "language": "text",
      "output": "Students and courses are stored in separate tables.\nTheir registrations connect them."
    },
    {
      "kicker": "Why Relationships?",
      "title": "Why Not Store Everything in One Table?",
      "body": "We could place student names, course names, and other information in one large table. But this would repeat information and make updates difficult.",
      "bullets": [
        "Student information may be repeated many times.",
        "Changing a student's name would require multiple updates.",
        "Repeated information can become inconsistent.",
        "Separate related tables make data easier to manage."
      ]
    },
    {
      "kicker": "Example",
      "title": "The Problem with Repeated Data",
      "body": "Look at this table. Ahmad's name and other student information are repeated for every course.",
      "code": "student_name | student_phone | course\n-------------|---------------|--------\nAhmad        | 0700000001    | Python\nAhmad        | 0700000001    | SQL\nAhmad        | 0700000001    | Django",
      "language": "text",
      "output": "The same student information is repeated three times."
    },
    {
      "kicker": "Better Design",
      "title": "Separate Tables and Connect Them",
      "body": "A better design stores each type of information in its own table. We connect the tables using keys.",
      "bullets": [
        "students stores student information.",
        "courses stores course information.",
        "registrations stores the connections.",
        "Primary keys identify records.",
        "Foreign keys connect related records."
      ]
    },
    {
      "kicker": "Key Concepts",
      "title": "Primary Key and Foreign Key Review",
      "body": "Before learning relationship types, remember the two important keys.",
      "bullets": [
        "Primary Key uniquely identifies a record in its table.",
        "Foreign Key references a key in another table.",
        "Primary keys must be unique and NOT NULL.",
        "Foreign key values may repeat when the relationship allows it."
      ]
    },
    {
      "kicker": "Relationship Types",
      "title": "Three Main Types of Relationships",
      "body": "Relational databases commonly use three basic relationship types. Each type describes how many records in one table can be associated with records in another table.",
      "bullets": [
        "One-to-One (1:1)",
        "One-to-Many (1:N)",
        "Many-to-Many (M:N)"
      ]
    },
    {
      "kicker": "Type 1",
      "title": "What Is One-to-One?",
      "body": "In a one-to-one relationship, one record in the first table is associated with at most one record in the second table, and vice versa.",
      "bullets": [
        "One person has one profile record.",
        "One profile record belongs to one person.",
        "The relationship is one-to-one.",
        "A UNIQUE foreign key is commonly used to enforce this pattern."
      ]
    },
    {
      "kicker": "One-to-One Example",
      "title": "Users and User Profiles",
      "body": "Imagine a system where every user can have one profile. Each profile belongs to one user.",
      "code": "users\nid | username\n---|---------\n1  | ahmad\n2  | sara\n\nprofiles\nid | user_id | city\n---|---------|------\n1  | 1       | Kabul\n2  | 2       | Herat",
      "language": "text",
      "output": "User 1 has profile 1.\nUser 2 has profile 2."
    },
    {
      "kicker": "One-to-One SQL",
      "title": "Create a One-to-One Relationship",
      "body": "The user_id column in profiles is a foreign key and UNIQUE. UNIQUE prevents two profiles from referencing the same user.",
      "code": "CREATE TABLE users (\n    id INTEGER PRIMARY KEY,\n    username TEXT NOT NULL\n);\n\nCREATE TABLE profiles (\n    id INTEGER PRIMARY KEY,\n    user_id INTEGER UNIQUE NOT NULL,\n    city TEXT,\n    FOREIGN KEY (user_id) REFERENCES users(id)\n);",
      "language": "sql",
      "output": "Each profile must refer to an existing user.\nA user can have at most one profile."
    },
    {
      "kicker": "Important",
      "title": "Does UNIQUE Make One-to-One?",
      "body": "A UNIQUE foreign key prevents multiple child records from referring to the same parent. If the foreign key is also NOT NULL, every child record must have a parent. However, it does not automatically require every parent to have a child record.",
      "bullets": [
        "UNIQUE prevents repeated user_id values.",
        "NOT NULL requires a user_id for every profile.",
        "A user may still have no profile.",
        "The relationship's required direction matters."
      ]
    },
    {
      "kicker": "Type 2",
      "title": "What Is One-to-Many?",
      "body": "In a one-to-many relationship, one record in the parent table can be related to many records in the child table. Each child record usually refers to one parent.",
      "bullets": [
        "One customer can have many orders.",
        "One department can have many employees.",
        "One category can contain many products.",
        "A foreign key is stored in the child table."
      ]
    },
    {
      "kicker": "One-to-Many Example",
      "title": "Customers and Orders",
      "body": "A customer can place several orders. Each order belongs to one customer.",
      "code": "customers\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\norders\nid | customer_id | total\n---|-------------|------\n1  | 1           | 3000\n2  | 1           | 1500\n3  | 2           | 5000",
      "language": "text",
      "output": "Ahmad has two orders.\nSara has one order."
    },
    {
      "kicker": "One-to-Many SQL",
      "title": "Create a One-to-Many Relationship",
      "body": "The orders table contains customer_id. This foreign key references customers.id.",
      "code": "CREATE TABLE customers (\n    id INTEGER PRIMARY KEY,\n    name TEXT NOT NULL\n);\n\nCREATE TABLE orders (\n    id INTEGER PRIMARY KEY,\n    customer_id INTEGER NOT NULL,\n    total REAL,\n    FOREIGN KEY (customer_id) REFERENCES customers(id)\n);",
      "language": "sql",
      "output": "One customer can have multiple orders."
    },
    {
      "kicker": "Type 3",
      "title": "What Is Many-to-Many?",
      "body": "In a many-to-many relationship, many records in the first table can be related to many records in the second table.",
      "bullets": [
        "One student can join many courses.",
        "One course can have many students.",
        "Both sides can have multiple related records.",
        "A junction table is used to connect them."
      ]
    },
    {
      "kicker": "Many-to-Many Example",
      "title": "Students and Courses",
      "body": "Ahmad joins Python and SQL. Sara joins Python and Django. A course can also have many students.",
      "code": "students\nid | name\n---|------\n1  | Ahmad\n2  | Sara\n\ncourses\nid | title\n---|--------\n1  | Python\n2  | SQL\n3  | Django",
      "language": "text",
      "output": "Ahmad joins Python and SQL.\nSara joins Python and Django."
    },
    {
      "kicker": "Junction Table",
      "title": "What Is a Junction Table?",
      "body": "A junction table, also called a bridge or linking table, connects two tables in a many-to-many relationship. It contains foreign keys referencing both tables.",
      "bullets": [
        "It connects students and courses.",
        "It contains student_id.",
        "It contains course_id.",
        "Each row represents one student-course relationship."
      ]
    },
    {
      "kicker": "Many-to-Many Example",
      "title": "The Enrollments Table",
      "body": "The enrollments table connects students to courses. Each row represents one enrollment.",
      "code": "enrollments\nid | student_id | course_id\n---|------------|----------\n1  | 1          | 1\n2  | 1          | 2\n3  | 2          | 1\n4  | 2          | 3",
      "language": "text",
      "output": "Student 1 joins courses 1 and 2.\nStudent 2 joins courses 1 and 3."
    },
    {
      "kicker": "Many-to-Many SQL",
      "title": "Create the Junction Table",
      "body": "The enrollments table uses two foreign keys. Together, student_id and course_id can form a composite primary key to prevent the same student from enrolling in the same course twice.",
      "code": "CREATE TABLE enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    enrollment_date TEXT,\n    PRIMARY KEY (student_id, course_id),\n    FOREIGN KEY (student_id) REFERENCES students(id),\n    FOREIGN KEY (course_id) REFERENCES courses(id)\n);",
      "language": "sql",
      "output": "The two foreign keys connect students and courses.\nThe composite primary key prevents duplicate student-course pairs."
    },
    {
      "kicker": "Relationship Diagram",
      "title": "Understand Many-to-Many",
      "body": "The relationship is not created by placing a direct foreign key in only one of the two main tables. The junction table connects both sides.",
      "code": "STUDENTS\n   |\n   | 1\n   |\n   | Many\nENROLLMENTS\n   | Many\n   |\n   | 1\n   |\nCOURSES",
      "language": "text",
      "output": "Students 1-to-many Enrollments.\nCourses 1-to-many Enrollments.\nTogether, Students and Courses form many-to-many."
    },
    {
      "kicker": "Comparison",
      "title": "Compare the Three Relationships",
      "body": "Each relationship type represents a different way to connect records.",
      "bullets": [
        "One-to-One: One user has at most one profile.",
        "One-to-Many: One customer can have many orders.",
        "Many-to-Many: Many students can join many courses.",
        "One-to-One often uses a UNIQUE foreign key.",
        "One-to-Many uses a foreign key in the child table.",
        "Many-to-Many uses a junction table."
      ]
    },
    {
      "kicker": "Optional Relationships",
      "title": "Mandatory and Optional Relationships",
      "body": "A relationship may be mandatory or optional. NOT NULL means a child record must have a value in the foreign key column. Allowing NULL can make the relationship optional for that child record.",
      "bullets": [
        "NOT NULL: The foreign key must have a value.",
        "NULL allowed: The foreign key can be empty.",
        "Foreign key enforcement checks non-NULL references.",
        "Business rules determine whether a relationship is required."
      ]
    },
    {
      "kicker": "SQL JOIN",
      "title": "What Is JOIN?",
      "body": "JOIN combines related records from multiple tables. It uses a relationship condition to match rows.",
      "code": "SELECT customers.name, orders.total\nFROM customers\nJOIN orders\nON customers.id = orders.customer_id;",
      "language": "sql",
      "output": "name  | total\n------|------\nAhmad | 3000\nAhmad | 1500\nSara  | 5000"
    },
    {
      "kicker": "JOIN Types",
      "title": "INNER JOIN",
      "body": "INNER JOIN returns only records that have matching values in both tables.",
      "code": "SELECT customers.name, orders.total\nFROM customers\nINNER JOIN orders\nON customers.id = orders.customer_id;",
      "language": "sql",
      "output": "Only customers with matching orders are returned."
    },
    {
      "kicker": "JOIN Types",
      "title": "LEFT JOIN",
      "body": "LEFT JOIN returns all records from the left table, including those without a matching record in the right table. The missing right-side values appear as NULL.",
      "code": "SELECT customers.name, orders.total\nFROM customers\nLEFT JOIN orders\nON customers.id = orders.customer_id;",
      "language": "sql",
      "output": "Customers without orders also appear.\nTheir orders.total value is NULL."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Build a School Database",
      "body": "Now we will create a practical many-to-many relationship using Python and SQLite. We will connect students and courses through enrollments.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('relationships_demo.db')\nconnection.execute('PRAGMA foreign_keys = ON')\ncursor = connection.cursor()\n\nprint('Database connected')",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create the Students Table",
      "body": "The students table stores student information. Its id column is the primary key.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')",
      "language": "python",
      "output": "Students table created."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create the Courses Table",
      "body": "The courses table stores course information. Its id column is also a primary key.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS courses (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL\n)\n''')",
      "language": "python",
      "output": "Courses table created."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Create the Enrollments Table",
      "body": "This is the junction table. It connects students and courses through two foreign keys.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    PRIMARY KEY (student_id, course_id),\n    FOREIGN KEY (student_id) REFERENCES students(id),\n    FOREIGN KEY (course_id) REFERENCES courses(id)\n)\n''')\n\nconnection.commit()",
      "language": "python",
      "output": "Enrollments table created."
    },
    {
      "kicker": "Python and SQLite",
      "title": "Insert Students and Courses",
      "body": "Insert the records in the parent tables before inserting their relationships into the junction table.",
      "code": "cursor.executemany(\n    'INSERT INTO students (name) VALUES (?)',\n    [('Ahmad',), ('Sara',)]\n)\n\ncursor.executemany(\n    'INSERT INTO courses (title) VALUES (?)',\n    [('Python',), ('SQL',), ('Django',)]\n)\n\nconnection.commit()\nprint('Students and courses inserted')",
      "language": "python",
      "output": "Students and courses inserted"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Insert Student-Course Relationships",
      "body": "Now insert the connections. Ahmad joins Python and SQL. Sara joins Python and Django.",
      "code": "enrollments = [\n    (1, 1),\n    (1, 2),\n    (2, 1),\n    (2, 3)\n]\n\ncursor.executemany(\n    'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',\n    enrollments\n)\n\nconnection.commit()\nprint('Enrollments inserted')",
      "language": "python",
      "output": "Enrollments inserted"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Display All Enrollments",
      "body": "We can inspect the junction table to see the student IDs and course IDs.",
      "code": "cursor.execute('SELECT * FROM enrollments')\n\nfor enrollment in cursor.fetchall():\n    print(enrollment)",
      "language": "python",
      "output": "(1, 1)\n(1, 2)\n(2, 1)\n(2, 3)"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Display Names with JOIN",
      "body": "The JOIN query combines three tables to display each student's name with the course they joined.",
      "code": "cursor.execute('''\nSELECT students.name, courses.title\nFROM enrollments\nJOIN students ON enrollments.student_id = students.id\nJOIN courses ON enrollments.course_id = courses.id\nORDER BY students.id, courses.id\n''')\n\nfor row in cursor.fetchall():\n    print(row)",
      "language": "python",
      "output": "('Ahmad', 'Python')\n('Ahmad', 'SQL')\n('Sara', 'Python')\n('Sara', 'Django')"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Prevent Duplicate Enrollments",
      "body": "The composite primary key prevents a student from being registered in the same course twice.",
      "code": "try:\n    cursor.execute(\n        'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',\n        (1, 1)\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Database error:', error)\n    connection.rollback()",
      "language": "python",
      "output": "Database error: UNIQUE constraint failed: enrollments.student_id, enrollments.course_id"
    },
    {
      "kicker": "Python and SQLite",
      "title": "Close the Database Connection",
      "body": "After completing database operations, close the connection.",
      "code": "connection.close()\nprint('Database connection closed')",
      "language": "python",
      "output": "Database connection closed"
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Putting Everything in One Table",
      "body": "Storing all information in one large table can cause repeated data and update problems.",
      "bullets": [
        "Separate different types of information.",
        "Use keys to connect related tables.",
        "Avoid unnecessary repeated data.",
        "Use JOIN when you need combined information."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Confusing Relationship Types",
      "body": "Remember the difference between one-to-one, one-to-many, and many-to-many.",
      "bullets": [
        "One user and one profile: One-to-One.",
        "One customer and many orders: One-to-Many.",
        "Many students and many courses: Many-to-Many."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Forgetting the Junction Table",
      "body": "A many-to-many relationship needs a junction table in a typical relational database design.",
      "bullets": [
        "Do not store a list of course IDs in one student column.",
        "Do not create repeated student columns for courses.",
        "Create a separate junction table.",
        "Use foreign keys to connect both parent tables."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 4: Missing a UNIQUE Constraint",
      "body": "For a one-to-one relationship, a foreign key normally needs a UNIQUE constraint to prevent multiple child records from referencing the same parent.",
      "bullets": [
        "A foreign key alone does not enforce one-to-one.",
        "UNIQUE prevents repeated references.",
        "NOT NULL can require every child to have a parent.",
        "A parent may still have no child record."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 5: Incorrect JOIN Condition",
      "body": "A JOIN must compare the correct related columns. Joining unrelated columns can produce incorrect results.",
      "code": "JOIN orders\nON customers.id = orders.customer_id",
      "language": "sql",
      "output": "Match the customer's primary key with the order's foreign key."
    },
    {
      "kicker": "Practice",
      "title": "Exercise 1: One-to-One",
      "body": "Create users and profiles tables. Each user can have at most one profile.",
      "bullets": [
        "users: id, username.",
        "profiles: id, user_id, city.",
        "Make user_id a foreign key.",
        "Make user_id UNIQUE and NOT NULL."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 2: One-to-Many",
      "body": "Create categories and products tables. One category can contain many products.",
      "bullets": [
        "categories: id, name.",
        "products: id, name, category_id.",
        "Make category_id a foreign key.",
        "Insert two categories and four products."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 3: Many-to-Many",
      "body": "Create students, courses, and enrollments tables. One student can join many courses, and each course can have many students.",
      "bullets": [
        "Create students and courses first.",
        "Create enrollments as a junction table.",
        "Use two foreign keys.",
        "Use a composite primary key.",
        "Insert several student-course relationships."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise 4: Use JOIN",
      "body": "Display student names with their course titles using SQL JOIN.",
      "bullets": [
        "Start from the enrollments table.",
        "Join students using student_id.",
        "Join courses using course_id.",
        "Display student name and course title."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "Database relationships connect records in different tables and help organize information correctly.",
      "bullets": [
        "Relationships connect related records.",
        "Primary keys identify records.",
        "Foreign keys connect records across tables.",
        "One-to-One connects one record to at most one record on the other side.",
        "One-to-Many connects one parent to many child records.",
        "Many-to-Many connects multiple records on both sides.",
        "A junction table implements many-to-many relationships.",
        "UNIQUE helps enforce one-to-one relationships.",
        "JOIN retrieves related information from multiple tables.",
        "Good relationships reduce unnecessary duplication and improve data consistency."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "Database relationships explain how records in different tables are connected.",
      "bullets": [
        "1:1 = One-to-One.",
        "1:N = One-to-Many.",
        "M:N = Many-to-Many.",
        "Foreign Keys = Connections between tables.",
        "Junction Table = Connects many-to-many relationships."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete, independent Python example of a many-to-many relationship. It creates students, courses, and enrollments tables. The enrollments table connects students and courses through two foreign keys and uses a composite primary key to prevent duplicate enrollments. The program inserts sample records, displays the relationships using JOIN, and tests an invalid student ID and a duplicate enrollment. It clears existing sample records first so the program can be run repeatedly. This reset is only for classroom demonstration.",
    "code": "import sqlite3\n\n# 1. Connect to the database\nconnection = sqlite3.connect('school_relationships.db')\nconnection.execute('PRAGMA foreign_keys = ON')\ncursor = connection.cursor()\n\n# 2. Create the students table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')\n\n# 3. Create the courses table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS courses (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL\n)\n''')\n\n# 4. Create the junction table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    PRIMARY KEY (student_id, course_id),\n    FOREIGN KEY (student_id) REFERENCES students(id),\n    FOREIGN KEY (course_id) REFERENCES courses(id)\n)\n''')\n\n# 5. Clear old records for a repeatable classroom example\ncursor.execute('DELETE FROM enrollments')\ncursor.execute('DELETE FROM students')\ncursor.execute('DELETE FROM courses')\nconnection.commit()\n\n# 6. Insert students\nstudents = [('Ahmad',), ('Sara',), ('Ali',)]\ncursor.executemany(\n    'INSERT INTO students (name) VALUES (?)',\n    students\n)\n\n# 7. Insert courses\ncourses = [('Python',), ('SQL',), ('Django',)]\ncursor.executemany(\n    'INSERT INTO courses (title) VALUES (?)',\n    courses\n)\nconnection.commit()\n\n# 8. Insert relationships\n# Ahmad: Python and SQL\n# Sara: Python and Django\n# Ali: SQL\nregistrations = [\n    (1, 1),\n    (1, 2),\n    (2, 1),\n    (2, 3),\n    (3, 2)\n]\n\ncursor.executemany(\n    'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',\n    registrations\n)\nconnection.commit()\n\n# 9. Display all students\nprint('Students:')\ncursor.execute('SELECT * FROM students')\nfor row in cursor.fetchall():\n    print(row)\n\n# 10. Display all courses\nprint('\\nCourses:')\ncursor.execute('SELECT * FROM courses')\nfor row in cursor.fetchall():\n    print(row)\n\n# 11. Display student names and course titles\nprint('\\nStudent Enrollments:')\ncursor.execute('''\nSELECT students.name, courses.title\nFROM enrollments\nJOIN students ON enrollments.student_id = students.id\nJOIN courses ON enrollments.course_id = courses.id\nORDER BY students.id, courses.id\n''')\n\nfor row in cursor.fetchall():\n    print(row)\n\n# 12. Test a duplicate enrollment\nprint('\\nTesting Duplicate Enrollment:')\ntry:\n    cursor.execute(\n        'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',\n        (1, 1)\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Error:', error)\n    connection.rollback()\n\n# 13. Test an invalid student reference\nprint('\\nTesting Invalid Student Reference:')\ntry:\n    cursor.execute(\n        'INSERT INTO enrollments (student_id, course_id) VALUES (?, ?)',\n        (99, 1)\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Error:', error)\n    connection.rollback()\n\n# 14. Close the connection\nconnection.close()\nprint('\\nDatabase connection closed')",
    "language": "python",
    "output": "Students:\n(1, 'Ahmad')\n(2, 'Sara')\n(3, 'Ali')\n\nCourses:\n(1, 'Python')\n(2, 'SQL')\n(3, 'Django')\n\nStudent Enrollments:\n('Ahmad', 'Python')\n('Ahmad', 'SQL')\n('Sara', 'Python')\n('Sara', 'Django')\n('Ali', 'SQL')\n\nTesting Duplicate Enrollment:\nError: UNIQUE constraint failed: enrollments.student_id, enrollments.course_id\n\nTesting Invalid Student Reference:\nError: FOREIGN KEY constraint failed\n\nDatabase connection closed"
  },
  "commonMistakes": [
    "Storing all information in one large table without considering duplication.",
    "Confusing one-to-one, one-to-many, and many-to-many relationships.",
    "Assuming a foreign key is automatically unique.",
    "Trying to create a many-to-many relationship without a junction table.",
    "Forgetting that a junction table usually contains foreign keys to both parent tables.",
    "Forgetting to enable foreign key enforcement in SQLite.",
    "Using an incorrect JOIN condition.",
    "Assuming UNIQUE on a child foreign key guarantees every parent has a child.",
    "Using NULL in a foreign key column that is declared NOT NULL.",
    "Using a composite primary key without understanding which combination must be unique."
  ],
  "exercise": {
    "question": "Build a small online learning database. Create three tables: students, courses, and enrollments. Students must have id and name. Courses must have id and title. Enrollments must have student_id, course_id, and enrollment_date. Use primary keys for students and courses, foreign keys in enrollments, and a composite primary key using student_id and course_id. Insert three students and three courses. Create at least five enrollments. Use JOIN to display each student's name and the course title. Then try to insert the same student-course combination twice and explain why the database rejects it.",
    "hint": "Create students and courses first. Then create enrollments with two foreign keys. Use PRIMARY KEY (student_id, course_id) to prevent duplicate combinations. Enable PRAGMA foreign_keys = ON before inserting records."
  },
  "solution": {
    "explanation": "This solution creates an online learning database with a many-to-many relationship between students and courses. The enrollments table acts as the junction table. Its composite primary key prevents duplicate student-course combinations, while its foreign keys prevent references to nonexistent students or courses.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect('online_learning.db')\nconnection.execute('PRAGMA foreign_keys = ON')\ncursor = connection.cursor()\n\n# Create students\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL\n)\n''')\n\n# Create courses\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS courses (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    title TEXT NOT NULL\n)\n''')\n\n# Create junction table\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS enrollments (\n    student_id INTEGER,\n    course_id INTEGER,\n    enrollment_date TEXT,\n    PRIMARY KEY (student_id, course_id),\n    FOREIGN KEY (student_id) REFERENCES students(id),\n    FOREIGN KEY (course_id) REFERENCES courses(id)\n)\n''')\n\n# Reset sample data for this classroom example\ncursor.execute('DELETE FROM enrollments')\ncursor.execute('DELETE FROM students')\ncursor.execute('DELETE FROM courses')\nconnection.commit()\n\n# Insert students\ncursor.executemany(\n    'INSERT INTO students (name) VALUES (?)',\n    [('Ahmad',), ('Sara',), ('Ali',)]\n)\n\n# Insert courses\ncursor.executemany(\n    'INSERT INTO courses (title) VALUES (?)',\n    [('Python',), ('SQL',), ('Django',)]\n)\nconnection.commit()\n\n# Insert enrollments\nenrollments = [\n    (1, 1, '2026-12-01'),\n    (1, 2, '2026-12-02'),\n    (2, 1, '2026-12-03'),\n    (2, 3, '2026-12-04'),\n    (3, 2, '2026-12-05')\n]\n\ncursor.executemany(\n    '''\n    INSERT INTO enrollments (student_id, course_id, enrollment_date)\n    VALUES (?, ?, ?)\n    ''',\n    enrollments\n)\nconnection.commit()\n\n# Display student names and course titles\nprint('Student Courses:')\ncursor.execute('''\nSELECT students.name, courses.title, enrollments.enrollment_date\nFROM enrollments\nJOIN students ON enrollments.student_id = students.id\nJOIN courses ON enrollments.course_id = courses.id\nORDER BY students.id, courses.id\n''')\n\nfor row in cursor.fetchall():\n    print(row)\n\n# Try to add a duplicate enrollment\nprint('\\nTesting Duplicate Enrollment:')\ntry:\n    cursor.execute(\n        '''\n        INSERT INTO enrollments (student_id, course_id, enrollment_date)\n        VALUES (?, ?, ?)\n        ''',\n        (1, 1, '2026-12-06')\n    )\n    connection.commit()\nexcept sqlite3.IntegrityError as error:\n    print('Error:', error)\n    connection.rollback()\n\nconnection.close()\nprint('\\nDatabase connection closed')",
    "output": "Student Courses:\n('Ahmad', 'Python', '2026-12-01')\n('Ahmad', 'SQL', '2026-12-02')\n('Sara', 'Python', '2026-12-03')\n('Sara', 'Django', '2026-12-04')\n('Ali', 'SQL', '2026-12-05')\n\nTesting Duplicate Enrollment:\nError: UNIQUE constraint failed: enrollments.student_id, enrollments.course_id\n\nDatabase connection closed"
  },
  "quiz": [
    {
      "question": "What is a database relationship?",
      "options": [
        "A connection between related records in tables",
        "A Python loop",
        "A database file name",
        "A way to delete a table"
      ],
      "answer": 0,
      "explanation": "Relationships describe how records in different tables are connected."
    },
    {
      "question": "Which key is commonly used to connect related tables?",
      "options": [
        "Only a text column",
        "Foreign Key",
        "Only a date column",
        "Python variable"
      ],
      "answer": 1,
      "explanation": "A foreign key references a key in another table."
    },
    {
      "question": "Which is an example of a one-to-one relationship?",
      "options": [
        "One customer and many orders",
        "Many students and many courses",
        "One user and at most one profile",
        "One category and many products"
      ],
      "answer": 2,
      "explanation": "A user and a profile can be modeled as one-to-one when each user has at most one profile and each profile belongs to one user."
    },
    {
      "question": "Which is an example of a one-to-many relationship?",
      "options": [
        "One customer can have many orders",
        "One user has one profile",
        "Many students join many courses",
        "One order has one order number"
      ],
      "answer": 0,
      "explanation": "One customer can be related to many order records."
    },
    {
      "question": "Which is an example of a many-to-many relationship?",
      "options": [
        "One user and one profile",
        "One customer and many orders",
        "Many students and many courses",
        "One department and one building"
      ],
      "answer": 2,
      "explanation": "Many students can join many courses."
    },
    {
      "question": "What is a junction table?",
      "options": [
        "A table used to connect two tables in a many-to-many relationship",
        "A table that stores only passwords",
        "A table without columns",
        "A database backup file"
      ],
      "answer": 0,
      "explanation": "A junction table stores the foreign keys that connect the two sides."
    },
    {
      "question": "What does UNIQUE do to a one-to-one foreign key?",
      "options": [
        "Allows unlimited repeated references",
        "Prevents multiple child records from referencing the same parent",
        "Deletes the parent table",
        "Automatically creates every parent record"
      ],
      "answer": 1,
      "explanation": "UNIQUE prevents the foreign key value from repeating."
    },
    {
      "question": "Which relationship commonly uses a foreign key in the child table?",
      "options": [
        "One-to-Many",
        "No relationship",
        "Only many-to-many without a junction table",
        "None of them"
      ],
      "answer": 0,
      "explanation": "In one-to-many, the child table stores the foreign key referencing its parent."
    },
    {
      "question": "What does JOIN do?",
      "options": [
        "Combines related records from multiple tables",
        "Deletes all related records",
        "Changes a primary key",
        "Creates a Python package"
      ],
      "answer": 0,
      "explanation": "JOIN retrieves combined information from related tables."
    },
    {
      "question": "Why can a composite primary key be useful in an enrollments table?",
      "options": [
        "It allows the same student-course pair to repeat",
        "It prevents the same student-course pair from being inserted twice",
        "It removes all foreign keys",
        "It creates a new database file"
      ],
      "answer": 1,
      "explanation": "The combination of student_id and course_id must be unique, preventing duplicate enrollments."
    }
  ],
  "takeaways": [
    "Database relationships connect records in different tables.",
    "Primary keys identify records and foreign keys create references.",
    "One-to-One connects one record to at most one record on the other side.",
    "One-to-Many connects one parent record to many child records.",
    "Many-to-Many connects multiple records on both sides.",
    "A junction table implements many-to-many relationships.",
    "A UNIQUE foreign key commonly enforces one-to-one relationships.",
    "A foreign key alone does not guarantee that every parent has a child.",
    "JOIN retrieves related information from multiple tables.",
    "Good database relationships reduce unnecessary duplication and improve consistency."
  ],
  "teacherNotes": "Teaching plan (70-85 minutes): Start by reviewing Primary Keys and Foreign Keys from the previous lessons. Draw a school database with students and courses. Explain why storing all information in one table creates repetition. Introduce the three relationship types one by one. For One-to-One, use users and profiles and explain why the foreign key needs UNIQUE. Emphasize that UNIQUE prevents multiple profiles for one user, but does not force every user to have a profile. For One-to-Many, use customers and orders; show that customer_id repeats in the child table. For Many-to-Many, use students and courses. Explain why a junction table is needed and draw the enrollments table with student_id and course_id. Teach composite primary keys and show how they prevent duplicate student-course combinations. Then introduce JOIN and demonstrate INNER JOIN and LEFT JOIN. Finish by running the complete Python and SQLite example in VS Code. Ask students to explain each relationship type using their own examples. Keep the main distinction clear: One-to-One often uses a UNIQUE foreign key, One-to-Many uses a foreign key in the child table, and Many-to-Many uses a junction table.",
  "teachingTime": "70-85 minutes"
};