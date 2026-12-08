
window.lessonData = window.lessonData || {};
window.lessonData[88] = {
  "id": 88,
  "title": "Polymorphism",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "Polymorphism is one of the four main principles of Object-Oriented Programming. The word means many forms. In programming, polymorphism allows different objects to respond to the same method name or interface in different ways. It helps developers write flexible, reusable, and maintainable code.",
  "definition": "Polymorphism is an OOP principle that allows different objects to use the same interface or method name while providing different behaviors.",
  "whyItMatters": "Polymorphism allows one piece of code to work with different object types without needing to know every object's exact class. It reduces unnecessary conditions, improves code reuse, and makes applications easier to extend.",
  "objectives": [
    "Understand the meaning of polymorphism.",
    "Learn why polymorphism is important in OOP.",
    "Understand the meaning of the word many forms.",
    "Recognize polymorphism in real-world examples.",
    "Use the same method name with different classes.",
    "Understand method overriding.",
    "Use polymorphism with inheritance.",
    "Understand duck typing in Python.",
    "Recognize built-in polymorphism in Python.",
    "Understand polymorphism with functions and objects.",
    "Use polymorphism in practical application examples.",
    "Understand the difference between overriding and overloading.",
    "Recognize how polymorphism improves extensibility and maintainability."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Polymorphism?",
      "body": "Polymorphism is one of the four main principles of Object-Oriented Programming. The word polymorphism means many forms. Different objects can respond to the same method name in different ways.",
      "bullets": [
        "Poly means many.",
        "Morph means forms.",
        "Different objects can have different behaviors.",
        "The same method name can produce different results.",
        "Polymorphism makes code flexible and reusable."
      ]
    },
    {
      "kicker": "02 · Four OOP principles",
      "title": "Polymorphism in OOP",
      "body": "Polymorphism is commonly taught as one of the four main OOP principles.",
      "bullets": [
        "Encapsulation: controlling access to internal data.",
        "Inheritance: reusing features from another class.",
        "Polymorphism: using a common interface with different behaviors.",
        "Abstraction: exposing essential features and hiding unnecessary implementation details."
      ]
    },
    {
      "kicker": "03 · Real-world example",
      "title": "One Action, Different Results",
      "body": "Imagine pressing the start button in different vehicles. A car starts its engine, while an electric vehicle may activate its electric motor. The action is similar, but the internal behavior can be different.",
      "bullets": [
        "The action is called start.",
        "Different vehicle types perform the action differently.",
        "The user does not need to know every internal detail.",
        "This idea is similar to polymorphism in programming."
      ]
    },
    {
      "kicker": "04 · Animal example",
      "title": "Different Animals Make Different Sounds",
      "body": "A dog, cat, and cow can all make a sound, but each animal produces a different sound. We can represent this using the same method name in different classes.",
      "code": "class Dog:\n    def make_sound(self):\n        print(\"Woof! Woof!\")\n\n\nclass Cat:\n    def make_sound(self):\n        print(\"Meow! Meow!\")\n\n\nclass Cow:\n    def make_sound(self):\n        print(\"Moo! Moo!\")\n\n\ndog = Dog()\ncat = Cat()\ncow = Cow()\n\ndog.make_sound()\ncat.make_sound()\ncow.make_sound()",
      "language": "python",
      "output": "Woof! Woof!\nMeow! Meow!\nMoo! Moo!"
    },
    {
      "kicker": "05 · Understanding",
      "title": "The Same Method Name",
      "body": "Notice that all three classes have a method named make_sound(), but each method performs a different action.",
      "bullets": [
        "Dog.make_sound() displays a dog sound.",
        "Cat.make_sound() displays a cat sound.",
        "Cow.make_sound() displays a cow sound.",
        "The method name is the same.",
        "The behavior depends on the object."
      ]
    },
    {
      "kicker": "06 · Without polymorphism",
      "title": "The Problem of Many Conditions",
      "body": "Without a common interface, a program may need to check the exact type of every object before deciding what action to perform.",
      "code": "class Dog:\n    pass\n\n\nclass Cat:\n    pass\n\n\nclass Cow:\n    pass\n\n\ndef make_animal_sound(animal):\n    if isinstance(animal, Dog):\n        print(\"Woof! Woof!\")\n    elif isinstance(animal, Cat):\n        print(\"Meow! Meow!\")\n    elif isinstance(animal, Cow):\n        print(\"Moo! Moo!\")\n\n\nanimals = [Dog(), Cat(), Cow()]\n\nfor animal in animals:\n    make_animal_sound(animal)",
      "language": "python",
      "output": "Woof! Woof!\nMeow! Meow!\nMoo! Moo!",
      "bullets": [
        "The function checks every class separately.",
        "Adding a new animal requires changing the function.",
        "The function becomes harder to maintain as the number of classes grows.",
        "A common method interface can simplify the design."
      ]
    },
    {
      "kicker": "07 · With polymorphism",
      "title": "One Function, Different Objects",
      "body": "When each object provides make_sound(), the same function can call that method without checking the object's exact class.",
      "code": "class Dog:\n    def make_sound(self):\n        print(\"Woof! Woof!\")\n\n\nclass Cat:\n    def make_sound(self):\n        print(\"Meow! Meow!\")\n\n\nclass Cow:\n    def make_sound(self):\n        print(\"Moo! Moo!\")\n\n\ndef make_animal_sound(animal):\n    animal.make_sound()\n\n\nanimals = [Dog(), Cat(), Cow()]\n\nfor animal in animals:\n    make_animal_sound(animal)",
      "language": "python",
      "output": "Woof! Woof!\nMeow! Meow!\nMoo! Moo!",
      "bullets": [
        "The function accepts different objects.",
        "Each object provides the same method name.",
        "The correct behavior is selected by the object.",
        "No explicit class-by-class condition is required."
      ]
    },
    {
      "kicker": "08 · Main idea",
      "title": "One Interface, Many Behaviors",
      "body": "The central idea of polymorphism is that different objects can be used through a common interface while performing different actions.",
      "bullets": [
        "One method name can represent different behaviors.",
        "Different classes can implement the same method.",
        "A caller can use the common interface.",
        "The object's implementation determines what happens."
      ]
    },
    {
      "kicker": "09 · Method overriding",
      "title": "Polymorphism Through Method Overriding",
      "body": "Method overriding happens when a child class defines its own version of a method inherited from a parent class. This is a common way to implement polymorphic behavior.",
      "code": "class Animal:\n    def make_sound(self):\n        print(\"Animal makes a sound\")\n\n\nclass Dog(Animal):\n    def make_sound(self):\n        print(\"Dog barks\")\n\n\nclass Cat(Animal):\n    def make_sound(self):\n        print(\"Cat meows\")\n\n\nanimals = [Animal(), Dog(), Cat()]\n\nfor animal in animals:\n    animal.make_sound()",
      "language": "python",
      "output": "Animal makes a sound\nDog barks\nCat meows"
    },
    {
      "kicker": "10 · Inheritance",
      "title": "Polymorphism with Inheritance",
      "body": "A parent class can define a common method, and child classes can override that method to provide their own specialized behavior.",
      "code": "class Vehicle:\n    def start(self):\n        print(\"Vehicle is starting\")\n\n\nclass Car(Vehicle):\n    def start(self):\n        print(\"Car engine is starting\")\n\n\nclass Motorcycle(Vehicle):\n    def start(self):\n        print(\"Motorcycle engine is starting\")\n\n\nclass ElectricCar(Vehicle):\n    def start(self):\n        print(\"Electric motor is starting\")\n\n\nvehicles = [Car(), Motorcycle(), ElectricCar()]\n\nfor vehicle in vehicles:\n    vehicle.start()",
      "language": "python",
      "output": "Car engine is starting\nMotorcycle engine is starting\nElectric motor is starting",
      "bullets": [
        "Vehicle defines the common method.",
        "Car, Motorcycle, and ElectricCar inherit from Vehicle.",
        "Each child overrides start().",
        "The same call produces different behavior."
      ]
    },
    {
      "kicker": "11 · Step by step",
      "title": "How Does Polymorphism Work?",
      "body": "The program calls the same method on different objects. Python looks up the method for the actual object and executes the appropriate implementation.",
      "code": "class Dog:\n    def speak(self):\n        return \"Woof\"\n\n\nclass Cat:\n    def speak(self):\n        return \"Meow\"\n\n\nclass Cow:\n    def speak(self):\n        return \"Moo\"\n\n\nanimals = [Dog(), Cat(), Cow()]\n\nfor animal in animals:\n    sound = animal.speak()\n    print(sound)",
      "language": "python",
      "output": "Woof\nMeow\nMoo"
    },
    {
      "kicker": "12 · Function polymorphism",
      "title": "One Function Can Accept Different Objects",
      "body": "A function does not always need to know the exact class of an object. It can simply use the method or behavior that the object provides.",
      "code": "class PDFDocument:\n    def open(self):\n        print(\"Opening PDF document\")\n\n\nclass WordDocument:\n    def open(self):\n        print(\"Opening Word document\")\n\n\nclass ImageFile:\n    def open(self):\n        print(\"Opening image file\")\n\n\ndef open_document(document):\n    document.open()\n\n\nfiles = [PDFDocument(), WordDocument(), ImageFile()]\n\nfor file in files:\n    open_document(file)",
      "language": "python",
      "output": "Opening PDF document\nOpening Word document\nOpening image file"
    },
    {
      "kicker": "13 · Duck typing",
      "title": "What Is Duck Typing?",
      "body": "Duck typing is a Python approach in which an object's suitability depends on the operations it supports rather than its exact class or declared inheritance.",
      "bullets": [
        "The object does not always need to inherit from a specific parent.",
        "It should provide the required method or behavior.",
        "If an object supports the operation, it can often be used.",
        "This is an important part of Python's flexible programming style."
      ]
    },
    {
      "kicker": "14 · Duck typing example",
      "title": "Different Classes, Same Required Method",
      "body": "The following function accepts any object that provides a play() method, even though the classes do not share a parent class.",
      "code": "class Guitar:\n    def play(self):\n        print(\"Playing guitar\")\n\n\nclass Piano:\n    def play(self):\n        print(\"Playing piano\")\n\n\nclass Drums:\n    def play(self):\n        print(\"Playing drums\")\n\n\ndef start_music(instrument):\n    instrument.play()\n\n\ninstruments = [Guitar(), Piano(), Drums()]\n\nfor instrument in instruments:\n    start_music(instrument)",
      "language": "python",
      "output": "Playing guitar\nPlaying piano\nPlaying drums"
    },
    {
      "kicker": "15 · Duck typing",
      "title": "The Object's Behavior Matters",
      "body": "In duck typing, the function cares about whether the object supports the required operation, not whether it belongs to a particular class.",
      "code": "class Printer:\n    def print_data(self):\n        print(\"Printing data\")\n\n\nclass Report:\n    def print_data(self):\n        print(\"Printing report\")\n\n\nclass Invoice:\n    def print_data(self):\n        print(\"Printing invoice\")\n\n\ndef process_printable(item):\n    item.print_data()\n\n\nitems = [Printer(), Report(), Invoice()]\n\nfor item in items:\n    process_printable(item)",
      "language": "python",
      "output": "Printing data\nPrinting report\nPrinting invoice",
      "bullets": [
        "The classes do not need a shared parent class.",
        "Each object provides print_data().",
        "The function uses the common behavior.",
        "An object without the required method would raise AttributeError."
      ]
    },
    {
      "kicker": "16 · Built-in polymorphism",
      "title": "Polymorphism with len()",
      "body": "Python's built-in len() function works with different object types, but its meaning depends on the object.",
      "code": "name = \"Mohabatullah\"\nnumbers = [10, 20, 30, 40]\nstudent = {\"name\": \"Ali\", \"age\": 20}\n\nprint(len(name))\nprint(len(numbers))\nprint(len(student))",
      "language": "python",
      "output": "12\n4\n2",
      "bullets": [
        "For a string, len() returns the number of characters.",
        "For a list, len() returns the number of elements.",
        "For a dictionary, len() returns the number of keys.",
        "The same function works with different object types."
      ]
    },
    {
      "kicker": "17 · Built-in polymorphism",
      "title": "Polymorphism with the + Operator",
      "body": "The plus operator can perform different operations depending on the types of its operands.",
      "code": "number1 = 10\nnumber2 = 20\n\ntext1 = \"Hello \"\ntext2 = \"Python\"\n\nlist1 = [1, 2]\nlist2 = [3, 4]\n\nprint(number1 + number2)\nprint(text1 + text2)\nprint(list1 + list2)",
      "language": "python",
      "output": "30\nHello Python\n[1, 2, 3, 4]",
      "bullets": [
        "For numbers, + performs addition.",
        "For strings, + joins strings.",
        "For lists, + creates a combined list.",
        "The operation depends on the operand types."
      ]
    },
    {
      "kicker": "18 · Built-in polymorphism",
      "title": "The Same Function, Different Data",
      "body": "A function such as print() can display values of many different types.",
      "code": "print(\"Python\")\nprint(100)\nprint(25.5)\nprint([1, 2, 3])\nprint({\"name\": \"Sara\"})\nprint(True)",
      "language": "python",
      "output": "Python\n100\n25.5\n[1, 2, 3]\n{'name': 'Sara'}\nTrue"
    },
    {
      "kicker": "19 · Practical example",
      "title": "Payment System",
      "body": "A payment system can support different payment methods through a common pay() method. Each payment class handles the payment differently.",
      "code": "class CashPayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN in cash\")\n\n\nclass CardPayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN by card\")\n\n\nclass MobilePayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN using mobile payment\")\n\n\ndef process_payment(payment_method, amount):\n    payment_method.pay(amount)\n\n\npayments = [\n    CashPayment(),\n    CardPayment(),\n    MobilePayment()\n]\n\nfor payment in payments:\n    process_payment(payment, 1500)",
      "language": "python",
      "output": "Paid 1500 AFN in cash\nPaid 1500 AFN by card\nPaid 1500 AFN using mobile payment"
    },
    {
      "kicker": "20 · Payment system",
      "title": "Adding a New Payment Method",
      "body": "A new payment class can be added without changing process_payment(), as long as the new class provides a compatible pay() method.",
      "code": "class BankTransferPayment:\n    def pay(self, amount):\n        print(f\"Transferred {amount} AFN through bank transfer\")\n\n\nclass CashPayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN in cash\")\n\n\ndef process_payment(payment_method, amount):\n    payment_method.pay(amount)\n\n\npayment_methods = [\n    CashPayment(),\n    BankTransferPayment()\n]\n\nfor method in payment_methods:\n    process_payment(method, 2500)",
      "language": "python",
      "output": "Paid 2500 AFN in cash\nTransferred 2500 AFN through bank transfer",
      "bullets": [
        "The payment function remains unchanged.",
        "A new class provides the expected method.",
        "The system can support additional payment types.",
        "This is one benefit of polymorphic design."
      ]
    },
    {
      "kicker": "21 · Practical example",
      "title": "Employee Salary System",
      "body": "Different employee types can calculate their payments differently through the same calculate_salary() method.",
      "code": "class Employee:\n    def calculate_salary(self):\n        return 0\n\n\nclass FullTimeEmployee(Employee):\n    def __init__(self, monthly_salary):\n        self.monthly_salary = monthly_salary\n\n    def calculate_salary(self):\n        return self.monthly_salary\n\n\nclass PartTimeEmployee(Employee):\n    def __init__(self, hours, hourly_rate):\n        self.hours = hours\n        self.hourly_rate = hourly_rate\n\n    def calculate_salary(self):\n        return self.hours * self.hourly_rate\n\n\nclass CommissionEmployee(Employee):\n    def __init__(self, sales, commission_rate):\n        self.sales = sales\n        self.commission_rate = commission_rate\n\n    def calculate_salary(self):\n        return self.sales * self.commission_rate / 100\n\n\nemployees = [\n    FullTimeEmployee(30000),\n    PartTimeEmployee(80, 200),\n    CommissionEmployee(100000, 5)\n]\n\nfor employee in employees:\n    print(\"Salary:\", employee.calculate_salary(), \"AFN\")",
      "language": "python",
      "output": "Salary: 30000 AFN\nSalary: 16000 AFN\nSalary: 5000.0 AFN"
    },
    {
      "kicker": "22 · Practical example",
      "title": "Shape Area Calculator",
      "body": "Different shapes calculate their areas using different formulas. A common area() method allows one function to process different shapes.",
      "code": "class Rectangle:\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n\nclass Square:\n    def __init__(self, side):\n        self.side = side\n\n    def area(self):\n        return self.side ** 2\n\n\nclass Circle:\n    def __init__(self, radius):\n        self.radius = radius\n\n    def area(self):\n        return 3.14 * self.radius ** 2\n\n\ndef show_area(shape):\n    print(\"Area:\", shape.area())\n\n\nshapes = [\n    Rectangle(10, 5),\n    Square(4),\n    Circle(3)\n]\n\nfor shape in shapes:\n    show_area(shape)",
      "language": "python",
      "output": "Area: 50\nArea: 16\nArea: 28.26"
    },
    {
      "kicker": "23 · Practical example",
      "title": "Notification System",
      "body": "Different notification classes can share a send() method while delivering messages through different channels.",
      "code": "class EmailNotification:\n    def send(self, message):\n        print(\"Email sent:\", message)\n\n\nclass SMSNotification:\n    def send(self, message):\n        print(\"SMS sent:\", message)\n\n\nclass PushNotification:\n    def send(self, message):\n        print(\"Push notification sent:\", message)\n\n\ndef notify_user(notification, message):\n    notification.send(message)\n\n\nmessage = \"Your account has been created.\"\n\nnotify_user(EmailNotification(), message)\nnotify_user(SMSNotification(), message)\nnotify_user(PushNotification(), message)",
      "language": "python",
      "output": "Email sent: Your account has been created.\nSMS sent: Your account has been created.\nPush notification sent: Your account has been created."
    },
    {
      "kicker": "24 · Practical example",
      "title": "File Export System",
      "body": "Different exporters can provide the same export() method while creating different output formats.",
      "code": "class PDFExporter:\n    def export(self, data):\n        print(\"Exporting data as PDF\")\n\n\nclass CSVExporter:\n    def export(self, data):\n        print(\"Exporting data as CSV\")\n\n\nclass JSONExporter:\n    def export(self, data):\n        print(\"Exporting data as JSON\")\n\n\ndef export_report(exporter, data):\n    exporter.export(data)\n\n\nreport_data = [\n    {\"name\": \"Ali\", \"score\": 90},\n    {\"name\": \"Sara\", \"score\": 95}\n]\n\nexporters = [PDFExporter(), CSVExporter(), JSONExporter()]\n\nfor exporter in exporters:\n    export_report(exporter, report_data)",
      "language": "python",
      "output": "Exporting data as PDF\nExporting data as CSV\nExporting data as JSON"
    },
    {
      "kicker": "25 · Overriding vs overloading",
      "title": "Method Overriding and Method Overloading",
      "body": "Overriding and overloading are different concepts. Python supports method overriding through inheritance. Traditional signature-based method overloading is not directly supported by defining multiple methods with the same name.",
      "bullets": [
        "Overriding: a child class provides a new implementation of an inherited method.",
        "Overloading: commonly means using the same method name with different parameter signatures.",
        "In Python, a later method definition with the same name replaces the earlier definition in the class body.",
        "Default arguments and *args can provide flexible argument handling.",
        "Decorators such as singledispatchmethod can support certain forms of type-based dispatch."
      ]
    },
    {
      "kicker": "26 · Overriding example",
      "title": "A Simple Method Overriding Example",
      "body": "The child class replaces the parent's method implementation.",
      "code": "class Animal:\n    def move(self):\n        print(\"Animal moves\")\n\n\nclass Bird(Animal):\n    def move(self):\n        print(\"Bird flies\")\n\n\nclass Fish(Animal):\n    def move(self):\n        print(\"Fish swims\")\n\n\nanimals = [Bird(), Fish()]\n\nfor animal in animals:\n    animal.move()",
      "language": "python",
      "output": "Bird flies\nFish swims"
    },
    {
      "kicker": "27 · Flexible arguments",
      "title": "Flexible Calls with Default Arguments",
      "body": "Python can use default arguments to allow a function or method to accept different numbers of arguments. This is not the same as traditional method overloading.",
      "code": "class Calculator:\n    def add(self, a, b=0, c=0):\n        return a + b + c\n\n\ncalculator = Calculator()\n\nprint(calculator.add(10))\nprint(calculator.add(10, 20))\nprint(calculator.add(10, 20, 30))",
      "language": "python",
      "output": "10\n30\n60"
    },
    {
      "kicker": "28 · Polymorphism and abstraction",
      "title": "Polymorphism with a Common Interface",
      "body": "A common interface describes an operation that different objects are expected to provide. Polymorphism allows different implementations of that operation.",
      "bullets": [
        "A payment method may provide pay().",
        "A notification may provide send().",
        "A shape may provide area().",
        "The caller uses the common operation.",
        "Each implementation handles its own behavior."
      ]
    },
    {
      "kicker": "29 · Abstract base classes",
      "title": "An Introduction to Abstract Base Classes",
      "body": "Python's abc module can define abstract base classes. An abstract method describes an operation that concrete child classes are required to implement before their objects can be created.",
      "code": "from abc import ABC, abstractmethod\n\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\n\nclass Rectangle(Shape):\n    def __init__(self, width, height):\n        self.width = width\n        self.height = height\n\n    def area(self):\n        return self.width * self.height\n\n\nrectangle = Rectangle(10, 5)\nprint(rectangle.area())",
      "language": "python",
      "output": "50",
      "bullets": [
        "ABC is a base class for defining abstract base classes.",
        "@abstractmethod marks a method as abstract.",
        "A concrete subclass must implement the abstract method.",
        "An abstract class cannot normally be instantiated while abstract methods remain unimplemented."
      ]
    },
    {
      "kicker": "30 · Practical comparison",
      "title": "Same Interface, Different Results",
      "body": "The following example compares different objects that implement the same calculate() method.",
      "code": "class Discount:\n    def calculate(self, price):\n        return price\n\n\nclass StudentDiscount(Discount):\n    def calculate(self, price):\n        return price * 0.90\n\n\nclass PremiumDiscount(Discount):\n    def calculate(self, price):\n        return price * 0.80\n\n\nclass NoDiscount(Discount):\n    def calculate(self, price):\n        return price\n\n\ndef show_final_price(discount, price):\n    print(\"Final price:\", discount.calculate(price))\n\n\nshow_final_price(StudentDiscount(), 1000)\nshow_final_price(PremiumDiscount(), 1000)\nshow_final_price(NoDiscount(), 1000)",
      "language": "python",
      "output": "Final price: 900.0\nFinal price: 800.0\nFinal price: 1000"
    },
    {
      "kicker": "31 · Benefits",
      "title": "Why Is Polymorphism Useful?",
      "body": "Polymorphism helps developers build systems that can support different object types through a shared interface.",
      "bullets": [
        "Reduces unnecessary type-checking conditions.",
        "Encourages reusable functions.",
        "Makes code easier to extend.",
        "Keeps related behavior behind a common interface.",
        "Improves maintainability.",
        "Supports flexible application design."
      ]
    },
    {
      "kicker": "32 · Practical design",
      "title": "Adding New Classes Without Changing the Caller",
      "body": "When a function relies on a common method instead of specific class names, new compatible classes can often be added without changing the function.",
      "code": "class Email:\n    def send(self, message):\n        print(\"Email:\", message)\n\n\nclass SMS:\n    def send(self, message):\n        print(\"SMS:\", message)\n\n\nclass WhatsApp:\n    def send(self, message):\n        print(\"WhatsApp:\", message)\n\n\ndef send_message(channel, message):\n    channel.send(message)\n\n\nchannels = [Email(), SMS(), WhatsApp()]\n\nfor channel in channels:\n    send_message(channel, \"Welcome to our system\")",
      "language": "python",
      "output": "Email: Welcome to our system\nSMS: Welcome to our system\nWhatsApp: Welcome to our system"
    },
    {
      "kicker": "33 · Important distinction",
      "title": "Polymorphism Does Not Mean Every Method Must Have the Same Code",
      "body": "The method name or interface can be shared, but the implementation can be completely different for each object.",
      "bullets": [
        "A dog barks.",
        "A cat meows.",
        "A cow moos.",
        "All may respond to make_sound().",
        "The method bodies do not need to be identical."
      ]
    },
    {
      "kicker": "34 · Common mistakes",
      "title": "Checking Every Class Unnecessarily",
      "body": "A common mistake is writing many isinstance() conditions when a shared method would be clearer.",
      "bullets": [
        "Avoid unnecessary class-by-class checks.",
        "Prefer a common interface when the classes share a meaningful operation.",
        "Use duck typing when the required behavior is enough.",
        "Use explicit type checks when the application genuinely needs type-specific rules."
      ]
    },
    {
      "kicker": "35 · Common mistakes",
      "title": "Thinking Inheritance Alone Is Polymorphism",
      "body": "Inheritance can help implement polymorphism, but polymorphism is broader than inheritance. Duck typing allows unrelated classes to support the same operation.",
      "bullets": [
        "Overriding in child classes is a common form of polymorphism.",
        "Unrelated classes can also provide a common method.",
        "Python's built-in functions demonstrate polymorphic behavior.",
        "Focus on the common interface and different behavior."
      ]
    },
    {
      "kicker": "36 · Common mistakes",
      "title": "Confusing Overriding and Overloading",
      "body": "Overriding changes inherited method behavior. Traditional method overloading means selecting different implementations based on parameter signatures, which is not directly provided by repeated same-named method definitions in Python.",
      "code": "class Calculator:\n    def add(self, a, b):\n        return a + b\n\n    def add(self, a, b, c):\n        return a + b + c\n\n\ncalculator = Calculator()\n\n# calculator.add(10, 20) would raise TypeError.\nprint(calculator.add(10, 20, 30))",
      "language": "python",
      "output": "60",
      "bullets": [
        "The second add() definition replaces the first in the class body.",
        "The class does not keep two methods selected by argument count.",
        "Use default arguments or *args when flexible arguments are needed.",
        "Use overriding when a child class specializes an inherited method."
      ]
    },
    {
      "kicker": "37 · Common mistakes",
      "title": "Forgetting the Required Method",
      "body": "A function using duck typing expects the supplied object to provide the required method. If the method is missing, Python raises AttributeError.",
      "code": "class Dog:\n    def speak(self):\n        print(\"Woof!\")\n\n\nclass Rock:\n    pass\n\n\ndef make_sound(item):\n    item.speak()\n\n\nmake_sound(Dog())\n# make_sound(Rock()) raises AttributeError.",
      "language": "python",
      "output": "Woof!",
      "bullets": [
        "Duck typing depends on supported behavior.",
        "An object must provide the operation being called.",
        "A missing method causes an error.",
        "Use clear interfaces and tests to reduce mistakes."
      ]
    },
    {
      "kicker": "38 · Guided practice",
      "title": "Build an Animal Sound System",
      "body": "Create three animal classes that share the same method name but provide different behavior.",
      "bullets": [
        "Create Dog, Cat, and Cow classes.",
        "Each class must define make_sound().",
        "Use a different sound in each class.",
        "Create one object from each class.",
        "Store the objects in a list.",
        "Use one loop to call make_sound() for every object."
      ]
    },
    {
      "kicker": "39 · Guided practice solution",
      "title": "Animal Sound System Solution",
      "body": "Each object responds to make_sound() using its own class implementation.",
      "code": "class Dog:\n    def make_sound(self):\n        print(\"Woof! Woof!\")\n\n\nclass Cat:\n    def make_sound(self):\n        print(\"Meow! Meow!\")\n\n\nclass Cow:\n    def make_sound(self):\n        print(\"Moo! Moo!\")\n\n\nanimals = [Dog(), Cat(), Cow()]\n\nfor animal in animals:\n    animal.make_sound()",
      "language": "python",
      "output": "Woof! Woof!\nMeow! Meow!\nMoo! Moo!"
    },
    {
      "kicker": "40 · Guided practice",
      "title": "Build a Payment Processing System",
      "body": "Create a simple payment system using polymorphism.",
      "bullets": [
        "Create CashPayment, CardPayment, and MobilePayment classes.",
        "Each class must have a pay(amount) method.",
        "Each method should display its own payment message.",
        "Create a process_payment() function.",
        "The function must call payment_method.pay(amount).",
        "Process all three payment types using one function."
      ]
    },
    {
      "kicker": "41 · Guided practice solution",
      "title": "Payment Processing Solution",
      "body": "The same function processes different payment objects without checking their exact class.",
      "code": "class CashPayment:\n    def pay(self, amount):\n        print(f\"Cash payment: {amount} AFN\")\n\n\nclass CardPayment:\n    def pay(self, amount):\n        print(f\"Card payment: {amount} AFN\")\n\n\nclass MobilePayment:\n    def pay(self, amount):\n        print(f\"Mobile payment: {amount} AFN\")\n\n\ndef process_payment(payment, amount):\n    payment.pay(amount)\n\n\npayments = [CashPayment(), CardPayment(), MobilePayment()]\n\nfor payment in payments:\n    process_payment(payment, 2000)",
      "language": "python",
      "output": "Cash payment: 2000 AFN\nCard payment: 2000 AFN\nMobile payment: 2000 AFN"
    },
    {
      "kicker": "42 · Knowledge check",
      "title": "Quick Quiz: Definition",
      "body": "What does polymorphism mean?",
      "bullets": [
        "A. Many forms or different behaviors through a common interface.",
        "B. One variable stores only one number.",
        "C. A class cannot have methods.",
        "D. A program must use many files."
      ]
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: Method Overriding",
      "body": "What happens when a child class overrides a parent method?",
      "bullets": [
        "A. The child provides its own implementation of the inherited method.",
        "B. The parent class is deleted.",
        "C. All objects are converted into strings.",
        "D. The child loses all inherited methods."
      ]
    },
    {
      "kicker": "44 · Knowledge check",
      "title": "Quick Quiz: Duck Typing",
      "body": "What is the main idea of duck typing?",
      "bullets": [
        "A. An object's supported behavior matters more than its exact class.",
        "B. Every object must inherit from the same class.",
        "C. Every method must return an integer.",
        "D. Classes cannot have methods."
      ]
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Built-in Polymorphism",
      "body": "What does len() demonstrate?",
      "bullets": [
        "A. It works with different object types and returns their appropriate length.",
        "B. It only works with integers.",
        "C. It creates a new class.",
        "D. It deletes objects."
      ]
    },
    {
      "kicker": "46 · Knowledge check",
      "title": "Quick Quiz: The + Operator",
      "body": "What does the + operator do with strings?",
      "bullets": [
        "A. Joins them together.",
        "B. Deletes both strings.",
        "C. Converts them into integers automatically.",
        "D. Sorts the characters."
      ]
    },
    {
      "kicker": "47 · Knowledge check",
      "title": "Quick Quiz: Overriding vs Overloading",
      "body": "Which statement about Python method overloading is correct?",
      "bullets": [
        "A. Defining the same method name repeatedly in one class keeps all versions.",
        "B. Traditional signature-based overloading is not directly supported by repeated same-named definitions.",
        "C. Overloading and overriding are exactly the same.",
        "D. Python classes cannot define methods."
      ]
    },
    {
      "kicker": "48 · Knowledge check",
      "title": "Quick Quiz: Practical Design",
      "body": "Why is polymorphism useful in a payment system?",
      "bullets": [
        "A. One processing function can work with different payment objects.",
        "B. Every payment must use a different application.",
        "C. It prevents classes from having methods.",
        "D. It removes all data from objects."
      ]
    },
    {
      "kicker": "49 · Summary",
      "title": "What Have We Learned?",
      "body": "Polymorphism allows different objects to respond to a common method or interface in different ways.",
      "bullets": [
        "Polymorphism means many forms.",
        "It is one of the four main OOP principles.",
        "Different classes can implement the same method name.",
        "Method overriding is a common implementation technique.",
        "Inheritance can be used to create polymorphic behavior.",
        "Duck typing focuses on supported behavior rather than exact class.",
        "Built-in functions such as len() work with different object types.",
        "The + operator performs different operations depending on operand types.",
        "A common interface makes functions more flexible.",
        "Polymorphism can reduce unnecessary type checks.",
        "Traditional signature-based method overloading is not directly supported by repeated same-named definitions in Python.",
        "Polymorphism helps make applications easier to extend and maintain."
      ]
    }
  ],
  "example": {
    "explanation": "This payment processing example demonstrates polymorphism. CashPayment, CardPayment, and MobilePayment are separate classes. Each class implements the same pay() method but performs a different action. The process_payment() function works with all three objects without checking their exact class.",
    "code": "class CashPayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN in cash\")\n\n\nclass CardPayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN by card\")\n\n\nclass MobilePayment:\n    def pay(self, amount):\n        print(f\"Paid {amount} AFN using mobile payment\")\n\n\nclass BankTransferPayment:\n    def pay(self, amount):\n        print(f\"Transferred {amount} AFN through bank\")\n\n\ndef process_payment(payment_method, amount):\n    payment_method.pay(amount)\n\n\npayments = [\n    CashPayment(),\n    CardPayment(),\n    MobilePayment(),\n    BankTransferPayment()\n]\n\nfor payment in payments:\n    process_payment(payment, 3000)",
    "language": "python",
    "output": "Paid 3000 AFN in cash\nPaid 3000 AFN by card\nPaid 3000 AFN using mobile payment\nTransferred 3000 AFN through bank"
  },
  "commonMistakes": [
    "Thinking polymorphism means only inheritance.",
    "Thinking every polymorphic class must have the same parent class.",
    "Confusing method overriding with method overloading.",
    "Assuming Python keeps multiple same-named method definitions in one class.",
    "Checking every object's exact type when a common method interface would be enough.",
    "Calling a method that an object does not provide.",
    "Assuming that methods with the same name must contain identical code.",
    "Confusing a method name with the behavior implemented by that method.",
    "Forgetting that built-in Python functions and operators can also demonstrate polymorphism.",
    "Creating a common interface without considering whether the behavior is meaningful for every class."
  ],
  "exercise": {
    "question": "Create a small notification system using polymorphism. Create EmailNotification, SMSNotification, and PushNotification classes. Each class must implement a send(message) method with a different output. Create a function called send_notification(notification, message) that calls notification.send(message). Create one object of each class, store them in a list, and use a loop to send the same message through all three notification types. Then create a new WhatsAppNotification class with its own send() method. Add it to the list and demonstrate that the existing send_notification() function works without being changed.",
    "hint": "All notification classes should provide the same public method name: send(). The function should not use isinstance() or check the exact class. It should simply call notification.send(message)."
  },
  "solution": {
    "explanation": "Each notification class provides its own implementation of send(). The send_notification() function uses the common method interface. Adding WhatsAppNotification does not require changing the function, which demonstrates the extensibility of polymorphic design.",
    "code": "class EmailNotification:\n    def send(self, message):\n        print(\"Email:\", message)\n\n\nclass SMSNotification:\n    def send(self, message):\n        print(\"SMS:\", message)\n\n\nclass PushNotification:\n    def send(self, message):\n        print(\"Push notification:\", message)\n\n\nclass WhatsAppNotification:\n    def send(self, message):\n        print(\"WhatsApp:\", message)\n\n\ndef send_notification(notification, message):\n    notification.send(message)\n\n\nnotifications = [\n    EmailNotification(),\n    SMSNotification(),\n    PushNotification(),\n    WhatsAppNotification()\n]\n\nmessage = \"Welcome to our Python course!\"\n\nfor notification in notifications:\n    send_notification(notification, message)",
    "output": "Email: Welcome to our Python course!\nSMS: Welcome to our Python course!\nPush notification: Welcome to our Python course!\nWhatsApp: Welcome to our Python course!"
  },
  "quiz": [
    {
      "question": "What does polymorphism mean?",
      "options": [
        "Many forms or different behaviors through a common interface",
        "A class without attributes",
        "A function without parameters",
        "A variable that cannot change"
      ],
      "answer": 0,
      "explanation": "Polymorphism allows different objects to respond to the same interface or method name in different ways."
    },
    {
      "question": "Which is a common way to implement polymorphism using inheritance?",
      "options": [
        "Method overriding",
        "Deleting attributes",
        "Importing modules",
        "Writing comments"
      ],
      "answer": 0,
      "explanation": "Method overriding lets child classes provide specialized implementations of inherited methods."
    },
    {
      "question": "What is duck typing?",
      "options": [
        "An object's supported behavior matters more than its exact class",
        "Every class must inherit from object directly",
        "All methods must return strings",
        "A way to create Python packages"
      ],
      "answer": 0,
      "explanation": "Duck typing focuses on whether an object supports the required operations."
    },
    {
      "question": "Why can one function work with different payment classes?",
      "options": [
        "Because each payment class provides the expected pay() method",
        "Because all classes must have the same attributes",
        "Because Python converts every object into a string",
        "Because the function checks every class name"
      ],
      "answer": 0,
      "explanation": "A common method interface allows one function to process different objects."
    },
    {
      "question": "What does len(\"Python\") return?",
      "options": [
        "5",
        "6",
        "7",
        "Python"
      ],
      "answer": 1,
      "explanation": "len() returns the number of characters in a string. Python has six characters."
    },
    {
      "question": "What does the + operator do with two strings?",
      "options": [
        "Joins them together",
        "Subtracts them",
        "Deletes them",
        "Sorts them"
      ],
      "answer": 0,
      "explanation": "The + operator performs string concatenation when both operands are strings."
    },
    {
      "question": "What is the difference between overriding and overloading?",
      "options": [
        "Overriding specializes an inherited method; traditional overloading uses the same name with different parameter signatures",
        "They are exactly the same",
        "Overriding is only for variables",
        "Overloading deletes parent methods"
      ],
      "answer": 0,
      "explanation": "Overriding is supported through inheritance. Python does not directly support traditional signature-based overloading through repeated method definitions."
    },
    {
      "question": "Does duck typing require all classes to inherit from one common parent?",
      "options": [
        "Yes, always",
        "No, compatible behavior can be enough",
        "Only for strings",
        "Only for numbers"
      ],
      "answer": 1,
      "explanation": "Duck typing allows unrelated classes to be used through compatible operations."
    },
    {
      "question": "What happens if a duck-typed object does not provide the required method?",
      "options": [
        "Python automatically creates the method",
        "Python normally raises AttributeError when the missing method is accessed",
        "Python deletes the object",
        "Python converts the object into a list"
      ],
      "answer": 1,
      "explanation": "If the required attribute or method is missing, accessing it normally raises AttributeError."
    },
    {
      "question": "What is a major benefit of polymorphism?",
      "options": [
        "It allows flexible code to work with different object types",
        "It prevents classes from having methods",
        "It removes all conditions from every program",
        "It automatically encrypts object data"
      ],
      "answer": 0,
      "explanation": "Polymorphism makes code more flexible and extensible by allowing different objects to share a common interface."
    }
  ],
  "takeaways": [
    "Polymorphism means many forms.",
    "It is one of the four main principles of OOP.",
    "Different objects can respond to the same method name in different ways.",
    "Method overriding is a common way to implement polymorphism.",
    "Inheritance can provide a common interface for child classes.",
    "Duck typing focuses on supported behavior rather than exact class.",
    "Unrelated classes can still provide compatible methods.",
    "Built-in functions such as len() work with different object types.",
    "Operators such as + can behave differently depending on operand types.",
    "A common interface allows one function to process different objects.",
    "Polymorphism reduces unnecessary type checks when a shared interface is appropriate.",
    "Python does not directly support traditional signature-based method overloading through repeated same-named definitions.",
    "Polymorphism makes applications more flexible, reusable, and maintainable."
  ],
  "teacherNotes": "Start by reviewing classes, objects, inheritance, and method overriding. Explain the word polymorphism as many forms. Use the animal sound example first because it is easy to understand. Show Dog, Cat, and Cow with the same make_sound() method and different outputs. Then compare a function that uses isinstance() conditions with a polymorphic function that simply calls animal.make_sound(). Explain that the second design does not need to know the exact class. Next demonstrate polymorphism through inheritance and method overriding. After students understand this, introduce duck typing using unrelated classes such as Guitar, Piano, and Drums. Emphasize that duck typing focuses on supported behavior, not exact class or required inheritance. Then demonstrate built-in polymorphism with len(), print(), and the + operator. Spend sufficient time on the payment processing example because it resembles a real application. Show how a new payment class can be added without changing the processing function. Explain overriding versus traditional overloading accurately: Python supports overriding, but defining the same method name repeatedly in one class replaces the previous definition. Default arguments and *args can support flexible calls but are not traditional signature-based overloading. Introduce abstract base classes only as an additional concept if students are ready. Finish with the notification system exercise and ask students to add a new notification class without changing the common function. Make sure learners understand the key sentence: same interface, different behavior.",
  "teachingTime": "70-85 minutes"
};
