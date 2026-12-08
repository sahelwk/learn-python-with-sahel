
window.lessonData = window.lessonData || {};
window.lessonData[83] = {
  "id": 83,
  "title": "Attributes",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "Attributes are variables associated with a class or an object. They store information that describes the properties and state of objects.",
  "definition": "An attribute is a named value associated with an object or class. Instance attributes belong to individual objects, while class attributes are shared through the class.",
  "whyItMatters": "Attributes allow objects to store and manage their own information, making programs easier to organize and useful for representing real-world entities.",
  "objectives": [
    "Define attributes and explain their purpose.",
    "Create and access instance attributes.",
    "Modify and add object attributes.",
    "Understand the difference between instance and class attributes.",
    "Recognize how self is used with instance attributes.",
    "Use getattr(), setattr(), and hasattr() to work with attributes.",
    "Understand attribute lookup and common attribute errors."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Are Attributes?",
      "body": "Attributes are named values that store information about an object or a class.",
      "bullets": [
        "A student has a name and age.",
        "A product has a name and price.",
        "A car has a brand and color.",
        "These properties can be represented as attributes in Python."
      ]
    },
    {
      "kicker": "02 · Real-world example",
      "title": "Attributes in Everyday Life",
      "body": "Think about a student. The student's name, age, student ID, and city describe that student.",
      "bullets": [
        "Name: Mina",
        "Age: 20",
        "Student ID: 1001",
        "City: Kabul",
        "Each piece of information can be an attribute."
      ]
    },
    {
      "kicker": "03 · Class and object",
      "title": "Where Do Attributes Belong?",
      "body": "Attributes can belong to individual objects or to the class itself.",
      "bullets": [
        "Instance attributes belong to individual objects.",
        "Class attributes belong to the class and are available through instances.",
        "The two types have different purposes.",
        "We will study both in this lesson."
      ]
    },
    {
      "kicker": "04 · Instance attributes",
      "title": "What Are Instance Attributes?",
      "body": "Instance attributes store information specific to one object. Different objects can have different values.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nprint(student1.name)\nprint(student2.name)",
      "language": "python",
      "output": "Mina\nAhmad"
    },
    {
      "kicker": "05 · Understanding self",
      "title": "What Does self Mean?",
      "body": "self refers to the current instance. It allows a method to access and modify the attributes of the object that called it.",
      "bullets": [
        "self.name belongs to the current object.",
        "self.age belongs to the current object.",
        "Each object receives its own instance attributes.",
        "self is a naming convention, not a Python keyword."
      ]
    },
    {
      "kicker": "06 · Creating attributes",
      "title": "Creating Attributes with __init__()",
      "body": "The __init__() method commonly initializes instance attributes when a new object is created.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\n\nprint(student1.name)\nprint(student1.age)",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "07 · Attribute assignment",
      "title": "Understanding self.name = name",
      "body": "The left side creates or updates an attribute on the object. The right side refers to the value received by the parameter.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "name is a parameter.",
        "self.name is an instance attribute.",
        "The parameter value is stored on the object."
      ]
    },
    {
      "kicker": "08 · Accessing attributes",
      "title": "Access Attributes with Dot Notation",
      "body": "Use the object name, a dot, and the attribute name to access an attribute.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nproduct = Product(\"Keyboard\", 1200)\n\nprint(product.name)\nprint(product.price)",
      "language": "python",
      "output": "Keyboard\n1200"
    },
    {
      "kicker": "09 · Updating attributes",
      "title": "Modify an Existing Attribute",
      "body": "You can change an instance attribute after creating an object.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)\n\nstudent.name = \"Sara\"\nprint(student.name)",
      "language": "python",
      "output": "Mina\nSara"
    },
    {
      "kicker": "10 · Adding attributes",
      "title": "Add an Attribute After Object Creation",
      "body": "Python allows you to add a new attribute to an individual object using dot notation.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent1.city = \"Kabul\"\n\nprint(student1.name)\nprint(student1.city)",
      "language": "python",
      "output": "Mina\nKabul"
    },
    {
      "kicker": "11 · Independent objects",
      "title": "Attributes Can Have Different Values",
      "body": "Two objects created from the same class can store different instance attribute values.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nprint(student1.name, student1.age)\nprint(student2.name, student2.age)",
      "language": "python",
      "output": "Mina 20\nAhmad 22"
    },
    {
      "kicker": "12 · Class attributes",
      "title": "What Are Class Attributes?",
      "body": "A class attribute is defined directly inside the class body, outside instance methods. It is associated with the class and can be accessed through the class or its instances.",
      "code": "class Student:\n    school = \"Future Academy\"\n\nstudent1 = Student()\nstudent2 = Student()\n\nprint(Student.school)\nprint(student1.school)\nprint(student2.school)",
      "language": "python",
      "output": "Future Academy\nFuture Academy\nFuture Academy"
    },
    {
      "kicker": "13 · Class vs instance",
      "title": "Class Attributes and Instance Attributes",
      "body": "Class attributes are shared through the class, while instance attributes store values specific to each object.",
      "code": "class Student:\n    school = \"Future Academy\"\n\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\")\n\nprint(student1.school, student1.name)\nprint(student2.school, student2.name)",
      "language": "python",
      "output": "Future Academy Mina\nFuture Academy Ahmad"
    },
    {
      "kicker": "14 · Shared information",
      "title": "When Should We Use Class Attributes?",
      "body": "Use a class attribute when a value should be shared by instances unless an instance has its own overriding attribute.",
      "code": "class Employee:\n    company = \"ABC Company\"\n\n    def __init__(self, name):\n        self.name = name\n\nemployee1 = Employee(\"Ali\")\nemployee2 = Employee(\"Sara\")\n\nprint(employee1.company)\nprint(employee2.company)",
      "language": "python",
      "output": "ABC Company\nABC Company",
      "bullets": [
        "Company name is shared.",
        "Employee names are individual.",
        "This keeps common information in one class attribute."
      ]
    },
    {
      "kicker": "15 · Updating class attributes",
      "title": "Change a Class Attribute",
      "body": "Changing an attribute through the class changes the class-level value that instances without their own attribute will find.",
      "code": "class Student:\n    school = \"Old School\"\n\nstudent1 = Student()\nstudent2 = Student()\n\nStudent.school = \"New School\"\n\nprint(student1.school)\nprint(student2.school)",
      "language": "python",
      "output": "New School\nNew School"
    },
    {
      "kicker": "16 · Attribute shadowing",
      "title": "An Instance Can Override a Class Attribute",
      "body": "Assigning an attribute through an instance creates or updates an instance attribute. It can hide the class attribute when accessed through that instance.",
      "code": "class Student:\n    school = \"Future Academy\"\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.school = \"New Academy\"\n\nprint(student1.school)\nprint(student2.school)\nprint(Student.school)",
      "language": "python",
      "output": "New Academy\nFuture Academy\nFuture Academy"
    },
    {
      "kicker": "17 · Important distinction",
      "title": "Why Did the Other Object Not Change?",
      "body": "student1.school = ... creates an instance attribute on student1. It does not change the class attribute or student2.",
      "bullets": [
        "student1 has its own school attribute.",
        "student2 still finds the class attribute.",
        "Student.school remains unchanged.",
        "Use Student.school = ... to update the class attribute."
      ]
    },
    {
      "kicker": "18 · Attribute lookup",
      "title": "How Python Finds an Attribute",
      "body": "For ordinary instance attribute lookup, Python first checks the instance and then searches the class and its inheritance hierarchy.",
      "code": "class Student:\n    school = \"Future Academy\"\n\nstudent = Student()\nstudent.name = \"Mina\"\n\nprint(student.name)\nprint(student.school)",
      "language": "python",
      "output": "Mina\nFuture Academy",
      "bullets": [
        "name is found on the instance.",
        "school is found on the class.",
        "The instance can use attributes defined by its class."
      ]
    },
    {
      "kicker": "19 · Class attribute caution",
      "title": "Be Careful with Mutable Class Attributes",
      "body": "A mutable class attribute, such as a list, can be shared by instances. Changing it through one instance may affect what other instances see.",
      "code": "class Student:\n    subjects = []\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.subjects.append(\"Python\")\n\nprint(student1.subjects)\nprint(student2.subjects)",
      "language": "python",
      "output": "['Python']\n['Python']"
    },
    {
      "kicker": "20 · Better design",
      "title": "Use Instance Attributes for Individual Lists",
      "body": "If each object needs its own list, create that list inside __init__() rather than using one shared mutable class attribute.",
      "code": "class Student:\n    def __init__(self):\n        self.subjects = []\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.subjects.append(\"Python\")\n\nprint(student1.subjects)\nprint(student2.subjects)",
      "language": "python",
      "output": "['Python']\n[]"
    },
    {
      "kicker": "21 · Dynamic attributes",
      "title": "Python Objects Can Have Dynamic Attributes",
      "body": "For ordinary user-defined classes, Python generally allows new instance attributes to be added after object creation.",
      "code": "class Product:\n    pass\n\nproduct = Product()\nproduct.name = \"Mouse\"\nproduct.price = 500\n\nprint(product.name)\nprint(product.price)",
      "language": "python",
      "output": "Mouse\n500"
    },
    {
      "kicker": "22 · Attribute existence",
      "title": "Check Whether an Attribute Exists",
      "body": "Use hasattr() to check whether an object has an attribute with a given name.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\n\nprint(hasattr(student, \"name\"))\nprint(hasattr(student, \"age\"))",
      "language": "python",
      "output": "True\nFalse"
    },
    {
      "kicker": "23 · Dynamic access",
      "title": "Read an Attribute with getattr()",
      "body": "getattr() retrieves an attribute by name. It can also receive a default value if the attribute is missing.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\n\nprint(getattr(student, \"name\"))\nprint(getattr(student, \"age\", \"Not available\"))",
      "language": "python",
      "output": "Mina\nNot available"
    },
    {
      "kicker": "24 · Dynamic assignment",
      "title": "Set an Attribute with setattr()",
      "body": "setattr() creates or updates an attribute using its name as a string.",
      "code": "class Student:\n    pass\n\nstudent = Student()\n\nsetattr(student, \"name\", \"Mina\")\nsetattr(student, \"age\", 20)\n\nprint(student.name)\nprint(student.age)",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "25 · Attribute deletion",
      "title": "Delete an Attribute",
      "body": "Use del with dot notation or delattr() to remove an attribute from an object.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(hasattr(student, \"name\"))\n\ndel student.name\n\nprint(hasattr(student, \"name\"))",
      "language": "python",
      "output": "True\nFalse"
    },
    {
      "kicker": "26 · Attribute deletion",
      "title": "Using delattr()",
      "body": "delattr() removes an attribute by using the object's reference and the attribute name.",
      "code": "class Product:\n    pass\n\nproduct = Product()\nproduct.price = 1200\n\nprint(product.price)\ndelattr(product, \"price\")\nprint(hasattr(product, \"price\"))",
      "language": "python",
      "output": "1200\nFalse"
    },
    {
      "kicker": "27 · Inspecting objects",
      "title": "Inspect Object Attributes with vars()",
      "body": "For a typical object with an instance __dict__, vars() returns the dictionary of its instance attributes.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent = Student(\"Mina\", 20)\n\nprint(vars(student))",
      "language": "python",
      "output": "{'name': 'Mina', 'age': 20}"
    },
    {
      "kicker": "28 · Inspecting objects",
      "title": "Using __dict__",
      "body": "Many ordinary Python objects store their instance attributes in a dictionary called __dict__.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nstudent.age = 20\n\nprint(student.__dict__)",
      "language": "python",
      "output": "{'name': 'Mina', 'age': 20}",
      "bullets": [
        "__dict__ shows the instance attribute dictionary.",
        "It does not automatically list every attribute available through the class.",
        "Some classes use slots or other mechanisms and may not have an instance __dict__."
      ]
    },
    {
      "kicker": "29 · Attribute naming",
      "title": "Choose Meaningful Attribute Names",
      "body": "Good attribute names make objects easier to understand and maintain.",
      "bullets": [
        "Use name instead of n.",
        "Use price instead of p.",
        "Use student_id instead of id when it represents a student identifier.",
        "Follow Python naming conventions such as snake_case."
      ]
    },
    {
      "kicker": "30 · Common mistake",
      "title": "Forgetting self",
      "body": "Inside an instance method, use self to create or access an instance attribute.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "31 · Common mistake",
      "title": "Confusing a Local Variable with an Attribute",
      "body": "A local variable exists inside a method, while an instance attribute is stored on the object through self.",
      "code": "class Student:\n    def show(self):\n        name = \"Mina\"\n        self.city = \"Kabul\"\n\nstudent = Student()\nstudent.show()\n\nprint(student.city)\n# print(student.name)  # NameError: name is local to show()",
      "language": "python",
      "output": "Kabul"
    },
    {
      "kicker": "32 · Common mistake",
      "title": "Class Attribute vs Instance Attribute",
      "body": "Assigning a value through an instance may create an instance attribute instead of changing the class attribute.",
      "code": "class Student:\n    school = \"Future Academy\"\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.school = \"New Academy\"\n\nprint(student1.school)\nprint(student2.school)",
      "language": "python",
      "output": "New Academy\nFuture Academy"
    },
    {
      "kicker": "33 · Common mistake",
      "title": "Accessing a Missing Attribute",
      "body": "Accessing an attribute that does not exist on the instance or its class can raise AttributeError.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\n\nprint(student.name)\n# print(student.age)  # AttributeError",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "34 · Practical example",
      "title": "Student Management System",
      "body": "A Student object can store personal and academic information as instance attributes.",
      "code": "class Student:\n    school = \"Future Academy\"\n\n    def __init__(self, name, age, score):\n        self.name = name\n        self.age = age\n        self.score = score\n\nstudent = Student(\"Mina\", 20, 95)\n\nprint(student.name)\nprint(student.age)\nprint(student.score)\nprint(student.school)",
      "language": "python",
      "output": "Mina\n20\n95\nFuture Academy"
    },
    {
      "kicker": "35 · Practical example",
      "title": "Product Attributes in an Inventory System",
      "body": "A Product object can store its name, price, and available quantity.",
      "code": "class Product:\n    def __init__(self, name, price, quantity):\n        self.name = name\n        self.price = price\n        self.quantity = quantity\n\nproduct = Product(\"Keyboard\", 1200, 10)\n\nprint(product.name)\nprint(product.price)\nprint(product.quantity)",
      "language": "python",
      "output": "Keyboard\n1200\n10"
    },
    {
      "kicker": "36 · Practical example",
      "title": "Updating Product Quantity",
      "body": "Attributes can be updated when the information about an object changes.",
      "code": "class Product:\n    def __init__(self, name, quantity):\n        self.name = name\n        self.quantity = quantity\n\nproduct = Product(\"Mouse\", 10)\nprint(product.quantity)\n\nproduct.quantity = 15\nprint(product.quantity)",
      "language": "python",
      "output": "10\n15"
    },
    {
      "kicker": "37 · Practice",
      "title": "Create Student Attributes",
      "body": "Create a Student class with name, age, and city attributes.",
      "bullets": [
        "Initialize all three attributes using __init__().",
        "Create two Student objects.",
        "Give each object different information.",
        "Print the attributes of both objects."
      ]
    },
    {
      "kicker": "38 · Practice solution",
      "title": "Student Attributes Solution",
      "body": "Each object stores its own values through instance attributes.",
      "code": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\nstudent1 = Student(\"Mina\", 20, \"Kabul\")\nstudent2 = Student(\"Ahmad\", 22, \"Herat\")\n\nprint(student1.name, student1.age, student1.city)\nprint(student2.name, student2.age, student2.city)",
      "language": "python",
      "output": "Mina 20 Kabul\nAhmad 22 Herat"
    },
    {
      "kicker": "39 · Practice",
      "title": "Class and Instance Attributes",
      "body": "Create an Employee class with a shared company attribute and individual name and salary attributes.",
      "bullets": [
        "Set company as a class attribute.",
        "Set name and salary as instance attributes.",
        "Create two employee objects.",
        "Change the company through the class.",
        "Display the information of both employees."
      ]
    },
    {
      "kicker": "40 · Practice solution",
      "title": "Employee Attributes Solution",
      "body": "The company attribute is shared through the class, while name and salary belong to individual objects.",
      "code": "class Employee:\n    company = \"ABC Company\"\n\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\nemployee1 = Employee(\"Ali\", 15000)\nemployee2 = Employee(\"Sara\", 18000)\n\nEmployee.company = \"XYZ Company\"\n\nprint(employee1.name, employee1.salary, employee1.company)\nprint(employee2.name, employee2.salary, employee2.company)",
      "language": "python",
      "output": "Ali 15000 XYZ Company\nSara 18000 XYZ Company"
    },
    {
      "kicker": "41 · Knowledge check",
      "title": "Quick Quiz: Instance Attributes",
      "body": "Where is self.name stored?",
      "bullets": [
        "A. In the current object's attributes",
        "B. In a Python module",
        "C. In a loop",
        "D. In a comment"
      ]
    },
    {
      "kicker": "42 · Knowledge check",
      "title": "Quick Quiz: Class Attributes",
      "body": "Where is a class attribute normally defined?",
      "bullets": [
        "A. Inside every object separately",
        "B. Directly in the class body",
        "C. Only inside a loop",
        "D. Inside a string"
      ]
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: Attribute Checking",
      "body": "Which function checks whether an object has a named attribute?",
      "bullets": [
        "A. getattr()",
        "B. hasattr()",
        "C. setattr()",
        "D. type()"
      ]
    },
    {
      "kicker": "44 · Knowledge check",
      "title": "Quick Quiz: Attribute Access",
      "body": "Which function reads an attribute using its name as a string?",
      "bullets": [
        "A. getattr()",
        "B. hasattr()",
        "C. delattr()",
        "D. print()"
      ]
    },
    {
      "kicker": "45 · Summary",
      "title": "What Have We Learned?",
      "body": "Attributes store the information associated with classes and objects.",
      "bullets": [
        "Attributes describe an object's properties.",
        "Instance attributes belong to individual objects.",
        "Class attributes are associated with the class.",
        "self refers to the current instance.",
        "Dot notation accesses and modifies attributes.",
        "hasattr(), getattr(), and setattr() provide dynamic attribute operations.",
        "vars() and __dict__ can help inspect instance attributes.",
        "Missing attributes can raise AttributeError."
      ]
    }
  ],
  "example": {
    "explanation": "This example demonstrates both class and instance attributes. The company name is shared through the class, while each employee has an individual name and salary. It also demonstrates how changing a class attribute affects instances that do not override it.",
    "code": "class Employee:\n    company = \"ABC Company\"\n\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Salary: {self.salary}\")\n        print(f\"Company: {self.company}\")\n\nemployee1 = Employee(\"Ali\", 15000)\nemployee2 = Employee(\"Sara\", 18000)\n\nemployee1.show_info()\nprint(\"---\")\nemployee2.show_info()",
    "language": "python",
    "output": "Name: Ali\nSalary: 15000\nCompany: ABC Company\n---\nName: Sara\nSalary: 18000\nCompany: ABC Company"
  },
  "commonMistakes": [
    "Forgetting to use self when creating instance attributes inside instance methods.",
    "Confusing a local variable with an instance attribute.",
    "Confusing class attributes with instance attributes.",
    "Assuming that assigning student1.school changes Student.school.",
    "Assuming every instance attribute must be declared in __init__().",
    "Accessing an attribute before it has been created.",
    "Using mutable class attributes for data that should be independent for each object.",
    "Thinking that self is a reserved Python keyword.",
    "Confusing an attribute's name with its value.",
    "Assuming vars() always lists every attribute accessible through an object."
  ],
  "exercise": {
    "question": "Create a LibraryBook class. Define a class attribute library_name with the value \"Central Library\". In __init__(), create instance attributes title, author, and available. Create two book objects with different information. Display their attributes. Then change the availability of the first book to False and show that the second book remains unchanged. Finally, use hasattr() to check whether the first book has an attribute named author.",
    "hint": "Use self.title, self.author, and self.available for instance attributes. Use LibraryBook.library_name for the shared class attribute. Remember that changing one object's instance attribute should not change another object's attribute."
  },
  "solution": {
    "explanation": "The LibraryBook class has one shared class attribute and three instance attributes. Each book stores its own title, author, and availability. Updating book1.available does not change book2.available. hasattr() confirms that the author attribute exists.",
    "code": "class LibraryBook:\n    library_name = \"Central Library\"\n\n    def __init__(self, title, author, available):\n        self.title = title\n        self.author = author\n        self.available = available\n\nbook1 = LibraryBook(\"Python Basics\", \"Ali\", True)\nbook2 = LibraryBook(\"Web Development\", \"Sara\", True)\n\nprint(book1.title, book1.author, book1.available)\nprint(book2.title, book2.author, book2.available)\n\nbook1.available = False\n\nprint(book1.available)\nprint(book2.available)\nprint(book1.library_name)\nprint(hasattr(book1, \"author\"))",
    "output": "Python Basics Ali True\nWeb Development Sara True\nFalse\nTrue\nCentral Library\nTrue"
  },
  "quiz": [
    {
      "question": "What is an attribute?",
      "options": [
        "A named value associated with an object or class",
        "A loop",
        "A Python comment",
        "A file extension"
      ],
      "answer": 0,
      "explanation": "Attributes store information associated with objects or classes."
    },
    {
      "question": "Which statement creates an instance attribute?",
      "options": [
        "name = \"Mina\"",
        "self.name = \"Mina\"",
        "class name",
        "return name"
      ],
      "answer": 1,
      "explanation": "self.name assigns the value to an attribute of the current instance."
    },
    {
      "question": "What does self refer to inside an instance method?",
      "options": [
        "The parent folder",
        "The current instance",
        "The Python interpreter",
        "The class name only"
      ],
      "answer": 1,
      "explanation": "self refers to the object whose instance method is being called."
    },
    {
      "question": "Where is a class attribute normally defined?",
      "options": [
        "Inside the class body, outside instance methods",
        "Only inside __init__()",
        "Inside every object separately",
        "Inside a for loop"
      ],
      "answer": 0,
      "explanation": "A class attribute is normally assigned directly in the class body."
    },
    {
      "question": "What happens when student1.school = \"New School\" is executed if school is a class attribute?",
      "options": [
        "The class attribute is always changed",
        "An instance attribute is created or updated on student1",
        "All objects are deleted",
        "The class is renamed"
      ],
      "answer": 1,
      "explanation": "Assignment through an instance creates or updates an instance attribute that can hide the class attribute."
    },
    {
      "question": "Which function checks whether an object has a named attribute?",
      "options": [
        "getattr()",
        "setattr()",
        "hasattr()",
        "delattr()"
      ],
      "answer": 2,
      "explanation": "hasattr() checks whether the named attribute can be found on the object."
    },
    {
      "question": "Which function retrieves an attribute using a string name?",
      "options": [
        "getattr()",
        "hasattr()",
        "setattr()",
        "type()"
      ],
      "answer": 0,
      "explanation": "getattr() retrieves a named attribute and can accept a default value."
    },
    {
      "question": "What can happen when a mutable class attribute list is changed through one instance?",
      "options": [
        "Only that instance always receives a separate list",
        "Other instances can see the same changed list",
        "The class is automatically deleted",
        "Python converts it into a tuple"
      ],
      "answer": 1,
      "explanation": "A mutable class attribute is shared unless an instance has its own separate attribute."
    },
    {
      "question": "What does del student.name do?",
      "options": [
        "Deletes the entire class",
        "Removes the name attribute from that instance",
        "Creates a new name attribute",
        "Changes the name to None"
      ],
      "answer": 1,
      "explanation": "del removes the specified attribute from the object when it is an instance attribute."
    },
    {
      "question": "Which error can occur when accessing a missing object attribute?",
      "options": [
        "SyntaxError",
        "AttributeError",
        "IndentationError",
        "StopIteration"
      ],
      "answer": 1,
      "explanation": "Python raises AttributeError when the requested attribute cannot be found."
    }
  ],
  "takeaways": [
    "Attributes store information associated with objects or classes.",
    "Instance attributes store individual object data.",
    "Class attributes represent information shared through the class.",
    "self refers to the current object inside an instance method.",
    "Dot notation is used to access and update attributes.",
    "Python allows dynamic attributes on many ordinary user-defined objects.",
    "hasattr(), getattr(), setattr(), and delattr() provide useful attribute operations.",
    "Mutable class attributes can accidentally share data between objects.",
    "vars() and __dict__ can help inspect instance attributes.",
    "An attempt to access a missing attribute can raise AttributeError."
  ],
  "teacherNotes": "Start by reviewing the Student objects from Lesson 82. Explain that objects need attributes to store information. First teach instance attributes using name and age, then explain self.name = name carefully by distinguishing the parameter from the object attribute. Demonstrate how two objects can store different values. Next introduce class attributes as shared information, such as a school or company name. Demonstrate the important difference between Student.school = value and student1.school = value. Use the mutable list example to explain why shared lists can be dangerous. Finish with hasattr(), getattr(), setattr(), and delattr() as useful built-in functions. Ask students to predict outputs before executing examples. Avoid going deeply into descriptors, properties, or advanced attribute lookup because those topics are beyond this lesson.",
  "teachingTime": "55-65 minutes"
};
