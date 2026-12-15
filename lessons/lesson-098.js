window.lessonData = window.lessonData || {};
window.lessonData[98] = {
  id: 98,
  title: "ORM Concept",
  category: "Databases and SQL",
  contentStatus: "authored",
  introduction: "In this lesson, students learn what ORM means, why it is useful, and how Python applications use ORM to communicate with relational databases. Django ORM is used as the practical example.",
  definition: "ORM stands for Object-Relational Mapping. It is a programming technique that connects objects in application code to tables and records in a relational database. It allows developers to perform database operations using programming language objects and methods instead of writing SQL manually for every operation.",
  whyItMatters: "ORM makes database code easier to read, maintain, and organize. It helps developers work with database records using familiar Python classes and objects. Django includes a built-in ORM, so developers can create models, insert records, search data, update records, and delete records using Python code.",
  objectives: [
    "Explain ORM and the meaning of Object-Relational Mapping.",
    "Understand the relationship between Python classes, objects, database tables, and records.",
    "Recognize the difference between SQL queries and ORM operations.",
    "Understand Django models and basic ORM methods.",
    "Perform basic Create, Read, Update, and Delete operations using Django ORM.",
    "Understand the role of migrations and the limitations of ORM."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What is ORM?",
      body: "ORM is a technique that allows a program to communicate with a relational database through objects and classes instead of writing SQL statements manually for every operation.",
      bullets: [
        "ORM means Object-Relational Mapping.",
        "Object refers to objects in programming.",
        "Relational refers to relational databases and tables.",
        "Mapping means connecting objects to database tables and records."
      ]
    },
    {
      kicker: "Understanding",
      title: "Why Do We Need ORM?",
      body: "Without ORM, developers often write SQL statements directly inside their application code. ORM provides another way to perform database operations using programming language syntax.",
      bullets: [
        "Makes database code easier to read.",
        "Reduces repetitive SQL writing.",
        "Helps organize database operations.",
        "Makes application code easier to maintain.",
        "Provides tools for working with related tables."
      ]
    },
    {
      kicker: "The Concept",
      title: "How Does ORM Work?",
      body: "ORM acts as a bridge between application objects and database tables. The developer writes Python code, and the ORM translates the operation into SQL that the database can execute.",
      bullets: [
        "The developer writes Python code.",
        "The ORM translates the operation into SQL.",
        "The database executes the SQL query.",
        "The ORM converts the result into Python objects when appropriate."
      ]
    },
    {
      kicker: "Mapping",
      title: "Python Class and Database Table",
      body: "In a typical ORM, a model class represents a database table. The class attributes define fields that correspond to table columns.",
      code: "class Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.IntegerField()",
      language: "python",
      output: "Django uses this model to represent a Student database table with name and age fields."
    },
    {
      kicker: "Mapping",
      title: "Python Object and Database Record",
      body: "An object created from a model class can represent one record in the corresponding database table.",
      code: "student = Student(\n    name=\"Ahmad\",\n    age=22\n)",
      language: "python",
      output: "This creates a Python Student object. It is not saved in the database until save() is called."
    },
    {
      kicker: "Comparison",
      title: "Class, Object, Table, and Record",
      body: "Understanding these four terms is the foundation of ORM.",
      bullets: [
        "Class → Model definition.",
        "Object → One instance of a model.",
        "Table → Database structure that stores related records.",
        "Record or row → One stored item in a table.",
        "Field or column → One piece of information in a table."
      ]
    },
    {
      kicker: "Example",
      title: "A Student Table",
      body: "Imagine a database table called students. Each row stores one student's information, and each column stores a specific value.",
      code: "id | name  | age\n---|-------|----\n1  | Ahmad | 22\n2  | Sara  | 20\n3  | Mina  | 21",
      language: "text",
      output: "The table contains three student records and three columns: id, name, and age."
    },
    {
      kicker: "Traditional SQL",
      title: "Working Without ORM",
      body: "With direct SQL, the developer writes a SQL statement to insert a student record into the database.",
      code: "INSERT INTO students (name, age)\nVALUES ('Ahmad', 22);",
      language: "sql",
      output: "A new student record is inserted into the students table when the query succeeds."
    },
    {
      kicker: "Django ORM",
      title: "Working With ORM",
      body: "With Django ORM, the same operation can be written using a Python model object.",
      code: "student = Student(\n    name=\"Ahmad\",\n    age=22\n)\nstudent.save()",
      language: "python",
      output: "Django ORM generates and executes the appropriate SQL to save the student."
    },
    {
      kicker: "Comparison",
      title: "SQL vs ORM",
      body: "Both approaches can work with the same database. The main difference is how the developer expresses database operations.",
      bullets: [
        "SQL: Write database queries directly.",
        "ORM: Write operations using models and methods.",
        "SQL gives direct control over queries.",
        "ORM makes many common operations easier to express.",
        "ORM still uses SQL behind the scenes."
      ]
    },
    {
      kicker: "Django",
      title: "What Is Django ORM?",
      body: "Django ORM is the database interface built into Django. It allows developers to define database models using Python classes and work with database records through a QuerySet API.",
      bullets: [
        "It is included with Django.",
        "Models are normally defined in models.py.",
        "Model fields describe database columns.",
        "QuerySets are used to retrieve and manipulate records.",
        "Django supports several database backends."
      ]
    },
    {
      kicker: "Django Models",
      title: "Creating a Model",
      body: "A Django model is a Python class that inherits from django.db.models.Model. Each model field describes a piece of stored data.",
      code: "from django.db import models\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name",
      language: "python",
      output: "Student is a Django model. Django uses its definition to manage a corresponding database table."
    },
    {
      kicker: "Model Fields",
      title: "Common Django Model Fields",
      body: "Django provides different field types for different kinds of data.",
      bullets: [
        "CharField → Short text.",
        "TextField → Longer text.",
        "IntegerField → Integer numbers.",
        "PositiveIntegerField → Non-negative integer values.",
        "DecimalField → Fixed-precision decimal numbers.",
        "DateField → Dates.",
        "BooleanField → True or False.",
        "EmailField → Email-formatted text with validation."
      ]
    },
    {
      kicker: "Database Setup",
      title: "How Does a Model Become a Table?",
      body: "Defining a model class does not automatically create its database table. Django uses migrations to apply model changes to the database schema.",
      bullets: [
        "First, define or update the model.",
        "Run makemigrations to create migration instructions.",
        "Run migrate to apply those instructions.",
        "Django creates or changes database tables as needed."
      ],
      code: "python manage.py makemigrations\npython manage.py migrate",
      language: "bash",
      output: "Django prepares migration files and applies them to the configured database."
    },
    {
      kicker: "CRUD",
      title: "Creating a Record",
      body: "The create() method creates a model record and saves it to the database.",
      code: "Student.objects.create(\n    name=\"Ahmad\",\n    age=22\n)",
      language: "python",
      output: "A new Student record is inserted into the database. The returned value is the created Student object."
    },
    {
      kicker: "CRUD",
      title: "Creating With save()",
      body: "You can also create an object first and then save it. This is useful when you want to prepare or change the object before saving.",
      code: "student = Student(\n    name=\"Sara\",\n    age=20\n)\n\nstudent.save()",
      language: "python",
      output: "The student object is saved as a database record."
    },
    {
      kicker: "CRUD",
      title: "Reading All Records",
      body: "The all() method returns a QuerySet containing all records from the model's table.",
      code: "students = Student.objects.all()\n\nfor student in students:\n    print(student.name, student.age)",
      language: "python",
      output: "The code retrieves and prints the name and age of each student."
    },
    {
      kicker: "CRUD",
      title: "Searching With filter()",
      body: "The filter() method returns records that match the given conditions. It can return zero, one, or many records.",
      code: "students = Student.objects.filter(age=22)\n\nfor student in students:\n    print(student.name)",
      language: "python",
      output: "Only students whose age is 22 are returned."
    },
    {
      kicker: "CRUD",
      title: "Finding One Record With get()",
      body: "The get() method is used when exactly one matching record is expected. It raises an exception if no record or more than one record matches.",
      code: "student = Student.objects.get(id=1)\nprint(student.name)",
      language: "python",
      output: "The student with primary key 1 is retrieved if that record exists."
    },
    {
      kicker: "CRUD",
      title: "Updating a Record",
      body: "You can retrieve an object, change its attributes, and call save() to update it.",
      code: "student = Student.objects.get(id=1)\nstudent.age = 23\nstudent.save()",
      language: "python",
      output: "The age of the student with ID 1 is changed to 23."
    },
    {
      kicker: "CRUD",
      title: "Updating With update()",
      body: "The update() method changes matching records directly through a QuerySet. It does not need to retrieve each object first.",
      code: "Student.objects.filter(id=1).update(age=23)",
      language: "python",
      output: "The matching student's age is updated in the database."
    },
    {
      kicker: "CRUD",
      title: "Deleting a Record",
      body: "The delete() method removes matching records from the database. Always check the filter condition before deleting.",
      code: "student = Student.objects.get(id=1)\nstudent.delete()",
      language: "python",
      output: "The student record with ID 1 is deleted."
    },
    {
      kicker: "QuerySets",
      title: "What Is a QuerySet?",
      body: "A QuerySet is a Django object that represents a collection of database records. Methods such as all() and filter() commonly return QuerySets.",
      bullets: [
        "A QuerySet can represent many records.",
        "It supports filtering and ordering.",
        "It can be iterated over in a for loop.",
        "QuerySets are generally lazy: building one does not necessarily execute the database query immediately.",
        "The query usually runs when the results are evaluated."
      ],
      code: "students = Student.objects.filter(age__gte=18)\n\nfor student in students:\n    print(student.name)",
      language: "python",
      output: "The query retrieves students whose age is greater than or equal to 18 when the QuerySet is evaluated."
    },
    {
      kicker: "Filtering",
      title: "Useful QuerySet Lookups",
      body: "Django provides lookup expressions that help developers search records using different conditions.",
      bullets: [
        "name__exact=\"Ahmad\" → Exact match.",
        "name__contains=\"Ah\" → Contains text.",
        "name__startswith=\"A\" → Starts with text.",
        "age__gt=18 → Greater than 18.",
        "age__gte=18 → Greater than or equal to 18.",
        "age__lt=25 → Less than 25.",
        "age__lte=25 → Less than or equal to 25."
      ],
      code: "Student.objects.filter(age__gte=18)\nStudent.objects.filter(name__startswith=\"A\")",
      language: "python",
      output: "Each expression returns a QuerySet containing records that match its condition."
    },
    {
      kicker: "Ordering",
      title: "Ordering and Counting Records",
      body: "QuerySets provide useful methods for sorting and counting records.",
      code: "Student.objects.order_by(\"name\")\nStudent.objects.order_by(\"-age\")\nStudent.objects.count()",
      language: "python",
      output: "The first query sorts by name ascending, the second sorts by age descending, and count() returns the number of matching records."
    },
    {
      kicker: "Relationships",
      title: "ORM and Related Tables",
      body: "Django ORM can represent relationships between models using fields such as ForeignKey, OneToOneField, and ManyToManyField.",
      bullets: [
        "ForeignKey → One-to-Many relationship.",
        "OneToOneField → One-to-One relationship.",
        "ManyToManyField → Many-to-Many relationship.",
        "Django can retrieve related objects through these relationships."
      ],
      code: "class Department(models.Model):\n    name = models.CharField(max_length=100)\n\nclass Employee(models.Model):\n    name = models.CharField(max_length=100)\n    department = models.ForeignKey(\n        Department,\n        on_delete=models.CASCADE\n    )",
      language: "python",
      output: "One department can be related to multiple employees through the ForeignKey."
    },
    {
      kicker: "SQL Behind ORM",
      title: "Does ORM Remove SQL?",
      body: "No. ORM does not remove SQL from relational databases. It generates SQL queries based on the operations written in Python.",
      bullets: [
        "The developer writes ORM code.",
        "Django generates SQL.",
        "The database executes the SQL.",
        "Django processes the result and returns Python objects or QuerySets.",
        "Developers can inspect generated SQL when debugging."
      ],
      code: "queryset = Student.objects.filter(age=22)\nprint(queryset.query)",
      language: "python",
      output: "The query property displays the SQL generated for this QuerySet. It is mainly useful for inspecting queries."
    },
    {
      kicker: "Advantages",
      title: "Advantages of ORM",
      body: "ORM provides several benefits for everyday application development.",
      bullets: [
        "Less repetitive SQL for common operations.",
        "Readable and organized database code.",
        "Model-based structure for application data.",
        "Convenient relationship handling.",
        "Database backend flexibility.",
        "Parameterized query handling for normal ORM values."
      ]
    },
    {
      kicker: "Limitations",
      title: "Limitations of ORM",
      body: "ORM is useful, but it is not always the best solution for every database task.",
      bullets: [
        "Complex queries may be harder to express.",
        "Poorly designed ORM queries can be slow.",
        "Some database-specific features may require raw SQL.",
        "Developers still need to understand database concepts.",
        "ORM does not automatically guarantee good performance or security."
      ]
    },
    {
      kicker: "Performance",
      title: "Why Should We Understand SQL Too?",
      body: "A developer who understands both ORM and SQL can write better database code and investigate performance problems more effectively.",
      bullets: [
        "Know what query your ORM code generates.",
        "Understand joins and indexes.",
        "Avoid unnecessary repeated database queries.",
        "Use select_related() and prefetch_related() when appropriate.",
        "Use raw SQL only when it is justified."
      ]
    },
    {
      kicker: "Practical Example",
      title: "Complete Django ORM Example",
      body: "Assume the Student model has already been created in models.py, the app is installed, and migrations have been applied. Run this code inside the Django shell.",
      code: "from students.models import Student\n\n# CREATE\nStudent.objects.create(name=\"Ahmad\", age=22)\n\n# READ\nstudents = Student.objects.all()\nfor student in students:\n    print(student.name, student.age)\n\n# SEARCH\nstudent = Student.objects.filter(name=\"Ahmad\").first()\nprint(student)\n\n# UPDATE\nif student is not None:\n    student.age = 23\n    student.save()\n\n# DELETE\nif student is not None:\n    student.delete()",
      language: "python",
      output: "The example creates a record, reads records, searches for Ahmad, updates his age, and finally deletes the matching record."
    },
    {
      kicker: "Classroom Practice",
      title: "Run the Example in Django Shell",
      body: "Django shell is an interactive Python environment that loads the Django project settings and allows developers to use models directly.",
      code: "python manage.py shell",
      language: "bash",
      output: "The Django interactive shell opens. Import your model and run ORM commands there."
    },
    {
      kicker: "Important",
      title: "ORM Does Not Automatically Create Everything",
      body: "A model definition, a database table, and a saved record are three different things. Students should understand the steps between them.",
      bullets: [
        "Define the model class in models.py.",
        "Run makemigrations to prepare a migration.",
        "Run migrate to create or update database tables.",
        "Use ORM methods to create and manage records.",
        "A model object is not stored until it is saved."
      ]
    },
    {
      kicker: "Summary",
      title: "What Have We Learned?",
      body: "ORM connects programming objects to relational database structures and lets developers work with database records through classes and methods.",
      bullets: [
        "ORM means Object-Relational Mapping.",
        "A model class represents a database table.",
        "An object represents one model instance.",
        "Django ORM translates Python operations into SQL.",
        "QuerySets represent collections of records.",
        "Migrations manage database schema changes.",
        "SQL knowledge remains important."
      ]
    }
  ],
  example: {
    explanation: "This example is a practical introduction to Django ORM. First create the Student model in the students app, add the app to INSTALLED_APPS, run migrations, and open the Django shell. Then execute the commands to create, read, search, update, and delete a student. The example uses .first() so the search can safely return None when no matching student exists.",
    code: "from django.db import models\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name\n\n# After adding the model to models.py:\n# python manage.py makemigrations\n# python manage.py migrate\n# python manage.py shell\n\nfrom students.models import Student\n\n# CREATE\nstudent = Student.objects.create(\n    name=\"Ahmad\",\n    age=22\n)\nprint(\"Created:\", student)\n\n# READ ALL\nfor item in Student.objects.all():\n    print(item.id, item.name, item.age)\n\n# SEARCH\nstudent = Student.objects.filter(name=\"Ahmad\").first()\n\nif student is not None:\n    print(\"Found:\", student.name)\n\n    # UPDATE\n    student.age = 23\n    student.save()\n    print(\"Updated age:\", student.age)\n\n    # DELETE\n    student.delete()\n    print(\"Student deleted\")",
    language: "python",
    output: "Created: Ahmad\n1 Ahmad 22\nFound: Ahmad\nUpdated age: 23\nStudent deleted\n\nThe exact ID may differ depending on the existing database records."
  },
  commonMistakes: [
    "Thinking ORM is a database instead of a technique or database interface.",
    "Thinking ORM completely removes the need to understand SQL.",
    "Confusing a model class with a saved database record.",
    "Assuming that defining a model automatically creates its database table.",
    "Forgetting to run makemigrations and migrate after model changes.",
    "Forgetting that save() is needed to persist changes made to a retrieved object.",
    "Thinking filter() returns one object; it returns a QuerySet.",
    "Using get() without handling DoesNotExist or MultipleObjectsReturned when those cases are possible.",
    "Assuming QuerySets always execute immediately; many QuerySets are lazy.",
    "Deleting records without checking the filter condition.",
    "Thinking all ORM operations are automatically fast and optimized.",
    "Importing a model from the wrong Django app or using the wrong app name."
  ],
  exercise: {
    question: "Create a Django model named Book with title, author, and price fields. Apply the migrations, then use Django shell to create three books, display all books, search for books by one author, update the price of one book, and delete one selected book.",
    hint: "Define Book in the app's models.py. Use CharField for title and author, and DecimalField for price. Then run makemigrations and migrate. In the Django shell, use Book.objects.create(), all(), filter(), save(), and delete(). Use a test database or sample records, not real business data."
  },
  solution: {
    explanation: "The following example shows the model and the ORM operations. It assumes the app is named library and has already been added to INSTALLED_APPS. Run the migration commands before opening the Django shell. The example uses a unique sample title so it can be identified safely during practice.",
    code: "from django.db import models\n\nclass Book(models.Model):\n    title = models.CharField(max_length=150)\n    author = models.CharField(max_length=100)\n    price = models.DecimalField(max_digits=8, decimal_places=2)\n\n    def __str__(self):\n        return self.title\n\n# Terminal commands:\n# python manage.py makemigrations\n# python manage.py migrate\n# python manage.py shell\n\nfrom library.models import Book\nfrom decimal import Decimal\n\n# CREATE\nBook.objects.create(\n    title=\"Python Basics Practice\",\n    author=\"Ahmad\",\n    price=Decimal(\"250.00\")\n)\n\nBook.objects.create(\n    title=\"Django for Beginners\",\n    author=\"Sara\",\n    price=Decimal(\"350.00\")\n)\n\nBook.objects.create(\n    title=\"Learning Databases\",\n    author=\"Ahmad\",\n    price=Decimal(\"300.00\")\n)\n\n# READ\nfor book in Book.objects.all():\n    print(book.title, book.author, book.price)\n\n# SEARCH\nahmad_books = Book.objects.filter(author=\"Ahmad\")\nfor book in ahmad_books:\n    print(book.title)\n\n# UPDATE\nbook = Book.objects.filter(\n    title=\"Python Basics Practice\"\n).first()\n\nif book is not None:\n    book.price = Decimal(\"275.00\")\n    book.save()\n\n# DELETE\nbook = Book.objects.filter(\n    title=\"Learning Databases\"\n).first()\n\nif book is not None:\n    book.delete()",
    output: "Three sample books are created. All books are displayed, books by Ahmad are searched, the price of Python Basics Practice is updated, and Learning Databases is deleted."
  },
  quiz: [
    {
      question: "What does ORM stand for?",
      options: [
        "Object-Relational Mapping",
        "Online Record Management",
        "Object Reading Method",
        "Organized Relational Model"
      ],
      answer: 0,
      explanation: "ORM stands for Object-Relational Mapping. It connects programming objects to relational database structures."
    },
    {
      question: "What does a Django model usually represent?",
      options: [
        "A database table",
        "A CSS file",
        "A browser window",
        "A Python package installer"
      ],
      answer: 0,
      explanation: "A Django model generally represents a database table."
    },
    {
      question: "What does one model object usually represent?",
      options: [
        "One record or model instance",
        "An entire database server",
        "A complete website",
        "A SQL database engine"
      ],
      answer: 0,
      explanation: "One model object represents one instance of that model and can correspond to one database record."
    },
    {
      question: "Which Django method creates and saves a record in one operation?",
      options: [
        "objects.create()",
        "objects.all()",
        "objects.filter()",
        "objects.count()"
      ],
      answer: 0,
      explanation: "objects.create() creates the object and saves it to the database."
    },
    {
      question: "What does objects.all() return?",
      options: [
        "A QuerySet of all records",
        "Only the first record",
        "A database password",
        "A migration file"
      ],
      answer: 0,
      explanation: "all() returns a QuerySet representing all records for that model."
    },
    {
      question: "Which method is commonly used to search for matching records?",
      options: [
        "filter()",
        "close()",
        "input()",
        "append()"
      ],
      answer: 0,
      explanation: "filter() returns a QuerySet containing records that match the given conditions."
    },
    {
      question: "What is the main difference between get() and filter()?",
      options: [
        "get() expects exactly one matching object; filter() returns a QuerySet",
        "They always return exactly the same type",
        "filter() deletes records",
        "get() creates database tables"
      ],
      answer: 0,
      explanation: "get() returns one object when exactly one match exists, while filter() returns a QuerySet."
    },
    {
      question: "What does save() do on a Django model object?",
      options: [
        "Saves the object's changes to the database",
        "Deletes the database",
        "Creates a Python package",
        "Starts the Django server"
      ],
      answer: 0,
      explanation: "save() persists the object's current state to the database."
    },
    {
      question: "What does makemigrations do?",
      options: [
        "Creates migration instructions based on model changes",
        "Deletes all database records",
        "Starts the browser",
        "Creates a virtual environment"
      ],
      answer: 0,
      explanation: "makemigrations prepares migration files describing model changes."
    },
    {
      question: "What does migrate do?",
      options: [
        "Applies migrations to the database",
        "Creates Python classes automatically from every object",
        "Deletes the Django app",
        "Only prints SQL queries"
      ],
      answer: 0,
      explanation: "migrate applies migration operations to the configured database."
    },
    {
      question: "Does Django ORM eliminate SQL?",
      options: [
        "No, it generates SQL behind the scenes",
        "Yes, relational databases do not use SQL",
        "Yes, it replaces the database",
        "Only when using MySQL"
      ],
      answer: 0,
      explanation: "Django ORM translates Python operations into SQL for the database."
    },
    {
      question: "What is a QuerySet?",
      options: [
        "An object representing a collection of database records",
        "A Python text editor",
        "A database password",
        "A Django template"
      ],
      answer: 0,
      explanation: "A QuerySet represents a collection of records and supports operations such as filtering and ordering."
    },
    {
      question: "What does a lazy QuerySet mean?",
      options: [
        "The database query may not run until the QuerySet is evaluated",
        "The query can never run",
        "The database is permanently offline",
        "The model has no fields"
      ],
      answer: 0,
      explanation: "Django often delays executing a QuerySet until its results are needed."
    },
    {
      question: "Which field represents a One-to-Many relationship in Django?",
      options: [
        "ForeignKey",
        "CharField",
        "TextField",
        "BooleanField"
      ],
      answer: 0,
      explanation: "ForeignKey represents a Many-to-One relation from the model containing the field to the referenced model."
    },
    {
      question: "Why should developers still learn SQL when using ORM?",
      options: [
        "To understand queries, relationships, and performance",
        "Because ORM never works",
        "Because Django cannot create records",
        "To replace Python with SQL"
      ],
      answer: 0,
      explanation: "SQL knowledge helps developers understand generated queries, optimize database access, and solve complex problems."
    }
  ],
  takeaways: [
    "ORM stands for Object-Relational Mapping.",
    "ORM connects programming objects with relational database tables and records.",
    "A Django model is a Python class that represents a database table.",
    "A model object represents one instance and may be saved as a database record.",
    "Django ORM uses methods such as create(), all(), filter(), get(), save(), update(), and delete().",
    "QuerySets represent collections of records and are often lazy.",
    "makemigrations prepares migration files, while migrate applies them.",
    "ORM generates SQL; it does not replace the relational database or eliminate the need to understand SQL."
  ],
  teacherNotes: "Start by drawing a simple Student table with id, name, and age columns. Explain that a Django model class represents the table and a Student object represents one student. Then compare one INSERT SQL statement with Student.objects.create(). Make sure students understand that the Python object is not saved until create() or save() is used. Explain migrations before running shell examples. Use the Django shell for the practical section and ask students to perform each CRUD operation themselves. Emphasize the difference between filter() and get(), and explain that QuerySets are often lazy. Do not let students conclude that ORM removes the need to understand SQL. Use only sample records in practice and avoid deleting real data. Suggested lesson flow: 10 minutes concept and mapping, 10 minutes SQL versus ORM, 15 minutes Django models and migrations, 20 minutes CRUD practice, 10 minutes QuerySets and review.",
  teachingTime: "60-75 minutes"
};