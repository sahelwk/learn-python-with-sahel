
window.lessonData = window.lessonData || {};
window.lessonData[81] = {
  "id": 81,
  "title": "Classes",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "A class is a blueprint for creating objects. It defines the data and behavior that objects created from it can have.",
  "definition": "A class is a user-defined blueprint that groups data (attributes) and behavior (methods) into one structure.",
  "whyItMatters": "Classes help organize related data and functions, reduce repeated code, and make larger applications easier to maintain.",
  "objectives": [
    "Define a class and explain why it is used.",
    "Understand the relationship between a class and an object.",
    "Create a simple class using the class keyword.",
    "Identify attributes and methods.",
    "Understand the basic role of self and __init__.",
    "Create multiple objects from one class."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Object-Oriented Programming?",
      "body": "Object-Oriented Programming (OOP) is a programming approach that organizes code around objects. Objects combine data and behavior.",
      "bullets": [
        "Data describes what an object has.",
        "Behavior describes what an object can do.",
        "Python supports object-oriented programming.",
        "Classes are the foundation for creating our own objects."
      ]
    },
    {
      "kicker": "02 · Core idea",
      "title": "What Is a Class?",
      "body": "A class is like a blueprint or plan used to create objects.",
      "bullets": [
        "A class defines what information an object can store.",
        "A class can define what actions an object can perform.",
        "One class can create many objects.",
        "The class itself is not the same as an object."
      ]
    },
    {
      "kicker": "03 · Real-world example",
      "title": "Class and Object in Real Life",
      "body": "Think about a car design. The design is the blueprint, while each manufactured car is an individual object.",
      "bullets": [
        "Car is the class.",
        "A red car is one object.",
        "A blue car is another object.",
        "Both objects can follow the same design but have different values."
      ]
    },
    {
      "kicker": "04 · Comparison",
      "title": "Class vs Object",
      "body": "A class describes a structure. An object is a specific instance created from that class.",
      "bullets": [
        "Class: Student",
        "Object: student1",
        "Class: Product",
        "Object: product1",
        "Class: Car",
        "Object: my_car"
      ]
    },
    {
      "kicker": "05 · Syntax",
      "title": "Creating a Class",
      "body": "Use the class keyword followed by the class name and a colon. Indented code belongs to the class.",
      "code": "class Student:\n    pass",
      "language": "python",
      "output": "No output",
      "bullets": [
        "class is a Python keyword.",
        "Student is the class name.",
        "pass is a placeholder that does nothing.",
        "Class names normally use PascalCase."
      ]
    },
    {
      "kicker": "06 · Naming",
      "title": "Class Naming Convention",
      "body": "Python class names normally use PascalCase, where each word starts with a capital letter.",
      "code": "class StudentProfile:\n    pass\n\nclass BankAccount:\n    pass\n\nclass OnlineCourse:\n    pass",
      "language": "python",
      "bullets": [
        "StudentProfile is a clear class name.",
        "BankAccount is another example.",
        "student_profile is more commonly used for variables and functions."
      ]
    },
    {
      "kicker": "07 · Creating objects",
      "title": "How to Create an Object",
      "body": "Create an object by writing the class name followed by parentheses.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\n\nprint(student1)",
      "language": "python",
      "output": "<__main__.Student object at ...>",
      "bullets": [
        "Student() creates an object.",
        "student1 stores a reference to that object.",
        "The displayed memory-related information may differ each time."
      ]
    },
    {
      "kicker": "08 · Important concept",
      "title": "One Class, Multiple Objects",
      "body": "You can create many independent objects from the same class.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent2 = Student()\nstudent3 = Student()\n\nprint(type(student1))\nprint(type(student2))",
      "language": "python",
      "output": "<class '__main__.Student'>\n<class '__main__.Student'>",
      "bullets": [
        "All three objects come from Student.",
        "Each object is a separate instance.",
        "Objects can store different information."
      ]
    },
    {
      "kicker": "09 · Data",
      "title": "What Are Attributes?",
      "body": "Attributes are variables that store information related to an object.",
      "bullets": [
        "A student may have a name.",
        "A student may have an age.",
        "A product may have a price.",
        "A car may have a color."
      ]
    },
    {
      "kicker": "10 · First attribute",
      "title": "Adding an Attribute to an Object",
      "body": "You can assign an attribute to an object using dot notation.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent1.name = \"Mina\"\n\nprint(student1.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "student1 is the object.",
        "name is the attribute.",
        "The dot connects an object with its attribute."
      ]
    },
    {
      "kicker": "11 · Multiple attributes",
      "title": "Adding More Information",
      "body": "An object can store several attributes.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent1.name = \"Mina\"\nstudent1.age = 20\nstudent1.city = \"Kabul\"\n\nprint(student1.name)\nprint(student1.age)\nprint(student1.city)",
      "language": "python",
      "output": "Mina\n20\nKabul"
    },
    {
      "kicker": "12 · Object independence",
      "title": "Different Objects, Different Values",
      "body": "Objects created from the same class can hold different attribute values.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.name = \"Mina\"\nstudent2.name = \"Ahmad\"\n\nprint(student1.name)\nprint(student2.name)",
      "language": "python",
      "output": "Mina\nAhmad"
    },
    {
      "kicker": "13 · Methods",
      "title": "What Are Methods?",
      "body": "A method is a function defined inside a class. It describes an action that an object can perform.",
      "bullets": [
        "Attributes store information.",
        "Methods define behavior.",
        "Methods are written using def inside a class.",
        "Methods are called through objects using dot notation."
      ]
    },
    {
      "kicker": "14 · First method",
      "title": "Creating a Method",
      "body": "A method is defined inside the class using the def keyword.",
      "code": "class Student:\n    def introduce(self):\n        print(\"Hello, I am a student.\")\n\nstudent1 = Student()\nstudent1.introduce()",
      "language": "python",
      "output": "Hello, I am a student."
    },
    {
      "kicker": "15 · Important parameter",
      "title": "What Is self?",
      "body": "self refers to the current object. It allows a method to access that object's attributes and other methods.",
      "bullets": [
        "self is written as the first parameter of a normal instance method.",
        "It refers to the object calling the method.",
        "The name self is a strong Python convention.",
        "Python passes the object automatically when an instance method is called."
      ]
    },
    {
      "kicker": "16 · Understanding self",
      "title": "How self Works",
      "body": "When student1 calls introduce(), Python passes student1 as the first argument automatically.",
      "code": "class Student:\n    def introduce(self):\n        print(\"Hello from Student\")\n\nstudent1 = Student()\nstudent1.introduce()",
      "language": "python",
      "output": "Hello from Student",
      "bullets": [
        "You write student1.introduce().",
        "Python supplies student1 as self.",
        "You normally do not pass self manually."
      ]
    },
    {
      "kicker": "17 · Constructor",
      "title": "What Is __init__()?",
      "body": "__init__() is a special method that Python calls automatically when a new object is created.",
      "bullets": [
        "It is commonly used to initialize object attributes.",
        "It runs during object creation.",
        "It can receive values through parameters.",
        "It is often called the constructor in beginner explanations."
      ]
    },
    {
      "kicker": "18 · Syntax",
      "title": "Using __init__()",
      "body": "Define __init__() inside the class and use self to store information in the new object.",
      "code": "class Student:\n    def __init__(self):\n        self.name = \"Mina\"\n\nstudent1 = Student()\nprint(student1.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "19 · Parameters",
      "title": "Passing Values to __init__()",
      "body": "You can pass values when creating an object and receive them through __init__() parameters.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "name is a parameter.",
        "\"Mina\" is the argument.",
        "self.name stores the value in the object."
      ]
    },
    {
      "kicker": "20 · Step by step",
      "title": "How Object Initialization Works",
      "body": "Follow the process when Student(\"Mina\") creates an object.",
      "bullets": [
        "Python creates a new Student object.",
        "Python calls __init__() automatically.",
        "The value \"Mina\" is received by the name parameter.",
        "self.name = name stores the value in the object.",
        "The initialized object is assigned to student1."
      ]
    },
    {
      "kicker": "21 · Multiple objects",
      "title": "Creating Students with Different Names",
      "body": "The same class can initialize many objects with different values.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\")\nstudent3 = Student(\"Sara\")\n\nprint(student1.name)\nprint(student2.name)\nprint(student3.name)",
      "language": "python",
      "output": "Mina\nAhmad\nSara"
    },
    {
      "kicker": "22 · Multiple attributes",
      "title": "Initializing Several Attributes",
      "body": "The __init__() method can receive multiple parameters to initialize several attributes.",
      "code": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\nstudent1 = Student(\"Mina\", 20, \"Kabul\")\n\nprint(student1.name)\nprint(student1.age)\nprint(student1.city)",
      "language": "python",
      "output": "Mina\n20\nKabul"
    },
    {
      "kicker": "23 · Object behavior",
      "title": "Using Attributes Inside Methods",
      "body": "Methods can access the attributes of the current object through self.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        print(f\"My name is {self.name}\")\n\nstudent1 = Student(\"Mina\")\nstudent1.introduce()",
      "language": "python",
      "output": "My name is Mina"
    },
    {
      "kicker": "24 · Methods with parameters",
      "title": "Passing Arguments to Methods",
      "body": "Methods can receive additional arguments just like regular functions.",
      "code": "class Calculator:\n    def add(self, a, b):\n        print(a + b)\n\ncalc = Calculator()\ncalc.add(10, 5)",
      "language": "python",
      "output": "15",
      "bullets": [
        "self refers to the Calculator object.",
        "a and b receive the method arguments.",
        "add() performs the calculation."
      ]
    },
    {
      "kicker": "25 · Return values",
      "title": "Methods Can Return Values",
      "body": "A method can use return to send a result back to the caller.",
      "code": "class Calculator:\n    def multiply(self, a, b):\n        return a * b\n\ncalc = Calculator()\nresult = calc.multiply(4, 5)\nprint(result)",
      "language": "python",
      "output": "20"
    },
    {
      "kicker": "26 · Updating data",
      "title": "Changing an Object's Attribute",
      "body": "You can update an object's attribute after creating it.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.name)\n\nstudent1.name = \"Sara\"\nprint(student1.name)",
      "language": "python",
      "output": "Mina\nSara"
    },
    {
      "kicker": "27 · Object behavior",
      "title": "Updating Attributes Through Methods",
      "body": "A class method can update the attributes of the object it belongs to.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def change_name(self, new_name):\n        self.name = new_name\n\nstudent1 = Student(\"Mina\")\nstudent1.change_name(\"Sara\")\nprint(student1.name)",
      "language": "python",
      "output": "Sara"
    },
    {
      "kicker": "28 · Practical example",
      "title": "A Simple Product Class",
      "body": "A product object can store its name and price.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nproduct1 = Product(\"Keyboard\", 1200)\n\nprint(product1.name)\nprint(product1.price)",
      "language": "python",
      "output": "Keyboard\n1200"
    },
    {
      "kicker": "29 · Practical example",
      "title": "A Product Method",
      "body": "Add a method to display product information.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def show_info(self):\n        print(f\"Product: {self.name}\")\n        print(f\"Price: {self.price}\")\n\nproduct1 = Product(\"Mouse\", 500)\nproduct1.show_info()",
      "language": "python",
      "output": "Product: Mouse\nPrice: 500"
    },
    {
      "kicker": "30 · Practical example",
      "title": "A Simple Bank Account",
      "body": "A bank account object can store an account holder's name and balance.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\naccount1 = BankAccount(\"Ahmad\", 5000)\n\nprint(account1.owner)\nprint(account1.balance)",
      "language": "python",
      "output": "Ahmad\n5000"
    },
    {
      "kicker": "31 · Practical example",
      "title": "Adding Deposit Behavior",
      "body": "A deposit method can increase the account balance.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\naccount1 = BankAccount(\"Ahmad\", 5000)\naccount1.deposit(1000)\n\nprint(account1.balance)",
      "language": "python",
      "output": "6000"
    },
    {
      "kicker": "32 · Practical example",
      "title": "Adding a Withdrawal Method",
      "body": "A withdrawal method can subtract money after checking the available balance.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def withdraw(self, amount):\n        if amount <= self.balance:\n            self.balance -= amount\n            print(\"Withdrawal successful\")\n        else:\n            print(\"Insufficient balance\")\n\naccount1 = BankAccount(\"Ahmad\", 5000)\naccount1.withdraw(1500)\nprint(account1.balance)",
      "language": "python",
      "output": "Withdrawal successful\n3500"
    },
    {
      "kicker": "33 · Important distinction",
      "title": "Instance Attributes",
      "body": "Instance attributes belong to individual objects. Each object can have its own value.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\")\n\nprint(student1.name)\nprint(student2.name)",
      "language": "python",
      "output": "Mina\nAhmad",
      "bullets": [
        "self.name is an instance attribute.",
        "student1 and student2 store different names.",
        "Changing one object's name does not automatically change the other."
      ]
    },
    {
      "kicker": "34 · Class attributes",
      "title": "What Are Class Attributes?",
      "body": "A class attribute is defined directly inside the class, outside its methods. It is shared through the class unless an object overrides it with its own attribute.",
      "code": "class Student:\n    school = \"Kabul Academy\"\n\nstudent1 = Student()\nstudent2 = Student()\n\nprint(student1.school)\nprint(student2.school)\nprint(Student.school)",
      "language": "python",
      "output": "Kabul Academy\nKabul Academy\nKabul Academy"
    },
    {
      "kicker": "35 · Comparison",
      "title": "Class Attributes vs Instance Attributes",
      "body": "Class attributes are defined on the class, while instance attributes are usually defined using self.",
      "bullets": [
        "school is a class attribute.",
        "name is an instance attribute.",
        "Class attributes can provide shared information.",
        "Instance attributes store object-specific information."
      ],
      "code": "class Student:\n    school = \"Kabul Academy\"\n\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.school)\nprint(student1.name)",
      "language": "python",
      "output": "Kabul Academy\nMina"
    },
    {
      "kicker": "36 · Common mistake",
      "title": "Forgetting self",
      "body": "An ordinary instance method needs self as its first parameter so it can access the current object.",
      "code": "class Student:\n    def introduce():\n        print(\"Hello\")\n\nstudent1 = Student()\n# student1.introduce()  # Raises TypeError",
      "language": "python",
      "bullets": [
        "The method is missing its self parameter.",
        "Calling it through an object automatically passes that object.",
        "Correct the definition by adding self."
      ]
    },
    {
      "kicker": "37 · Common mistake",
      "title": "Using self Correctly",
      "body": "Write self as the first parameter of a normal instance method.",
      "code": "class Student:\n    def introduce(self):\n        print(\"Hello\")\n\nstudent1 = Student()\nstudent1.introduce()",
      "language": "python",
      "output": "Hello"
    },
    {
      "kicker": "38 · Common mistake",
      "title": "Confusing name with self.name",
      "body": "A parameter and an object attribute are different. Use self.name to store the value on the object.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "name is a local parameter in __init__().",
        "self.name is an attribute stored on the object.",
        "The assignment copies the received value into the attribute."
      ]
    },
    {
      "kicker": "39 · Common mistake",
      "title": "Forgetting Parentheses",
      "body": "Use parentheses when creating an object from a class.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nprint(type(student1))",
      "language": "python",
      "output": "<class '__main__.Student'>",
      "bullets": [
        "Student refers to the class itself.",
        "Student() creates an object.",
        "Remember the parentheses."
      ]
    },
    {
      "kicker": "40 · Review",
      "title": "Classes: Key Vocabulary",
      "body": "Review the main terms before practicing.",
      "bullets": [
        "Class: a blueprint for creating objects.",
        "Object: an instance of a class.",
        "Attribute: data stored on an object or class.",
        "Method: a function defined inside a class.",
        "self: a reference to the current object.",
        "__init__(): initializes a new object."
      ]
    },
    {
      "kicker": "41 · Practice",
      "title": "Build a Student Class",
      "body": "Create a Student class with name and age attributes, then create two different student objects.",
      "bullets": [
        "Use __init__() to initialize the attributes.",
        "Create student1 with Mina, age 20.",
        "Create student2 with Ahmad, age 22.",
        "Print both students' information."
      ]
    },
    {
      "kicker": "42 · Practice solution",
      "title": "Student Class Solution",
      "body": "Compare your code with this solution.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nprint(student1.name, student1.age)\nprint(student2.name, student2.age)",
      "language": "python",
      "output": "Mina 20\nAhmad 22"
    },
    {
      "kicker": "43 · Practice",
      "title": "Add a Method",
      "body": "Add a show_info() method to the Student class. It should display the student's name and age.",
      "bullets": [
        "Use self inside the method.",
        "Use an f-string to format the message.",
        "Call the method for both objects."
      ]
    },
    {
      "kicker": "44 · Practice solution",
      "title": "Method Solution",
      "body": "A method can use the object's attributes to display information.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}, Age: {self.age}\")\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nstudent1.show_info()\nstudent2.show_info()",
      "language": "python",
      "output": "Name: Mina, Age: 20\nName: Ahmad, Age: 22"
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Classes",
      "body": "What is a class in Python?",
      "bullets": [
        "A. A loop structure",
        "B. A blueprint for creating objects",
        "C. A type of comment",
        "D. A file extension"
      ]
    },
    {
      "kicker": "46 · Knowledge check",
      "title": "Quick Quiz: Objects",
      "body": "What does Student() do when Student is a class?",
      "bullets": [
        "A. Deletes the class",
        "B. Creates an object",
        "C. Imports a module",
        "D. Defines a variable inside the class"
      ]
    },
    {
      "kicker": "47 · Knowledge check",
      "title": "Quick Quiz: self",
      "body": "What does self refer to in a normal instance method?",
      "bullets": [
        "A. The current object",
        "B. The class name",
        "C. The Python interpreter",
        "D. A global variable"
      ]
    },
    {
      "kicker": "48 · Knowledge check",
      "title": "Quick Quiz: __init__()",
      "body": "When is __init__() normally called?",
      "bullets": [
        "A. When Python closes",
        "B. When a new object is initialized",
        "C. Every time an attribute is printed",
        "D. Only when a method returns"
      ]
    },
    {
      "kicker": "49 · Summary",
      "title": "What Have We Learned?",
      "body": "Classes help us create structured objects that combine information and behavior.",
      "bullets": [
        "Create classes with the class keyword.",
        "Create objects by calling the class.",
        "Store information in attributes.",
        "Define behavior using methods.",
        "Use self to access the current object.",
        "Use __init__() to initialize new objects."
      ]
    },
    {
      "kicker": "50 · Next step",
      "title": "Where Are Classes Used?",
      "body": "Classes are widely used in real-world applications.",
      "bullets": [
        "Student management systems",
        "Inventory and product management",
        "Banking applications",
        "Web application models",
        "Games and simulations",
        "The next lessons will explore more OOP concepts."
      ]
    }
  ],
  "example": {
    "explanation": "This example defines a Student class. The __init__() method initializes each object's name and age. The show_info() method displays the information stored in that object. Two independent objects are created from the same class.",
    "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Age: {self.age}\")\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nstudent1.show_info()\nstudent2.show_info()",
    "language": "python",
    "output": "Name: Mina\nAge: 20\nName: Ahmad\nAge: 22"
  },
  "commonMistakes": [
    "Forgetting the colon after the class definition.",
    "Using incorrect indentation inside the class.",
    "Forgetting self as the first parameter of an ordinary instance method.",
    "Confusing a class with an object.",
    "Writing Student instead of Student() when creating an object.",
    "Using name instead of self.name when storing an instance attribute.",
    "Forgetting that __init__() runs automatically during object initialization.",
    "Assuming all objects created from one class must have identical attribute values.",
    "Confusing class attributes with instance attributes.",
    "Trying to access an attribute that has not been created."
  ],
  "exercise": {
    "question": "Create a Car class with brand, model, and year attributes. Add a show_info() method that displays all three values. Then create two car objects with different information and call the method for both.",
    "hint": "Use __init__(self, brand, model, year) to initialize the attributes. Inside show_info(), access them through self."
  },
  "solution": {
    "explanation": "The Car class defines three attributes and one method. Each object receives its own brand, model, and year values.",
    "code": "class Car:\n    def __init__(self, brand, model, year):\n        self.brand = brand\n        self.model = model\n        self.year = year\n\n    def show_info(self):\n        print(f\"Brand: {self.brand}\")\n        print(f\"Model: {self.model}\")\n        print(f\"Year: {self.year}\")\n\ncar1 = Car(\"Toyota\", \"Corolla\", 2022)\ncar2 = Car(\"Honda\", \"Civic\", 2024)\n\ncar1.show_info()\ncar2.show_info()",
    "output": "Brand: Toyota\nModel: Corolla\nYear: 2022\nBrand: Honda\nModel: Civic\nYear: 2024"
  },
  "quiz": [
    {
      "question": "What is a class?",
      "options": [
        "A loop",
        "A blueprint for creating objects",
        "A Python comment",
        "A file"
      ],
      "answer": 1,
      "explanation": "A class defines the structure and behavior of objects."
    },
    {
      "question": "How do you create an object from Student?",
      "options": [
        "new Student",
        "class Student",
        "Student()",
        "object Student"
      ],
      "answer": 2,
      "explanation": "Calling Student() creates an instance of the Student class."
    },
    {
      "question": "What does self refer to in an instance method?",
      "options": [
        "The current object",
        "The parent folder",
        "The Python file",
        "The class keyword"
      ],
      "answer": 0,
      "explanation": "self refers to the object whose instance method is being called."
    },
    {
      "question": "What is the main purpose of __init__()?",
      "options": [
        "To stop a loop",
        "To initialize a new object",
        "To import a package",
        "To delete an attribute"
      ],
      "answer": 1,
      "explanation": "Python calls __init__() during object initialization so attributes can be set."
    },
    {
      "question": "Which statement creates an instance attribute?",
      "options": [
        "self.name = name",
        "name == self",
        "class.name",
        "return self"
      ],
      "answer": 0,
      "explanation": "Assigning to self.name stores an attribute on the current object."
    },
    {
      "question": "What is a method?",
      "options": [
        "A function defined inside a class",
        "A type of number",
        "A Python package",
        "A variable outside a class"
      ],
      "answer": 0,
      "explanation": "A method is a function defined inside a class."
    },
    {
      "question": "Can one class create multiple objects?",
      "options": [
        "No",
        "Only two",
        "Yes",
        "Only if it has no methods"
      ],
      "answer": 2,
      "explanation": "A class can be used to create many independent objects."
    },
    {
      "question": "What is the output of this code? class Test: pass; obj = Test(); print(type(obj).__name__)",
      "options": [
        "obj",
        "Test",
        "class",
        "None"
      ],
      "answer": 1,
      "explanation": "The object's type is Test, so its class name is printed."
    }
  ],
  "takeaways": [
    "A class is a blueprint for creating objects.",
    "An object is an instance of a class.",
    "Attributes store data related to an object.",
    "Methods define actions that objects can perform.",
    "self refers to the current object in an instance method.",
    "__init__() initializes a newly created object.",
    "One class can create many objects with different values.",
    "Class attributes can be shared, while instance attributes belong to individual objects."
  ],
  "teacherNotes": "Start with the real-world car blueprint analogy. Ask students to identify the class and objects before showing code. Demonstrate class creation, object creation, attributes, methods, self, and __init__() step by step. Pause before each output and ask students to predict the result. Let students create Student and Car classes themselves. Explain that self is supplied automatically when calling an instance method through an object. Keep inheritance, encapsulation, and polymorphism for later lessons.",
  "teachingTime": "50-60 minutes"
};
