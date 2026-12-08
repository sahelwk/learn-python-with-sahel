
window.lessonData = window.lessonData || {};
window.lessonData[84] = {
  "id": 84,
  "title": "Methods",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "Methods are functions defined inside a class. They describe the actions that objects created from that class can perform.",
  "definition": "A method is a function defined inside a class. Instance methods can access and modify an object's attributes through self.",
  "whyItMatters": "Methods give objects the ability to perform actions and work with their own data. They help organize code by keeping related data and behavior together.",
  "objectives": [
    "Define methods and explain their purpose in OOP.",
    "Understand the difference between functions and methods.",
    "Create and call instance methods.",
    "Understand how self works in instance methods.",
    "Access and modify object attributes inside methods.",
    "Use parameters and arguments with methods.",
    "Understand the difference between print() and return.",
    "Create methods that perform practical operations.",
    "Recognize common method-related errors."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Are Methods?",
      "body": "A method is a function defined inside a class. Methods describe what an object can do.",
      "bullets": [
        "A student can study.",
        "A car can start.",
        "A bank account can deposit money.",
        "These actions can be represented using methods."
      ]
    },
    {
      "kicker": "02 · Real-world example",
      "title": "Attributes vs Methods",
      "body": "Attributes describe an object, while methods represent the actions it can perform.",
      "bullets": [
        "Student attributes: name, age, grade.",
        "Student methods: study(), attend_class(), show_info().",
        "Car attributes: brand, color, speed.",
        "Car methods: start(), stop(), accelerate()."
      ]
    },
    {
      "kicker": "03 · Function review",
      "title": "What Is a Function?",
      "body": "A function is a reusable block of code that performs a particular task.",
      "code": "def greet():\n    print(\"Hello!\")\n\ngreet()",
      "language": "python",
      "output": "Hello!"
    },
    {
      "kicker": "04 · Function vs method",
      "title": "Function and Method Difference",
      "body": "A function is defined independently, while a method is defined inside a class.",
      "code": "def greet():\n    print(\"Hello from function\")\n\nclass Student:\n    def study(self):\n        print(\"Student is studying\")\n\ngreet()\nstudent = Student()\nstudent.study()",
      "language": "python",
      "output": "Hello from function\nStudent is studying"
    },
    {
      "kicker": "05 · Creating methods",
      "title": "Create a Method Inside a Class",
      "body": "Define a method using def inside the class body. An instance method normally takes self as its first parameter.",
      "code": "class Student:\n    def study(self):\n        print(\"I am studying Python\")",
      "language": "python",
      "output": "No output yet. The method has been defined but not called."
    },
    {
      "kicker": "06 · Calling methods",
      "title": "How to Call a Method",
      "body": "Create an object and call its method using dot notation followed by parentheses.",
      "code": "class Student:\n    def study(self):\n        print(\"I am studying Python\")\n\nstudent = Student()\nstudent.study()",
      "language": "python",
      "output": "I am studying Python"
    },
    {
      "kicker": "07 · Understanding self",
      "title": "What Is self?",
      "body": "self refers to the current object. It allows an instance method to access the attributes and other methods of that object.",
      "bullets": [
        "self is the conventional name for the first parameter of an instance method.",
        "Python passes the current object automatically when the method is called through an instance.",
        "self is not a reserved Python keyword.",
        "You normally do not pass self manually."
      ]
    },
    {
      "kicker": "08 · Understanding self",
      "title": "How self Connects a Method to an Object",
      "body": "When student.study() is called, Python passes student as the first argument to the method.",
      "code": "class Student:\n    def study(self):\n        print(\"The student is studying\")\n\nstudent = Student()\nstudent.study()\n\n# Conceptually similar to:\nStudent.study(student)",
      "language": "python",
      "output": "The student is studying\nThe student is studying",
      "bullets": [
        "student.study() is the normal way.",
        "Student.study(student) demonstrates the same binding explicitly.",
        "In ordinary code, prefer calling the method through the object."
      ]
    },
    {
      "kicker": "09 · Accessing attributes",
      "title": "Methods Can Access Attributes",
      "body": "An instance method can read the current object's attributes through self.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(self.name)\n        print(self.age)\n\nstudent = Student(\"Mina\", 20)\nstudent.show_info()",
      "language": "python",
      "output": "Mina\n20"
    },
    {
      "kicker": "10 · Modifying attributes",
      "title": "Methods Can Change Attributes",
      "body": "A method can update an object's information by assigning a new value to an attribute through self.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def change_name(self, new_name):\n        self.name = new_name\n\nstudent = Student(\"Mina\")\nstudent.change_name(\"Sara\")\nprint(student.name)",
      "language": "python",
      "output": "Sara"
    },
    {
      "kicker": "11 · Method parameters",
      "title": "Methods Can Receive Parameters",
      "body": "Like functions, methods can receive additional parameters to work with different values.",
      "code": "class Student:\n    def introduce(self, name):\n        print(f\"My name is {name}\")\n\nstudent = Student()\nstudent.introduce(\"Mina\")",
      "language": "python",
      "output": "My name is Mina",
      "bullets": [
        "self represents the current object.",
        "name is an additional parameter.",
        "The argument \"Mina\" is passed when the method is called."
      ]
    },
    {
      "kicker": "12 · Using attributes and parameters",
      "title": "Use self Attributes in Methods",
      "body": "A method can combine information stored in an object with new values received as parameters.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def greet(self, friend):\n        print(f\"{self.name} says hello to {friend}\")\n\nstudent = Student(\"Mina\")\nstudent.greet(\"Ahmad\")",
      "language": "python",
      "output": "Mina says hello to Ahmad"
    },
    {
      "kicker": "13 · Multiple parameters",
      "title": "Methods with Multiple Parameters",
      "body": "A method can accept more than one additional parameter, just like an ordinary function.",
      "code": "class Calculator:\n    def add(self, number1, number2):\n        print(number1 + number2)\n\ncalculator = Calculator()\ncalculator.add(10, 20)",
      "language": "python",
      "output": "30"
    },
    {
      "kicker": "14 · Return values",
      "title": "Methods Can Return Values",
      "body": "A method can calculate a result and return it so that other parts of the program can use it.",
      "code": "class Calculator:\n    def add(self, number1, number2):\n        return number1 + number2\n\ncalculator = Calculator()\nresult = calculator.add(10, 20)\nprint(result)",
      "language": "python",
      "output": "30"
    },
    {
      "kicker": "15 · print vs return",
      "title": "Difference Between print() and return",
      "body": "print() displays information, while return sends a value back to the code that called the method.",
      "code": "class Calculator:\n    def show_sum(self, a, b):\n        print(a + b)\n\n    def get_sum(self, a, b):\n        return a + b\n\ncalculator = Calculator()\nresult = calculator.show_sum(5, 3)\nprint(\"Result:\", result)\n\nvalue = calculator.get_sum(5, 3)\nprint(\"Returned:\", value)",
      "language": "python",
      "output": "8\nResult: None\nReturned: 8"
    },
    {
      "kicker": "16 · Reusable methods",
      "title": "Why Use Methods?",
      "body": "Methods allow related operations to be organized inside the class and reused by different objects.",
      "bullets": [
        "Reduce repeated code.",
        "Keep behavior close to the data it uses.",
        "Make programs easier to organize.",
        "Make objects easier to work with."
      ]
    },
    {
      "kicker": "17 · Multiple methods",
      "title": "A Class Can Have Many Methods",
      "body": "A class can define several methods for different actions.",
      "code": "class Student:\n    def study(self):\n        print(\"Studying\")\n\n    def attend_class(self):\n        print(\"Attending class\")\n\n    def take_exam(self):\n        print(\"Taking exam\")\n\nstudent = Student()\nstudent.study()\nstudent.attend_class()\nstudent.take_exam()",
      "language": "python",
      "output": "Studying\nAttending class\nTaking exam"
    },
    {
      "kicker": "18 · Calling methods",
      "title": "One Method Can Call Another Method",
      "body": "A method can call another method of the same object using self.",
      "code": "class Student:\n    def greet(self):\n        print(\"Welcome!\")\n\n    def start_lesson(self):\n        self.greet()\n        print(\"Today's lesson is Python\")\n\nstudent = Student()\nstudent.start_lesson()",
      "language": "python",
      "output": "Welcome!\nToday's lesson is Python"
    },
    {
      "kicker": "19 · State and behavior",
      "title": "Methods Change an Object's State",
      "body": "An object's state is the information stored in its attributes. Methods can change that state.",
      "code": "class Light:\n    def __init__(self):\n        self.is_on = False\n\n    def turn_on(self):\n        self.is_on = True\n\nlight = Light()\nprint(light.is_on)\nlight.turn_on()\nprint(light.is_on)",
      "language": "python",
      "output": "False\nTrue"
    },
    {
      "kicker": "20 · Practical example",
      "title": "Bank Account Methods",
      "body": "A bank account object can use methods to deposit money, withdraw money, and display its balance.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def show_balance(self):\n        print(f\"Balance: {self.balance}\")\n\naccount = BankAccount(\"Ali\", 1000)\naccount.show_balance()",
      "language": "python",
      "output": "Balance: 1000"
    },
    {
      "kicker": "21 · Deposit",
      "title": "Create a Deposit Method",
      "body": "A deposit method can add money to the current account balance.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n\naccount = BankAccount(1000)\naccount.deposit(500)\nprint(account.balance)",
      "language": "python",
      "output": "1500"
    },
    {
      "kicker": "22 · Withdraw",
      "title": "Create a Withdraw Method",
      "body": "A withdraw method can subtract money after checking whether the requested amount is valid and available.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            print(\"Amount must be positive\")\n        elif amount <= self.balance:\n            self.balance -= amount\n        else:\n            print(\"Insufficient balance\")\n\naccount = BankAccount(1000)\naccount.withdraw(300)\nprint(account.balance)",
      "language": "python",
      "output": "700"
    },
    {
      "kicker": "23 · Method validation",
      "title": "Validate Data Inside Methods",
      "body": "Methods can check input values before changing an object's attributes.",
      "code": "class Product:\n    def __init__(self, quantity):\n        self.quantity = quantity\n\n    def add_stock(self, amount):\n        if amount <= 0:\n            print(\"Enter a positive amount\")\n            return\n\n        self.quantity += amount\n\nproduct = Product(10)\nproduct.add_stock(5)\nprint(product.quantity)",
      "language": "python",
      "output": "15"
    },
    {
      "kicker": "24 · Default parameters",
      "title": "Methods Can Have Default Parameters",
      "body": "A method can define default parameter values just like a normal function.",
      "code": "class Greeter:\n    def greet(self, name=\"Guest\"):\n        print(f\"Hello, {name}!\")\n\ngreeter = Greeter()\ngreeter.greet()\ngreeter.greet(\"Mina\")",
      "language": "python",
      "output": "Hello, Guest!\nHello, Mina!"
    },
    {
      "kicker": "25 · Keyword arguments",
      "title": "Call Methods with Keyword Arguments",
      "body": "You can pass method arguments by parameter name to make calls easier to understand.",
      "code": "class Student:\n    def introduce(self, name, age):\n        print(f\"{name} is {age} years old\")\n\nstudent = Student()\nstudent.introduce(age=20, name=\"Mina\")",
      "language": "python",
      "output": "Mina is 20 years old"
    },
    {
      "kicker": "26 · Method scope",
      "title": "Local Variables Inside Methods",
      "body": "Variables created inside a method are local to that method unless their values are stored on the object.",
      "code": "class Calculator:\n    def calculate(self):\n        result = 10 + 20\n        print(result)\n\ncalculator = Calculator()\ncalculator.calculate()\n# print(calculator.result)  # AttributeError",
      "language": "python",
      "output": "30"
    },
    {
      "kicker": "27 · Instance methods",
      "title": "What Is an Instance Method?",
      "body": "An instance method is a method that operates on a particular object. Its first parameter is conventionally self.",
      "bullets": [
        "It can access instance attributes.",
        "It can modify instance attributes.",
        "It can call other instance methods through self.",
        "It is commonly called through an object."
      ]
    },
    {
      "kicker": "28 · Class methods",
      "title": "Introduction to Class Methods",
      "body": "A class method receives the class itself as its first argument, conventionally named cls. It is created using @classmethod.",
      "code": "class Student:\n    school = \"Future Academy\"\n\n    @classmethod\n    def show_school(cls):\n        print(cls.school)\n\nStudent.show_school()",
      "language": "python",
      "output": "Future Academy",
      "bullets": [
        "cls refers to the class.",
        "A class method can access class attributes.",
        "It can be called through the class or an instance."
      ]
    },
    {
      "kicker": "29 · Class methods",
      "title": "Class Method Can Change Class Data",
      "body": "A class method can update a class attribute through cls.",
      "code": "class Student:\n    school = \"Old School\"\n\n    @classmethod\n    def change_school(cls, new_school):\n        cls.school = new_school\n\nStudent.change_school(\"New School\")\nprint(Student.school)",
      "language": "python",
      "output": "New School"
    },
    {
      "kicker": "30 · Static methods",
      "title": "Introduction to Static Methods",
      "body": "A static method is a function placed inside a class namespace. It does not automatically receive self or cls.",
      "code": "class Calculator:\n    @staticmethod\n    def add(a, b):\n        return a + b\n\nprint(Calculator.add(10, 20))",
      "language": "python",
      "output": "30",
      "bullets": [
        "Created using @staticmethod.",
        "Does not automatically receive an instance.",
        "Does not automatically receive the class.",
        "Useful for related operations that do not need object or class state."
      ]
    },
    {
      "kicker": "31 · Comparing methods",
      "title": "Three Common Method Types",
      "body": "Python classes can contain instance methods, class methods, and static methods.",
      "bullets": [
        "Instance method: receives self and works with an object.",
        "Class method: receives cls and works with the class.",
        "Static method: receives neither automatically.",
        "Choose the type according to what the operation needs."
      ]
    },
    {
      "kicker": "32 · Decorators",
      "title": "What Are @classmethod and @staticmethod?",
      "body": "These decorators change how Python binds a method when it is accessed through a class or an instance.",
      "bullets": [
        "@classmethod passes the class as the first argument.",
        "@staticmethod does not pass an instance or class automatically.",
        "Both are written above the method definition.",
        "Instance methods do not need a decorator."
      ]
    },
    {
      "kicker": "33 · Special methods",
      "title": "What Are Special Methods?",
      "body": "Special methods are methods with names surrounded by double underscores. Python uses them to support built-in operations.",
      "bullets": [
        "__init__() initializes a new object's attributes.",
        "__str__() provides a readable string representation.",
        "__len__() can define the result of len(object).",
        "They are sometimes called dunder methods."
      ]
    },
    {
      "kicker": "34 · Special methods",
      "title": "The __str__() Method",
      "body": "__str__() defines a readable string representation of an object.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def __str__(self):\n        return f\"{self.name}, age {self.age}\"\n\nstudent = Student(\"Mina\", 20)\nprint(student)",
      "language": "python",
      "output": "Mina, age 20"
    },
    {
      "kicker": "35 · Special methods",
      "title": "The __len__() Method",
      "body": "A class can define __len__() to customize what len() returns for its objects.",
      "code": "class Team:\n    def __init__(self, members):\n        self.members = members\n\n    def __len__(self):\n        return len(self.members)\n\nteam = Team([\"Ali\", \"Sara\", \"Mina\"])\nprint(len(team))",
      "language": "python",
      "output": "3"
    },
    {
      "kicker": "36 · Common mistake",
      "title": "Forgetting self in an Instance Method",
      "body": "An ordinary instance method should normally accept self as its first parameter.",
      "code": "class Student:\n    def study(self):\n        print(\"Studying\")\n\nstudent = Student()\nstudent.study()",
      "language": "python",
      "output": "Studying"
    },
    {
      "kicker": "37 · Common mistake",
      "title": "Passing self Manually",
      "body": "When calling a bound instance method through an object, Python supplies self automatically.",
      "code": "class Student:\n    def greet(self, name):\n        print(f\"Hello, {name}\")\n\nstudent = Student()\nstudent.greet(\"Mina\")\n\n# Incorrect:\n# student.greet(student, \"Mina\")",
      "language": "python",
      "output": "Hello, Mina"
    },
    {
      "kicker": "38 · Common mistake",
      "title": "Forgetting Parentheses",
      "body": "Writing an object's method name without parentheses refers to the method itself; it does not call the method.",
      "code": "class Student:\n    def study(self):\n        print(\"Studying Python\")\n\nstudent = Student()\nstudent.study()\n\nprint(student.study)",
      "language": "python",
      "output": "Studying Python\n<bound method Student.study of ...>",
      "bullets": [
        "student.study() calls the method.",
        "student.study refers to the bound method object.",
        "The exact printed representation can vary."
      ]
    },
    {
      "kicker": "39 · Common mistake",
      "title": "Confusing print() with return",
      "body": "A method that only prints a result does not automatically return that result.",
      "code": "class Calculator:\n    def add(self, a, b):\n        print(a + b)\n\ncalculator = Calculator()\nresult = calculator.add(2, 3)\nprint(result)",
      "language": "python",
      "output": "5\nNone"
    },
    {
      "kicker": "40 · Common mistake",
      "title": "Using an Attribute Without self",
      "body": "To access an instance attribute inside an instance method, use self.attribute_name.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def show_name(self):\n        print(self.name)\n\nstudent = Student(\"Mina\")\nstudent.show_name()",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "41 · Practical example",
      "title": "Complete Student Class",
      "body": "This example combines attributes, instance methods, parameters, and return values.",
      "code": "class Student:\n    def __init__(self, name, score):\n        self.name = name\n        self.score = score\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Score: {self.score}\")\n\n    def update_score(self, new_score):\n        self.score = new_score\n\n    def has_passed(self):\n        return self.score >= 50\n\nstudent = Student(\"Mina\", 45)\nstudent.show_info()\nstudent.update_score(75)\nprint(student.has_passed())",
      "language": "python",
      "output": "Name: Mina\nScore: 45\nTrue"
    },
    {
      "kicker": "42 · Practical example",
      "title": "Complete Bank Account Class",
      "body": "A bank account uses methods to deposit, withdraw, and display its current balance.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            return False\n        self.balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            return False\n        self.balance -= amount\n        return True\n\n    def show_balance(self):\n        print(f\"{self.owner}: {self.balance}\")\n\naccount = BankAccount(\"Ali\", 1000)\naccount.deposit(500)\naccount.withdraw(200)\naccount.show_balance()",
      "language": "python",
      "output": "Ali: 1300"
    },
    {
      "kicker": "43 · Guided practice",
      "title": "Build a Car Class",
      "body": "Create a Car class with attributes and methods that describe and control a car.",
      "bullets": [
        "Create brand, model, and speed attributes.",
        "Create a show_info() method.",
        "Create an accelerate(amount) method.",
        "Create a brake(amount) method.",
        "Create an object and test all methods."
      ]
    },
    {
      "kicker": "44 · Guided practice solution",
      "title": "Car Class Solution",
      "body": "The methods use self to access and update the current car object's attributes.",
      "code": "class Car:\n    def __init__(self, brand, model):\n        self.brand = brand\n        self.model = model\n        self.speed = 0\n\n    def show_info(self):\n        print(f\"{self.brand} {self.model}\")\n        print(f\"Speed: {self.speed}\")\n\n    def accelerate(self, amount):\n        if amount > 0:\n            self.speed += amount\n\n    def brake(self, amount):\n        if amount > 0:\n            self.speed = max(0, self.speed - amount)\n\ncar = Car(\"Toyota\", \"Corolla\")\ncar.accelerate(50)\ncar.brake(20)\ncar.show_info()",
      "language": "python",
      "output": "Toyota Corolla\nSpeed: 30"
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Methods",
      "body": "What is a method in Python?",
      "bullets": [
        "A. A function defined inside a class",
        "B. A variable outside a class",
        "C. A Python package",
        "D. A comment"
      ]
    },
    {
      "kicker": "46 · Knowledge check",
      "title": "Quick Quiz: self",
      "body": "What does self represent in an instance method?",
      "bullets": [
        "A. The current object",
        "B. The current file",
        "C. The class name as text",
        "D. A global variable"
      ]
    },
    {
      "kicker": "47 · Knowledge check",
      "title": "Quick Quiz: Return",
      "body": "What does return do inside a method?",
      "bullets": [
        "A. Deletes the object",
        "B. Sends a value back to the caller",
        "C. Prints automatically",
        "D. Creates a class"
      ]
    },
    {
      "kicker": "48 · Knowledge check",
      "title": "Quick Quiz: Class Methods",
      "body": "Which decorator is used to define a class method?",
      "bullets": [
        "A. @staticmethod",
        "B. @property",
        "C. @classmethod",
        "D. @method"
      ]
    },
    {
      "kicker": "49 · Knowledge check",
      "title": "Quick Quiz: Static Methods",
      "body": "Which statement about static methods is correct?",
      "bullets": [
        "A. They automatically receive self.",
        "B. They automatically receive cls.",
        "C. They receive neither automatically.",
        "D. They cannot accept parameters."
      ]
    },
    {
      "kicker": "50 · Summary",
      "title": "What Have We Learned?",
      "body": "Methods define the actions that objects can perform.",
      "bullets": [
        "A method is a function defined inside a class.",
        "Instance methods use self to work with an object.",
        "Methods can read and modify attributes.",
        "Methods can accept parameters and return values.",
        "print() displays information; return sends a value back.",
        "Class methods use cls and @classmethod.",
        "Static methods use @staticmethod and receive no automatic first argument.",
        "Special methods such as __str__() customize object behavior."
      ]
    }
  ],
  "example": {
    "explanation": "This complete example demonstrates how methods work with object attributes. The deposit() and withdraw() methods update the balance, while show_balance() displays the current information. The methods also validate the requested amounts.",
    "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            print(\"Amount must be positive\")\n            return False\n\n        self.balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            print(\"Amount must be positive\")\n            return False\n\n        if amount > self.balance:\n            print(\"Insufficient balance\")\n            return False\n\n        self.balance -= amount\n        return True\n\n    def show_balance(self):\n        print(f\"Account owner: {self.owner}\")\n        print(f\"Current balance: {self.balance}\")\n\naccount = BankAccount(\"Ali\", 1000)\naccount.deposit(500)\naccount.withdraw(200)\naccount.show_balance()",
    "language": "python",
    "output": "Account owner: Ali\nCurrent balance: 1300"
  },
  "commonMistakes": [
    "Defining an instance method without self as its first parameter.",
    "Passing self manually when calling a bound method through an object.",
    "Forgetting parentheses when intending to call a method.",
    "Confusing a method with an ordinary standalone function.",
    "Using a local variable when an instance attribute is required.",
    "Forgetting self when accessing an object's attributes inside a method.",
    "Expecting print() to return the displayed value.",
    "Forgetting to return a value when the caller needs a result.",
    "Calling an instance method through the class without supplying the instance.",
    "Confusing @classmethod with @staticmethod.",
    "Assuming a static method automatically receives self or cls.",
    "Changing object attributes without validating important input values."
  ],
  "exercise": {
    "question": "Create a BankAccount class with owner and balance attributes. Add the following methods: deposit(amount), withdraw(amount), and show_balance(). The deposit method should add a positive amount to the balance. The withdraw method should subtract money only when the amount is positive and the balance is sufficient. Both deposit and withdraw should return True when successful and False when unsuccessful. Create an account with an initial balance of 2000, deposit 500, withdraw 700, and display the final balance.",
    "hint": "Use self.balance to access and update the balance. Use if statements to validate the amount. Return True after a successful operation and False when the operation cannot be completed."
  },
  "solution": {
    "explanation": "The class stores the owner's name and current balance. The deposit() method adds money after validation. The withdraw() method checks the amount and available balance before subtracting. Both methods return Boolean values to indicate success or failure.",
    "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            return False\n\n        self.balance += amount\n        return True\n\n    def withdraw(self, amount):\n        if amount <= 0 or amount > self.balance:\n            return False\n\n        self.balance -= amount\n        return True\n\n    def show_balance(self):\n        print(f\"Owner: {self.owner}\")\n        print(f\"Balance: {self.balance}\")\n\naccount = BankAccount(\"Mina\", 2000)\n\nprint(account.deposit(500))\nprint(account.withdraw(700))\naccount.show_balance()",
    "output": "True\nTrue\nOwner: Mina\nBalance: 1800"
  },
  "quiz": [
    {
      "question": "What is a method?",
      "options": [
        "A function defined inside a class",
        "A variable defined inside a list",
        "A Python comment",
        "A file"
      ],
      "answer": 0,
      "explanation": "A method is a function defined inside a class."
    },
    {
      "question": "What does self represent in an instance method?",
      "options": [
        "The current object",
        "The current module",
        "The Python interpreter",
        "A string value"
      ],
      "answer": 0,
      "explanation": "self refers to the instance whose method is being called."
    },
    {
      "question": "How do you normally call an instance method?",
      "options": [
        "Student.study",
        "student.study()",
        "study.student",
        "call study"
      ],
      "answer": 1,
      "explanation": "Create an object and call the method through it using dot notation and parentheses."
    },
    {
      "question": "What happens when a method uses return 25?",
      "options": [
        "It displays 25 automatically",
        "It sends 25 back to the caller",
        "It deletes the object",
        "It creates a class attribute"
      ],
      "answer": 1,
      "explanation": "return sends the value back to the code that called the method."
    },
    {
      "question": "Which decorator defines a class method?",
      "options": [
        "@staticmethod",
        "@classmethod",
        "@method",
        "@instance"
      ],
      "answer": 1,
      "explanation": "@classmethod makes the class itself the first argument, conventionally named cls."
    },
    {
      "question": "Which decorator defines a static method?",
      "options": [
        "@classmethod",
        "@staticmethod",
        "@property",
        "@self"
      ],
      "answer": 1,
      "explanation": "@staticmethod defines a method that does not receive an instance or class automatically."
    },
    {
      "question": "What is the main difference between print() and return?",
      "options": [
        "They always do the same thing",
        "print() displays a value, while return sends a value back",
        "return only works in classes",
        "print() creates attributes"
      ],
      "answer": 1,
      "explanation": "print() displays information; return provides a result to the caller."
    },
    {
      "question": "Which statement correctly calls another instance method from within a method?",
      "options": [
        "self.greet()",
        "greet.self()",
        "class.greet()",
        "method.greet"
      ],
      "answer": 0,
      "explanation": "Use self.method_name() to call another instance method of the same object."
    },
    {
      "question": "What does __str__() help define?",
      "options": [
        "An object's readable string representation",
        "The object's memory size",
        "The object's class name only",
        "A loop condition"
      ],
      "answer": 0,
      "explanation": "__str__() provides a readable string representation used by str() and print()."
    },
    {
      "question": "What happens if an instance method is called through an object but its definition has no self parameter?",
      "options": [
        "Python always ignores the object",
        "A TypeError can occur because the instance is passed automatically",
        "The class is deleted",
        "The method becomes static automatically"
      ],
      "answer": 1,
      "explanation": "Python automatically passes the instance to a bound instance method, so the method must accept that argument."
    }
  ],
  "takeaways": [
    "Methods are functions defined inside classes.",
    "Methods describe the actions objects can perform.",
    "Instance methods use self to access the current object.",
    "Methods can read and update object attributes.",
    "Methods can accept parameters and return values.",
    "print() displays information, while return sends a value back.",
    "One method can call another method through self.",
    "Class methods use cls and the @classmethod decorator.",
    "Static methods use @staticmethod and receive no automatic instance or class argument.",
    "Special methods such as __str__() customize how objects behave with Python operations."
  ],
  "teacherNotes": "Begin by reviewing Lesson 83 on attributes. Explain that attributes describe what an object has, while methods describe what an object does. Start with a simple Student class and a study() method. Explain self carefully: when student.study() is called, Python passes the student object automatically. Then show how methods access and update attributes. Spend extra time comparing print() and return because beginners often confuse them. Introduce instance methods first and make sure students can create and call them confidently. After that, briefly introduce class methods and static methods, emphasizing their different first-argument behavior. Finish with the BankAccount example and ask students to build the Car class independently. Ask learners to predict outputs before running the code.",
  "teachingTime": "60-75 minutes"
};
