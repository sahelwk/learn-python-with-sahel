
window.lessonData = window.lessonData || {};
window.lessonData[87] = {
  "id": 87,
  "title": "Inheritance",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "Inheritance is one of the four main principles of Object-Oriented Programming. It allows a new class to reuse attributes and methods from an existing class. Instead of writing the same code again, we can create a child class that inherits common functionality from a parent class and adds or changes behavior when needed.",
  "definition": "Inheritance is an OOP feature that allows one class (child class) to acquire and reuse attributes and methods from another class (parent class).",
  "whyItMatters": "Inheritance reduces code duplication, encourages code reuse, and helps organize related classes. It allows developers to define shared behavior once in a parent class and specialize it in child classes.",
  "objectives": [
    "Understand the meaning and purpose of inheritance in OOP.",
    "Identify parent classes and child classes.",
    "Create a child class using Python inheritance syntax.",
    "Reuse parent class attributes and methods.",
    "Understand single inheritance.",
    "Use the super() function to call parent class behavior.",
    "Override inherited methods in a child class.",
    "Understand how constructors work with inheritance.",
    "Recognize the difference between inheritance and composition.",
    "Understand multilevel and hierarchical inheritance.",
    "Recognize multiple inheritance and method resolution order.",
    "Use isinstance() and issubclass() with inherited classes.",
    "Build practical class structures using inheritance."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Inheritance?",
      "body": "Inheritance allows one class to receive and reuse attributes and methods from another class. The new class can also add its own attributes and methods.",
      "bullets": [
        "It is one of the four main principles of OOP.",
        "It helps reuse existing code.",
        "It creates relationships between classes.",
        "A child class can use parent class features.",
        "A child class can also define its own behavior."
      ]
    },
    {
      "kicker": "02 · Real-world thinking",
      "title": "Think About People in a Family",
      "body": "Children may share some characteristics with their parents, but they can also have their own characteristics. In programming, inheritance provides a similar way to share common features between related classes.",
      "bullets": [
        "A parent class defines common features.",
        "A child class receives those features.",
        "The child can add its own features.",
        "The child can change inherited behavior.",
        "This is a programming relationship, not a claim that objects reproduce."
      ]
    },
    {
      "kicker": "03 · A programming problem",
      "title": "Why Do We Need Inheritance?",
      "body": "Imagine that a system has Student, Teacher, and Manager classes. All three need a name, age, and a method to show basic information. Without inheritance, we may repeat the same code in every class.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Age: {self.age}\")\n\n\nclass Teacher:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Age: {self.age}\")\n\n\nstudent = Student(\"Mina\", 20)\nteacher = Teacher(\"Ahmad\", 35)\n\nstudent.show_info()\nteacher.show_info()",
      "language": "python",
      "output": "Name: Mina\nAge: 20\nName: Ahmad\nAge: 35",
      "bullets": [
        "The same attributes are repeated.",
        "The same method is repeated.",
        "Changing common behavior requires editing multiple classes.",
        "Inheritance can move shared code into one parent class."
      ]
    },
    {
      "kicker": "04 · The solution",
      "title": "Reuse Common Code",
      "body": "We can create a Person class containing the shared attributes and method. Student and Teacher can inherit from Person instead of repeating the same code.",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Age: {self.age}\")\n\n\nclass Student(Person):\n    pass\n\n\nclass Teacher(Person):\n    pass\n\n\nstudent = Student(\"Mina\", 20)\nteacher = Teacher(\"Ahmad\", 35)\n\nstudent.show_info()\nteacher.show_info()",
      "language": "python",
      "output": "Name: Mina\nAge: 20\nName: Ahmad\nAge: 35"
    },
    {
      "kicker": "05 · Important terminology",
      "title": "Parent Class and Child Class",
      "body": "Inheritance uses two important terms. The parent class provides features, and the child class inherits those features.",
      "bullets": [
        "Parent Class: the existing class whose features are inherited.",
        "Base Class: another name for a parent class.",
        "Child Class: the new class that inherits features.",
        "Derived Class: another name for a child class.",
        "Superclass and subclass are also commonly used terms."
      ]
    },
    {
      "kicker": "06 · Basic syntax",
      "title": "How to Create a Child Class",
      "body": "To inherit from another class, write the parent class name inside parentheses after the child class name.",
      "code": "class Parent:\n    pass\n\n\nclass Child(Parent):\n    pass\n\n\nobject1 = Child()\n\nprint(isinstance(object1, Child))\nprint(isinstance(object1, Parent))",
      "language": "python",
      "output": "True\nTrue",
      "bullets": [
        "Parent is the parent class.",
        "Child is the child class.",
        "Child(Parent) establishes inheritance.",
        "An object of Child is also considered an instance of Parent."
      ]
    },
    {
      "kicker": "07 · First practical example",
      "title": "Person and Student",
      "body": "The Person class contains general information. Student inherits that information and can use the parent's method.",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def introduce(self):\n        print(f\"My name is {self.name}.\")\n        print(f\"I am {self.age} years old.\")\n\n\nclass Student(Person):\n    pass\n\n\nstudent1 = Student(\"Sara\", 21)\nstudent1.introduce()",
      "language": "python",
      "output": "My name is Sara.\nI am 21 years old.",
      "bullets": [
        "Student inherits from Person.",
        "Student receives the Person initializer.",
        "Student receives the introduce() method.",
        "No repeated code is required."
      ]
    },
    {
      "kicker": "08 · Inherited attributes",
      "title": "A Child Class Can Use Parent Attributes",
      "body": "Attributes created by the parent's initializer are available to the child object when the inherited initializer is used.",
      "code": "class Person:\n    def __init__(self, name, age, city):\n        self.name = name\n        self.age = age\n        self.city = city\n\n\nclass Student(Person):\n    pass\n\n\nstudent = Student(\"Ali\", 22, \"Kabul\")\n\nprint(student.name)\nprint(student.age)\nprint(student.city)",
      "language": "python",
      "output": "Ali\n22\nKabul"
    },
    {
      "kicker": "09 · Inherited methods",
      "title": "A Child Class Can Use Parent Methods",
      "body": "A child class can call public methods defined in its parent class through its own objects.",
      "code": "class Person:\n    def show_name(self):\n        print(\"My name is\", self.name)\n\n\nclass Student(Person):\n    def __init__(self, name, student_id):\n        self.name = name\n        self.student_id = student_id\n\n\nstudent = Student(\"Mina\", \"ST-101\")\n\nstudent.show_name()\nprint(\"Student ID:\", student.student_id)",
      "language": "python",
      "output": "My name is Mina\nStudent ID: ST-101",
      "bullets": [
        "show_name() belongs to Person.",
        "Student inherits show_name().",
        "Student also defines its own student_id attribute.",
        "The child can combine inherited and new functionality."
      ]
    },
    {
      "kicker": "10 · Child features",
      "title": "A Child Class Can Add New Attributes",
      "body": "Inheritance does not limit a child class to the parent's attributes. The child can define additional information of its own.",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n\nclass Student(Person):\n    def __init__(self, name, age, student_id, grade):\n        self.name = name\n        self.age = age\n        self.student_id = student_id\n        self.grade = grade\n\n\nstudent = Student(\"Ahmad\", 20, \"ST-202\", \"A\")\n\nprint(student.name)\nprint(student.age)\nprint(student.student_id)\nprint(student.grade)",
      "language": "python",
      "output": "Ahmad\n20\nST-202\nA",
      "bullets": [
        "name and age are common person information.",
        "student_id and grade are student-specific information.",
        "The child class can define its own initializer.",
        "The next section shows how to avoid repeating parent initialization."
      ]
    },
    {
      "kicker": "11 · super()",
      "title": "What Is super()?",
      "body": "super() provides access to methods in the next class in the method resolution order. It is commonly used in a child class to call the parent's initializer or another inherited method.",
      "bullets": [
        "It helps reuse parent class behavior.",
        "It is commonly used inside child class methods.",
        "super().__init__() calls the next initializer in the inheritance chain.",
        "It avoids repeating parent initialization code."
      ]
    },
    {
      "kicker": "12 · Parent initializer",
      "title": "Why Do We Need super().__init__()?",
      "body": "When a child class defines its own __init__(), Python does not automatically call the parent's __init__(). We can call it explicitly using super().__init__().",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n\nclass Student(Person):\n    def __init__(self, name, age, student_id):\n        super().__init__(name, age)\n        self.student_id = student_id\n\n\nstudent = Student(\"Sara\", 21, \"ST-301\")\n\nprint(student.name)\nprint(student.age)\nprint(student.student_id)",
      "language": "python",
      "output": "Sara\n21\nST-301",
      "bullets": [
        "Person initializes name and age.",
        "Student calls the parent initializer using super().",
        "Student initializes student_id itself.",
        "The parent code is reused instead of being repeated."
      ]
    },
    {
      "kicker": "13 · Without super()",
      "title": "Repeating the Parent Initializer",
      "body": "A child can manually assign the same attributes, but repeating the parent's initialization logic makes maintenance harder.",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n\nclass Student(Person):\n    def __init__(self, name, age, student_id):\n        self.name = name\n        self.age = age\n        self.student_id = student_id\n\n\nstudent = Student(\"Ali\", 22, \"ST-401\")\nprint(student.name, student.age, student.student_id)",
      "language": "python",
      "output": "Ali 22 ST-401",
      "bullets": [
        "This code works.",
        "However, name and age initialization is repeated.",
        "If the parent initializer changes, the child may need changes too.",
        "super().__init__() is usually a cleaner solution."
      ]
    },
    {
      "kicker": "14 · super() step by step",
      "title": "Understand How super() Works",
      "body": "When Student calls super().__init__(name, age), Python finds the next suitable initializer in the method resolution order and passes the arguments to it.",
      "code": "class Person:\n    def __init__(self, name, age):\n        print(\"Person initializer is running\")\n        self.name = name\n        self.age = age\n\n\nclass Student(Person):\n    def __init__(self, name, age, student_id):\n        print(\"Student initializer is running\")\n        super().__init__(name, age)\n        self.student_id = student_id\n\n\nstudent = Student(\"Mina\", 20, \"ST-501\")",
      "language": "python",
      "output": "Student initializer is running\nPerson initializer is running",
      "bullets": [
        "The child initializer starts first.",
        "super().__init__() calls the next initializer.",
        "The parent initializes common attributes.",
        "The child then initializes its own attributes."
      ]
    },
    {
      "kicker": "15 · Method overriding",
      "title": "What Is Method Overriding?",
      "body": "Method overriding happens when a child class defines a method with the same name as a method inherited from its parent. The child implementation is used when that method is called on the child object.",
      "code": "class Animal:\n    def make_sound(self):\n        print(\"The animal makes a sound\")\n\n\nclass Dog(Animal):\n    def make_sound(self):\n        print(\"The dog barks\")\n\n\ndog = Dog()\ndog.make_sound()",
      "language": "python",
      "output": "The dog barks",
      "bullets": [
        "Animal defines make_sound().",
        "Dog defines another make_sound().",
        "The child implementation overrides the inherited implementation.",
        "This allows specialized behavior."
      ]
    },
    {
      "kicker": "16 · Parent and child methods",
      "title": "Compare the Parent and Child Methods",
      "body": "A parent object uses the parent method, while a child object uses the overridden method.",
      "code": "class Animal:\n    def make_sound(self):\n        print(\"Generic animal sound\")\n\n\nclass Dog(Animal):\n    def make_sound(self):\n        print(\"Woof! Woof!\")\n\n\nclass Cat(Animal):\n    def make_sound(self):\n        print(\"Meow! Meow!\")\n\n\nanimal = Animal()\ndog = Dog()\ncat = Cat()\n\nanimal.make_sound()\ndog.make_sound()\ncat.make_sound()",
      "language": "python",
      "output": "Generic animal sound\nWoof! Woof!\nMeow! Meow!"
    },
    {
      "kicker": "17 · Extend parent behavior",
      "title": "Override and Still Use the Parent Method",
      "body": "A child method can call the parent implementation using super() and then add extra behavior.",
      "code": "class Person:\n    def introduce(self):\n        print(\"I am a person.\")\n\n\nclass Student(Person):\n    def introduce(self):\n        super().introduce()\n        print(\"I am also a student.\")\n\n\nstudent = Student()\nstudent.introduce()",
      "language": "python",
      "output": "I am a person.\nI am also a student.",
      "bullets": [
        "The child overrides introduce().",
        "super().introduce() runs the parent behavior.",
        "The child adds its own behavior afterwards.",
        "This combines reuse and specialization."
      ]
    },
    {
      "kicker": "18 · Constructors",
      "title": "Inheritance and __init__()",
      "body": "If a child class does not define __init__(), it can use an inherited initializer. If it defines its own initializer, it must explicitly call super().__init__() when it needs the parent initialization.",
      "code": "class Person:\n    def __init__(self, name):\n        self.name = name\n\n\nclass Student(Person):\n    pass\n\n\nclass Teacher(Person):\n    def __init__(self, name, subject):\n        super().__init__(name)\n        self.subject = subject\n\n\nstudent = Student(\"Mina\")\nteacher = Teacher(\"Ahmad\", \"Python\")\n\nprint(student.name)\nprint(teacher.name)\nprint(teacher.subject)",
      "language": "python",
      "output": "Mina\nAhmad\nPython"
    },
    {
      "kicker": "19 · Single inheritance",
      "title": "What Is Single Inheritance?",
      "body": "Single inheritance means that a child class directly inherits from one parent class.",
      "code": "class Vehicle:\n    def start(self):\n        print(\"Vehicle is starting\")\n\n\nclass Car(Vehicle):\n    def drive(self):\n        print(\"Car is driving\")\n\n\ncar = Car()\ncar.start()\ncar.drive()",
      "language": "python",
      "output": "Vehicle is starting\nCar is driving",
      "bullets": [
        "Vehicle is the parent class.",
        "Car is the child class.",
        "Car inherits start().",
        "Car defines its own drive() method."
      ]
    },
    {
      "kicker": "20 · Multilevel inheritance",
      "title": "What Is Multilevel Inheritance?",
      "body": "Multilevel inheritance happens when a class inherits from a child class, creating a chain of inheritance.",
      "code": "class LivingThing:\n    def breathe(self):\n        print(\"Breathing...\")\n\n\nclass Animal(LivingThing):\n    def eat(self):\n        print(\"Eating...\")\n\n\nclass Dog(Animal):\n    def bark(self):\n        print(\"Barking...\")\n\n\ndog = Dog()\ndog.breathe()\ndog.eat()\ndog.bark()",
      "language": "python",
      "output": "Breathing...\nEating...\nBarking...",
      "bullets": [
        "LivingThing is the first parent.",
        "Animal inherits from LivingThing.",
        "Dog inherits from Animal.",
        "Dog can use accessible methods throughout the inheritance chain."
      ]
    },
    {
      "kicker": "21 · Hierarchical inheritance",
      "title": "What Is Hierarchical Inheritance?",
      "body": "Hierarchical inheritance happens when multiple child classes inherit from the same parent class.",
      "code": "class Employee:\n    def __init__(self, name, salary):\n        self.name = name\n        self.salary = salary\n\n    def show_info(self):\n        print(f\"Name: {self.name}\")\n        print(f\"Salary: {self.salary}\")\n\n\nclass Manager(Employee):\n    def manage_team(self):\n        print(\"Managing the team\")\n\n\nclass Developer(Employee):\n    def write_code(self):\n        print(\"Writing software\")\n\n\nmanager = Manager(\"Sara\", 50000)\ndeveloper = Developer(\"Ali\", 40000)\n\nmanager.show_info()\nmanager.manage_team()\nprint(\"---\")\ndeveloper.show_info()\ndeveloper.write_code()",
      "language": "python",
      "output": "Name: Sara\nSalary: 50000\nManaging the team\n---\nName: Ali\nSalary: 40000\nWriting software"
    },
    {
      "kicker": "22 · Multiple inheritance",
      "title": "What Is Multiple Inheritance?",
      "body": "Multiple inheritance means that one child class inherits from more than one parent class.",
      "code": "class Camera:\n    def take_photo(self):\n        print(\"Taking a photo\")\n\n\nclass Phone:\n    def make_call(self):\n        print(\"Making a phone call\")\n\n\nclass Smartphone(Camera, Phone):\n    def browse_internet(self):\n        print(\"Browsing the internet\")\n\n\nphone = Smartphone()\nphone.take_photo()\nphone.make_call()\nphone.browse_internet()",
      "language": "python",
      "output": "Taking a photo\nMaking a phone call\nBrowsing the internet",
      "bullets": [
        "Smartphone inherits from Camera and Phone.",
        "It receives methods from both parent classes.",
        "It can also define its own methods.",
        "Python supports multiple inheritance."
      ]
    },
    {
      "kicker": "23 · Multiple inheritance",
      "title": "A More Detailed Multiple Inheritance Example",
      "body": "A SmartDevice can combine features from separate classes such as Camera and GPS.",
      "code": "class Camera:\n    def take_photo(self):\n        print(\"Photo captured\")\n\n\nclass GPS:\n    def show_location(self):\n        print(\"Current location: Kabul\")\n\n\nclass SmartDevice(Camera, GPS):\n    def __init__(self, brand):\n        self.brand = brand\n\n    def show_device(self):\n        print(\"Brand:\", self.brand)\n\n\ndevice = SmartDevice(\"ExampleTech\")\ndevice.show_device()\ndevice.take_photo()\ndevice.show_location()",
      "language": "python",
      "output": "Brand: ExampleTech\nPhoto captured\nCurrent location: Kabul"
    },
    {
      "kicker": "24 · Method Resolution Order",
      "title": "What Is MRO?",
      "body": "Method Resolution Order (MRO) is the order Python follows when searching for a method or attribute through an inheritance hierarchy.",
      "code": "class Camera:\n    def start(self):\n        print(\"Camera started\")\n\n\nclass Phone:\n    def start(self):\n        print(\"Phone started\")\n\n\nclass Smartphone(Camera, Phone):\n    pass\n\n\ndevice = Smartphone()\ndevice.start()\n\nprint(Smartphone.__mro__)",
      "language": "python",
      "output": "Camera started\n(<class '__main__.Smartphone'>, <class '__main__.Camera'>, <class '__main__.Phone'>, <class 'object'>)",
      "bullets": [
        "Python first checks the child class.",
        "Then it searches parent classes according to MRO.",
        "In this example, Camera appears before Phone.",
        "The order of parent classes can affect method selection."
      ]
    },
    {
      "kicker": "25 · object class",
      "title": "Every Normal Python Class Inherits from object",
      "body": "In Python 3, classes ultimately inherit from the built-in object class, even when no parent is written explicitly.",
      "code": "class Student:\n    pass\n\n\nstudent = Student()\n\nprint(isinstance(student, Student))\nprint(isinstance(student, object))\nprint(Student.__mro__)",
      "language": "python",
      "output": "True\nTrue\n(<class '__main__.Student'>, <class 'object'>)"
    },
    {
      "kicker": "26 · isinstance()",
      "title": "Check Whether an Object Is an Instance",
      "body": "isinstance() checks whether an object belongs to a particular class or one of its subclasses.",
      "code": "class Person:\n    pass\n\n\nclass Student(Person):\n    pass\n\n\nstudent = Student()\n\nprint(isinstance(student, Student))\nprint(isinstance(student, Person))\nprint(isinstance(student, str))",
      "language": "python",
      "output": "True\nTrue\nFalse",
      "bullets": [
        "The object is an instance of Student.",
        "It is also considered an instance of Person.",
        "It is not an instance of str."
      ]
    },
    {
      "kicker": "27 · issubclass()",
      "title": "Check the Relationship Between Classes",
      "body": "issubclass() checks whether one class is a subclass of another class.",
      "code": "class Person:\n    pass\n\n\nclass Student(Person):\n    pass\n\n\nclass Teacher(Person):\n    pass\n\n\nprint(issubclass(Student, Person))\nprint(issubclass(Teacher, Person))\nprint(issubclass(Person, Student))",
      "language": "python",
      "output": "True\nTrue\nFalse"
    },
    {
      "kicker": "28 · Inherited attributes",
      "title": "Changing an Attribute in a Child Object",
      "body": "An inherited attribute can be updated through the child object. The updated value belongs to that particular object.",
      "code": "class Person:\n    def __init__(self, name, city):\n        self.name = name\n        self.city = city\n\n\nclass Student(Person):\n    pass\n\n\nstudent1 = Student(\"Mina\", \"Kabul\")\nstudent2 = Student(\"Ali\", \"Herat\")\n\nstudent1.city = \"Mazar\"\n\nprint(student1.name, student1.city)\nprint(student2.name, student2.city)",
      "language": "python",
      "output": "Mina Mazar\nAli Herat",
      "bullets": [
        "Each object has its own instance attributes.",
        "Changing student1 does not change student2.",
        "Inheritance does not mean all child objects share one value."
      ]
    },
    {
      "kicker": "29 · Inheritance and encapsulation",
      "title": "Using Encapsulation with Inheritance",
      "body": "Inheritance and encapsulation can work together. A child class can use public parent methods to work with an internal attribute instead of directly accessing that attribute.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance):\n        self.owner = owner\n        self._balance = balance\n\n    def get_balance(self):\n        return self._balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Amount must be positive\")\n        self._balance += amount\n\n\nclass SavingsAccount(BankAccount):\n    def add_interest(self, rate):\n        if rate < 0:\n            raise ValueError(\"Rate cannot be negative\")\n        interest = self.get_balance() * rate / 100\n        self.deposit(interest)\n        print(\"Interest added:\", interest)\n\n\naccount = SavingsAccount(\"Sara\", 10000)\naccount.add_interest(5)\nprint(\"New balance:\", account.get_balance())",
      "language": "python",
      "output": "Interest added: 500.0\nNew balance: 10500.0"
    },
    {
      "kicker": "30 · Practical system",
      "title": "Employee Management System",
      "body": "A company can store shared employee information in a parent class and create specialized classes for managers and developers.",
      "code": "class Employee:\n    def __init__(self, name, employee_id, salary):\n        self.name = name\n        self.employee_id = employee_id\n        self.salary = salary\n\n    def show_info(self):\n        print(\"Name:\", self.name)\n        print(\"ID:\", self.employee_id)\n        print(\"Salary:\", self.salary)\n\n\nclass Developer(Employee):\n    def __init__(self, name, employee_id, salary, programming_language):\n        super().__init__(name, employee_id, salary)\n        self.programming_language = programming_language\n\n    def write_code(self):\n        print(f\"{self.name} writes {self.programming_language} code.\")\n\n\nclass Manager(Employee):\n    def __init__(self, name, employee_id, salary, team_size):\n        super().__init__(name, employee_id, salary)\n        self.team_size = team_size\n\n    def manage_team(self):\n        print(f\"{self.name} manages {self.team_size} employees.\")\n\n\ndeveloper = Developer(\"Ali\", \"DEV-01\", 40000, \"Python\")\nmanager = Manager(\"Sara\", \"MGR-01\", 60000, 8)\n\ndeveloper.show_info()\ndeveloper.write_code()\nprint(\"---\")\nmanager.show_info()\nmanager.manage_team()",
      "language": "python",
      "output": "Name: Ali\nID: DEV-01\nSalary: 40000\nAli writes Python code.\n---\nName: Sara\nID: MGR-01\nSalary: 60000\nSara manages 8 employees."
    },
    {
      "kicker": "31 · Practical system",
      "title": "Vehicle Management System",
      "body": "A parent Vehicle class can store common vehicle information. Car and Motorcycle can inherit common features and define their own behavior.",
      "code": "class Vehicle:\n    def __init__(self, brand, model, year):\n        self.brand = brand\n        self.model = model\n        self.year = year\n\n    def show_info(self):\n        print(f\"Brand: {self.brand}\")\n        print(f\"Model: {self.model}\")\n        print(f\"Year: {self.year}\")\n\n    def start(self):\n        print(\"Vehicle is starting\")\n\n\nclass Car(Vehicle):\n    def __init__(self, brand, model, year, doors):\n        super().__init__(brand, model, year)\n        self.doors = doors\n\n    def show_details(self):\n        self.show_info()\n        print(\"Doors:\", self.doors)\n\n\nclass Motorcycle(Vehicle):\n    def __init__(self, brand, model, year, engine_size):\n        super().__init__(brand, model, year)\n        self.engine_size = engine_size\n\n    def show_details(self):\n        self.show_info()\n        print(\"Engine:\", self.engine_size, \"cc\")\n\n\ncar = Car(\"Toyota\", \"Corolla\", 2022, 4)\nbike = Motorcycle(\"Honda\", \"CBR\", 2023, 600)\n\ncar.show_details()\ncar.start()\nprint(\"---\")\nbike.show_details()\nbike.start()",
      "language": "python",
      "output": "Brand: Toyota\nModel: Corolla\nYear: 2022\nDoors: 4\nVehicle is starting\n---\nBrand: Honda\nModel: CBR\nYear: 2023\nEngine: 600 cc\nVehicle is starting"
    },
    {
      "kicker": "32 · Overriding in practice",
      "title": "Different Child Classes, Different Behavior",
      "body": "A parent class can define a common method, while each child class overrides that method according to its own behavior.",
      "code": "class Notification:\n    def send(self, message):\n        print(\"Sending a general notification:\", message)\n\n\nclass EmailNotification(Notification):\n    def send(self, message):\n        print(\"Sending email:\", message)\n\n\nclass SMSNotification(Notification):\n    def send(self, message):\n        print(\"Sending SMS:\", message)\n\n\nclass PushNotification(Notification):\n    def send(self, message):\n        print(\"Sending push notification:\", message)\n\n\nemail = EmailNotification()\nsms = SMSNotification()\npush = PushNotification()\n\nemail.send(\"Your account was created\")\nsms.send(\"Your verification code is 1234\")\npush.send(\"You have a new message\")",
      "language": "python",
      "output": "Sending email: Your account was created\nSending SMS: Your verification code is 1234\nSending push notification: You have a new message"
    },
    {
      "kicker": "33 · Inheritance vs composition",
      "title": "When Should We Use Inheritance?",
      "body": "Inheritance is useful when a child class represents a specialized kind of its parent. If one object simply uses or contains another object, composition may be a better design.",
      "bullets": [
        "Inheritance: A Dog is an Animal.",
        "Inheritance: A Student is a Person.",
        "Composition: A Car has an Engine.",
        "Composition: A Computer has a Keyboard.",
        "Do not use inheritance only to avoid writing a few lines of code."
      ]
    },
    {
      "kicker": "34 · Composition example",
      "title": "A Car Has an Engine",
      "body": "A car is not an engine. It contains an engine. This is a composition relationship rather than an inheritance relationship.",
      "code": "class Engine:\n    def start(self):\n        print(\"Engine started\")\n\n\nclass Car:\n    def __init__(self, brand):\n        self.brand = brand\n        self.engine = Engine()\n\n    def start(self):\n        print(self.brand, \"is starting\")\n        self.engine.start()\n\n\ncar = Car(\"Toyota\")\ncar.start()",
      "language": "python",
      "output": "Toyota is starting\nEngine started"
    },
    {
      "kicker": "35 · Common mistakes",
      "title": "Forgetting Parentheses",
      "body": "The parent class must be placed inside parentheses in the child class definition.",
      "code": "class Person:\n    pass\n\n\nclass Student(Person):\n    pass\n\n\nstudent = Student()\nprint(isinstance(student, Person))",
      "language": "python",
      "output": "True",
      "bullets": [
        "Correct: class Student(Person):",
        "Incorrect: class Student: when inheritance is intended.",
        "Without the parent class in parentheses, inheritance is not established."
      ]
    },
    {
      "kicker": "36 · Common mistakes",
      "title": "Forgetting super().__init__()",
      "body": "If a child class defines its own initializer and does not call the parent initializer, parent attributes may not be initialized.",
      "code": "class Person:\n    def __init__(self, name):\n        self.name = name\n\n\nclass Student(Person):\n    def __init__(self, name, student_id):\n        super().__init__(name)\n        self.student_id = student_id\n\n\nstudent = Student(\"Mina\", \"ST-601\")\nprint(student.name)\nprint(student.student_id)",
      "language": "python",
      "output": "Mina\nST-601"
    },
    {
      "kicker": "37 · Common mistakes",
      "title": "Confusing Overriding with Overloading",
      "body": "Overriding means a child class provides a new implementation of an inherited method. Python does not support traditional signature-based method overloading in the same way some languages do.",
      "bullets": [
        "Overriding: a child replaces inherited method behavior.",
        "Overloading: a term often used for multiple same-named methods with different parameter signatures.",
        "In Python, defining the same method name again in one class replaces the earlier definition.",
        "Default arguments and other techniques can support flexible function calls."
      ]
    },
    {
      "kicker": "38 · Common mistakes",
      "title": "Using Inheritance for Every Relationship",
      "body": "Not every relationship between classes should use inheritance. Use inheritance for an is-a relationship and composition for a has-a relationship.",
      "bullets": [
        "Dog is an Animal: inheritance.",
        "Student is a Person: inheritance.",
        "Car has an Engine: composition.",
        "House has Rooms: composition.",
        "Choose a relationship that makes sense in the real application."
      ]
    },
    {
      "kicker": "39 · Guided practice",
      "title": "Build a Person and Teacher System",
      "body": "Create a Person parent class and a Teacher child class.",
      "bullets": [
        "Person should receive name and age.",
        "Person should have a show_info() method.",
        "Teacher should inherit from Person.",
        "Teacher should receive an additional subject attribute.",
        "Use super().__init__() to initialize name and age.",
        "Add a teach() method to Teacher.",
        "Create two Teacher objects and display their information."
      ]
    },
    {
      "kicker": "40 · Guided practice solution",
      "title": "Person and Teacher Solution",
      "body": "Teacher reuses the parent initializer and show_info() method, while adding its own subject and teach() method.",
      "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(\"Name:\", self.name)\n        print(\"Age:\", self.age)\n\n\nclass Teacher(Person):\n    def __init__(self, name, age, subject):\n        super().__init__(name, age)\n        self.subject = subject\n\n    def teach(self):\n        print(self.name, \"teaches\", self.subject)\n\n\nteacher1 = Teacher(\"Ahmad\", 35, \"Python\")\nteacher2 = Teacher(\"Sara\", 30, \"Mathematics\")\n\nteacher1.show_info()\nteacher1.teach()\nprint(\"---\")\nteacher2.show_info()\nteacher2.teach()",
      "language": "python",
      "output": "Name: Ahmad\nAge: 35\nAhmad teaches Python\n---\nName: Sara\nAge: 30\nSara teaches Mathematics"
    },
    {
      "kicker": "41 · Guided practice",
      "title": "Build an Animal Inheritance System",
      "body": "Create an Animal parent class and two child classes: Dog and Cat.",
      "bullets": [
        "Animal should receive a name.",
        "Animal should have an eat() method.",
        "Dog should inherit from Animal and define bark().",
        "Cat should inherit from Animal and define meow().",
        "Create one Dog and one Cat object.",
        "Call the inherited and child-specific methods."
      ]
    },
    {
      "kicker": "42 · Guided practice solution",
      "title": "Animal Inheritance Solution",
      "body": "Dog and Cat reuse the common name and eat() method, but each class has its own behavior.",
      "code": "class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def eat(self):\n        print(self.name, \"is eating\")\n\n\nclass Dog(Animal):\n    def bark(self):\n        print(self.name, \"says Woof!\")\n\n\nclass Cat(Animal):\n    def meow(self):\n        print(self.name, \"says Meow!\")\n\n\ndog = Dog(\"Buddy\")\ncat = Cat(\"Luna\")\n\ndog.eat()\ndog.bark()\nprint(\"---\")\ncat.eat()\ncat.meow()",
      "language": "python",
      "output": "Buddy is eating\nBuddy says Woof!\n---\nLuna is eating\nLuna says Meow!"
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: Definition",
      "body": "What is inheritance in OOP?",
      "bullets": [
        "A. A class receives and reuses features from another class.",
        "B. A function repeats itself.",
        "C. A variable stores a number.",
        "D. A file is opened."
      ]
    },
    {
      "kicker": "44 · Knowledge check",
      "title": "Quick Quiz: Parent Class",
      "body": "What is a parent class?",
      "bullets": [
        "A. The class that inherits from another class.",
        "B. The class that provides features to a child class.",
        "C. A Python package.",
        "D. An object created from a list."
      ]
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Child Class",
      "body": "Which syntax creates a child class that inherits from Person?",
      "bullets": [
        "A. class Student:",
        "B. class Student = Person:",
        "C. class Student(Person):",
        "D. inherit Student from Person"
      ]
    },
    {
      "kicker": "46 · Knowledge check",
      "title": "Quick Quiz: super()",
      "body": "What is super().__init__() commonly used for?",
      "bullets": [
        "A. To call the next initializer in the inheritance order.",
        "B. To delete the parent class.",
        "C. To create a loop.",
        "D. To import a module."
      ]
    },
    {
      "kicker": "47 · Knowledge check",
      "title": "Quick Quiz: Overriding",
      "body": "What is method overriding?",
      "bullets": [
        "A. Creating a method with the same name in a child class to provide specialized behavior.",
        "B. Deleting all parent methods.",
        "C. Creating a variable inside a loop.",
        "D. Importing a class."
      ]
    },
    {
      "kicker": "48 · Knowledge check",
      "title": "Quick Quiz: Inheritance Types",
      "body": "What is multilevel inheritance?",
      "bullets": [
        "A. One child inherits from multiple parents.",
        "B. A chain of inheritance across multiple class levels.",
        "C. Multiple children inherit from one parent.",
        "D. A class has no methods."
      ]
    },
    {
      "kicker": "49 · Knowledge check",
      "title": "Quick Quiz: Multiple Inheritance",
      "body": "What is multiple inheritance?",
      "bullets": [
        "A. One child class inherits from more than one parent class.",
        "B. One class has many objects.",
        "C. One method has many parameters.",
        "D. One object has many attributes."
      ]
    },
    {
      "kicker": "50 · Knowledge check",
      "title": "Quick Quiz: Composition",
      "body": "Which relationship is a good example of composition?",
      "bullets": [
        "A. A Dog is an Animal.",
        "B. A Student is a Person.",
        "C. A Car has an Engine.",
        "D. A Teacher is a Person."
      ]
    },
    {
      "kicker": "51 · Summary",
      "title": "What Have We Learned?",
      "body": "Inheritance allows related classes to share and reuse behavior while supporting specialized child classes.",
      "bullets": [
        "Inheritance is one of the four main OOP principles.",
        "Parent classes provide reusable features.",
        "Child classes inherit accessible parent features.",
        "A child can add its own attributes and methods.",
        "super() is commonly used to call parent behavior.",
        "Method overriding provides specialized child behavior.",
        "Single inheritance uses one direct parent.",
        "Multilevel inheritance creates an inheritance chain.",
        "Hierarchical inheritance gives one parent multiple children.",
        "Multiple inheritance allows more than one direct parent.",
        "MRO determines the method lookup order.",
        "isinstance() checks object and class relationships.",
        "issubclass() checks class inheritance relationships.",
        "Inheritance represents an is-a relationship.",
        "Composition represents a has-a relationship."
      ]
    }
  ],
  "example": {
    "explanation": "This practical employee management example demonstrates inheritance, parent and child classes, inherited attributes and methods, super(), and specialized child behavior. Employee stores common employee information. Developer and Manager inherit that information and add their own responsibilities.",
    "code": "class Employee:\n    def __init__(self, name, employee_id, salary):\n        self.name = name\n        self.employee_id = employee_id\n        self.salary = salary\n\n    def show_info(self):\n        print(\"Name:\", self.name)\n        print(\"Employee ID:\", self.employee_id)\n        print(\"Salary:\", self.salary)\n\n\nclass Developer(Employee):\n    def __init__(self, name, employee_id, salary, language):\n        super().__init__(name, employee_id, salary)\n        self.language = language\n\n    def work(self):\n        print(f\"{self.name} develops software using {self.language}.\")\n\n\nclass Manager(Employee):\n    def __init__(self, name, employee_id, salary, team_size):\n        super().__init__(name, employee_id, salary)\n        self.team_size = team_size\n\n    def work(self):\n        print(f\"{self.name} manages a team of {self.team_size} people.\")\n\n\ndeveloper = Developer(\"Ali\", \"DEV-101\", 45000, \"Python\")\nmanager = Manager(\"Sara\", \"MGR-101\", 65000, 8)\n\ndeveloper.show_info()\ndeveloper.work()\nprint(\"---\")\nmanager.show_info()\nmanager.work()",
    "language": "python",
    "output": "Name: Ali\nEmployee ID: DEV-101\nSalary: 45000\nAli develops software using Python.\n---\nName: Sara\nEmployee ID: MGR-101\nSalary: 65000\nSara manages a team of 8 people."
  },
  "commonMistakes": [
    "Confusing the parent class with the child class.",
    "Forgetting to put the parent class name inside parentheses.",
    "Assuming that a child class automatically calls the parent's __init__() after defining its own initializer.",
    "Forgetting super().__init__() when the child needs parent initialization.",
    "Repeating all parent attributes in the child instead of reusing the parent initializer.",
    "Thinking that a child class cannot add its own attributes or methods.",
    "Confusing method overriding with calling a parent method.",
    "Assuming super() always means directly calling only the immediate textual parent; it follows Python's method resolution order.",
    "Using multiple inheritance without understanding method resolution order.",
    "Using inheritance for relationships that are better represented by composition.",
    "Assuming that changes to one object's instance attribute automatically change the same attribute on every other object.",
    "Confusing isinstance() with issubclass()."
  ],
  "exercise": {
    "question": "Build a small School Management System using inheritance. Create a Person parent class with name, age, and a show_info() method. Create Student and Teacher child classes. Student must have student_id and grade attributes and a study() method. Teacher must have subject and salary attributes and a teach() method. Use super().__init__() in both child classes. Create at least two students and one teacher. Display their information and call their specialized methods. Finally, override show_info() in Student so it also displays the student's ID and grade. Use super().show_info() inside the overridden method to reuse the parent behavior.",
    "hint": "Start by creating Person. Then create Student(Person) and Teacher(Person). Call super().__init__(name, age) inside each child initializer. Add child-specific attributes after the parent initializer. When overriding show_info(), call super().show_info() first and then print the extra student information."
  },
  "solution": {
    "explanation": "Person stores the information shared by students and teachers. Student and Teacher inherit from Person and add their own attributes and methods. Student overrides show_info() and uses super().show_info() to display the common information before displaying student-specific details.",
    "code": "class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\n    def show_info(self):\n        print(\"Name:\", self.name)\n        print(\"Age:\", self.age)\n\n\nclass Student(Person):\n    def __init__(self, name, age, student_id, grade):\n        super().__init__(name, age)\n        self.student_id = student_id\n        self.grade = grade\n\n    def show_info(self):\n        super().show_info()\n        print(\"Student ID:\", self.student_id)\n        print(\"Grade:\", self.grade)\n\n    def study(self):\n        print(self.name, \"is studying.\")\n\n\nclass Teacher(Person):\n    def __init__(self, name, age, subject, salary):\n        super().__init__(name, age)\n        self.subject = subject\n        self.salary = salary\n\n    def teach(self):\n        print(self.name, \"is teaching\", self.subject)\n\n\nstudent1 = Student(\"Mina\", 20, \"ST-101\", \"A\")\nstudent2 = Student(\"Ahmad\", 22, \"ST-102\", \"B\")\nteacher1 = Teacher(\"Sara\", 35, \"Python\", 50000)\n\nprint(\"STUDENT 1\")\nstudent1.show_info()\nstudent1.study()\n\nprint(\"---\")\nprint(\"STUDENT 2\")\nstudent2.show_info()\nstudent2.study()\n\nprint(\"---\")\nprint(\"TEACHER\")\nteacher1.show_info()\nprint(\"Subject:\", teacher1.subject)\nprint(\"Salary:\", teacher1.salary)\nteacher1.teach()",
    "output": "STUDENT 1\nName: Mina\nAge: 20\nStudent ID: ST-101\nGrade: A\nMina is studying.\n---\nSTUDENT 2\nName: Ahmad\nAge: 22\nStudent ID: ST-102\nGrade: B\nAhmad is studying.\n---\nTEACHER\nName: Sara\nAge: 35\nSubject: Python\nSalary: 50000\nSara is teaching Python"
  },
  "quiz": [
    {
      "question": "What is inheritance in Object-Oriented Programming?",
      "options": [
        "A class receives and reuses features from another class",
        "A variable changes its data type",
        "A function runs repeatedly",
        "A file stores information"
      ],
      "answer": 0,
      "explanation": "Inheritance allows a child class to reuse accessible attributes and methods from a parent class."
    },
    {
      "question": "What is another name for a parent class?",
      "options": [
        "Child class",
        "Base class",
        "Object instance",
        "Local class"
      ],
      "answer": 1,
      "explanation": "A parent class is also called a base class or superclass."
    },
    {
      "question": "Which syntax creates a Student class that inherits from Person?",
      "options": [
        "class Student:",
        "class Student = Person:",
        "class Student(Person):",
        "Student inherits Person"
      ],
      "answer": 2,
      "explanation": "The parent class is written inside parentheses after the child class name."
    },
    {
      "question": "What is the main purpose of super().__init__()?",
      "options": [
        "To call the next initializer in the inheritance order",
        "To delete the parent class",
        "To create a loop",
        "To import a module"
      ],
      "answer": 0,
      "explanation": "super().__init__() commonly calls the next initializer so parent initialization can be reused."
    },
    {
      "question": "If a child class defines its own __init__(), is the parent __init__() automatically called?",
      "options": [
        "Yes, always",
        "No, the child must call it when parent initialization is needed",
        "Only when the child has no attributes",
        "Only when the parent has no methods"
      ],
      "answer": 1,
      "explanation": "Defining a child initializer replaces the inherited initializer for normal construction. The child can explicitly call super().__init__()."
    },
    {
      "question": "What is method overriding?",
      "options": [
        "Defining a method in a child class with the same name to provide specialized behavior",
        "Deleting a parent class",
        "Creating a new Python package",
        "Changing an integer into a string"
      ],
      "answer": 0,
      "explanation": "Overriding allows a child class to provide its own implementation of an inherited method."
    },
    {
      "question": "What is single inheritance?",
      "options": [
        "One child class directly inherits from one parent class",
        "One child class inherits from many parent classes",
        "One parent class has many children",
        "One class has one object"
      ],
      "answer": 0,
      "explanation": "Single inheritance means there is one direct parent class."
    },
    {
      "question": "What is multilevel inheritance?",
      "options": [
        "A chain of inheritance across multiple class levels",
        "One class has many objects",
        "One class inherits from many direct parents",
        "A class has no initializer"
      ],
      "answer": 0,
      "explanation": "In multilevel inheritance, one class inherits from another child class, creating an inheritance chain."
    },
    {
      "question": "What is multiple inheritance?",
      "options": [
        "One child class inherits from more than one parent class",
        "One class has multiple methods",
        "One object has many attributes",
        "One function has many arguments"
      ],
      "answer": 0,
      "explanation": "Multiple inheritance allows a class to inherit from more than one direct parent."
    },
    {
      "question": "What does MRO determine?",
      "options": [
        "The order Python follows when searching for methods and attributes",
        "The number of objects in a list",
        "The size of a Python file",
        "The order of function arguments"
      ],
      "answer": 0,
      "explanation": "Method Resolution Order determines the search order in an inheritance hierarchy."
    },
    {
      "question": "What does isinstance(student, Person) check when Student inherits from Person?",
      "options": [
        "Whether student is an instance of Person or its subclass",
        "Whether Person is a string",
        "Whether student is a function",
        "Whether Person inherits from student"
      ],
      "answer": 0,
      "explanation": "An instance of a child class is also considered an instance of its parent class."
    },
    {
      "question": "What does issubclass(Student, Person) check?",
      "options": [
        "Whether Student is a subclass of Person",
        "Whether Student is an object instance",
        "Whether Person is a method",
        "Whether Student is a Python package"
      ],
      "answer": 0,
      "explanation": "issubclass() checks the inheritance relationship between classes."
    },
    {
      "question": "Which relationship is a good example of inheritance?",
      "options": [
        "A Car has an Engine",
        "A Computer has a Keyboard",
        "A Dog is an Animal",
        "A House has Rooms"
      ],
      "answer": 2,
      "explanation": "A Dog is a specialized kind of Animal, which represents an is-a relationship."
    },
    {
      "question": "Which relationship is a good example of composition?",
      "options": [
        "A Student is a Person",
        "A Dog is an Animal",
        "A Car has an Engine",
        "A Teacher is a Person"
      ],
      "answer": 2,
      "explanation": "A car contains or uses an engine. This is a has-a relationship and is commonly represented using composition."
    }
  ],
  "takeaways": [
    "Inheritance is one of the four main principles of OOP.",
    "A parent class provides reusable attributes and methods.",
    "A child class inherits accessible features from its parent.",
    "A child class can add new attributes and methods.",
    "super() is commonly used to reuse parent class behavior.",
    "A child initializer does not automatically call the parent initializer.",
    "Method overriding allows a child to specialize inherited behavior.",
    "Python supports single, multilevel, hierarchical, and multiple inheritance.",
    "MRO determines the method lookup order.",
    "isinstance() checks object and class relationships.",
    "issubclass() checks relationships between classes.",
    "Inheritance represents an is-a relationship.",
    "Composition represents a has-a relationship.",
    "Use inheritance when classes have a meaningful parent-child relationship."
  ],
  "teacherNotes": "Begin by reviewing classes, objects, attributes, methods, and __init__(). Explain inheritance through a family or animal example, then introduce the programming terms parent class and child class. First show duplicated code in Student and Teacher, then refactor it into a Person parent class. Explain the syntax class Student(Person): carefully. Demonstrate inherited attributes and methods. Spend extra time on super().__init__(): emphasize that if a child defines its own __init__(), the parent initializer is not automatically called; use super() when parent initialization is needed. Then teach method overriding and show how super().method() can extend parent behavior. Introduce single, multilevel, hierarchical, and multiple inheritance with separate diagrams or code demonstrations. Explain MRO briefly and show __mro__ only after students understand multiple inheritance. Teach isinstance() and issubclass() with practical examples. Finally compare inheritance with composition: a Dog is an Animal, but a Car has an Engine. Use the Employee Management System and School Management System examples as the main classroom exercises. Ask students to identify which attributes belong in the parent class and which belong only in child classes. Do not rush multiple inheritance; it can be introduced as an advanced concept after single inheritance, super(), and overriding are understood.",
  "teachingTime": "75-90 minutes"
};
