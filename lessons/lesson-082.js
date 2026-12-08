
window.lessonData = window.lessonData || {};
window.lessonData[82] = {
  "id": 82,
  "title": "Objects",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "An object is an instance of a class. It represents a specific entity and can contain its own data and use methods defined by its class.",
  "definition": "An object is a specific instance created from a class. It can have attributes that store data and methods that define behavior.",
  "whyItMatters": "Objects allow programmers to represent real-world entities, organize related information, and build applications using reusable classes.",
  "objectives": [
    "Define an object and explain its relationship with a class.",
    "Create objects from existing classes.",
    "Access and modify object attributes.",
    "Call methods through objects.",
    "Understand that different objects can have different data.",
    "Recognize object identity, type, and references."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is an Object?",
      "body": "An object is an instance of a class. It is created from a class and can store information and use behaviors defined by that class.",
      "bullets": [
        "An object represents a specific entity.",
        "It can contain data called attributes.",
        "It can use actions called methods.",
        "Python programs use objects everywhere."
      ]
    },
    {
      "kicker": "02 · Real-world example",
      "title": "Objects in Everyday Life",
      "body": "Think about students in a school. Every student has individual information, such as a name, age, and student ID.",
      "bullets": [
        "Mina is one student object.",
        "Ahmad is another student object.",
        "Each student has different information.",
        "Both can follow the same Student class structure."
      ]
    },
    {
      "kicker": "03 · Class and object",
      "title": "Class vs Object",
      "body": "A class is a blueprint. An object is a specific instance created from that blueprint.",
      "bullets": [
        "Class: Student",
        "Object: student1",
        "Object: student2",
        "One class can create many objects."
      ]
    },
    {
      "kicker": "04 · Creating objects",
      "title": "How to Create an Object",
      "body": "To create an object, call the class name using parentheses.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent2 = Student()\n\nprint(type(student1))\nprint(type(student2))",
      "language": "python",
      "output": "<class '__main__.Student'>\n<class '__main__.Student'>"
    },
    {
      "kicker": "05 · Understanding the code",
      "title": "What Happens When We Create an Object?",
      "body": "When Python executes Student(), it creates a new instance of the Student class.",
      "bullets": [
        "Student is the class.",
        "Student() creates an object.",
        "student1 stores a reference to the object.",
        "student2 stores a reference to another object."
      ]
    },
    {
      "kicker": "06 · Object identity",
      "title": "Every Object Is Independent",
      "body": "Two objects created from the same class are separate instances. They can store different values.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.name = \"Mina\"\nstudent2.name = \"Ahmad\"\n\nprint(student1.name)\nprint(student2.name)",
      "language": "python",
      "output": "Mina\nAhmad"
    },
    {
      "kicker": "07 · Attributes",
      "title": "Object Attributes",
      "body": "Attributes are data associated with an object. They describe the object's properties.",
      "bullets": [
        "A student can have a name.",
        "A student can have an age.",
        "A product can have a price.",
        "A car can have a color."
      ]
    },
    {
      "kicker": "08 · Accessing attributes",
      "title": "Access Object Attributes",
      "body": "Use dot notation to access an object's attributes.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\n\nprint(student1.name)\nprint(student1.age)",
      "language": "python",
      "output": "Mina\n20",
      "bullets": [
        "student1 is the object.",
        "name and age are its attributes.",
        "The dot operator accesses an attribute."
      ]
    },
    {
      "kicker": "09 · Updating data",
      "title": "Modify Object Attributes",
      "body": "An object's attributes can be changed after the object has been created.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nprint(student1.name)\n\nstudent1.name = \"Sara\"\nprint(student1.name)",
      "language": "python",
      "output": "Mina\nSara"
    },
    {
      "kicker": "10 · Adding attributes",
      "title": "Adding a New Attribute",
      "body": "In Python, you can add an attribute to an individual object using dot notation.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent1.city = \"Kabul\"\n\nprint(student1.name)\nprint(student1.city)",
      "language": "python",
      "output": "Mina\nKabul",
      "bullets": [
        "name was initialized in the class.",
        "city was added directly to student1.",
        "Adding an attribute to one object does not automatically add it to other objects."
      ]
    },
    {
      "kicker": "11 · Methods",
      "title": "Objects Can Perform Actions",
      "body": "Methods are functions defined inside a class. Objects can call these methods to perform actions.",
      "code": "class Student:\n    def introduce(self):\n        print(\"Hello, I am a student.\")\n\nstudent1 = Student()\nstudent1.introduce()",
      "language": "python",
      "output": "Hello, I am a student."
    },
    {
      "kicker": "12 · Method behavior",
      "title": "Methods Can Use Object Data",
      "body": "A method can access the attributes of the object through self.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        print(f\"My name is {self.name}\")\n\nstudent1 = Student(\"Mina\")\nstudent1.introduce()",
      "language": "python",
      "output": "My name is Mina"
    },
    {
      "kicker": "13 · Multiple objects",
      "title": "Calling Methods on Different Objects",
      "body": "The same method can produce different results depending on which object calls it.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def introduce(self):\n        print(f\"Hello, I am {self.name}\")\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\")\n\nstudent1.introduce()\nstudent2.introduce()",
      "language": "python",
      "output": "Hello, I am Mina\nHello, I am Ahmad"
    },
    {
      "kicker": "14 · Methods with parameters",
      "title": "Objects Can Receive Information",
      "body": "A method can receive additional arguments and use them to perform an action.",
      "code": "class Calculator:\n    def add(self, a, b):\n        return a + b\n\ncalc = Calculator()\nresult = calc.add(10, 5)\n\nprint(result)",
      "language": "python",
      "output": "15"
    },
    {
      "kicker": "15 · Object state",
      "title": "What Is Object State?",
      "body": "Object state means the current values stored in an object's attributes.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\naccount = BankAccount(5000)\nprint(account.balance)\n\naccount.balance = 7000\nprint(account.balance)",
      "language": "python",
      "output": "5000\n7000",
      "bullets": [
        "The first balance is 5000.",
        "The balance is updated to 7000.",
        "The object's state has changed."
      ]
    },
    {
      "kicker": "16 · Object behavior",
      "title": "Changing State Through Methods",
      "body": "Objects can change their state through methods instead of directly modifying attributes.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\naccount = BankAccount(5000)\naccount.deposit(1000)\n\nprint(account.balance)",
      "language": "python",
      "output": "6000"
    },
    {
      "kicker": "17 · Identity",
      "title": "What Is Object Identity?",
      "body": "Every object has an identity that distinguishes it from other objects during its lifetime.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent2 = Student()\n\nprint(student1 is student2)",
      "language": "python",
      "output": "False",
      "bullets": [
        "student1 and student2 refer to different objects.",
        "The is operator checks whether two references point to the same object.",
        "Different objects can contain equal data but still have different identities."
      ]
    },
    {
      "kicker": "18 · Equality",
      "title": "Equality vs Identity",
      "body": "The == operator checks equality, while the is operator checks whether two references point to the same object.",
      "code": "list1 = [10, 20, 30]\nlist2 = [10, 20, 30]\n\nprint(list1 == list2)\nprint(list1 is list2)",
      "language": "python",
      "output": "True\nFalse",
      "bullets": [
        "== compares values.",
        "is compares object identity.",
        "Two separate lists can contain the same values."
      ]
    },
    {
      "kicker": "19 · References",
      "title": "Object References",
      "body": "A variable stores a reference to an object, not a separate copy of that object.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\nstudent1.name = \"Mina\"\n\nstudent2 = student1\nstudent2.name = \"Sara\"\n\nprint(student1.name)\nprint(student2.name)\nprint(student1 is student2)",
      "language": "python",
      "output": "Sara\nSara\nTrue"
    },
    {
      "kicker": "20 · Important concept",
      "title": "Two Variables, One Object",
      "body": "When one variable is assigned to another object reference, both variables can refer to the same object.",
      "bullets": [
        "student2 = student1 does not create a new object.",
        "Both variables refer to the same instance.",
        "Changing the object through either variable is visible through the other."
      ]
    },
    {
      "kicker": "21 · Object type",
      "title": "Checking an Object's Type",
      "body": "Use type() to discover the type or class of an object.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\n\nprint(type(student1))\nprint(type(100))\nprint(type(\"Python\"))",
      "language": "python",
      "output": "<class '__main__.Student'>\n<class 'int'>\n<class 'str'>"
    },
    {
      "kicker": "22 · Type checking",
      "title": "Using isinstance()",
      "body": "isinstance() checks whether an object is an instance of a specified class or one of its subclasses.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\n\nprint(isinstance(student1, Student))\nprint(isinstance(student1, str))",
      "language": "python",
      "output": "True\nFalse"
    },
    {
      "kicker": "23 · Built-in objects",
      "title": "Python Everything Is an Object",
      "body": "Python uses objects for many built-in data types and values.",
      "code": "name = \"Mina\"\nage = 20\nnumbers = [10, 20, 30]\n\nprint(type(name))\nprint(type(age))\nprint(type(numbers))",
      "language": "python",
      "output": "<class 'str'>\n<class 'int'>\n<class 'list'>",
      "bullets": [
        "A string is an object of type str.",
        "An integer is an object of type int.",
        "A list is an object of type list.",
        "Objects are not limited to classes we create ourselves."
      ]
    },
    {
      "kicker": "24 · Object methods",
      "title": "Built-in Objects Have Methods",
      "body": "Objects created from Python's built-in classes also provide methods.",
      "code": "name = \"python programming\"\nnumbers = [10, 20, 30]\n\nprint(name.upper())\nnumbers.append(40)\nprint(numbers)",
      "language": "python",
      "output": "PYTHON PROGRAMMING\n[10, 20, 30, 40]"
    },
    {
      "kicker": "25 · Object comparison",
      "title": "Objects Can Store Different Data",
      "body": "Objects from the same class can have different attribute values.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nproduct1 = Product(\"Keyboard\", 1200)\nproduct2 = Product(\"Mouse\", 500)\n\nprint(product1.name, product1.price)\nprint(product2.name, product2.price)",
      "language": "python",
      "output": "Keyboard 1200\nMouse 500"
    },
    {
      "kicker": "26 · Practical application",
      "title": "Objects in a Student System",
      "body": "A student management application can represent every student as an object.",
      "code": "class Student:\n    def __init__(self, name, age, score):\n        self.name = name\n        self.age = age\n        self.score = score\n\nstudent1 = Student(\"Mina\", 20, 95)\nstudent2 = Student(\"Ahmad\", 22, 88)\n\nprint(student1.name, student1.score)\nprint(student2.name, student2.score)",
      "language": "python",
      "output": "Mina 95\nAhmad 88"
    },
    {
      "kicker": "27 · Practical application",
      "title": "Objects in an Inventory System",
      "body": "A product object can store information about an item in an inventory.",
      "code": "class Product:\n    def __init__(self, name, price, quantity):\n        self.name = name\n        self.price = price\n        self.quantity = quantity\n\n    def show_info(self):\n        print(f\"{self.name}: {self.quantity} items\")\n\nproduct1 = Product(\"Keyboard\", 1200, 10)\nproduct1.show_info()",
      "language": "python",
      "output": "Keyboard: 10 items"
    },
    {
      "kicker": "28 · Practical application",
      "title": "Objects in a Banking System",
      "body": "A bank account object can store a balance and perform account operations.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\naccount1 = BankAccount(\"Ahmad\", 5000)\naccount1.deposit(1500)\n\nprint(account1.owner)\nprint(account1.balance)",
      "language": "python",
      "output": "Ahmad\n6500"
    },
    {
      "kicker": "29 · Object collections",
      "title": "Storing Multiple Objects in a List",
      "body": "A list can store multiple objects created from the same class.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudents = [\n    Student(\"Mina\"),\n    Student(\"Ahmad\"),\n    Student(\"Sara\")\n]\n\nfor student in students:\n    print(student.name)",
      "language": "python",
      "output": "Mina\nAhmad\nSara"
    },
    {
      "kicker": "30 · Object collections",
      "title": "Finding Information in Objects",
      "body": "You can loop through a collection of objects and access their attributes.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nproducts = [\n    Product(\"Keyboard\", 1200),\n    Product(\"Mouse\", 500),\n    Product(\"Monitor\", 8000)\n]\n\nfor product in products:\n    if product.price > 1000:\n        print(product.name)",
      "language": "python",
      "output": "Keyboard\nMonitor"
    },
    {
      "kicker": "31 · Common mistake",
      "title": "Confusing a Class with an Object",
      "body": "A class is the definition. An object is an instance created from that definition.",
      "code": "class Student:\n    pass\n\nstudent1 = Student()\n\nprint(type(Student))\nprint(type(student1))",
      "language": "python",
      "output": "<class 'type'>\n<class '__main__.Student'>"
    },
    {
      "kicker": "32 · Common mistake",
      "title": "Forgetting Parentheses",
      "body": "Writing a class name without parentheses refers to the class, not a newly created instance.",
      "code": "class Student:\n    pass\n\nstudent1 = Student\nstudent2 = Student()\n\nprint(type(student1))\nprint(type(student2))",
      "language": "python",
      "output": "<class 'type'>\n<class '__main__.Student'>"
    },
    {
      "kicker": "33 · Common mistake",
      "title": "Accessing an Attribute That Does Not Exist",
      "body": "Trying to access an attribute that has not been created can raise an AttributeError.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\n\nprint(student1.name)\n# print(student1.age)  # AttributeError",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "The class initializes name.",
        "The class does not initialize age.",
        "Create the attribute before accessing it."
      ]
    },
    {
      "kicker": "34 · Common mistake",
      "title": "Confusing References with Copies",
      "body": "Assigning one object variable to another does not automatically create a new independent object.",
      "code": "numbers1 = [10, 20]\nnumbers2 = numbers1\n\nnumbers2.append(30)\n\nprint(numbers1)\nprint(numbers2)",
      "language": "python",
      "output": "[10, 20, 30]\n[10, 20, 30]"
    },
    {
      "kicker": "35 · Common mistake",
      "title": "Using is Instead of ==",
      "body": "Use == to compare values and is to check whether two references point to the same object.",
      "code": "a = [1, 2, 3]\nb = [1, 2, 3]\n\nprint(a == b)\nprint(a is b)",
      "language": "python",
      "output": "True\nFalse"
    },
    {
      "kicker": "36 · Practice",
      "title": "Create Two Student Objects",
      "body": "Create a Student class and make two objects with different names and ages.",
      "bullets": [
        "Define the Student class.",
        "Initialize name and age.",
        "Create Mina and Ahmad objects.",
        "Print the information of both objects."
      ]
    },
    {
      "kicker": "37 · Practice solution",
      "title": "Student Objects Solution",
      "body": "Each object stores its own name and age.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nprint(student1.name, student1.age)\nprint(student2.name, student2.age)",
      "language": "python",
      "output": "Mina 20\nAhmad 22"
    },
    {
      "kicker": "38 · Practice",
      "title": "Create a Product Object",
      "body": "Create a Product class with name and price attributes. Add a method that displays product information.",
      "bullets": [
        "Create a Product class.",
        "Initialize name and price.",
        "Create two product objects.",
        "Call show_info() for both objects."
      ]
    },
    {
      "kicker": "39 · Practice solution",
      "title": "Product Objects Solution",
      "body": "The same method can display information from different objects.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def show_info(self):\n        print(f\"Product: {self.name}, Price: {self.price}\")\n\nproduct1 = Product(\"Keyboard\", 1200)\nproduct2 = Product(\"Mouse\", 500)\n\nproduct1.show_info()\nproduct2.show_info()",
      "language": "python",
      "output": "Product: Keyboard, Price: 1200\nProduct: Mouse, Price: 500"
    },
    {
      "kicker": "40 · Knowledge check",
      "title": "Quick Quiz: Objects",
      "body": "What is an object in Python?",
      "bullets": [
        "A. A loop",
        "B. An instance of a class",
        "C. A comment",
        "D. A file name"
      ]
    },
    {
      "kicker": "41 · Knowledge check",
      "title": "Quick Quiz: Object Attributes",
      "body": "What does student1.name access?",
      "bullets": [
        "A. The class name",
        "B. The name attribute of student1",
        "C. A Python module",
        "D. A new object"
      ]
    },
    {
      "kicker": "42 · Knowledge check",
      "title": "Quick Quiz: Object Identity",
      "body": "What does the is operator check?",
      "bullets": [
        "A. Whether two values are equal",
        "B. Whether two references point to the same object",
        "C. Whether a variable is a string",
        "D. Whether a class has a method"
      ]
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: Object Type",
      "body": "Which function checks whether an object belongs to a particular class?",
      "bullets": [
        "A. print()",
        "B. len()",
        "C. isinstance()",
        "D. input()"
      ]
    },
    {
      "kicker": "44 · Summary",
      "title": "What Have We Learned?",
      "body": "Objects are the individual instances used to represent entities in object-oriented programs.",
      "bullets": [
        "An object is an instance of a class.",
        "Objects contain attributes and use methods.",
        "One class can create many objects.",
        "Each object can have its own state.",
        "Variables hold references to objects.",
        "type() and isinstance() help identify object types.",
        "== compares values, while is checks identity."
      ]
    },
    {
      "kicker": "45 · Next step",
      "title": "Where Do We Use Objects?",
      "body": "Objects are used throughout real-world software applications.",
      "bullets": [
        "Student management systems",
        "Inventory and POS applications",
        "Banking systems",
        "Web application models",
        "Games and simulations",
        "The next lessons will explore object-oriented concepts in more detail."
      ]
    }
  ],
  "example": {
    "explanation": "This example creates two Student objects from one class. Each object stores its own name and age. The show_info() method uses the current object's attributes to display its information.",
    "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Age: {self.age}\")\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)\n\nstudent1.show_info()\nstudent2.show_info()",
    "language": "python",
    "output": "Name: Mina\nAge: 20\nName: Ahmad\nAge: 22"
  },
  "commonMistakes": [
    "Confusing a class with an object.",
    "Forgetting parentheses when creating an object.",
    "Assuming two objects from one class must contain identical data.",
    "Trying to access an attribute that does not exist.",
    "Confusing object attributes with local variables.",
    "Thinking that assigning one object variable to another always creates a copy.",
    "Using is when the intention is to compare values.",
    "Forgetting that methods can access object attributes through self.",
    "Assuming that adding an attribute to one instance automatically adds it to every instance.",
    "Confusing an object's type with its variable name."
  ],
  "exercise": {
    "question": "Create a Car class with brand, model, and year attributes. Create two objects with different values. Add a show_info() method and display the information for both cars. Finally, assign car1 to another variable named another_car and check whether both variables refer to the same object using is.",
    "hint": "Use __init__() to initialize the attributes, self to access object data, and the is operator to compare object identity."
  },
  "solution": {
    "explanation": "The Car class creates two independent objects. Each object stores its own information. The another_car variable receives a reference to the same object as car1, so the identity check returns True.",
    "code": "class Car:\n    def __init__(self, brand, model, year):\n        self.brand = brand\n        self.model = model\n        self.year = year\n\n    def show_info(self):\n        print(f\"Brand: {self.brand}\")\n        print(f\"Model: {self.model}\")\n        print(f\"Year: {self.year}\")\n\ncar1 = Car(\"Toyota\", \"Corolla\", 2022)\ncar2 = Car(\"Honda\", \"Civic\", 2024)\n\ncar1.show_info()\ncar2.show_info()\n\nanother_car = car1\nprint(car1 is another_car)",
    "output": "Brand: Toyota\nModel: Corolla\nYear: 2022\nBrand: Honda\nModel: Civic\nYear: 2024\nTrue"
  },
  "quiz": [
    {
      "question": "What is an object?",
      "options": [
        "A loop in Python",
        "An instance of a class",
        "A comment",
        "A file extension"
      ],
      "answer": 1,
      "explanation": "An object is a specific instance created from a class."
    },
    {
      "question": "Which syntax creates a new Student object?",
      "options": [
        "Student",
        "class Student",
        "Student()",
        "new Student"
      ],
      "answer": 2,
      "explanation": "Calling the class with parentheses creates an instance."
    },
    {
      "question": "What does student1.name access?",
      "options": [
        "The name attribute of student1",
        "The Python interpreter",
        "The class definition",
        "A new class"
      ],
      "answer": 0,
      "explanation": "Dot notation accesses an attribute belonging to an object."
    },
    {
      "question": "What does the is operator check?",
      "options": [
        "Whether two values are equal",
        "Whether two references point to the same object",
        "Whether a value is positive",
        "Whether a variable is a string"
      ],
      "answer": 1,
      "explanation": "is checks object identity, not ordinary value equality."
    },
    {
      "question": "What happens after student2 = student1?",
      "options": [
        "A new Student object is always created",
        "student2 refers to the same object as student1",
        "student1 is deleted",
        "The class is copied"
      ],
      "answer": 1,
      "explanation": "Assignment copies the object reference, not the object itself."
    },
    {
      "question": "Which function checks an object's type?",
      "options": [
        "input()",
        "print()",
        "type()",
        "range()"
      ],
      "answer": 2,
      "explanation": "type() returns the object's type."
    },
    {
      "question": "Which function checks whether an object is an instance of a class?",
      "options": [
        "isinstance()",
        "len()",
        "sum()",
        "open()"
      ],
      "answer": 0,
      "explanation": "isinstance() checks whether an object belongs to a specified class or its subclasses."
    },
    {
      "question": "What is the result of [1, 2] == [1, 2]?",
      "options": [
        "False",
        "True",
        "None",
        "Error"
      ],
      "answer": 1,
      "explanation": "The lists contain equal values, so == returns True."
    }
  ],
  "takeaways": [
    "An object is an instance of a class.",
    "A class can create many independent objects.",
    "Objects can store data in attributes.",
    "Objects can perform actions through methods.",
    "Object state is the current data stored in its attributes.",
    "Variables store references to objects.",
    "type() returns an object's type.",
    "isinstance() checks whether an object belongs to a class.",
    "== compares values, while is compares object identity."
  ],
  "teacherNotes": "Begin by reviewing the Student class from the previous lesson. Explain that the class is the blueprint and student1 or student2 are actual objects created from it. Use a real-world example with two students who have different names and ages. Demonstrate object creation, attribute access, attribute modification, and method calls. Spend extra time explaining references using student2 = student1, because beginners often assume this creates a new object. Demonstrate the difference between == and is using two separate lists with equal contents. Ask students to predict each output before running the code. Finish with the Car exercise. Do not move into inheritance or advanced object-oriented concepts yet.",
  "teachingTime": "50-60 minutes"
};
