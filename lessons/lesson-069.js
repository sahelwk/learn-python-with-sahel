
window.lessonData = window.lessonData || {};
window.lessonData[69] = {
  "id": 69,
  "title": "Exceptions",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Exceptions are events that occur during program execution when Python encounters a problem that interrupts the normal flow of the program.",
  "definition": "An Exception is an object that represents an error or unexpected event during program execution.",
  "whyItMatters": "Understanding exceptions helps developers recognize errors, prevent unexpected crashes, and build more reliable applications.",
  "objectives": [
    "Understand what exceptions are.",
    "Recognize common built-in Python exceptions.",
    "Understand the difference between errors and exceptions.",
    "Identify where exceptions occur in a program.",
    "Understand how exceptions affect program execution.",
    "Prepare for handling exceptions with try and except."
  ],
  "slides": [
    {
      "kicker": "Errors and Debugging",
      "title": "Exceptions",
      "body": "Exceptions are events that interrupt the normal execution of a Python program.",
      "bullets": [
        "They usually occur while a program is running.",
        "They represent problems or unusual situations.",
        "If not handled, they can stop normal program execution."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is an Exception?",
      "body": "An exception is a Python object that describes a problem that occurs during execution.",
      "code": "number = 10\nresult = number / 0\nprint(result)",
      "language": "python",
      "output": "ZeroDivisionError: division by zero",
      "bullets": [
        "Python raises a ZeroDivisionError exception.",
        "The program stops before print(result) executes."
      ]
    },
    {
      "kicker": "Understand the Concept",
      "title": "What Happens When an Exception Occurs?",
      "body": "Python stops the normal execution path and looks for a matching exception handler.",
      "bullets": [
        "An operation causes an exception.",
        "Python creates and raises the exception.",
        "Python looks for a matching handler.",
        "If no handler is found, the program terminates with a traceback."
      ]
    },
    {
      "kicker": "Important",
      "title": "Exception vs Logic Error",
      "body": "Exceptions and Logic Errors describe different kinds of problems.",
      "bullets": [
        "Exception: an event raised during execution, such as division by zero.",
        "Logic Error: the program runs but produces an incorrect result.",
        "A Logic Error does not necessarily raise an exception."
      ]
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "ZeroDivisionError",
      "body": "Raised when a number is divided or used in floor division or modulo with zero.",
      "code": "result = 100 / 0",
      "language": "python",
      "output": "ZeroDivisionError: division by zero"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "NameError",
      "body": "Raised when Python cannot find a name in the current scope.",
      "code": "print(student_name)",
      "language": "python",
      "output": "NameError: name 'student_name' is not defined"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "TypeError",
      "body": "Raised when an operation or function receives an inappropriate type of value.",
      "code": "age = 20\nresult = \"Age: \" + age",
      "language": "python",
      "output": "TypeError: can only concatenate str (not \"int\") to str"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "ValueError",
      "body": "Raised when a value has the correct general type but is not suitable for an operation.",
      "code": "age = int(\"hello\")",
      "language": "python",
      "output": "ValueError: invalid literal for int() with base 10: 'hello'"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "IndexError",
      "body": "Raised when a sequence index is outside the available range.",
      "code": "numbers = [10, 20, 30]\nprint(numbers[5])",
      "language": "python",
      "output": "IndexError: list index out of range"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "KeyError",
      "body": "Raised when a dictionary key is not found.",
      "code": "student = {\"name\": \"Ali\"}\nprint(student[\"age\"])",
      "language": "python",
      "output": "KeyError: 'age'"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "AttributeError",
      "body": "Raised when an object does not have the requested attribute or method.",
      "code": "name = \"Ahmad\"\nname.append(\" Ali\")",
      "language": "python",
      "output": "AttributeError: 'str' object has no attribute 'append'"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "FileNotFoundError",
      "body": "Raised when an operation tries to access a file that does not exist at the specified path.",
      "code": "with open(\"students.txt\", \"r\") as file:\n    content = file.read()",
      "language": "python",
      "output": "FileNotFoundError: [Errno 2] No such file or directory: 'students.txt'"
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "ImportError and ModuleNotFoundError",
      "body": "These exceptions occur when Python cannot import a requested module or name.",
      "code": "import module_that_does_not_exist",
      "language": "python",
      "output": "ModuleNotFoundError: No module named 'module_that_does_not_exist'",
      "bullets": [
        "ModuleNotFoundError is a subclass of ImportError.",
        "A module may be missing or unavailable in the current environment."
      ]
    },
    {
      "kicker": "Built-in Exceptions",
      "title": "OverflowError",
      "body": "Raised when the result of an arithmetic operation is too large for a particular numeric representation.",
      "code": "import math\n\nprint(math.exp(1000))",
      "language": "python",
      "output": "OverflowError: math range error"
    },
    {
      "kicker": "Exception Hierarchy",
      "title": "Exceptions Have a Hierarchy",
      "body": "Python exceptions are organized into a class hierarchy.",
      "code": "BaseException\n    ├── Exception\n    │     ├── ArithmeticError\n    │     │     └── ZeroDivisionError\n    │     ├── LookupError\n    │     │     ├── IndexError\n    │     │     └── KeyError\n    │     ├── TypeError\n    │     ├── ValueError\n    │     └── OSError\n    │           └── FileNotFoundError\n    └── KeyboardInterrupt",
      "language": "text",
      "bullets": [
        "Most common application exceptions inherit from Exception.",
        "Some exceptions are grouped under parent classes.",
        "KeyboardInterrupt is not a subclass of Exception."
      ]
    },
    {
      "kicker": "Important",
      "title": "What Does Raise an Exception Mean?",
      "body": "When Python raises an exception, it signals that an operation could not continue normally.",
      "code": "age = int(\"abc\")",
      "language": "python",
      "output": "ValueError: invalid literal for int() with base 10: 'abc'",
      "bullets": [
        "The conversion operation raises ValueError.",
        "Python looks for code that can handle this exception."
      ]
    },
    {
      "kicker": "Exception Handling",
      "title": "What Happens If We Do Not Handle It?",
      "body": "An unhandled exception stops the normal execution of the current program.",
      "code": "print(\"Program started\")\n\nnumber = 10 / 0\n\nprint(\"Program finished\")",
      "language": "python",
      "output": "Program started\nZeroDivisionError: division by zero",
      "bullets": [
        "The first print statement runs.",
        "Division by zero raises an exception.",
        "The final print statement is not executed."
      ]
    },
    {
      "kicker": "Exception Handling",
      "title": "Why Do We Handle Exceptions?",
      "body": "Exception handling allows a program to respond to expected problems instead of stopping unexpectedly.",
      "bullets": [
        "Display helpful error messages.",
        "Keep an application running when appropriate.",
        "Handle invalid user input.",
        "Manage missing files and unavailable resources.",
        "Separate normal program logic from error-handling logic."
      ]
    },
    {
      "kicker": "Next Lesson",
      "title": "Introduction to try and except",
      "body": "Python provides try and except blocks to handle exceptions.",
      "code": "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
      "language": "python",
      "output": "Cannot divide by zero",
      "bullets": [
        "try contains code that may raise an exception.",
        "except handles a matching exception.",
        "Detailed exception handling will be covered in the next lesson."
      ]
    },
    {
      "kicker": "Review",
      "title": "Key Takeaways",
      "body": "Exceptions represent problems or unusual events during program execution.",
      "bullets": [
        "Python raises exceptions when certain operations fail.",
        "Common exceptions include TypeError, ValueError, and IndexError.",
        "An unhandled exception can stop program execution.",
        "Tracebacks help identify where an exception occurred.",
        "try and except are used to handle exceptions."
      ]
    }
  ],
  "example": {
    "explanation": "Dividing by zero raises a ZeroDivisionError exception. The statement after the failing operation does not execute.",
    "code": "print(\"Starting calculation\")\n\nresult = 100 / 0\n\nprint(\"Result:\", result)",
    "language": "python",
    "output": "Starting calculation\nZeroDivisionError: division by zero"
  },
  "commonMistakes": [
    "Thinking every exception is a Syntax Error.",
    "Thinking every Logic Error automatically raises an exception.",
    "Assuming an exception is always handled automatically.",
    "Confusing TypeError with ValueError.",
    "Ignoring the exception type and traceback.",
    "Thinking Python continues normally after an unhandled exception.",
    "Assuming every exception belongs directly to the Exception class."
  ],
  "exercise": {
    "question": "Run the following code and identify the exception type. Then explain which statement will not execute.",
    "hint": "Look at the arithmetic operation and remember what happens when a number is divided by zero.",
    "code": "print(\"Start\")\n\nnumber = 50 / 0\n\nprint(\"Finished\")"
  },
  "solution": {
    "explanation": "The division operation raises ZeroDivisionError because the denominator is zero. The final print statement is not executed because the exception is not handled.",
    "code": "print(\"Start\")\n\nnumber = 50 / 0\n\nprint(\"Finished\")",
    "output": "Start\nZeroDivisionError: division by zero"
  },
  "quiz": [
    {
      "question": "What is an Exception in Python?",
      "options": [
        "A type of comment",
        "An event representing a problem during execution",
        "A way to create a variable",
        "A package installation command"
      ],
      "answer": 1
    },
    {
      "question": "Which exception occurs when dividing by zero?",
      "options": [
        "ValueError",
        "TypeError",
        "ZeroDivisionError",
        "IndexError"
      ],
      "answer": 2
    },
    {
      "question": "Which exception occurs when converting int(\"hello\")?",
      "options": [
        "ValueError",
        "NameError",
        "KeyError",
        "AttributeError"
      ],
      "answer": 0
    },
    {
      "question": "Which exception occurs when a variable is not defined?",
      "options": [
        "IndexError",
        "NameError",
        "FileNotFoundError",
        "OverflowError"
      ],
      "answer": 1
    },
    {
      "question": "Which exception occurs when a list index does not exist?",
      "options": [
        "KeyError",
        "TypeError",
        "IndexError",
        "ValueError"
      ],
      "answer": 2
    },
    {
      "question": "What happens when an exception is not handled?",
      "options": [
        "Python always fixes it",
        "The program stops its normal execution",
        "The exception disappears",
        "The program automatically restarts"
      ],
      "answer": 1
    },
    {
      "question": "Which exception is raised when a requested file cannot be found?",
      "options": [
        "FileNotFoundError",
        "NameError",
        "ZeroDivisionError",
        "IndexError"
      ],
      "answer": 0
    },
    {
      "question": "Which keywords are commonly used to handle exceptions?",
      "options": [
        "if and else",
        "for and while",
        "try and except",
        "def and return"
      ],
      "answer": 2
    }
  ],
  "takeaways": [
    "An exception represents a problem or unusual event during program execution.",
    "Python has many built-in exception types.",
    "An unhandled exception interrupts normal program execution.",
    "Exception types help identify the cause of a problem.",
    "The exception hierarchy groups related exceptions.",
    "try and except provide a way to handle exceptions."
  ],
  "teacherNotes": "Connect this lesson to the previous Runtime Errors lesson. Demonstrate several built-in exceptions and show that Python reports their names and messages. Keep the focus on recognizing exceptions; detailed try, except, else, and finally behavior belongs in the following lessons.",
  "teachingTime": "35-45 minutes"
};
