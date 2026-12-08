window.lessonData = window.lessonData || {};
window.lessonData[89] = {
  "id": 89,
  "title": "Composition",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "In Object-Oriented Programming, we often need to build complex objects using smaller objects. For example, a car has an engine, a computer has a keyboard, and a student has an address. Composition allows one class to contain and use objects of other classes.",
  "definition": "Composition is an Object-Oriented Programming technique in which one class contains objects of other classes and uses them to perform its tasks. In simple words, one object is made up of other objects.",
  "whyItMatters": "Composition helps us build programs from small, reusable, and independent classes. Instead of putting everything inside one large class, we divide responsibilities between different objects. This makes code easier to understand, test, maintain, and extend.",
  "objectives": [
    "Understand what Composition means in Object-Oriented Programming.",
    "Understand the Has-A relationship between classes.",
    "Create objects inside other classes.",
    "Use the methods and attributes of contained objects.",
    "Understand the difference between Composition and Inheritance.",
    "Build practical programs using Composition."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Is Composition?",
      "body": "Composition is a way to build a bigger object using smaller objects. One class can contain an object created from another class.",
      "bullets": [
        "A car has an engine.",
        "A computer has a keyboard.",
        "A student has an address.",
        "A house has rooms.",
        "These relationships can be modeled using Composition."
      ]
    },
    {
      "kicker": "Real Life",
      "title": "Understand Composition in Daily Life",
      "body": "Think about a car. A car is not only one simple thing. It has different parts that work together.",
      "bullets": [
        "A car has an engine.",
        "A car has wheels.",
        "A car has doors.",
        "A car has a steering wheel.",
        "Each part has its own responsibility."
      ]
    },
    {
      "kicker": "Simple Definition",
      "title": "One Object Contains Another Object",
      "body": "In Python, an object of one class can be stored as an attribute inside an object of another class.",
      "code": "class Engine:\n    def start(self):\n        print(\"Engine started\")\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\ncar = Car()\ncar.engine.start()",
      "language": "python",
      "output": "Engine started"
    },
    {
      "kicker": "Explanation",
      "title": "Understand the Code Step by Step",
      "body": "First, we create an Engine class. Then we create a Car class. Inside the Car initializer, we create an Engine object and store it in self.engine.",
      "bullets": [
        "Engine is a class.",
        "Engine() creates an Engine object.",
        "self.engine stores that object inside the Car object.",
        "car.engine.start() calls the method of the contained Engine object."
      ]
    },
    {
      "kicker": "Important Term",
      "title": "Has-A Relationship",
      "body": "Composition usually represents a Has-A relationship. This means one object has or contains another object.",
      "bullets": [
        "Car has an Engine.",
        "Computer has a Keyboard.",
        "Student has an Address.",
        "House has Rooms.",
        "Has-A is a useful way to recognize possible Composition relationships."
      ]
    },
    {
      "kicker": "Example 1",
      "title": "A Car Has an Engine",
      "body": "Let's create two separate classes. The Engine class starts the engine, and the Car class uses the Engine object.",
      "code": "class Engine:\n    def start(self):\n        print(\"The engine is starting\")\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\n    def start_car(self):\n        self.engine.start()\n        print(\"The car is ready\")\n\nmy_car = Car()\nmy_car.start_car()",
      "language": "python",
      "output": "The engine is starting\nThe car is ready"
    },
    {
      "kicker": "Example 1",
      "title": "How Does This Example Work?",
      "body": "The Car class does not write the engine-starting behavior itself. It asks its Engine object to do that work.",
      "bullets": [
        "Engine handles engine-related work.",
        "Car handles car-related work.",
        "self.engine.start() uses the Engine object's method.",
        "The two classes have separate responsibilities."
      ]
    },
    {
      "kicker": "Example 2",
      "title": "A Computer Has a Keyboard",
      "body": "A computer can contain a Keyboard object. The keyboard is responsible for typing, while the computer is responsible for its own actions.",
      "code": "class Keyboard:\n    def type_text(self):\n        print(\"Keyboard is typing\")\n\nclass Computer:\n    def __init__(self):\n        self.keyboard = Keyboard()\n\n    def use_computer(self):\n        self.keyboard.type_text()\n        print(\"Computer is being used\")\n\nmy_computer = Computer()\nmy_computer.use_computer()",
      "language": "python",
      "output": "Keyboard is typing\nComputer is being used"
    },
    {
      "kicker": "Example 3",
      "title": "A Student Has an Address",
      "body": "An address contains information such as city and street. Instead of putting all address information directly into the Student class, we can create a separate Address class.",
      "code": "class Address:\n    def __init__(self, city, street):\n        self.city = city\n        self.street = street\n\n    def show_address(self):\n        print(\"City:\", self.city)\n        print(\"Street:\", self.street)\n\nclass Student:\n    def __init__(self, name, address):\n        self.name = name\n        self.address = address\n\n    def show_info(self):\n        print(\"Student:\", self.name)\n        self.address.show_address()\n\nstudent_address = Address(\"Kabul\", \"Main Street\")\nstudent = Student(\"Ahmad\", student_address)\nstudent.show_info()",
      "language": "python",
      "output": "Student: Ahmad\nCity: Kabul\nStreet: Main Street"
    },
    {
      "kicker": "Example 3",
      "title": "Understand How Objects Are Connected",
      "body": "Notice that we create the Address object first. Then we pass that object to the Student object. The Student stores it in self.address.",
      "bullets": [
        "Address(\"Kabul\", \"Main Street\") creates an Address object.",
        "student_address refers to that object.",
        "Student(\"Ahmad\", student_address) passes the object to Student.",
        "self.address stores the Address object.",
        "student.address.show_address() calls its method."
      ]
    },
    {
      "kicker": "Two Ways",
      "title": "Creating the Inner Object",
      "body": "There are two common ways to give an object to another object. We can create the inner object inside the class, or receive an already-created object through the initializer.",
      "bullets": [
        "Inside creation: self.engine = Engine()",
        "Passing an object: self.address = address",
        "Inside creation is convenient when the class creates and manages its own component.",
        "Passing an object is useful when we want to choose or reuse a component."
      ]
    },
    {
      "kicker": "Example 4",
      "title": "Create an Object Inside Another Class",
      "body": "In this example, the House class creates its own Door object when a House object is created.",
      "code": "class Door:\n    def open(self):\n        print(\"The door is open\")\n\nclass House:\n    def __init__(self):\n        self.door = Door()\n\n    def enter_house(self):\n        self.door.open()\n        print(\"Welcome to the house\")\n\nmy_house = House()\nmy_house.enter_house()",
      "language": "python",
      "output": "The door is open\nWelcome to the house"
    },
    {
      "kicker": "Example 5",
      "title": "Pass an Object to Another Class",
      "body": "Sometimes we want to create a component separately and pass it to another class. This makes it easy to replace the component.",
      "code": "class Battery:\n    def __init__(self, capacity):\n        self.capacity = capacity\n\n    def show_capacity(self):\n        print(\"Battery capacity:\", self.capacity, \"mAh\")\n\nclass Phone:\n    def __init__(self, battery):\n        self.battery = battery\n\n    def show_info(self):\n        self.battery.show_capacity()\n\nmy_battery = Battery(5000)\nmy_phone = Phone(my_battery)\nmy_phone.show_info()",
      "language": "python",
      "output": "Battery capacity: 5000 mAh"
    },
    {
      "kicker": "Example 5",
      "title": "Why Pass an Object?",
      "body": "The Phone class does not need to know how the Battery object was created. It only needs an object that provides the expected behavior.",
      "bullets": [
        "Create the Battery separately.",
        "Pass it to Phone.",
        "Phone stores it in self.battery.",
        "Phone can use its methods.",
        "We can pass a different battery object when needed."
      ]
    },
    {
      "kicker": "Example 6",
      "title": "A Library Has Books",
      "body": "A library can contain a list of Book objects. Each Book stores its own title and author.",
      "code": "class Book:\n    def __init__(self, title, author):\n        self.title = title\n        self.author = author\n\n    def show_book(self):\n        print(self.title, \"by\", self.author)\n\nclass Library:\n    def __init__(self):\n        self.books = []\n\n    def add_book(self, book):\n        self.books.append(book)\n\n    def show_books(self):\n        for book in self.books:\n            book.show_book()\n\nlibrary = Library()\nlibrary.add_book(Book(\"Python Basics\", \"Ali\"))\nlibrary.add_book(Book(\"Web Development\", \"Sara\"))\nlibrary.show_books()",
      "language": "python",
      "output": "Python Basics by Ali\nWeb Development by Sara"
    },
    {
      "kicker": "Example 6",
      "title": "Composition with a List of Objects",
      "body": "One object can contain several objects of another class. Here, Library contains a list of Book objects.",
      "bullets": [
        "self.books = [] creates an empty list.",
        "add_book() adds a Book object to the list.",
        "The list can contain many Book objects.",
        "show_books() uses each Book object's method."
      ]
    },
    {
      "kicker": "Example 7",
      "title": "An Order Has Products",
      "body": "An online shopping order can contain several products. Each product has a name and price, while the Order calculates the total.",
      "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nclass Order:\n    def __init__(self):\n        self.products = []\n\n    def add_product(self, product):\n        self.products.append(product)\n\n    def calculate_total(self):\n        total = 0\n        for product in self.products:\n            total += product.price\n        return total\n\norder = Order()\norder.add_product(Product(\"Book\", 500))\norder.add_product(Product(\"Pen\", 50))\norder.add_product(Product(\"Bag\", 1200))\n\nprint(\"Total:\", order.calculate_total(), \"AFN\")",
      "language": "python",
      "output": "Total: 1750 AFN"
    },
    {
      "kicker": "Example 7",
      "title": "Understand the Order Example",
      "body": "The Product class describes one product. The Order class stores multiple Product objects and calculates their combined price.",
      "bullets": [
        "Product stores name and price.",
        "Order stores a list of products.",
        "add_product() adds a product object.",
        "calculate_total() reads each product's price.",
        "The total is 500 + 50 + 1200 = 1750 AFN."
      ]
    },
    {
      "kicker": "Example 8",
      "title": "A School Has Students",
      "body": "A School can store multiple Student objects. Each student is responsible for storing their own name and age.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(self.name, \"-\", self.age)\n\nclass School:\n    def __init__(self, name):\n        self.name = name\n        self.students = []\n\n    def add_student(self, student):\n        self.students.append(student)\n\n    def show_students(self):\n        print(\"School:\", self.name)\n        for student in self.students:\n            student.show_info()\n\nschool = School(\"Kabul School\")\nschool.add_student(Student(\"Ahmad\", 18))\nschool.add_student(Student(\"Mina\", 17))\nschool.show_students()",
      "language": "python",
      "output": "School: Kabul School\nAhmad - 18\nMina - 17"
    },
    {
      "kicker": "Example 8",
      "title": "Why Use Separate Classes?",
      "body": "If we put every student's information and every school operation into one large class, the code becomes difficult to manage.",
      "bullets": [
        "Student manages student information.",
        "School manages the student collection.",
        "Each class has a clear responsibility.",
        "The same Student class can be reused in another program."
      ]
    },
    {
      "kicker": "Practical Application",
      "title": "Composition in a Banking System",
      "body": "A bank account can contain an AccountOwner object. The owner stores personal information, while the account manages its balance.",
      "code": "class AccountOwner:\n    def __init__(self, name, phone):\n        self.name = name\n        self.phone = phone\n\nclass BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self.balance = balance\n\n    def show_account(self):\n        print(\"Owner:\", self.owner.name)\n        print(\"Phone:\", self.owner.phone)\n        print(\"Balance:\", self.balance, \"AFN\")\n\nowner = AccountOwner(\"Ahmad\", \"0700000000\")\naccount = BankAccount(owner, 10000)\naccount.show_account()",
      "language": "python",
      "output": "Owner: Ahmad\nPhone: 0700000000\nBalance: 10000 AFN"
    },
    {
      "kicker": "Composition vs Inheritance",
      "title": "What Is the Difference?",
      "body": "Composition and Inheritance are two different ways to connect classes. Inheritance represents an Is-A relationship, while Composition commonly represents a Has-A relationship.",
      "bullets": [
        "Inheritance: Dog is an Animal.",
        "Composition: Car has an Engine.",
        "Inheritance allows a child class to inherit behavior from a parent class.",
        "Composition allows one object to use another object."
      ]
    },
    {
      "kicker": "Inheritance Example",
      "title": "An Is-A Relationship",
      "body": "A Dog is an Animal. This is a suitable example of Inheritance because Dog is a specific type of Animal.",
      "code": "class Animal:\n    def eat(self):\n        print(\"Animal is eating\")\n\nclass Dog(Animal):\n    def bark(self):\n        print(\"Dog is barking\")\n\nmy_dog = Dog()\nmy_dog.eat()\nmy_dog.bark()",
      "language": "python",
      "output": "Animal is eating\nDog is barking"
    },
    {
      "kicker": "Composition Example",
      "title": "A Has-A Relationship",
      "body": "A Car has an Engine. A car is not a type of engine. It contains and uses an Engine object.",
      "code": "class Engine:\n    def start(self):\n        print(\"Engine started\")\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\n    def drive(self):\n        self.engine.start()\n        print(\"Car is moving\")\n\ncar = Car()\ncar.drive()",
      "language": "python",
      "output": "Engine started\nCar is moving"
    },
    {
      "kicker": "Comparison",
      "title": "When Should We Use Composition?",
      "body": "Use Composition when one object needs another object to perform a task or when a complex object is made from smaller components.",
      "bullets": [
        "A car uses an engine.",
        "An order contains products.",
        "A school manages students.",
        "A computer uses a keyboard.",
        "A bank account uses owner information."
      ]
    },
    {
      "kicker": "Flexibility",
      "title": "Replace One Component with Another",
      "body": "When a class receives an object from outside, we can replace that object with another compatible object. This makes the program more flexible.",
      "code": "class ElectricEngine:\n    def start(self):\n        print(\"Electric engine started\")\n\nclass DieselEngine:\n    def start(self):\n        print(\"Diesel engine started\")\n\nclass Car:\n    def __init__(self, engine):\n        self.engine = engine\n\n    def start_car(self):\n        self.engine.start()\n\ncar1 = Car(ElectricEngine())\ncar2 = Car(DieselEngine())\n\ncar1.start_car()\ncar2.start_car()",
      "language": "python",
      "output": "Electric engine started\nDiesel engine started"
    },
    {
      "kicker": "Important Concept",
      "title": "Composition and Object Ownership",
      "body": "In everyday OOP explanations, Composition often describes a strong whole-part relationship. However, Python does not automatically enforce ownership or destroy a contained object just because the containing object is deleted.",
      "bullets": [
        "A class can create and keep its own component.",
        "A class can also receive an object created elsewhere.",
        "Python objects can have multiple references.",
        "The programmer decides how objects are created, shared, and used.",
        "Do not assume that storing an object automatically makes it private or exclusive."
      ]
    },
    {
      "kicker": "Composition vs Aggregation",
      "title": "A Short Introduction to Aggregation",
      "body": "Aggregation is another Has-A relationship. It commonly describes a situation where an object uses or groups other objects that can also exist independently.",
      "bullets": [
        "A Department has Employees.",
        "Employees can exist even if the Department object is removed.",
        "Composition is commonly used for stronger whole-part relationships.",
        "Aggregation is commonly used for looser relationships.",
        "Python does not enforce a strict technical boundary between these two concepts."
      ]
    },
    {
      "kicker": "Example 9",
      "title": "A Department Has Employees",
      "body": "Here, Employee objects are created separately and then added to a Department. The employee objects can also be used independently.",
      "code": "class Employee:\n    def __init__(self, name):\n        self.name = name\n\n    def show_name(self):\n        print(\"Employee:\", self.name)\n\nclass Department:\n    def __init__(self, name):\n        self.name = name\n        self.employees = []\n\n    def add_employee(self, employee):\n        self.employees.append(employee)\n\n    def show_employees(self):\n        print(\"Department:\", self.name)\n        for employee in self.employees:\n            employee.show_name()\n\nemployee1 = Employee(\"Ahmad\")\nemployee2 = Employee(\"Sara\")\n\ndepartment = Department(\"IT\")\ndepartment.add_employee(employee1)\ndepartment.add_employee(employee2)\ndepartment.show_employees()",
      "language": "python",
      "output": "Department: IT\nEmployee: Ahmad\nEmployee: Sara"
    },
    {
      "kicker": "Good Design",
      "title": "Give Each Class One Main Responsibility",
      "body": "Composition helps us divide a large program into smaller classes. Each class should have a clear purpose.",
      "bullets": [
        "Product manages product information.",
        "Order manages an order.",
        "Student manages student information.",
        "Address manages address information.",
        "A class should use another class instead of unnecessarily repeating all its work."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 1: Calling a Class Instead of Its Method",
      "body": "Creating an object and calling its method are different actions. Use the object stored in the attribute to access its method.",
      "code": "class Engine:\n    def start(self):\n        print(\"Engine started\")\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\ncar = Car()\ncar.engine.start()",
      "language": "python",
      "output": "Engine started"
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 2: Forgetting to Create the Inner Object",
      "body": "If we try to use self.engine before assigning an Engine object to it, Python raises an AttributeError.",
      "code": "class Engine:\n    def start(self):\n        print(\"Engine started\")\n\nclass Car:\n    def __init__(self):\n        self.engine = Engine()\n\ncar = Car()\ncar.engine.start()",
      "language": "python",
      "output": "Engine started"
    },
    {
      "kicker": "Common Mistakes",
      "title": "Mistake 3: Confusing Has-A with Is-A",
      "body": "Do not use Inheritance just because two classes are related. Ask whether one object is a type of another or whether it contains and uses another object.",
      "bullets": [
        "Dog is an Animal: Inheritance.",
        "Car has an Engine: Composition.",
        "Student has an Address: Composition.",
        "A class should not inherit from another class only to reuse one small method."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Guided Practice: A Mobile Phone",
      "body": "Create a MobilePhone class that contains a Battery object. The Battery class should have a method called show_status().",
      "bullets": [
        "Create a Battery class.",
        "Give Battery a capacity attribute.",
        "Add a show_status() method.",
        "Create a MobilePhone class.",
        "Store a Battery object inside MobilePhone.",
        "Call the battery method through the phone object."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Guided Practice: A Restaurant Order",
      "body": "Create FoodItem and RestaurantOrder classes. An order should contain multiple FoodItem objects and calculate the total price.",
      "bullets": [
        "FoodItem should have name and price.",
        "RestaurantOrder should have an empty items list.",
        "Create an add_item() method.",
        "Create a calculate_total() method.",
        "Add three food items and print the total."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Guided Practice: A Student and Address",
      "body": "Create an Address class and a Student class. The Student object should receive an Address object and display both the student's name and address.",
      "bullets": [
        "Address should store city and street.",
        "Student should store name and address.",
        "Pass the Address object to Student.",
        "Create a show_info() method.",
        "Display all information."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "Composition allows us to build larger objects from smaller objects. It helps us organize code and give each class a clear responsibility.",
      "bullets": [
        "Composition means one object contains or uses another object.",
        "Has-A is the common relationship.",
        "An object can be created inside another class.",
        "An object can also be passed to another class.",
        "One object can contain a list of other objects.",
        "Composition and Inheritance solve different design problems."
      ]
    },
    {
      "kicker": "Key Sentence",
      "title": "Remember This",
      "body": "Composition means building one object using other objects.",
      "bullets": [
        "Car has an Engine.",
        "Computer has a Keyboard.",
        "Student has an Address.",
        "Order has Products."
      ]
    }
  ],
  "example": {
    "explanation": "This complete example demonstrates Composition using a shopping order. Product objects store product information. The ShoppingCart class contains multiple Product objects, adds products, displays them, and calculates the total price. Copy the entire code into a Python file and run it.",
    "code": "class Product:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\n    def show_product(self):\n        print(self.name, \"-\", self.price, \"AFN\")\n\n\nclass ShoppingCart:\n    def __init__(self):\n        self.products = []\n\n    def add_product(self, product):\n        self.products.append(product)\n\n    def show_products(self):\n        print(\"Shopping Cart:\")\n        for product in self.products:\n            product.show_product()\n\n    def calculate_total(self):\n        total = 0\n        for product in self.products:\n            total += product.price\n        return total\n\n\nproduct1 = Product(\"Keyboard\", 1000)\nproduct2 = Product(\"Mouse\", 500)\nproduct3 = Product(\"Monitor\", 5000)\n\ncart = ShoppingCart()\ncart.add_product(product1)\ncart.add_product(product2)\ncart.add_product(product3)\n\ncart.show_products()\nprint(\"Total:\", cart.calculate_total(), \"AFN\")",
    "language": "python",
    "output": "Shopping Cart:\nKeyboard - 1000 AFN\nMouse - 500 AFN\nMonitor - 5000 AFN\nTotal: 6500 AFN"
  },
  "commonMistakes": [
    "Confusing Composition with Inheritance. Remember: Composition is commonly Has-A, while Inheritance is Is-A.",
    "Forgetting to create an inner object before calling its methods.",
    "Trying to call a method on the class when the method should be called on an object.",
    "Putting every responsibility into one large class instead of separating classes.",
    "Assuming that every attribute containing an object is automatically private.",
    "Assuming Python automatically enforces strong object ownership.",
    "Creating a list of objects but forgetting to append the objects to the list.",
    "Passing a class instead of an instance when the receiving class expects an object."
  ],
  "exercise": {
    "question": "Create a complete school management example using Composition. First, create a Teacher class with name and subject. Then create a Student class with name and age. Finally, create a School class that contains lists of Teacher and Student objects. Add two teachers and three students. Create a method called show_school_info() that displays the school name, all teachers, and all students.",
    "hint": "Create Teacher and Student objects first. Then create the School object and use methods such as add_teacher() and add_student() to store those objects in lists. Use a for loop to display them."
  },
  "solution": {
    "explanation": "Teacher and Student are separate classes. School contains lists of their objects. The School class does not need to store every teacher's and student's information in separate variables. It simply stores and uses the objects.",
    "code": "class Teacher:\n    def __init__(self, name, subject):\n        self.name = name\n        self.subject = subject\n\n    def show_info(self):\n        print(\"Teacher:\", self.name, \"-\", self.subject)\n\n\nclass Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(\"Student:\", self.name, \"-\", self.age)\n\n\nclass School:\n    def __init__(self, name):\n        self.name = name\n        self.teachers = []\n        self.students = []\n\n    def add_teacher(self, teacher):\n        self.teachers.append(teacher)\n\n    def add_student(self, student):\n        self.students.append(student)\n\n    def show_school_info(self):\n        print(\"School:\", self.name)\n\n        print(\"\\nTeachers:\")\n        for teacher in self.teachers:\n            teacher.show_info()\n\n        print(\"\\nStudents:\")\n        for student in self.students:\n            student.show_info()\n\n\nschool = School(\"Python Teaching Academy\")\n\nteacher1 = Teacher(\"Ahmad\", \"Python\")\nteacher2 = Teacher(\"Sara\", \"Web Development\")\n\nstudent1 = Student(\"Ali\", 20)\nstudent2 = Student(\"Mina\", 19)\nstudent3 = Student(\"Omar\", 21)\n\nschool.add_teacher(teacher1)\nschool.add_teacher(teacher2)\n\nschool.add_student(student1)\nschool.add_student(student2)\nschool.add_student(student3)\n\nschool.show_school_info()",
    "output": "School: Python Teaching Academy\n\nTeachers:\nTeacher: Ahmad - Python\nTeacher: Sara - Web Development\n\nStudents:\nStudent: Ali - 20\nStudent: Mina - 19\nStudent: Omar - 21"
  },
  "quiz": [
    {
      "question": "What does Composition mean in OOP?",
      "options": [
        "One class inherits from another class",
        "One object contains or uses objects of other classes",
        "A function calls itself",
        "A variable stores only numbers"
      ],
      "answer": 1,
      "explanation": "Composition means building an object using other objects."
    },
    {
      "question": "Which relationship is commonly associated with Composition?",
      "options": [
        "Is-A",
        "Has-A",
        "Is-Not",
        "None-Of"
      ],
      "answer": 1,
      "explanation": "Composition commonly represents a Has-A relationship, such as a car having an engine."
    },
    {
      "question": "Which example represents Composition?",
      "options": [
        "Dog is an Animal",
        "Cat is an Animal",
        "Car has an Engine",
        "Teacher is a Person"
      ],
      "answer": 2,
      "explanation": "A car has an engine, so this is a Has-A relationship."
    },
    {
      "question": "What does self.engine = Engine() do?",
      "options": [
        "Creates an Engine object and stores it in an attribute",
        "Creates an inherited class",
        "Deletes the Engine class",
        "Calls the start method automatically"
      ],
      "answer": 0,
      "explanation": "Engine() creates an object, and self.engine stores a reference to it."
    },
    {
      "question": "How can we use a method of an object stored inside another object?",
      "options": [
        "self.method()",
        "self.object.method()",
        "class.method() in every case",
        "object = method"
      ],
      "answer": 1,
      "explanation": "Use the attribute that stores the inner object, then call its method."
    },
    {
      "question": "What is the main difference between Composition and Inheritance?",
      "options": [
        "They are exactly the same",
        "Composition is Has-A and Inheritance is Is-A",
        "Composition works only with numbers",
        "Inheritance cannot use methods"
      ],
      "answer": 1,
      "explanation": "Composition represents a Has-A relationship, while Inheritance commonly represents an Is-A relationship."
    },
    {
      "question": "Can one object contain a list of objects from another class?",
      "options": [
        "No",
        "Only with Inheritance",
        "Yes",
        "Only with global variables"
      ],
      "answer": 2,
      "explanation": "A class can store multiple objects in a list, such as a Library containing many Book objects."
    },
    {
      "question": "Why is Composition useful?",
      "options": [
        "It makes every class longer",
        "It removes the need for objects",
        "It helps divide a program into reusable classes with clear responsibilities",
        "It prevents us from using methods"
      ],
      "answer": 2,
      "explanation": "Composition helps organize programs into smaller, reusable, and understandable components."
    }
  ],
  "takeaways": [
    "Composition is a way to build complex objects using smaller objects.",
    "The common relationship in Composition is Has-A.",
    "A class can create another object inside its initializer.",
    "A class can receive an already-created object as a parameter.",
    "One object can contain a list of objects from another class.",
    "Composition helps separate responsibilities and reuse code.",
    "Inheritance represents Is-A, while Composition commonly represents Has-A.",
    "Python does not automatically enforce strict ownership between contained objects."
  ],
  "teacherNotes": "Teaching plan (60-75 minutes): Start with daily-life examples such as a car having an engine and a computer having a keyboard. Explain Has-A before writing code. First run the simple Engine and Car example. Explain every line, especially Engine(), self.engine, and car.engine.start(). Then teach the difference between creating an object inside another class and passing an already-created object as a parameter. Continue with Student and Address, Library and Book, and ShoppingCart and Product. Explain that a list can contain multiple objects. Compare Composition with Inheritance using the simple examples Dog is an Animal and Car has an Engine. Briefly introduce Aggregation as a looser Has-A relationship, without suggesting that Python enforces a strict distinction. Finish by asking students to build the School example. Make sure students understand that self.address or self.engine stores an object reference, not just a text value. Ask them to identify the Has-A relationship in each example before writing code.",
  "teachingTime": "60-75 minutes"
};