
window.lessonData = window.lessonData || {};
window.lessonData[85] = {
  "id": 85,
  "title": "__init__",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "The __init__() method is a special Python method that initializes an object's attributes when a new instance is created.",
  "definition": "__init__() is a special instance method that Python calls automatically after a new object has been created. It is commonly used to initialize the object's attributes.",
  "whyItMatters": "The __init__() method allows objects to start with the information they need. It makes object creation organized, consistent, and easier to understand.",
  "objectives": [
    "Understand the purpose of the __init__() method.",
    "Recognize __init__() as a special method.",
    "Understand when Python calls __init__().",
    "Use self to initialize instance attributes.",
    "Pass arguments when creating objects.",
    "Use multiple parameters in __init__().",
    "Work with default parameter values.",
    "Understand the difference between initialization and ordinary methods.",
    "Recognize common __init__() mistakes."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is __init__()?",
      "body": "__init__() is a special method in Python that initializes an object's attributes when a new object is created.",
      "bullets": [
        "It is written inside a class.",
        "Python calls it automatically during normal object creation.",
        "It commonly assigns initial values to instance attributes.",
        "Its name starts and ends with two underscores."
      ]
    },
    {
      "kicker": "02 · Real-world example",
      "title": "Why Do We Need __init__()?",
      "body": "Imagine creating a student record. Every student should have information such as a name, age, and city from the beginning.",
      "bullets": [
        "Student 1: Mina, 20, Kabul.",
        "Student 2: Ahmad, 22, Herat.",
        "Each object needs its own information.",
        "__init__() helps initialize this information when each object is created."
      ]
    },
    {
      "kicker": "03 · Without __init__",
      "title": "Creating Attributes Without __init__()",
      "body": "You can create an object first and assign its attributes later, but this can make object initialization less organized.",
      "code": "class Student:\n    pass\n\nstudent = Student()\nstudent.name = \"Mina\"\nstudent.age = 20\n\nprint(student.name)\nprint(student.age)",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "04 · With __init__",
      "title": "Creating Attributes with __init__()",
      "body": "With __init__(), the object's initial attributes are assigned automatically during normal object creation.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent = Student(\"Mina\", 20)\n\nprint(student.name)\nprint(student.age)",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "05 · Special method",
      "title": "Why Is __init__() Special?",
      "body": "__init__() is special because Python recognizes its name and calls it automatically as part of normal instance creation.",
      "bullets": [
        "You do not normally call it directly.",
        "It runs when you create an object using ClassName().",
        "It receives the new instance as self.",
        "It can receive additional arguments."
      ]
    },
    {
      "kicker": "06 · Object creation",
      "title": "What Happens When We Create an Object?",
      "body": "When Python evaluates Student(\"Mina\", 20), it creates a new instance and then calls its initializer with the supplied arguments.",
      "code": "class Student:\n    def __init__(self, name, age):\n        print(\"Initializing student...\")\n        self.name = name\n        self.age = age\n\nstudent = Student(\"Mina\", 20)",
      "language": "python",
      "output": "Initializing student..."
    },
    {
      "kicker": "07 · Important distinction",
      "title": "Is __init__() the Constructor?",
      "body": "In everyday beginner explanations, __init__() is often called the constructor. More precisely, __new__() creates the object and __init__() initializes it.",
      "bullets": [
        "__new__() is responsible for creating and returning a new instance.",
        "__init__() initializes the already-created instance.",
        "Most beginner programs do not need to define __new__().",
        "For now, focus on using __init__() to initialize attributes."
      ]
    },
    {
      "kicker": "08 · Syntax",
      "title": "Basic Syntax of __init__()",
      "body": "The __init__() method is defined inside a class and normally receives self followed by any required parameters.",
      "code": "class ClassName:\n    def __init__(self, parameter1, parameter2):\n        self.attribute1 = parameter1\n        self.attribute2 = parameter2",
      "language": "python",
      "output": "This is a general syntax example. It does not create an object."
    },
    {
      "kicker": "09 · Understanding self",
      "title": "What Does self Mean in __init__()?",
      "body": "self represents the particular object being initialized. Each new object receives its own instance attributes.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\")\n\nprint(student1.name)\nprint(student2.name)",
      "language": "python",
      "output": "Mina\nAhmad"
    },
    {
      "kicker": "10 · Parameters",
      "title": "Understanding Parameters in __init__()",
      "body": "Parameters allow you to provide different information when creating different objects.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\", 20)\nstudent2 = Student(\"Ahmad\", 22)",
      "language": "python",
      "output": "No output. Two objects have been initialized."
    },
    {
      "kicker": "11 · Argument mapping",
      "title": "How Arguments Reach __init__()",
      "body": "When an object is created, Python passes the supplied arguments to the corresponding parameters of __init__().",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent = Student(\"Mina\", 20)",
      "language": "python",
      "output": "name receives \"Mina\" and age receives 20."
    },
    {
      "kicker": "12 · Attribute assignment",
      "title": "Understanding self.name = name",
      "body": "The right side is the parameter value. The left side is an attribute stored on the current object.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "name is a local parameter of __init__().",
        "self.name is an instance attribute.",
        "The assignment stores the parameter value on the object."
      ]
    },
    {
      "kicker": "13 · Multiple objects",
      "title": "One Class, Different Initial Values",
      "body": "The same class can create many objects, each initialized with different values.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nproduct1 = Product(\"Keyboard\", 1200)\nproduct2 = Product(\"Mouse\", 500)\n\nprint(product1.name, product1.price)\nprint(product2.name, product2.price)",
      "language": "python",
      "output": "Keyboard 1200\nMouse 500"
    },
    {
      "kicker": "14 · Multiple attributes",
      "title": "Initialize Many Attributes",
      "body": "A class can initialize several attributes inside the same __init__() method.",
      "code": "class Employee:\n    def __init__(self, name, age, department, salary):\n        self.name = name\n        self.age = age\n        self.department = department\n        self.salary = salary\n\nemployee = Employee(\"Ali\", 28, \"IT\", 25000)\n\nprint(employee.name)\nprint(employee.department)\nprint(employee.salary)",
      "language": "python",
      "output": "Ali\nIT\n25000"
    },
    {
      "kicker": "15 · Default parameters",
      "title": "Default Values in __init__()",
      "body": "You can give parameters default values so that an object can be created without supplying every argument.",
      "code": "class Student:\n    def __init__(self, name, age=18):\n        self.name = name\n        self.age = age\n\nstudent1 = Student(\"Mina\")\nstudent2 = Student(\"Ahmad\", 22)\n\nprint(student1.age)\nprint(student2.age)",
      "language": "python",
      "output": "18\n22"
    },
    {
      "kicker": "16 · Optional information",
      "title": "Why Use Default Values?",
      "body": "Default values make some object information optional while still providing a useful initial value.",
      "bullets": [
        "A user can have a default role.",
        "A product can have an initial quantity of zero.",
        "A bank account can start with a balance of zero.",
        "An argument can override its default value."
      ]
    },
    {
      "kicker": "17 · Keyword arguments",
      "title": "Use Keyword Arguments When Creating Objects",
      "body": "Keyword arguments let you specify parameter names explicitly when creating an object.",
      "code": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\nstudent = Student(\n    city=\"Kabul\",\n    name=\"Mina\",\n    age=20\n)\n\nprint(student.name, student.age, student.city)",
      "language": "python",
      "output": "Mina 20 Kabul"
    },
    {
      "kicker": "18 · Positional arguments",
      "title": "Understand Argument Order",
      "body": "When positional arguments are used, their order must match the parameter order in __init__().",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nstudent = Student(\"Mina\", 20)\n\nprint(student.name)\nprint(student.age)",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "19 · Common mistake",
      "title": "Missing Required Arguments",
      "body": "If __init__() requires arguments and you do not provide them, Python raises a TypeError.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n# Incorrect:\n# student = Student(\"Mina\")\n\n# Correct:\nstudent = Student(\"Mina\", 20)",
      "language": "python",
      "output": "The correct object is initialized successfully."
    },
    {
      "kicker": "20 · Common mistake",
      "title": "Passing Too Many Arguments",
      "body": "Do not pass more arguments than the initializer accepts unless it is designed to handle them.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n# Incorrect:\n# student = Student(\"Mina\", 20, \"Kabul\")\n\n# Correct:\nstudent = Student(\"Mina\", 20)",
      "language": "python",
      "output": "The correct object is initialized successfully."
    },
    {
      "kicker": "21 · No explicit initializer",
      "title": "What If We Do Not Define __init__()?",
      "body": "If a class does not define its own __init__(), it can use an inherited initializer. For a simple class with no relevant base initializer, the default object initializer accepts no extra arguments.",
      "code": "class Student:\n    pass\n\nstudent = Student()\nprint(type(student).__name__)",
      "language": "python",
      "output": "Student"
    },
    {
      "kicker": "22 · Empty initializer",
      "title": "Can __init__() Be Empty?",
      "body": "Yes. If you need to define __init__() but do not yet have initialization code, you can use pass as a placeholder.",
      "code": "class Student:\n    def __init__(self):\n        pass\n\nstudent = Student()\nprint(type(student).__name__)",
      "language": "python",
      "output": "Student"
    },
    {
      "kicker": "23 · Initial values",
      "title": "Set Initial Values Without Parameters",
      "body": "An initializer can assign fixed starting values even when no additional arguments are required.",
      "code": "class Light:\n    def __init__(self):\n        self.is_on = False\n        self.color = \"White\"\n\nlight = Light()\nprint(light.is_on)\nprint(light.color)",
      "language": "python",
      "output": "False\nWhite"
    },
    {
      "kicker": "24 · Mutable defaults",
      "title": "Avoid Mutable Default Values",
      "body": "Do not normally use a shared mutable list or dictionary as a default parameter. Create a new mutable value inside __init__() instead.",
      "code": "# Better approach:\nclass Student:\n    def __init__(self, subjects=None):\n        if subjects is None:\n            subjects = []\n        self.subjects = subjects\n\nstudent1 = Student()\nstudent2 = Student()\n\nstudent1.subjects.append(\"Python\")\n\nprint(student1.subjects)\nprint(student2.subjects)",
      "language": "python",
      "output": "['Python']\n[]"
    },
    {
      "kicker": "25 · Object initialization",
      "title": "Initialize Lists and Dictionaries",
      "body": "You can initialize collection attributes inside __init__() so that each object receives its own collection.",
      "code": "class ShoppingCart:\n    def __init__(self):\n        self.items = []\n        self.customer = {}\n\ncart = ShoppingCart()\ncart.items.append(\"Bread\")\ncart.customer[\"name\"] = \"Mina\"\n\nprint(cart.items)\nprint(cart.customer)",
      "language": "python",
      "output": "['Bread']\n{'name': 'Mina'}"
    },
    {
      "kicker": "26 · Initializer vs ordinary method",
      "title": "Difference Between __init__() and Other Methods",
      "body": "__init__() is called automatically during normal object creation, while ordinary methods are called when you explicitly invoke them.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n        print(\"Object initialized\")\n\n    def study(self):\n        print(\"Student is studying\")\n\nstudent = Student(\"Mina\")\nstudent.study()",
      "language": "python",
      "output": "Object initialized\nStudent is studying"
    },
    {
      "kicker": "27 · Calling __init__ again",
      "title": "Should We Call __init__() Manually?",
      "body": "You can technically call __init__() manually, but it is usually not the correct way to reset or initialize an existing object.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)\n\nstudent.__init__(\"Sara\")\nprint(student.name)",
      "language": "python",
      "output": "Mina\nSara",
      "bullets": [
        "The manual call runs the initializer again.",
        "It does not create a new object.",
        "Normally create a new object with Student(...) instead.",
        "Use a separate update method when an existing object needs to change."
      ]
    },
    {
      "kicker": "28 · Returning values",
      "title": "__init__() Should Not Return a Value",
      "body": "__init__() must return None. Returning another value from it causes a TypeError during object creation.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n        # Do not write: return self.name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "29 · Initialization",
      "title": "Initialize an Object's State",
      "body": "An object's initial state is the information stored in its attributes immediately after initialization.",
      "code": "class BankAccount:\n    def __init__(self, owner):\n        self.owner = owner\n        self.balance = 0\n        self.is_active = True\n\naccount = BankAccount(\"Ali\")\n\nprint(account.owner)\nprint(account.balance)\nprint(account.is_active)",
      "language": "python",
      "output": "Ali\n0\nTrue"
    },
    {
      "kicker": "30 · Practical example",
      "title": "Initialize a Product Object",
      "body": "A product needs initial information such as its name, price, and quantity.",
      "code": "class Product:\n    def __init__(self, name, price, quantity):\n        self.name = name\n        self.price = price\n        self.quantity = quantity\n\nproduct = Product(\"Keyboard\", 1200, 10)\n\nprint(product.name)\nprint(product.price)\nprint(product.quantity)",
      "language": "python",
      "output": "Keyboard\n1200\n10"
    },
    {
      "kicker": "31 · Practical example",
      "title": "Initialize a Car Object",
      "body": "The __init__() method can define the initial condition of a car.",
      "code": "class Car:\n    def __init__(self, brand, model):\n        self.brand = brand\n        self.model = model\n        self.speed = 0\n        self.is_running = False\n\ncar = Car(\"Toyota\", \"Corolla\")\n\nprint(car.brand)\nprint(car.speed)\nprint(car.is_running)",
      "language": "python",
      "output": "Toyota\n0\nFalse"
    },
    {
      "kicker": "32 · Practical example",
      "title": "Initialize a User Account",
      "body": "An account can start with default settings and values when its object is created.",
      "code": "class User:\n    def __init__(self, username, role=\"user\"):\n        self.username = username\n        self.role = role\n        self.is_active = True\n\nuser1 = User(\"mina\")\nuser2 = User(\"admin\", \"administrator\")\n\nprint(user1.username, user1.role)\nprint(user2.username, user2.role)",
      "language": "python",
      "output": "mina user\nadmin administrator"
    },
    {
      "kicker": "33 · Common mistake",
      "title": "Writing the Wrong Method Name",
      "body": "Python recognizes the exact special method name __init__. A misspelled name is just an ordinary method.",
      "code": "class Student:\n    def init(self):\n        self.name = \"Mina\"\n\nstudent = Student()\n# student.name does not exist yet.\n\nstudent.init()\nprint(student.name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "Correct: __init__",
        "Incorrect: init",
        "Use two underscores before and after init."
      ]
    },
    {
      "kicker": "34 · Common mistake",
      "title": "Forgetting self in __init__()",
      "body": "The first parameter of a normal instance initializer must accept the newly created instance.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "35 · Common mistake",
      "title": "Confusing Parameter and Attribute",
      "body": "A parameter is a local name inside the method. An attribute is stored on the object using self.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "36 · Common mistake",
      "title": "Forgetting to Initialize an Attribute",
      "body": "If an attribute is not created in __init__() or elsewhere, accessing it may raise AttributeError.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\nprint(student.name)\n# print(student.age)  # AttributeError",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "37 · Guided practice",
      "title": "Create a Student Class",
      "body": "Create a Student class and initialize its information when an object is created.",
      "bullets": [
        "Create a class named Student.",
        "Add name, age, and city parameters to __init__().",
        "Store all three values as instance attributes.",
        "Create two student objects with different values.",
        "Display their information."
      ]
    },
    {
      "kicker": "38 · Guided practice solution",
      "title": "Student Initialization Solution",
      "body": "Each Student object receives its own initial name, age, and city.",
      "code": "class Student:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\nstudent1 = Student(\"Mina\", 20, \"Kabul\")\nstudent2 = Student(\"Ahmad\", 22, \"Herat\")\n\nprint(student1.name, student1.age, student1.city)\nprint(student2.name, student2.age, student2.city)",
      "language": "python",
      "output": "Mina 20 Kabul\nAhmad 22 Herat"
    },
    {
      "kicker": "39 · Guided practice",
      "title": "Create a Bank Account",
      "body": "Create a BankAccount class with an owner and an optional starting balance.",
      "bullets": [
        "Create owner and balance parameters.",
        "Give balance a default value of zero.",
        "Initialize both instance attributes.",
        "Create one account using the default balance.",
        "Create another account with a starting balance of 5000."
      ]
    },
    {
      "kicker": "40 · Guided practice solution",
      "title": "Bank Account Initialization Solution",
      "body": "The default balance is used when no balance argument is supplied. A provided argument overrides the default.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\naccount1 = BankAccount(\"Ali\")\naccount2 = BankAccount(\"Sara\", 5000)\n\nprint(account1.owner, account1.balance)\nprint(account2.owner, account2.balance)",
      "language": "python",
      "output": "Ali 0\nSara 5000"
    },
    {
      "kicker": "41 · Knowledge check",
      "title": "Quick Quiz: Purpose",
      "body": "What is the main purpose of __init__()?",
      "bullets": [
        "A. To initialize an object's attributes",
        "B. To delete a class",
        "C. To create a loop",
        "D. To print every object automatically"
      ]
    },
    {
      "kicker": "42 · Knowledge check",
      "title": "Quick Quiz: Automatic Call",
      "body": "When is __init__() normally called?",
      "bullets": [
        "A. When an object is created",
        "B. Only when a loop starts",
        "C. When Python closes",
        "D. When a comment is written"
      ]
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: self",
      "body": "What does self represent inside __init__()?",
      "bullets": [
        "A. The current object",
        "B. The parameter name only",
        "C. The class file",
        "D. A Python package"
      ]
    },
    {
      "kicker": "44 · Knowledge check",
      "title": "Quick Quiz: Default Values",
      "body": "What happens when an optional argument is omitted?",
      "bullets": [
        "A. Python always raises an error",
        "B. Its default value is used",
        "C. The object is deleted",
        "D. The class is renamed"
      ]
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Initializer",
      "body": "Which statement about __init__() is correct?",
      "bullets": [
        "A. It must return a string",
        "B. It must return an integer",
        "C. It must return None",
        "D. It must return the object"
      ]
    },
    {
      "kicker": "46 · Summary",
      "title": "What Have We Learned?",
      "body": "__init__() initializes an object's attributes when a new instance is created.",
      "bullets": [
        "__init__() is a special instance method.",
        "Python calls it automatically during normal object creation.",
        "self refers to the object being initialized.",
        "Parameters provide initial values.",
        "Default values make some arguments optional.",
        "Each object can receive different initial values.",
        "__init__() initializes an object; it does not create the object itself.",
        "__init__() must return None."
      ]
    }
  ],
  "example": {
    "explanation": "This example demonstrates how __init__() initializes a bank account. Each account receives its own owner and balance. If no starting balance is provided, the balance defaults to zero.",
    "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n        self.is_active = True\n\n    def show_info(self):\n        print(f\"Owner: {self.owner}\")\n        print(f\"Balance: {self.balance}\")\n        print(f\"Active: {self.is_active}\")\n\naccount1 = BankAccount(\"Ali\")\naccount2 = BankAccount(\"Sara\", 5000)\n\naccount1.show_info()\nprint(\"---\")\naccount2.show_info()",
    "language": "python",
    "output": "Owner: Ali\nBalance: 0\nActive: True\n---\nOwner: Sara\nBalance: 5000\nActive: True"
  },
  "commonMistakes": [
    "Writing init() instead of __init__().",
    "Using only one underscore instead of two underscores on each side.",
    "Forgetting self as the first parameter of an instance initializer.",
    "Confusing a parameter with an instance attribute.",
    "Forgetting to assign a value using self.attribute_name.",
    "Providing too few or too many arguments when creating an object.",
    "Assuming __init__() creates the object rather than initializes it.",
    "Returning a non-None value from __init__().",
    "Calling __init__() manually when a separate update method would be clearer.",
    "Using a mutable list or dictionary as a shared default parameter.",
    "Assuming that an attribute exists even though it was never initialized."
  ],
  "exercise": {
    "question": "Create a Product class. Use __init__() to initialize name, price, and quantity. Give quantity a default value of zero. Create three product objects: one with all values provided, one using the default quantity, and one using keyword arguments. Display the information of all three products.",
    "hint": "Use self.name, self.price, and self.quantity inside __init__(). Set quantity=0 in the parameter list. Remember that positional arguments follow parameter order, while keyword arguments use parameter names."
  },
  "solution": {
    "explanation": "The Product class initializes three instance attributes. The quantity parameter has a default value of zero. The first object supplies all arguments, the second omits quantity, and the third uses keyword arguments.",
    "code": "class Product:\n    def __init__(self, name, price, quantity=0):\n        self.name = name\n        self.price = price\n        self.quantity = quantity\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Price: {self.price}\")\n        print(f\"Quantity: {self.quantity}\")\n\nproduct1 = Product(\"Keyboard\", 1200, 10)\nproduct2 = Product(\"Mouse\", 500)\nproduct3 = Product(name=\"Monitor\", price=8000, quantity=5)\n\nproduct1.show_info()\nprint(\"---\")\nproduct2.show_info()\nprint(\"---\")\nproduct3.show_info()",
    "output": "Name: Keyboard\nPrice: 1200\nQuantity: 10\n---\nName: Mouse\nPrice: 500\nQuantity: 0\n---\nName: Monitor\nPrice: 8000\nQuantity: 5"
  },
  "quiz": [
    {
      "question": "What is the main purpose of __init__()?",
      "options": [
        "To initialize an object's attributes",
        "To delete an object",
        "To create a loop",
        "To import a module"
      ],
      "answer": 0,
      "explanation": "__init__() assigns initial values to an object's attributes."
    },
    {
      "question": "When is __init__() normally called?",
      "options": [
        "When an object is created",
        "When a function is deleted",
        "When a comment is added",
        "When a loop ends"
      ],
      "answer": 0,
      "explanation": "Python calls __init__() automatically during normal instance creation."
    },
    {
      "question": "What does self represent inside __init__()?",
      "options": [
        "The current instance",
        "The class name as a string",
        "A local variable only",
        "The Python interpreter"
      ],
      "answer": 0,
      "explanation": "self refers to the object being initialized."
    },
    {
      "question": "Which is the correct special method name?",
      "options": [
        "init()",
        "_init_()",
        "__init__()",
        "initialize()"
      ],
      "answer": 2,
      "explanation": "The correct name has two underscores before and after init."
    },
    {
      "question": "What does self.name = name do?",
      "options": [
        "Creates or updates an instance attribute using the parameter value",
        "Creates a new class",
        "Deletes the parameter",
        "Prints the name automatically"
      ],
      "answer": 0,
      "explanation": "The right side is the parameter value and the left side stores it on the current object."
    },
    {
      "question": "What happens when a default parameter is omitted?",
      "options": [
        "The default value is used",
        "The class is deleted",
        "The object cannot exist",
        "Python always returns False"
      ],
      "answer": 0,
      "explanation": "Python uses the default parameter value when the caller omits that argument."
    },
    {
      "question": "Which method creates a new instance before initialization?",
      "options": [
        "__init__()",
        "__new__()",
        "print()",
        "append()"
      ],
      "answer": 1,
      "explanation": "__new__() is responsible for creating and returning the instance; __init__() initializes it."
    },
    {
      "question": "What must __init__() return?",
      "options": [
        "A string",
        "An integer",
        "None",
        "The object's name"
      ],
      "answer": 2,
      "explanation": "__init__() must return None. Returning another value causes a TypeError."
    },
    {
      "question": "What is the problem with a mutable list used as a default parameter?",
      "options": [
        "It may be shared across different object creations",
        "It always becomes a string",
        "It cannot store values",
        "It automatically creates a class"
      ],
      "answer": 0,
      "explanation": "Default argument values are created once when the function is defined, so a mutable default can be shared between calls."
    },
    {
      "question": "Does defining __init__() mean Python will create the object only when you call it manually?",
      "options": [
        "Yes, always",
        "No, Python calls it during normal object creation",
        "Only when a loop runs",
        "Only when using print()"
      ],
      "answer": 1,
      "explanation": "Python automatically invokes the initializer as part of normal object creation."
    }
  ],
  "takeaways": [
    "__init__() is a special method used to initialize new objects.",
    "Python normally calls __init__() automatically during object creation.",
    "self refers to the current instance.",
    "Instance attributes are commonly assigned using self.attribute_name.",
    "Parameters allow objects to receive different initial values.",
    "Default parameters make some initialization arguments optional.",
    "Keyword arguments make object creation more explicit.",
    "__new__() creates the instance, while __init__() initializes it.",
    "__init__() must return None.",
    "Avoid mutable default parameters such as [] and {}."
  ],
  "teacherNotes": "Begin by reviewing the difference between attributes and methods from the previous lessons. Explain that attributes store information and __init__() provides the initial values when an object is created. First demonstrate a class without __init__(), then rewrite it with __init__() so students can compare the approaches. Explain the line self.name = name carefully: name is a parameter, while self.name is an attribute belonging to the current object. Demonstrate creating two objects with different values. Then teach multiple parameters, default values, positional arguments, and keyword arguments. Clarify the technical distinction between __new__() and __init__(): __new__() creates the instance, while __init__() initializes it. Explain that __init__() must return None, and show why mutable default lists should be avoided. End with the Product exercise and ask students to predict the output before running the program.",
  "teachingTime": "60-70 minutes"
};
