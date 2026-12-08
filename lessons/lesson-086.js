
window.lessonData = window.lessonData || {};
window.lessonData[86] = {
  "id": 86,
  "title": "Encapsulation",
  "category": "Object Oriented Programming",
  "contentStatus": "authored",
  "introduction": "Encapsulation is one of the four main principles of Object-Oriented Programming. It combines data and the methods that work with that data inside a class, while controlling how the object's internal information is accessed and modified.",
  "definition": "Encapsulation is the OOP principle of keeping data and related methods together inside a class and controlling access to an object's internal state.",
  "whyItMatters": "Encapsulation helps protect an object's internal state from accidental changes. It allows a class to validate data, control how information is updated, and provide a clear interface for other parts of a program.",
  "objectives": [
    "Understand the meaning of encapsulation.",
    "Learn why encapsulation is important in OOP.",
    "Understand the difference between public, protected, and private conventions in Python.",
    "Recognize the meaning of single and double underscores.",
    "Understand name mangling.",
    "Use methods to control access to attributes.",
    "Understand getters and setters.",
    "Use @property and property setters.",
    "Validate data before changing object attributes.",
    "Apply encapsulation in practical Python examples."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Encapsulation?",
      "body": "Encapsulation is one of the four main principles of Object-Oriented Programming. It keeps data and the methods that work with that data together inside a class.",
      "bullets": [
        "It organizes related data and behavior.",
        "It controls how an object's internal information is accessed.",
        "It helps prevent accidental changes to important data.",
        "It allows a class to define rules for updating its information."
      ]
    },
    {
      "kicker": "02 · Four OOP principles",
      "title": "Encapsulation in OOP",
      "body": "Encapsulation is one of the four commonly taught pillars of Object-Oriented Programming.",
      "bullets": [
        "Encapsulation: organizing and controlling access to data.",
        "Inheritance: creating a class based on another class.",
        "Polymorphism: allowing different objects to respond to the same interface.",
        "Abstraction: exposing essential features while hiding unnecessary implementation details."
      ]
    },
    {
      "kicker": "03 · Real-world example",
      "title": "Think About a Bank Account",
      "body": "A bank account has important information such as its owner and balance. Users should not be able to change the balance in any arbitrary way.",
      "bullets": [
        "The balance is important internal information.",
        "Deposits should increase the balance.",
        "Withdrawals should follow certain rules.",
        "The account should reject invalid operations."
      ]
    },
    {
      "kicker": "04 · Without encapsulation",
      "title": "The Problem of Direct Changes",
      "body": "When an object's important attributes can be changed freely, accidental or invalid values can enter the program.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.balance = balance\n\naccount = BankAccount(1000)\naccount.balance = -5000\n\nprint(account.balance)",
      "language": "python",
      "output": "-5000",
      "bullets": [
        "The program accepts an invalid negative balance.",
        "There is no validation before the change.",
        "This can cause incorrect application behavior."
      ]
    },
    {
      "kicker": "05 · With encapsulation",
      "title": "Control How Data Changes",
      "body": "We can provide methods that check whether an operation is valid before updating an object's balance.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount > 0:\n            self._balance += amount\n\n    def get_balance(self):\n        return self._balance\n\naccount = BankAccount(1000)\naccount.deposit(500)\nprint(account.get_balance())",
      "language": "python",
      "output": "1500"
    },
    {
      "kicker": "06 · Main purpose",
      "title": "Why Do We Use Encapsulation?",
      "body": "Encapsulation helps a class maintain control over its own data and behavior.",
      "bullets": [
        "Protect important data from accidental modification.",
        "Validate information before saving it.",
        "Keep implementation details organized.",
        "Make code easier to maintain.",
        "Provide a controlled interface for using an object."
      ]
    },
    {
      "kicker": "07 · Python access conventions",
      "title": "Public, Protected, and Private",
      "body": "Python uses naming conventions to communicate how attributes and methods should be accessed.",
      "bullets": [
        "Public: name",
        "Protected convention: _name",
        "Private-style name: __name",
        "These conventions do not create the same strict access restrictions found in some other programming languages."
      ]
    },
    {
      "kicker": "08 · Public",
      "title": "What Is a Public Attribute?",
      "body": "A public attribute can normally be accessed and changed directly from outside the class.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\nstudent = Student(\"Mina\")\n\nprint(student.name)\nstudent.name = \"Sara\"\nprint(student.name)",
      "language": "python",
      "output": "Mina\nSara",
      "bullets": [
        "Public attributes have no leading underscore.",
        "They are intended for normal external use.",
        "Direct access is allowed."
      ]
    },
    {
      "kicker": "09 · Public methods",
      "title": "Public Methods",
      "body": "A public method is intended to be called from outside the class.",
      "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n\n    def show_name(self):\n        print(self.name)\n\nstudent = Student(\"Mina\")\nstudent.show_name()",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "10 · Protected convention",
      "title": "What Is a Protected Attribute?",
      "body": "A single leading underscore indicates that an attribute is intended for internal use or use by subclasses. It is a convention, not strict access protection.",
      "code": "class Student:\n    def __init__(self, name):\n        self._name = name\n\nstudent = Student(\"Mina\")\nprint(student._name)",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "One underscore: _name",
        "It communicates that the attribute is non-public by convention.",
        "Python does not prevent direct access.",
        "Other developers should generally respect the convention."
      ]
    },
    {
      "kicker": "11 · Protected methods",
      "title": "Protected-Style Methods",
      "body": "A method with one leading underscore is also conventionally intended for internal use.",
      "code": "class Employee:\n    def __init__(self, salary):\n        self.salary = salary\n\n    def _calculate_bonus(self):\n        return self.salary * 0.10\n\nemployee = Employee(20000)\nprint(employee._calculate_bonus())",
      "language": "python",
      "output": "2000.0",
      "bullets": [
        "The method starts with one underscore.",
        "It communicates internal-use intent.",
        "It is still accessible from outside the class."
      ]
    },
    {
      "kicker": "12 · Private-style attributes",
      "title": "What Is a Private Attribute?",
      "body": "A name beginning with two underscores triggers Python's name mangling. This makes accidental name conflicts and direct access less likely, but it does not provide absolute privacy.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.__balance = balance\n\naccount = BankAccount(5000)\nprint(account._BankAccount__balance)",
      "language": "python",
      "output": "5000",
      "bullets": [
        "Two leading underscores: __balance",
        "Python changes the stored attribute name.",
        "This is called name mangling.",
        "It is not an absolute security mechanism."
      ]
    },
    {
      "kicker": "13 · Name mangling",
      "title": "How Does Name Mangling Work?",
      "body": "Inside a class named BankAccount, Python transforms the attribute name __balance into a name similar to _BankAccount__balance.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self.__balance = balance\n\naccount = BankAccount(5000)\n\nprint(account._BankAccount__balance)\nprint(account.__dict__)",
      "language": "python",
      "output": "5000\n{'_BankAccount__balance': 5000}"
    },
    {
      "kicker": "14 · Underscore comparison",
      "title": "One Underscore vs Two Underscores",
      "body": "A single underscore and double leading underscores have different meanings in Python.",
      "bullets": [
        "_balance: internal-use convention; no automatic name mangling.",
        "__balance: triggers name mangling inside a class.",
        "Neither form provides true security against deliberate access.",
        "Choose names based on their intended use."
      ]
    },
    {
      "kicker": "15 · Name comparison",
      "title": "Public, Protected, and Private-Style Names",
      "body": "Compare how the three naming styles are written and what they communicate.",
      "code": "class Example:\n    def __init__(self):\n        self.name = \"Public\"\n        self._level = \"Protected convention\"\n        self.__code = \"Private-style\"\n\nexample = Example()\n\nprint(example.name)\nprint(example._level)\nprint(example._Example__code)",
      "language": "python",
      "output": "Public\nProtected convention\nPrivate-style"
    },
    {
      "kicker": "16 · Important clarification",
      "title": "Does Python Have Strict Private Access?",
      "body": "Python generally relies on conventions and name mangling rather than strict access modifiers like private and protected in some other languages.",
      "bullets": [
        "Public names are directly accessible.",
        "Single-underscore names are accessible but intended for internal use.",
        "Double-leading-underscore names are transformed through name mangling.",
        "A determined programmer can still access the transformed name."
      ]
    },
    {
      "kicker": "17 · Controlled access",
      "title": "How Can We Control Attribute Changes?",
      "body": "A class can expose public methods that read or update internal attributes according to its own rules.",
      "code": "class BankAccount:\n    def __init__(self, balance):\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            print(\"Invalid amount\")\n            return\n        self._balance += amount\n\n    def get_balance(self):\n        return self._balance\n\naccount = BankAccount(1000)\naccount.deposit(500)\nprint(account.get_balance())",
      "language": "python",
      "output": "1500"
    },
    {
      "kicker": "18 · Getter",
      "title": "What Is a Getter?",
      "body": "A getter is a method used to retrieve an object's attribute value.",
      "code": "class Student:\n    def __init__(self, name):\n        self._name = name\n\n    def get_name(self):\n        return self._name\n\nstudent = Student(\"Mina\")\nprint(student.get_name())",
      "language": "python",
      "output": "Mina",
      "bullets": [
        "A getter reads a value.",
        "It commonly starts with get_.",
        "It can return an internal attribute without exposing the implementation directly."
      ]
    },
    {
      "kicker": "19 · Setter",
      "title": "What Is a Setter?",
      "body": "A setter is a method used to update an attribute, often after checking whether the new value is valid.",
      "code": "class Student:\n    def __init__(self, age):\n        self._age = age\n\n    def set_age(self, age):\n        if age > 0:\n            self._age = age\n        else:\n            print(\"Age must be positive\")\n\n    def get_age(self):\n        return self._age\n\nstudent = Student(20)\nstudent.set_age(21)\nprint(student.get_age())",
      "language": "python",
      "output": "21"
    },
    {
      "kicker": "20 · Getter and setter",
      "title": "Using Both Together",
      "body": "A getter and setter provide separate operations for reading and updating an attribute.",
      "code": "class Product:\n    def __init__(self, price):\n        self._price = price\n\n    def get_price(self):\n        return self._price\n\n    def set_price(self, price):\n        if price >= 0:\n            self._price = price\n\nproduct = Product(100)\nprint(product.get_price())\nproduct.set_price(150)\nprint(product.get_price())",
      "language": "python",
      "output": "100\n150"
    },
    {
      "kicker": "21 · Validation",
      "title": "Why Validate Data?",
      "body": "Validation checks whether information follows the rules of the application before it is stored.",
      "bullets": [
        "Age should not be negative.",
        "A product price should not be negative.",
        "A deposit amount should be greater than zero.",
        "A username may need a minimum length.",
        "Validation protects the consistency of an object's state."
      ]
    },
    {
      "kicker": "22 · Invalid data",
      "title": "Reject Invalid Values",
      "body": "A setter can reject an invalid value and keep the object's previous valid value unchanged.",
      "code": "class Product:\n    def __init__(self, price):\n        self._price = price\n\n    def set_price(self, price):\n        if price < 0:\n            print(\"Price cannot be negative\")\n            return\n        self._price = price\n\nproduct = Product(100)\nproduct.set_price(-50)\nprint(product._price)",
      "language": "python",
      "output": "Price cannot be negative\n100"
    },
    {
      "kicker": "23 · Property",
      "title": "What Is @property?",
      "body": "@property allows a method to be accessed like an attribute. It is a Python feature that can make controlled access easier to read.",
      "code": "class Student:\n    def __init__(self, name):\n        self._name = name\n\n    @property\n    def name(self):\n        return self._name\n\nstudent = Student(\"Mina\")\nprint(student.name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "24 · Property setter",
      "title": "Using @name.setter",
      "body": "A property setter lets us use assignment syntax while still validating the new value.",
      "code": "class Student:\n    def __init__(self, age):\n        self._age = age\n\n    @property\n    def age(self):\n        return self._age\n\n    @age.setter\n    def age(self, value):\n        if value <= 0:\n            raise ValueError(\"Age must be positive\")\n        self._age = value\n\nstudent = Student(20)\nstudent.age = 21\nprint(student.age)",
      "language": "python",
      "output": "21"
    },
    {
      "kicker": "25 · Property comparison",
      "title": "Getter and Setter vs Property",
      "body": "Both approaches can control access to data. A property allows the interface to look like ordinary attribute access.",
      "bullets": [
        "Getter style: student.get_age()",
        "Setter style: student.set_age(21)",
        "Property reading: student.age",
        "Property updating: student.age = 21",
        "A property can validate values before storing them."
      ]
    },
    {
      "kicker": "26 · Full property example",
      "title": "Protect a Student's Age",
      "body": "The property setter prevents the age from being assigned an invalid value.",
      "code": "class Student:\n    def __init__(self, name, age):\n        self.name = name\n        self._age = age\n\n    @property\n    def age(self):\n        return self._age\n\n    @age.setter\n    def age(self, value):\n        if value < 1:\n            raise ValueError(\"Age must be at least 1\")\n        self._age = value\n\nstudent = Student(\"Mina\", 20)\nprint(student.age)\nstudent.age = 21\nprint(student.age)",
      "language": "python",
      "output": "20\n21"
    },
    {
      "kicker": "27 · Exceptions",
      "title": "What Happens When Validation Fails?",
      "body": "A class can raise an exception when a new value violates its rules. The caller can then handle the error.",
      "code": "class Product:\n    def __init__(self, price):\n        self._price = price\n\n    @property\n    def price(self):\n        return self._price\n\n    @price.setter\n    def price(self, value):\n        if value < 0:\n            raise ValueError(\"Price cannot be negative\")\n        self._price = value\n\nproduct = Product(100)\n\ntry:\n    product.price = -20\nexcept ValueError as error:\n    print(error)\n\nprint(product.price)",
      "language": "python",
      "output": "Price cannot be negative\n100"
    },
    {
      "kicker": "28 · Practical example",
      "title": "Encapsulation in a Bank Account",
      "body": "A bank account should control deposits and withdrawals so its balance follows business rules.",
      "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Deposit must be positive\")\n        self._balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Withdrawal must be positive\")\n        if amount > self._balance:\n            raise ValueError(\"Insufficient balance\")\n        self._balance -= amount\n\n    def get_balance(self):\n        return self._balance\n\naccount = BankAccount(\"Ali\", 1000)\naccount.deposit(500)\naccount.withdraw(200)\nprint(account.get_balance())",
      "language": "python",
      "output": "1300"
    },
    {
      "kicker": "29 · Practical example",
      "title": "Encapsulation in a Product",
      "body": "A product can control its price and quantity so that invalid values are not accepted.",
      "code": "class Product:\n    def __init__(self, name, price, quantity):\n        self.name = name\n        self._price = price\n        self._quantity = quantity\n\n    def update_price(self, price):\n        if price < 0:\n            raise ValueError(\"Price cannot be negative\")\n        self._price = price\n\n    def update_quantity(self, quantity):\n        if quantity < 0:\n            raise ValueError(\"Quantity cannot be negative\")\n        self._quantity = quantity\n\n    def show_info(self):\n        print(self.name, self._price, self._quantity)\n\nproduct = Product(\"Keyboard\", 1200, 10)\nproduct.update_quantity(15)\nproduct.show_info()",
      "language": "python",
      "output": "Keyboard 1200 15"
    },
    {
      "kicker": "30 · Encapsulation and abstraction",
      "title": "Encapsulation vs Abstraction",
      "body": "These two OOP principles are related, but they are not the same.",
      "bullets": [
        "Encapsulation groups data and related methods and controls access to internal state.",
        "Abstraction exposes essential operations while hiding unnecessary implementation details.",
        "Encapsulation focuses on organizing and controlling access.",
        "Abstraction focuses on what the user needs to know."
      ]
    },
    {
      "kicker": "31 · Common mistake",
      "title": "Thinking _name Is Truly Private",
      "body": "A single leading underscore is only a convention. Python still allows direct access.",
      "code": "class Student:\n    def __init__(self, name):\n        self._name = name\n\nstudent = Student(\"Mina\")\nprint(student._name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "32 · Common mistake",
      "title": "Thinking __name Is Completely Secure",
      "body": "Double leading underscores trigger name mangling, but they do not encrypt or securely hide data.",
      "code": "class Student:\n    def __init__(self, name):\n        self.__name = name\n\nstudent = Student(\"Mina\")\nprint(student._Student__name)",
      "language": "python",
      "output": "Mina"
    },
    {
      "kicker": "33 · Common mistake",
      "title": "Confusing _ and __",
      "body": "The number of leading underscores matters. A single underscore communicates internal use; two leading underscores trigger name mangling.",
      "bullets": [
        "_value: internal-use convention.",
        "__value: name mangling inside a class.",
        "Do not use these names interchangeably.",
        "Neither is a substitute for real security controls."
      ]
    },
    {
      "kicker": "34 · Common mistake",
      "title": "Forgetting to Validate Values",
      "body": "A getter and setter do not automatically provide protection. The setter must contain the validation rules.",
      "code": "class Product:\n    def __init__(self, price):\n        self._price = price\n\n    def set_price(self, price):\n        if price >= 0:\n            self._price = price\n        else:\n            print(\"Invalid price\")",
      "language": "python",
      "output": "The method updates the price only when the value is valid."
    },
    {
      "kicker": "35 · Guided practice",
      "title": "Create an Encapsulated Student Class",
      "body": "Create a Student class that controls access to a student's age.",
      "bullets": [
        "Create a private-style attribute named __age.",
        "Create a public method get_age() to read the age.",
        "Create a public method set_age() to update the age.",
        "Reject ages less than or equal to zero.",
        "Create an object and test valid and invalid values."
      ]
    },
    {
      "kicker": "36 · Guided practice solution",
      "title": "Student Encapsulation Solution",
      "body": "The class controls updates to the age and rejects invalid values.",
      "code": "class Student:\n    def __init__(self, age):\n        self.__age = age\n\n    def get_age(self):\n        return self.__age\n\n    def set_age(self, age):\n        if age <= 0:\n            raise ValueError(\"Age must be positive\")\n        self.__age = age\n\nstudent = Student(20)\nprint(student.get_age())\nstudent.set_age(21)\nprint(student.get_age())",
      "language": "python",
      "output": "20\n21"
    },
    {
      "kicker": "37 · Guided practice",
      "title": "Create a Secure-Style Bank Account",
      "body": "Use an internal balance attribute and public methods for depositing, withdrawing, and checking the balance.",
      "bullets": [
        "Create a BankAccount class.",
        "Store the balance using _balance.",
        "Create deposit(amount).",
        "Create withdraw(amount).",
        "Reject zero or negative transactions.",
        "Do not allow withdrawals greater than the balance."
      ]
    },
    {
      "kicker": "38 · Guided practice solution",
      "title": "Bank Account Encapsulation Solution",
      "body": "Public methods control the balance and validate every transaction.",
      "code": "class BankAccount:\n    def __init__(self, balance=0):\n        if balance < 0:\n            raise ValueError(\"Initial balance cannot be negative\")\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Amount must be positive\")\n        self._balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Amount must be positive\")\n        if amount > self._balance:\n            raise ValueError(\"Insufficient balance\")\n        self._balance -= amount\n\n    def get_balance(self):\n        return self._balance\n\naccount = BankAccount(1000)\naccount.deposit(500)\naccount.withdraw(200)\nprint(account.get_balance())",
      "language": "python",
      "output": "1300"
    },
    {
      "kicker": "39 · Knowledge check",
      "title": "Quick Quiz: Definition",
      "body": "What is the main idea of encapsulation?",
      "bullets": [
        "A. Group data and related methods and control access to internal state.",
        "B. Repeat code using loops.",
        "C. Import every Python module.",
        "D. Convert all values into strings."
      ]
    },
    {
      "kicker": "40 · Knowledge check",
      "title": "Quick Quiz: Public",
      "body": "Which attribute is public by naming convention?",
      "bullets": [
        "A. __name",
        "B. _name",
        "C. name",
        "D. __name__"
      ]
    },
    {
      "kicker": "41 · Knowledge check",
      "title": "Quick Quiz: Protected convention",
      "body": "What does a single leading underscore usually communicate?",
      "bullets": [
        "A. The name is intended for internal use.",
        "B. The name is encrypted.",
        "C. The name cannot be accessed.",
        "D. The name is a Python keyword."
      ]
    },
    {
      "kicker": "42 · Knowledge check",
      "title": "Quick Quiz: Name Mangling",
      "body": "What happens to an attribute beginning with two underscores inside a class?",
      "bullets": [
        "A. Python deletes the attribute.",
        "B. Python applies name mangling.",
        "C. Python converts it to a list.",
        "D. Python makes it public automatically."
      ]
    },
    {
      "kicker": "43 · Knowledge check",
      "title": "Quick Quiz: Getter",
      "body": "What is the usual purpose of a getter?",
      "bullets": [
        "A. To retrieve an attribute value.",
        "B. To delete a class.",
        "C. To create a loop.",
        "D. To stop the program."
      ]
    },
    {
      "kicker": "44 · Knowledge check",
      "title": "Quick Quiz: Setter",
      "body": "What is the usual purpose of a setter?",
      "bullets": [
        "A. To update an attribute, often with validation.",
        "B. To import a module.",
        "C. To create a new file.",
        "D. To print a traceback."
      ]
    },
    {
      "kicker": "45 · Knowledge check",
      "title": "Quick Quiz: Property",
      "body": "What does @property allow?",
      "bullets": [
        "A. A method to be accessed like an attribute.",
        "B. A class to become a module.",
        "C. A variable to become a loop.",
        "D. A method to run only once."
      ]
    },
    {
      "kicker": "46 · Summary",
      "title": "What Have We Learned?",
      "body": "Encapsulation organizes data and behavior inside a class and controls how an object's internal state is accessed and modified.",
      "bullets": [
        "Encapsulation is one of the four main OOP principles.",
        "Public names are intended for normal external access.",
        "A single leading underscore indicates internal use by convention.",
        "Two leading underscores trigger name mangling.",
        "Python does not provide absolute private access through underscores.",
        "Getters retrieve values and setters update values.",
        "Setters can validate information before changing attributes.",
        "@property provides controlled attribute-style access.",
        "Encapsulation helps maintain valid and consistent object state."
      ]
    }
  ],
  "example": {
    "explanation": "This example demonstrates encapsulation using a bank account. The balance is stored in an internal-use attribute. Public methods control deposits and withdrawals, validate transaction amounts, and provide a way to read the balance.",
    "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        if balance < 0:\n            raise ValueError(\"Initial balance cannot be negative\")\n        self.owner = owner\n        self._balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Deposit must be positive\")\n        self._balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Withdrawal must be positive\")\n        if amount > self._balance:\n            raise ValueError(\"Insufficient balance\")\n        self._balance -= amount\n\n    def get_balance(self):\n        return self._balance\n\naccount = BankAccount(\"Ali\", 1000)\naccount.deposit(500)\naccount.withdraw(200)\n\nprint(f\"Owner: {account.owner}\")\nprint(f\"Balance: {account.get_balance()}\")",
    "language": "python",
    "output": "Owner: Ali\nBalance: 1300"
  },
  "commonMistakes": [
    "Thinking that a single underscore makes an attribute inaccessible.",
    "Thinking that double leading underscores provide complete security.",
    "Confusing _name with __name.",
    "Assuming Python has strict private and protected access modifiers like some other languages.",
    "Using internal attributes directly everywhere instead of providing a clear public interface.",
    "Writing getters and setters without meaningful validation or control.",
    "Forgetting to update the internal attribute inside a setter.",
    "Allowing invalid values into an object's state.",
    "Confusing encapsulation with abstraction.",
    "Assuming that name mangling encrypts or hides sensitive information."
  ],
  "exercise": {
    "question": "Create a BankAccount class using encapsulation. Store the account owner's name as a public attribute and the balance as a private-style attribute named __balance. Create deposit(), withdraw(), and get_balance() methods. Deposits and withdrawals must be positive. A withdrawal must not exceed the available balance. Create an account with 2000, deposit 500, withdraw 700, and display the final balance. Then test an invalid withdrawal.",
    "hint": "Use self.__balance inside the class. Update it only through deposit() and withdraw(). Use if conditions to validate the transaction amounts. Raise ValueError when a transaction is invalid."
  },
  "solution": {
    "explanation": "The balance is stored using a double-leading-underscore name. Public methods provide controlled access to the balance. Each transaction is validated before the balance changes. The invalid withdrawal raises ValueError and can be handled with try and except.",
    "code": "class BankAccount:\n    def __init__(self, owner, balance=0):\n        if balance < 0:\n            raise ValueError(\"Initial balance cannot be negative\")\n        self.owner = owner\n        self.__balance = balance\n\n    def deposit(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Deposit must be positive\")\n        self.__balance += amount\n\n    def withdraw(self, amount):\n        if amount <= 0:\n            raise ValueError(\"Withdrawal must be positive\")\n        if amount > self.__balance:\n            raise ValueError(\"Insufficient balance\")\n        self.__balance -= amount\n\n    def get_balance(self):\n        return self.__balance\n\naccount = BankAccount(\"Ali\", 2000)\naccount.deposit(500)\naccount.withdraw(700)\n\nprint(account.get_balance())\n\ntry:\n    account.withdraw(5000)\nexcept ValueError as error:\n    print(error)\n\nprint(account.get_balance())",
    "output": "1800\nInsufficient balance\n1800"
  },
  "quiz": [
    {
      "question": "What is encapsulation?",
      "options": [
        "Keeping data and related methods together and controlling access to internal state",
        "Writing only loops",
        "Creating multiple Python files",
        "Converting integers into strings"
      ],
      "answer": 0,
      "explanation": "Encapsulation organizes data and related behavior inside a class and controls how its state is accessed and modified."
    },
    {
      "question": "Which name is public by convention?",
      "options": [
        "__balance",
        "_balance",
        "balance",
        "__balance__"
      ],
      "answer": 2,
      "explanation": "A name without a leading underscore is public by normal Python naming convention."
    },
    {
      "question": "What does _balance communicate?",
      "options": [
        "It is intended for internal use by convention",
        "It is completely inaccessible",
        "It is encrypted",
        "It is a built-in Python function"
      ],
      "answer": 0,
      "explanation": "One leading underscore communicates that the name is intended for internal use, but Python still allows access."
    },
    {
      "question": "What happens when a class attribute is named __balance?",
      "options": [
        "Python deletes it",
        "Python applies name mangling",
        "Python converts it to a string",
        "Python makes it a global variable"
      ],
      "answer": 1,
      "explanation": "Double leading underscores trigger name mangling inside a class."
    },
    {
      "question": "Does name mangling provide complete security?",
      "options": [
        "Yes, the value cannot be accessed",
        "No, it changes the name but does not provide absolute privacy",
        "Yes, it encrypts the value",
        "It deletes the attribute"
      ],
      "answer": 1,
      "explanation": "Name mangling helps avoid accidental name conflicts, but it is not an access-control or security mechanism."
    },
    {
      "question": "What is the usual purpose of a getter?",
      "options": [
        "To read an attribute value",
        "To delete an object",
        "To create a class",
        "To stop a loop"
      ],
      "answer": 0,
      "explanation": "A getter provides a method for retrieving an object's attribute value."
    },
    {
      "question": "What is the usual purpose of a setter?",
      "options": [
        "To update an attribute, often after validation",
        "To import a package",
        "To create a file",
        "To print a traceback"
      ],
      "answer": 0,
      "explanation": "A setter controls how an attribute is updated and can reject invalid values."
    },
    {
      "question": "What does @property allow?",
      "options": [
        "A method to be accessed using attribute syntax",
        "A class to become a module",
        "A method to become a loop",
        "A variable to become a package"
      ],
      "answer": 0,
      "explanation": "@property allows a method to be accessed like an attribute."
    },
    {
      "question": "Which statement best describes encapsulation and abstraction?",
      "options": [
        "They are exactly the same",
        "Encapsulation controls access to internal state; abstraction hides unnecessary implementation details",
        "Abstraction only works with loops",
        "Encapsulation is used only for strings"
      ],
      "answer": 1,
      "explanation": "They are related OOP principles but have different purposes."
    },
    {
      "question": "Why should a bank account validate withdrawals?",
      "options": [
        "To prevent invalid operations such as withdrawing more than the balance",
        "To make every method public",
        "To rename the class",
        "To remove all attributes"
      ],
      "answer": 0,
      "explanation": "Validation helps maintain a consistent and valid account balance."
    }
  ],
  "takeaways": [
    "Encapsulation is one of the four main OOP principles.",
    "It keeps data and related methods together inside a class.",
    "It controls how an object's internal state is accessed and modified.",
    "Public attributes are normally accessible directly.",
    "A single leading underscore communicates internal-use intent.",
    "Two leading underscores trigger name mangling.",
    "Python underscores do not provide absolute security or strict private access.",
    "Getters read values and setters update values.",
    "Setters can validate information before changing an attribute.",
    "@property provides controlled attribute-style access.",
    "Encapsulation helps prevent accidental invalid changes and improves maintainability."
  ],
  "teacherNotes": "Start by reviewing classes, objects, attributes, methods, and __init__(). Explain encapsulation using a bank account: a balance should not be changed arbitrarily because deposits and withdrawals have rules. First demonstrate a public balance that accepts an invalid negative value. Then introduce _balance as a naming convention and explain that Python still permits access. Next teach __balance and name mangling, making it clear that this is not encryption or strict security. Compare public, protected-style, and private-style names. Teach getters and setters with a Student age example, then introduce @property and its setter syntax. Emphasize validation and the difference between encapsulation and abstraction. Finish with the BankAccount exercise. Ask students to explain why the balance should be changed through methods rather than arbitrary direct assignments.",
  "teachingTime": "60-70 minutes"
};
