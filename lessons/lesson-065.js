
window.lessonData = window.lessonData || {};
window.lessonData[65] = {
  "id": 65,
  "title": "Type Hints",
  "category": "Professional Python",
  "contentStatus": "authored",
  "introduction": "Type Hints allow developers to indicate the expected data types of variables, function parameters, and return values.",
  "definition": "Type Hints are optional annotations that describe the expected types of values in Python code.",
  "whyItMatters": "Type Hints make code easier to understand, improve editor support, and help developers identify potential type-related mistakes.",
  "objectives": [
    "Understand what Type Hints are and why they are useful.",
    "Add type annotations to variables.",
    "Specify parameter types in functions.",
    "Specify function return types.",
    "Use common types such as int, str, float, bool, and list.",
    "Understand optional types and type hints for collections."
  ],
  "slides": [
    {
      "kicker": "Professional Python",
      "title": "Type Hints",
      "body": "Type Hints describe the expected data types in Python code.",
      "bullets": [
        "Make code easier to understand.",
        "Show expected input and output types.",
        "Improve code editor support."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Are Type Hints?",
      "body": "Type Hints are optional annotations that tell developers which data types are expected.",
      "code": "age: int = 25\nname: str = \"Ahmad\"\nprice: float = 99.5",
      "language": "python",
      "output": "age is expected to be an integer, name a string, and price a float."
    },
    {
      "kicker": "Important",
      "title": "Are Type Hints Required?",
      "body": "No. Python does not normally enforce Type Hints at runtime.",
      "bullets": [
        "They are optional.",
        "Python can run code without them.",
        "They do not automatically convert values.",
        "They help developers and development tools."
      ]
    },
    {
      "kicker": "Basic Types",
      "title": "Common Type Hints",
      "body": "Use familiar Python types to describe expected values.",
      "code": "name: str = \"Ali\"\nage: int = 20\nprice: float = 150.5\nis_active: bool = True",
      "language": "python",
      "output": "str = text; int = integer; float = decimal number; bool = True or False."
    },
    {
      "kicker": "Syntax",
      "title": "Variable Type Hints",
      "body": "Write a colon after the variable name, followed by the expected type.",
      "code": "student_name: str = \"Sara\"\nstudent_age: int = 22\nis_registered: bool = True",
      "language": "python",
      "output": "Each variable has an annotation describing its expected type."
    },
    {
      "kicker": "Functions",
      "title": "Type Hints for Parameters",
      "body": "Add the expected type after each function parameter.",
      "code": "def greet(name: str):\n    print(\"Hello\", name)\n\n\ngreet(\"Ahmad\")",
      "language": "python",
      "output": "Hello Ahmad"
    },
    {
      "kicker": "Return Types",
      "title": "Type Hints for Return Values",
      "body": "Use an arrow followed by the expected return type.",
      "code": "def add_numbers(a: int, b: int) -> int:\n    return a + b\n\n\nresult = add_numbers(10, 20)\nprint(result)",
      "language": "python",
      "output": "30"
    },
    {
      "kicker": "Understand the Syntax",
      "title": "What Does -> int Mean?",
      "body": "It indicates that the function is expected to return an integer.",
      "code": "def calculate_age(birth_year: int) -> int:\n    return 2026 - birth_year",
      "language": "python",
      "output": "The function expects an integer argument and is intended to return an integer."
    },
    {
      "kicker": "More Examples",
      "title": "Different Function Return Types",
      "body": "Functions can return different types of values.",
      "code": "def get_name() -> str:\n    return \"Ali\"\n\n\ndef get_price() -> float:\n    return 99.5\n\n\ndef is_active() -> bool:\n    return True",
      "language": "python",
      "output": "str, float, and bool describe the expected return types."
    },
    {
      "kicker": "Collections",
      "title": "Type Hints for Lists",
      "body": "Use list with a type inside square brackets to describe the expected item type.",
      "code": "student_names: list[str] = [\"Ali\", \"Sara\", \"Ahmad\"]\nmarks: list[int] = [80, 90, 75]",
      "language": "python",
      "output": "The first list is expected to contain strings; the second is expected to contain integers."
    },
    {
      "kicker": "Collections",
      "title": "Type Hints for Dictionaries",
      "body": "Describe the expected key type and value type.",
      "code": "student_ages: dict[str, int] = {\n    \"Ali\": 20,\n    \"Sara\": 22\n}",
      "language": "python",
      "output": "Keys are expected to be strings and values are expected to be integers."
    },
    {
      "kicker": "Collections",
      "title": "Type Hints for Tuples and Sets",
      "body": "You can also describe the expected types inside tuples and sets.",
      "code": "coordinates: tuple[int, int] = (10, 20)\nunique_numbers: set[int] = {1, 2, 3}",
      "language": "python",
      "output": "The tuple contains two integers; the set contains integers."
    },
    {
      "kicker": "Flexible Types",
      "title": "Using Any",
      "body": "Any can be used when a value may have different types or its type is not known.",
      "code": "from typing import Any\n\ndata: Any = 100\ndata = \"Hello\"\ndata = [1, 2, 3]",
      "language": "python",
      "output": "Any allows values of different types, but reduces type-checking information."
    },
    {
      "kicker": "Optional Values",
      "title": "Using None in Type Hints",
      "body": "A function may return None when it does not return a useful value.",
      "code": "def print_message(message: str) -> None:\n    print(message)",
      "language": "python",
      "output": "None indicates that the function does not return a value."
    },
    {
      "kicker": "Optional Types",
      "title": "A Value Can Be str or None",
      "body": "Use a union type when a value may have more than one possible type.",
      "code": "student_name: str | None = \"Ali\"\nstudent_name = None",
      "language": "python",
      "output": "The variable is expected to contain a string or None."
    },
    {
      "kicker": "Practical Example",
      "title": "Student Information",
      "body": "Use Type Hints to describe a function that receives and returns student information.",
      "code": "def calculate_average(marks: list[int]) -> float:\n    return sum(marks) / len(marks)\n\n\nstudent_marks: list[int] = [80, 90, 70]\naverage: float = calculate_average(student_marks)\nprint(average)",
      "language": "python",
      "output": "80.0"
    },
    {
      "kicker": "Type Checking",
      "title": "Do Type Hints Prevent Wrong Values?",
      "body": "Python does not normally enforce annotations when the program runs.",
      "code": "def greet(name: str) -> str:\n    return \"Hello \" + name\n\n\nprint(greet(123))",
      "language": "python",
      "output": "TypeError: can only concatenate str (not \"int\") to str",
      "bullets": [
        "The annotation does not convert 123 into a string.",
        "The actual error comes from the operation inside the function."
      ]
    },
    {
      "kicker": "Development Tools",
      "title": "How Can We Check Types?",
      "body": "Static type checkers can analyze code and report possible type problems.",
      "bullets": [
        "mypy",
        "Pyright",
        "Type checking features in code editors",
        "These tools analyze code without needing to execute every path."
      ]
    },
    {
      "kicker": "Good Practice",
      "title": "When Should We Use Type Hints?",
      "body": "Type Hints are especially useful when projects become larger.",
      "bullets": [
        "For function parameters and return values.",
        "For complex data structures.",
        "For shared code and team projects.",
        "For code that needs long-term maintenance."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Add Type Hints",
      "body": "Add suitable Type Hints to the following function and variables.",
      "code": "def calculate_total(price, quantity):\n    return price * quantity\n\n\nproduct_price = 100\nproduct_quantity = 3\nresult = calculate_total(product_price, product_quantity)\nprint(result)",
      "language": "python",
      "output": "Your solution should include parameter types, a return type, and variable annotations."
    },
    {
      "kicker": "Solution",
      "title": "One Possible Solution",
      "body": "The improved version describes the expected types of parameters, variables, and the return value.",
      "code": "def calculate_total(price: float, quantity: int) -> float:\n    return price * quantity\n\n\nproduct_price: float = 100.0\nproduct_quantity: int = 3\nresult: float = calculate_total(product_price, product_quantity)\nprint(result)",
      "language": "python",
      "output": "300.0"
    },
    {
      "kicker": "Review",
      "title": "What Did We Learn?",
      "body": "Type Hints describe the expected types in Python code.",
      "bullets": [
        "Use : type for variable annotations.",
        "Use parameter annotations in functions.",
        "Use -> type for return values.",
        "Use list, dict, tuple, and set for collections.",
        "Use str | None for values that may be None.",
        "Remember that Python does not normally enforce Type Hints at runtime."
      ]
    }
  ],
  "example": {
    "explanation": "This example uses Type Hints for function parameters, a list, and a return value.",
    "code": "def calculate_average(marks: list[int]) -> float:\n    return sum(marks) / len(marks)\n\n\nstudent_marks: list[int] = [80, 90, 70]\naverage: float = calculate_average(student_marks)\nprint(average)",
    "language": "python",
    "output": "80.0"
  },
  "commonMistakes": [
    "Thinking Type Hints automatically convert values to the specified type.",
    "Thinking Python always enforces Type Hints at runtime.",
    "Forgetting the arrow when annotating a function return type.",
    "Using the wrong type for a function parameter annotation.",
    "Confusing None with the string \"None\".",
    "Using Any everywhere and losing useful type information.",
    "Forgetting that list[str] describes the expected item type, not a guarantee enforced by Python."
  ],
  "exercise": {
    "question": "Add Type Hints to a function that receives a product price and quantity and returns the total price. Also add Type Hints to the variables that store the price, quantity, and result.",
    "hint": "Use float for the price, int for the quantity, and -> float for the return type.",
    "code": "def calculate_total(price, quantity):\n    return price * quantity\n\n\nproduct_price = 100.0\nproduct_quantity = 3\nresult = calculate_total(product_price, product_quantity)\nprint(result)"
  },
  "solution": {
    "explanation": "The function parameters are annotated with float and int. The return type is float, and the variables also include their expected types.",
    "code": "def calculate_total(price: float, quantity: int) -> float:\n    return price * quantity\n\n\nproduct_price: float = 100.0\nproduct_quantity: int = 3\nresult: float = calculate_total(product_price, product_quantity)\nprint(result)",
    "output": "300.0"
  },
  "quiz": [
    {
      "question": "What are Type Hints?",
      "options": [
        "Instructions that install packages",
        "Annotations that describe expected data types",
        "A replacement for Python variables",
        "A method for creating classes"
      ],
      "answer": 1
    },
    {
      "question": "Which syntax adds a type hint to a variable?",
      "options": [
        "age = int: 20",
        "age -> int = 20",
        "age: int = 20",
        "int(age) = 20"
      ],
      "answer": 2
    },
    {
      "question": "What does -> str mean in a function definition?",
      "options": [
        "The function expects a string argument",
        "The function is expected to return a string",
        "The function converts every value to a string",
        "The function cannot use strings"
      ],
      "answer": 1
    },
    {
      "question": "Which type hint represents a list of integers?",
      "options": [
        "list[int]",
        "int[list]",
        "list(str)",
        "int"
      ],
      "answer": 0
    },
    {
      "question": "What does str | None mean?",
      "options": [
        "Only an integer is allowed",
        "A string or None is expected",
        "A list of strings is required",
        "The value must always be None"
      ],
      "answer": 1
    },
    {
      "question": "Do Type Hints automatically convert values?",
      "options": [
        "Yes, always",
        "Only for integers",
        "No",
        "Only inside functions"
      ],
      "answer": 2
    },
    {
      "question": "Which tool can check Python type annotations?",
      "options": [
        "mypy",
        "pip freeze",
        "venv",
        "git"
      ],
      "answer": 0
    },
    {
      "question": "What does -> None indicate?",
      "options": [
        "The function returns an integer",
        "The function is expected not to return a value",
        "The function always returns False",
        "The function accepts no parameters"
      ],
      "answer": 1
    }
  ],
  "takeaways": [
    "Type Hints describe the expected data types in Python code.",
    "Variable annotations use the colon syntax.",
    "Function return types use an arrow.",
    "Collection types can describe the expected item types.",
    "Union types can describe values with multiple possible types.",
    "Python does not normally enforce Type Hints at runtime.",
    "Static type checkers can help identify possible type problems."
  ],
  "teacherNotes": "Introduce Type Hints with simple variable and function examples. Emphasize the colon syntax for parameters and variables and the arrow syntax for return types. Explain that annotations do not automatically convert or enforce values at runtime. Keep advanced typing features out of this beginner lesson.",
  "teachingTime": "30-40 minutes"
};
