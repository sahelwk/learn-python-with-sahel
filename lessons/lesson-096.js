window.lessonData = window.lessonData || {};
window.lessonData[96] = {
  "id": 96,
  "title": "CRUD Operations",
  "category": "Databases and SQL",
  "contentStatus": "authored",
  "introduction": "CRUD is a group of four essential operations used to manage data in applications. These operations allow users to create new records, read existing records, update information, and delete records. In this lesson, students learn CRUD using Python and SQLite by building a simple student management system.",
  "definition": "CRUD stands for Create, Read, Update, and Delete. It describes the four basic operations used to manage records in a database.",
  "whyItMatters": "Almost every database-driven application needs to add, display, edit, and remove information. Student systems, employee systems, inventory applications, online shops, and banking software all use CRUD operations. Understanding CRUD is an important step toward building real-world applications.",
  "objectives": [
    "Explain what CRUD means.",
    "Understand the purpose of Create, Read, Update, and Delete.",
    "Connect CRUD operations to SQL commands.",
    "Create records using INSERT INTO.",
    "Read records using SELECT.",
    "Update records using UPDATE and WHERE.",
    "Delete records using DELETE and WHERE.",
    "Connect Python to an SQLite database.",
    "Execute SQL statements using cursor.execute().",
    "Use parameterized queries to safely pass values.",
    "Build a simple student management system.",
    "Understand how CRUD is used in real-world applications."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is CRUD?",
      "body": "CRUD is a common term in software development. It represents four basic operations that allow an application to manage information stored in a database.",
      "bullets": [
        "C = Create",
        "R = Read",
        "U = Update",
        "D = Delete",
        "CRUD is used in almost every database-driven application."
      ]
    },
    {
      "kicker": "02 · Real-Life Example",
      "title": "CRUD in a Student Management System",
      "body": "Imagine a school management system. An administrator needs to register new students, view student information, correct student details, and remove records when necessary.",
      "bullets": [
        "Create: Register a new student.",
        "Read: Display the list of students.",
        "Update: Change a student's phone number.",
        "Delete: Remove a student record."
      ]
    },
    {
      "kicker": "03 · Core Concept",
      "title": "The Four CRUD Operations",
      "body": "Every CRUD operation has a specific purpose. Together, they provide the basic tools needed to manage database records.",
      "code": "CREATE  → Add new information\nREAD    → View existing information\nUPDATE  → Change existing information\nDELETE  → Remove information",
      "language": "text",
      "output": "These four operations form the foundation of data management."
    },
    {
      "kicker": "04 · SQL Connection",
      "title": "CRUD and SQL Commands",
      "body": "Each CRUD operation is commonly associated with an SQL command. Learning these connections makes it easier to work with databases.",
      "bullets": [
        "Create → INSERT INTO",
        "Read → SELECT",
        "Update → UPDATE",
        "Delete → DELETE"
      ]
    },
    {
      "kicker": "05 · Create",
      "title": "C — Create",
      "body": "Create means adding a new record to a database. For example, when a new student registers, the application saves the student's information.",
      "code": "INSERT INTO students (name, age)\nVALUES ('Mina', 20);",
      "language": "sql",
      "output": "A new student named Mina is added to the students table."
    },
    {
      "kicker": "06 · Create in Python",
      "title": "Insert a Record Using Python",
      "body": "In Python, we can use sqlite3 and cursor.execute() to execute an INSERT statement. Use question mark placeholders to pass values safely.",
      "code": "cursor.execute(\n    'INSERT INTO students (name, age) VALUES (?, ?)',\n    ('Mina', 20)\n)\nconnection.commit()",
      "language": "python",
      "output": "The student record is inserted and saved."
    },
    {
      "kicker": "07 · Read",
      "title": "R — Read",
      "body": "Read means retrieving existing information from a database. For example, a school administrator can display all registered students.",
      "code": "SELECT * FROM students;",
      "language": "sql",
      "output": "Returns all columns and records from the students table."
    },
    {
      "kicker": "08 · Read in Python",
      "title": "Display Records Using Python",
      "body": "Python can retrieve records using SELECT. The fetchall() method returns all remaining matching records as a list.",
      "code": "cursor.execute('SELECT * FROM students')\nstudents = cursor.fetchall()\n\nfor student in students:\n    print(student)",
      "language": "python",
      "output": "(1, 'Mina', 20)"
    },
    {
      "kicker": "09 · Read One Record",
      "title": "fetchone()",
      "body": "fetchone() retrieves the next matching record. It is useful when we expect one record, such as searching by a unique ID.",
      "code": "cursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (1,)\n)\n\nstudent = cursor.fetchone()\nprint(student)",
      "language": "python",
      "output": "(1, 'Mina', 20)"
    },
    {
      "kicker": "10 · Update",
      "title": "U — Update",
      "body": "Update means changing information that already exists. For example, if a student's age or phone number changes, we can update that record.",
      "code": "UPDATE students\nSET age = 21\nWHERE id = 1;",
      "language": "sql",
      "output": "The age of the student whose ID is 1 becomes 21."
    },
    {
      "kicker": "11 · Update in Python",
      "title": "Change a Record Using Python",
      "body": "We can execute an UPDATE statement using cursor.execute(). The WHERE condition identifies the record we want to change.",
      "code": "cursor.execute(\n    'UPDATE students SET age = ? WHERE id = ?',\n    (21, 1)\n)\nconnection.commit()",
      "language": "python",
      "output": "The selected student's age is updated to 21."
    },
    {
      "kicker": "12 · Important Warning",
      "title": "Why Is WHERE Important?",
      "body": "WHERE identifies which records should be updated or deleted. Without WHERE, an UPDATE statement changes every record in the table.",
      "code": "UPDATE students\nSET age = 21;",
      "language": "sql",
      "output": "Every student's age becomes 21. This is usually not what we want."
    },
    {
      "kicker": "13 · Delete",
      "title": "D — Delete",
      "body": "Delete means removing a record from a database. For example, an administrator may remove a test student record.",
      "code": "DELETE FROM students\nWHERE id = 1;",
      "language": "sql",
      "output": "The student whose ID is 1 is deleted."
    },
    {
      "kicker": "14 · Delete in Python",
      "title": "Delete a Record Using Python",
      "body": "We can execute DELETE FROM using Python. Always check the WHERE condition before deleting a record.",
      "code": "cursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (1,)\n)\nconnection.commit()",
      "language": "python",
      "output": "The selected student record is deleted."
    },
    {
      "kicker": "15 · Important Warning",
      "title": "DELETE Without WHERE",
      "body": "If we execute DELETE without WHERE, all records are removed from the table. The table structure itself remains.",
      "code": "DELETE FROM students;",
      "language": "sql",
      "output": "All student records are deleted."
    },
    {
      "kicker": "16 · CRUD Summary",
      "title": "CRUD at a Glance",
      "body": "Remember the four operations and their corresponding SQL commands.",
      "bullets": [
        "Create → INSERT INTO → Add a record.",
        "Read → SELECT → Display records.",
        "Update → UPDATE → Change a record.",
        "Delete → DELETE → Remove a record."
      ]
    },
    {
      "kicker": "17 · Python Database",
      "title": "Connect Python to SQLite",
      "body": "Python has a built-in sqlite3 module. We can use it to connect to a database file and execute SQL commands.",
      "code": "import sqlite3\n\nconnection = sqlite3.connect('school.db')\ncursor = connection.cursor()\n\nprint('Database connected')",
      "language": "python",
      "output": "Database connected"
    },
    {
      "kicker": "18 · Table Structure",
      "title": "Create the Students Table",
      "body": "Before performing CRUD operations, we need a table to store student records.",
      "code": "cursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    phone TEXT\n)\n''')\n\nconnection.commit()",
      "language": "python",
      "output": "The students table is created if it does not already exist."
    },
    {
      "kicker": "19 · Create",
      "title": "Add a New Student",
      "body": "The following code inserts a student into the students table. The ID is generated automatically by SQLite.",
      "code": "cursor.execute(\n    '''INSERT INTO students (name, age, phone)\n       VALUES (?, ?, ?)''',\n    ('Ahmad', 22, '0700000001')\n)\n\nconnection.commit()",
      "language": "python",
      "output": "Ahmad is added to the database."
    },
    {
      "kicker": "20 · Create Multiple Records",
      "title": "Insert Several Students",
      "body": "executemany() allows us to execute the same INSERT statement for multiple sets of values.",
      "code": "students = [\n    ('Sara', 21, '0700000002'),\n    ('Ali', 23, '0700000003'),\n    ('Mina', 20, '0700000004')\n]\n\ncursor.executemany(\n    'INSERT INTO students (name, age, phone) VALUES (?, ?, ?)',\n    students\n)\n\nconnection.commit()",
      "language": "python",
      "output": "Three student records are inserted."
    },
    {
      "kicker": "21 · Read",
      "title": "Display All Students",
      "body": "Use SELECT to retrieve all student records. Then use fetchall() and a loop to display them.",
      "code": "cursor.execute('SELECT * FROM students')\n\nfor student in cursor.fetchall():\n    print(student)",
      "language": "python",
      "output": "Displays every student record in the table."
    },
    {
      "kicker": "22 · Read with Conditions",
      "title": "Search by Student ID",
      "body": "We can use WHERE to retrieve a particular student. Since ID is a primary key, it identifies at most one matching record.",
      "code": "student_id = 2\n\ncursor.execute(\n    'SELECT * FROM students WHERE id = ?',\n    (student_id,)\n)\n\nprint(cursor.fetchone())",
      "language": "python",
      "output": "Displays the record whose ID is 2, or None if no such record exists."
    },
    {
      "kicker": "23 · Update",
      "title": "Update Student Information",
      "body": "Suppose Sara's phone number changes. We can update her phone number by using her student ID.",
      "code": "cursor.execute(\n    'UPDATE students SET phone = ? WHERE id = ?',\n    ('0799999999', 2)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The phone number of student 2 is updated."
    },
    {
      "kicker": "24 · Delete",
      "title": "Remove a Student",
      "body": "If we need to remove a particular student record, we can use DELETE with the student's ID.",
      "code": "cursor.execute(\n    'DELETE FROM students WHERE id = ?',\n    (3,)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The student with ID 3 is removed."
    },
    {
      "kicker": "25 · Complete Application",
      "title": "Build a Student Management System",
      "body": "Now we will combine the four CRUD operations in one small command-line application. The user can add students, view students, update student information, and delete students.",
      "bullets": [
        "Create a database connection.",
        "Create the students table.",
        "Build a menu for the four operations.",
        "Get input from the user.",
        "Execute the required SQL statement.",
        "Display useful messages."
      ]
    },
    {
      "kicker": "26 · Application Flow",
      "title": "How the Menu Works",
      "body": "The application repeatedly displays a menu. The user selects an operation, and Python executes the corresponding database code.",
      "code": "1. Add Student\n2. View Students\n3. Update Student\n4. Delete Student\n5. Exit",
      "language": "text",
      "output": "The menu continues until the user chooses Exit."
    },
    {
      "kicker": "27 · Security",
      "title": "Parameterized Queries",
      "body": "Always pass user values separately using placeholders. Never build SQL statements by directly inserting untrusted input into the query string.",
      "code": "name = input('Enter name: ')\n\ncursor.execute(\n    'SELECT * FROM students WHERE name = ?',\n    (name,)\n)",
      "language": "python",
      "output": "The name is passed safely as a parameter."
    },
    {
      "kicker": "28 · Database Changes",
      "title": "Why Do We Use commit()?",
      "body": "commit() saves database changes made during the current transaction. We commonly call it after INSERT, UPDATE, and DELETE operations.",
      "code": "cursor.execute(\n    'INSERT INTO students (name) VALUES (?)',\n    ('Zahra',)\n)\n\nconnection.commit()",
      "language": "python",
      "output": "The insertion is committed to the database."
    },
    {
      "kicker": "29 · Reliability",
      "title": "Handling Database Errors",
      "body": "Database operations may fail because of invalid SQL, missing tables, or constraint violations. We can handle SQLite errors using try and except.",
      "code": "try:\n    cursor.execute(\n        'INSERT INTO students (name) VALUES (?)',\n        ('Ahmad',)\n    )\n    connection.commit()\n    print('Student added')\nexcept sqlite3.Error as error:\n    connection.rollback()\n    print('Database error:', error)",
      "language": "python",
      "output": "If an SQLite error occurs, the transaction is rolled back and the error is displayed."
    },
    {
      "kicker": "30 · Real Applications",
      "title": "CRUD in Web Applications",
      "body": "CRUD is not limited to command-line programs. Web applications use the same four operations through forms, pages, buttons, and API endpoints.",
      "bullets": [
        "Create: A registration form adds a user.",
        "Read: A dashboard displays users.",
        "Update: An edit page changes user details.",
        "Delete: A delete action removes a record."
      ]
    },
    {
      "kicker": "31 · API Connection",
      "title": "CRUD and HTTP Methods",
      "body": "In REST-style web APIs, CRUD operations are commonly mapped to HTTP methods. The exact API design can vary, but this is a useful beginner pattern.",
      "bullets": [
        "Create → POST",
        "Read → GET",
        "Update → PUT or PATCH",
        "Delete → DELETE"
      ]
    },
    {
      "kicker": "32 · Important Difference",
      "title": "CRUD Is Not a Programming Language",
      "body": "CRUD is a general concept describing data operations. We can implement CRUD using Python, PHP, JavaScript, Java, or other programming languages.",
      "bullets": [
        "SQL provides database commands.",
        "Python provides application logic.",
        "SQLite stores and manages the data.",
        "A user interface lets people interact with the application."
      ]
    },
    {
      "kicker": "33 · Common Mistakes",
      "title": "Mistakes to Avoid",
      "body": "When building CRUD applications, pay attention to these common mistakes.",
      "bullets": [
        "Forgetting WHERE in UPDATE or DELETE.",
        "Forgetting connection.commit() after changes.",
        "Using unsafe string formatting for SQL queries.",
        "Trying to update a record that does not exist.",
        "Not validating user input.",
        "Forgetting to close database connections.",
        "Deleting real records without confirmation or backup."
      ]
    },
    {
      "kicker": "34 · Practice",
      "title": "Exercise: Product Management",
      "body": "Build a small product management application using Python and SQLite.",
      "bullets": [
        "Create a products table.",
        "Add at least three products.",
        "Display all products.",
        "Search for a product by ID.",
        "Update a product's price.",
        "Delete a product by ID.",
        "Display the final list."
      ]
    },
    {
      "kicker": "35 · Review",
      "title": "CRUD Review",
      "body": "Before finishing the lesson, ask students to explain each operation using a real example from a school, shop, or employee management system.",
      "bullets": [
        "What does Create do?",
        "What does Read do?",
        "What does Update do?",
        "What does Delete do?",
        "Which SQL command belongs to each operation?"
      ]
    },
    {
      "kicker": "36 · Key Takeaway",
      "title": "Remember CRUD",
      "body": "CRUD is the foundation of data management in software applications.",
      "bullets": [
        "Create = Add.",
        "Read = View.",
        "Update = Change.",
        "Delete = Remove.",
        "Every database-driven application uses these basic operations."
      ]
    }
  ],
  "example": {
    "explanation": "This is a complete student management application using Python and SQLite. Run it in VS Code. It creates a database file named students_crud.db and a students table. The menu allows the user to add a student, view all students, search by ID, update a student's information, delete a student, and exit. The program uses parameterized queries and handles database errors. The table is not cleared when the program starts, so records remain available the next time it runs.",
    "code": "import sqlite3\n\n# Connect to the database\nconnection = sqlite3.connect('students_crud.db')\ncursor = connection.cursor()\n\n# Create the students table if it does not exist\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS students (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    age INTEGER,\n    phone TEXT\n)\n''')\nconnection.commit()\n\n\ndef add_student():\n    print('\\n--- Add Student ---')\n    name = input('Enter student name: ').strip()\n\n    if not name:\n        print('Name cannot be empty.')\n        return\n\n    try:\n        age = int(input('Enter student age: '))\n    except ValueError:\n        print('Age must be a whole number.')\n        return\n\n    phone = input('Enter student phone: ').strip()\n\n    try:\n        cursor.execute(\n            'INSERT INTO students (name, age, phone) VALUES (?, ?, ?)',\n            (name, age, phone)\n        )\n        connection.commit()\n        print('Student added successfully.')\n    except sqlite3.Error as error:\n        connection.rollback()\n        print('Database error:', error)\n\n\ndef view_students():\n    print('\\n--- All Students ---')\n    cursor.execute('SELECT * FROM students ORDER BY id')\n    students = cursor.fetchall()\n\n    if not students:\n        print('No students found.')\n        return\n\n    for student in students:\n        print(\n            f'ID: {student[0]} | '\n            f'Name: {student[1]} | '\n            f'Age: {student[2]} | '\n            f'Phone: {student[3]}'\n        )\n\n\ndef search_student():\n    print('\\n--- Search Student ---')\n\n    try:\n        student_id = int(input('Enter student ID: '))\n    except ValueError:\n        print('ID must be a number.')\n        return\n\n    cursor.execute(\n        'SELECT * FROM students WHERE id = ?',\n        (student_id,)\n    )\n    student = cursor.fetchone()\n\n    if student is None:\n        print('Student not found.')\n    else:\n        print('Student found:')\n        print(student)\n\n\ndef update_student():\n    print('\\n--- Update Student ---')\n\n    try:\n        student_id = int(input('Enter student ID: '))\n    except ValueError:\n        print('ID must be a number.')\n        return\n\n    cursor.execute(\n        'SELECT * FROM students WHERE id = ?',\n        (student_id,)\n    )\n    student = cursor.fetchone()\n\n    if student is None:\n        print('Student not found.')\n        return\n\n    print('Current record:', student)\n    name = input('Enter new name: ').strip()\n\n    if not name:\n        print('Name cannot be empty.')\n        return\n\n    try:\n        age = int(input('Enter new age: '))\n    except ValueError:\n        print('Age must be a whole number.')\n        return\n\n    phone = input('Enter new phone: ').strip()\n\n    try:\n        cursor.execute(\n            '''UPDATE students\n               SET name = ?, age = ?, phone = ?\n               WHERE id = ?''',\n            (name, age, phone, student_id)\n        )\n        connection.commit()\n        print('Student updated successfully.')\n    except sqlite3.Error as error:\n        connection.rollback()\n        print('Database error:', error)\n\n\ndef delete_student():\n    print('\\n--- Delete Student ---')\n\n    try:\n        student_id = int(input('Enter student ID: '))\n    except ValueError:\n        print('ID must be a number.')\n        return\n\n    cursor.execute(\n        'SELECT * FROM students WHERE id = ?',\n        (student_id,)\n    )\n    student = cursor.fetchone()\n\n    if student is None:\n        print('Student not found.')\n        return\n\n    print('Selected student:', student)\n    confirmation = input('Are you sure you want to delete? (y/n): ').strip().lower()\n\n    if confirmation != 'y':\n        print('Delete cancelled.')\n        return\n\n    try:\n        cursor.execute(\n            'DELETE FROM students WHERE id = ?',\n            (student_id,)\n        )\n        connection.commit()\n        print('Student deleted successfully.')\n    except sqlite3.Error as error:\n        connection.rollback()\n        print('Database error:', error)\n\n\n# Main application menu\ntry:\n    while True:\n        print('\\n========== STUDENT MANAGEMENT SYSTEM ==========')\n        print('1. Add Student')\n        print('2. View All Students')\n        print('3. Search Student')\n        print('4. Update Student')\n        print('5. Delete Student')\n        print('6. Exit')\n\n        choice = input('Choose an option: ').strip()\n\n        if choice == '1':\n            add_student()\n        elif choice == '2':\n            view_students()\n        elif choice == '3':\n            search_student()\n        elif choice == '4':\n            update_student()\n        elif choice == '5':\n            delete_student()\n        elif choice == '6':\n            print('Goodbye!')\n            break\n        else:\n            print('Invalid choice. Please select 1 to 6.')\nfinally:\n    connection.close()\n    print('Database connection closed.')",
    "language": "python",
    "output": "========== STUDENT MANAGEMENT SYSTEM ==========\n1. Add Student\n2. View All Students\n3. Search Student\n4. Update Student\n5. Delete Student\n6. Exit\nChoose an option: 1\n\n--- Add Student ---\nEnter student name: Mina\nEnter student age: 20\nEnter student phone: 0700000001\nStudent added successfully.\n\n========== STUDENT MANAGEMENT SYSTEM ==========\n1. Add Student\n2. View All Students\n3. Search Student\n4. Update Student\n5. Delete Student\n6. Exit\nChoose an option: 2\n\n--- All Students ---\nID: 1 | Name: Mina | Age: 20 | Phone: 0700000001\n\n========== STUDENT MANAGEMENT SYSTEM ==========\n1. Add Student\n2. View All Students\n3. Search Student\n4. Update Student\n5. Delete Student\n6. Exit\nChoose an option: 6\nGoodbye!\nDatabase connection closed."
  },
  "commonMistakes": [
    "Thinking CRUD is a programming language. CRUD is a concept that describes four data operations.",
    "Confusing Create with CREATE TABLE. In CRUD, Create usually means inserting a new record, not necessarily creating a database table.",
    "Confusing Read with reading a file. In CRUD, Read means retrieving records from a database.",
    "Forgetting WHERE in UPDATE and accidentally changing every record.",
    "Forgetting WHERE in DELETE and accidentally removing every record.",
    "Using string concatenation or f-strings to insert untrusted input into SQL statements.",
    "Forgetting connection.commit() after successful INSERT, UPDATE, or DELETE operations.",
    "Assuming fetchall() returns one record. It returns a list of all remaining matching rows.",
    "Assuming fetchone() always returns a record. It returns None when no matching record is available.",
    "Trying to update or delete a record without checking whether its ID exists.",
    "Not validating user input before converting it to an integer.",
    "Deleting records without asking for confirmation in applications where deletion should be deliberate.",
    "Clearing the database every time the application starts, which causes previously stored data to disappear.",
    "Forgetting to close the database connection."
  ],
  "exercise": {
    "question": "Create a complete Product Management System using Python and SQLite. Create a products table with id, name, price, and quantity. Build a menu with five options: Add Product, View Products, Update Product, Delete Product, and Exit. The application must allow the user to add new products, display all products, update a product's name, price, and quantity by ID, delete a product by ID after confirmation, and exit safely. The program should preserve records when it is closed and started again.",
    "hint": "Create separate functions such as add_product(), view_products(), update_product(), and delete_product(). Use INSERT INTO for Create, SELECT for Read, UPDATE for Update, and DELETE for Delete. Use ? placeholders, validate numeric input, call commit() after successful changes, and close the connection when exiting."
  },
  "solution": {
    "explanation": "This is one complete solution for the product management exercise. It uses separate functions for the four CRUD operations, validates input, checks whether a product exists before updating or deleting it, asks for deletion confirmation, and stores records in a persistent SQLite database file.",
    "code": "import sqlite3\n\nconnection = sqlite3.connect('products_crud.db')\ncursor = connection.cursor()\n\ncursor.execute('''\nCREATE TABLE IF NOT EXISTS products (\n    id INTEGER PRIMARY KEY AUTOINCREMENT,\n    name TEXT NOT NULL,\n    price REAL NOT NULL,\n    quantity INTEGER NOT NULL\n)\n''')\nconnection.commit()\n\n\ndef add_product():\n    print('\\n--- Add Product ---')\n    name = input('Product name: ').strip()\n\n    if not name:\n        print('Product name cannot be empty.')\n        return\n\n    try:\n        price = float(input('Product price: '))\n        quantity = int(input('Product quantity: '))\n    except ValueError:\n        print('Price must be a number and quantity must be a whole number.')\n        return\n\n    if price < 0 or quantity < 0:\n        print('Price and quantity cannot be negative.')\n        return\n\n    cursor.execute(\n        'INSERT INTO products (name, price, quantity) VALUES (?, ?, ?)',\n        (name, price, quantity)\n    )\n    connection.commit()\n    print('Product added successfully.')\n\n\ndef view_products():\n    print('\\n--- Product List ---')\n    cursor.execute('SELECT * FROM products ORDER BY id')\n    products = cursor.fetchall()\n\n    if not products:\n        print('No products found.')\n        return\n\n    for product in products:\n        print(\n            f'ID: {product[0]} | '\n            f'Name: {product[1]} | '\n            f'Price: {product[2]} | '\n            f'Quantity: {product[3]}'\n        )\n\n\ndef update_product():\n    print('\\n--- Update Product ---')\n\n    try:\n        product_id = int(input('Product ID: '))\n    except ValueError:\n        print('ID must be a number.')\n        return\n\n    cursor.execute(\n        'SELECT * FROM products WHERE id = ?',\n        (product_id,)\n    )\n    product = cursor.fetchone()\n\n    if product is None:\n        print('Product not found.')\n        return\n\n    print('Current product:', product)\n    name = input('New name: ').strip()\n\n    if not name:\n        print('Product name cannot be empty.')\n        return\n\n    try:\n        price = float(input('New price: '))\n        quantity = int(input('New quantity: '))\n    except ValueError:\n        print('Price must be a number and quantity must be a whole number.')\n        return\n\n    if price < 0 or quantity < 0:\n        print('Price and quantity cannot be negative.')\n        return\n\n    cursor.execute(\n        '''UPDATE products\n           SET name = ?, price = ?, quantity = ?\n           WHERE id = ?''',\n        (name, price, quantity, product_id)\n    )\n    connection.commit()\n    print('Product updated successfully.')\n\n\ndef delete_product():\n    print('\\n--- Delete Product ---')\n\n    try:\n        product_id = int(input('Product ID: '))\n    except ValueError:\n        print('ID must be a number.')\n        return\n\n    cursor.execute(\n        'SELECT * FROM products WHERE id = ?',\n        (product_id,)\n    )\n    product = cursor.fetchone()\n\n    if product is None:\n        print('Product not found.')\n        return\n\n    print('Selected product:', product)\n    confirmation = input('Delete this product? (y/n): ').strip().lower()\n\n    if confirmation != 'y':\n        print('Delete cancelled.')\n        return\n\n    cursor.execute(\n        'DELETE FROM products WHERE id = ?',\n        (product_id,)\n    )\n    connection.commit()\n    print('Product deleted successfully.')\n\n\ntry:\n    while True:\n        print('\\n========== PRODUCT MANAGEMENT SYSTEM ==========')\n        print('1. Add Product')\n        print('2. View Products')\n        print('3. Update Product')\n        print('4. Delete Product')\n        print('5. Exit')\n\n        choice = input('Choose an option: ').strip()\n\n        if choice == '1':\n            add_product()\n        elif choice == '2':\n            view_products()\n        elif choice == '3':\n            update_product()\n        elif choice == '4':\n            delete_product()\n        elif choice == '5':\n            print('Goodbye!')\n            break\n        else:\n            print('Invalid choice. Please select 1 to 5.')\nfinally:\n    connection.close()\n    print('Database connection closed.')",
    "output": "========== PRODUCT MANAGEMENT SYSTEM ==========\n1. Add Product\n2. View Products\n3. Update Product\n4. Delete Product\n5. Exit\nChoose an option: 1\n\n--- Add Product ---\nProduct name: Keyboard\nProduct price: 800\nProduct quantity: 10\nProduct added successfully.\n\n========== PRODUCT MANAGEMENT SYSTEM ==========\n1. Add Product\n2. View Products\n3. Update Product\n4. Delete Product\n5. Exit\nChoose an option: 2\n\n--- Product List ---\nID: 1 | Name: Keyboard | Price: 800.0 | Quantity: 10\n\n========== PRODUCT MANAGEMENT SYSTEM ==========\n1. Add Product\n2. View Products\n3. Update Product\n4. Delete Product\n5. Exit\nChoose an option: 5\nGoodbye!\nDatabase connection closed."
  },
  "quiz": [
    {
      "question": "What does CRUD stand for?",
      "options": [
        "Create, Read, Update, Delete",
        "Connect, Run, Upload, Download",
        "Create, Return, Use, Display",
        "Code, Read, Understand, Debug"
      ],
      "answer": 0,
      "explanation": "CRUD represents Create, Read, Update, and Delete."
    },
    {
      "question": "Which SQL command is commonly used for the Create operation in CRUD?",
      "options": [
        "SELECT",
        "INSERT INTO",
        "UPDATE",
        "DELETE"
      ],
      "answer": 1,
      "explanation": "INSERT INTO adds a new record to a table."
    },
    {
      "question": "Which SQL command is used for the Read operation?",
      "options": [
        "DROP",
        "UPDATE",
        "SELECT",
        "INSERT"
      ],
      "answer": 2,
      "explanation": "SELECT retrieves records from a database."
    },
    {
      "question": "Which SQL command changes an existing record?",
      "options": [
        "UPDATE",
        "CREATE",
        "SELECT",
        "DROP"
      ],
      "answer": 0,
      "explanation": "UPDATE changes values in existing records."
    },
    {
      "question": "Which SQL command removes records?",
      "options": [
        "INSERT INTO",
        "SELECT",
        "DELETE",
        "CREATE TABLE"
      ],
      "answer": 2,
      "explanation": "DELETE removes selected records from a table."
    },
    {
      "question": "What does CRUD Create usually mean?",
      "options": [
        "Creating a new database file only",
        "Adding a new record",
        "Deleting a table",
        "Displaying all records"
      ],
      "answer": 1,
      "explanation": "Create in CRUD normally means inserting a new record."
    },
    {
      "question": "What is the purpose of WHERE?",
      "options": [
        "To select which records should be affected",
        "To create a database",
        "To close a connection",
        "To display every column automatically"
      ],
      "answer": 0,
      "explanation": "WHERE filters records according to a condition."
    },
    {
      "question": "What does fetchall() return?",
      "options": [
        "One integer",
        "A list of remaining matching rows",
        "The database connection",
        "A new table"
      ],
      "answer": 1,
      "explanation": "fetchall() returns all remaining matching rows as a list."
    },
    {
      "question": "What does fetchone() return when no matching record exists?",
      "options": [
        "An empty database",
        "False",
        "None",
        "An error in every case"
      ],
      "answer": 2,
      "explanation": "fetchone() returns None if no row is available."
    },
    {
      "question": "Why do we use connection.commit()?",
      "options": [
        "To save transaction changes",
        "To create a Python class",
        "To print database records",
        "To delete the database file"
      ],
      "answer": 0,
      "explanation": "commit() saves successful transaction changes."
    },
    {
      "question": "Which approach is safer for passing user input into SQLite queries?",
      "options": [
        "Using f-strings with user input",
        "Using string concatenation",
        "Using ? placeholders and separate parameters",
        "Writing the input directly into SQL"
      ],
      "answer": 2,
      "explanation": "Parameterized queries separate SQL instructions from values."
    },
    {
      "question": "What happens if DELETE is executed without WHERE?",
      "options": [
        "Only the first row is removed",
        "All rows are removed, but the table remains",
        "The database connection closes",
        "The table structure is removed"
      ],
      "answer": 1,
      "explanation": "DELETE without WHERE removes every row from the table."
    },
    {
      "question": "Which HTTP method is commonly associated with reading data in a REST API?",
      "options": [
        "POST",
        "GET",
        "DELETE",
        "PATCH"
      ],
      "answer": 1,
      "explanation": "GET is commonly used to retrieve information."
    },
    {
      "question": "Which HTTP method is commonly used to create a resource in a REST API?",
      "options": [
        "GET",
        "POST",
        "DELETE",
        "HEAD"
      ],
      "answer": 1,
      "explanation": "POST is commonly used to create a resource."
    },
    {
      "question": "Is CRUD a programming language?",
      "options": [
        "Yes, it is a Python library",
        "Yes, it is a database engine",
        "No, it is a concept describing four data operations",
        "No, it is an operating system"
      ],
      "answer": 2,
      "explanation": "CRUD describes the four basic operations used to manage data."
    }
  ],
  "takeaways": [
    "CRUD stands for Create, Read, Update, and Delete.",
    "CRUD describes the four basic operations used to manage records.",
    "Create adds a new record using INSERT INTO.",
    "Read retrieves records using SELECT.",
    "Update changes records using UPDATE.",
    "Delete removes records using DELETE.",
    "WHERE identifies which records should be updated or deleted.",
    "Python's sqlite3 module can execute SQL statements.",
    "Use cursor.execute() to execute SQL statements.",
    "Use placeholders and separate parameters to pass values safely.",
    "Use fetchall() to retrieve all remaining matching rows.",
    "Use fetchone() to retrieve one matching row.",
    "Use commit() to save transaction changes.",
    "Check whether a record exists before updating or deleting it.",
    "Close database connections when finished.",
    "CRUD is used in command-line applications, web applications, and APIs."
  ],
  "teacherNotes": "Teaching plan (75-90 minutes): Start by asking students to imagine a school system and explain what happens when a new student registers, when an administrator views student information, when details change, and when a record is removed. Introduce the four CRUD words and write their SQL equivalents on the board: INSERT, SELECT, UPDATE, DELETE. Review the previous lesson on SQL basics. Demonstrate each operation separately using a students table. Explain WHERE carefully and show what happens when UPDATE or DELETE is executed without it. Then connect Python to SQLite and review connection, cursor, execute(), fetchall(), fetchone(), and commit(). Run the complete Student Management System in VS Code. Demonstrate adding a student, displaying students, searching by ID, updating a student, and deleting a student. Ask students to explain which CRUD operation each menu option performs. Finally, assign the Product Management System exercise. Important teaching points: CRUD Create normally means adding a record, not CREATE TABLE. Read means retrieving database records, not reading a file. SQLite creates the database file automatically when connecting to a new filename. The example intentionally preserves records between runs; do not clear real application data. For a beginner classroom, explain that HTTP POST, GET, PUT/PATCH, and DELETE are common API mappings, not SQL commands.",
  "teachingTime": "75-90 minutes"
};