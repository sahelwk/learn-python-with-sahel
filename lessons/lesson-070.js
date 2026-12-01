
window.lessonData = window.lessonData || {};
window.lessonData[70] = {
  "id": 70,
  "title": "try and except",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Learn how to handle exceptions with try and except so a program can respond to errors instead of stopping unexpectedly.",
  "definition": "The try and except statements allow Python programs to catch and handle exceptions that occur while code is running.",
  "whyItMatters": "They help programs handle unexpected input and errors without crashing immediately.",
  "objectives": [
    "Understand the purpose of try and except.",
    "Write try and except blocks to handle common exceptions.",
    "Handle specific exceptions using multiple except blocks.",
    "Use the as keyword to access exception information.",
    "Avoid unnecessary broad exception handling."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Are try and except?",
      "body": "try and except are Python statements used to handle exceptions during program execution.",
      "bullets": [
        "try contains code that might raise an exception.",
        "except contains code that handles the exception.",
        "They help a program respond to errors instead of stopping unexpectedly."
      ]
    },
    {
      "kicker": "Why It Matters",
      "title": "Why Do We Need Exception Handling?",
      "body": "Without exception handling, an unhandled exception usually stops the current program flow.",
      "bullets": [
        "Users may enter unexpected data.",
        "Files may not exist.",
        "A calculation may cause an error.",
        "Exception handling helps provide a controlled response."
      ]
    },
    {
      "kicker": "Basic Structure",
      "title": "The Structure of try and except",
      "body": "Place risky code inside try and write the response inside except.",
      "code": "try:\n    # Code that might cause an error\n    risky_code()\nexcept:\n    # Code that handles the error\n    print(\"Something went wrong\")",
      "language": "python"
    },
    {
      "kicker": "First Example",
      "title": "Handling Division by Zero",
      "body": "Dividing a number by zero raises ZeroDivisionError. We can handle it with except.",
      "code": "try:\n    result = 10 / 0\n    print(result)\nexcept:\n    print(\"Cannot divide by zero\")",
      "language": "python",
      "output": "Cannot divide by zero"
    },
    {
      "kicker": "How It Works",
      "title": "What Happens When an Error Occurs?",
      "body": "When an exception occurs inside try, Python skips the remaining statements in that try block and looks for a matching except block.",
      "bullets": [
        "Python starts executing the try block.",
        "An exception occurs.",
        "The remaining try statements are skipped.",
        "The matching except block runs."
      ]
    },
    {
      "kicker": "No Exception",
      "title": "What If No Error Occurs?",
      "body": "If the try block finishes successfully, the except block is skipped.",
      "code": "try:\n    result = 10 / 2\n    print(result)\nexcept:\n    print(\"An error occurred\")\n\nprint(\"Program continues\")",
      "language": "python",
      "output": "5.0\nProgram continues"
    },
    {
      "kicker": "Specific Exceptions",
      "title": "Handle a Specific Exception",
      "body": "It is better to catch the exception you expect instead of catching every possible exception.",
      "code": "try:\n    result = 10 / 0\nexcept ZeroDivisionError:\n    print(\"Division by zero is not allowed\")",
      "language": "python",
      "output": "Division by zero is not allowed"
    },
    {
      "kicker": "Multiple Exceptions",
      "title": "Using Multiple except Blocks",
      "body": "A try block can have multiple except blocks to handle different types of exceptions.",
      "code": "try:\n    number = int(input(\"Enter a number: \"))\n    result = 100 / number\n    print(result)\nexcept ValueError:\n    print(\"Please enter a valid integer\")\nexcept ZeroDivisionError:\n    print(\"Number cannot be zero\")",
      "language": "python",
      "output": "Example 1:\nEnter a number: abc\nPlease enter a valid integer\n\nExample 2:\nEnter a number: 0\nNumber cannot be zero"
    },
    {
      "kicker": "Exception Information",
      "title": "Using as to Read the Error",
      "body": "The as keyword lets us store the exception object in a variable and display its message.",
      "code": "try:\n    number = int(\"hello\")\nexcept ValueError as error:\n    print(\"Error:\", error)",
      "language": "python",
      "output": "Error: invalid literal for int() with base 10: 'hello'"
    },
    {
      "kicker": "Practical Example",
      "title": "Safe User Input",
      "body": "We can handle invalid input and allow the program to continue running.",
      "code": "try:\n    age = int(input(\"Enter your age: \"))\n    print(\"Your age is:\", age)\nexcept ValueError:\n    print(\"Please enter your age as a number\")",
      "language": "python",
      "output": "Enter your age: twenty\nPlease enter your age as a number"
    },
    {
      "kicker": "Practical Example",
      "title": "Handling a Missing File",
      "body": "Opening a file that does not exist can raise FileNotFoundError.",
      "code": "try:\n    file = open(\"students.txt\", \"r\")\n    print(file.read())\n    file.close()\nexcept FileNotFoundError:\n    print(\"The file was not found\")",
      "language": "python",
      "output": "The file was not found",
      "bullets": [
        "The file must exist for reading.",
        "FileNotFoundError handles the missing-file situation.",
        "A later lesson can introduce safer file handling with with."
      ]
    },
    {
      "kicker": "Important Rule",
      "title": "Order of except Blocks",
      "body": "When using multiple except blocks, place more specific exception types before their parent exception types.",
      "code": "try:\n    number = int(\"abc\")\nexcept ValueError:\n    print(\"Invalid number\")\nexcept Exception:\n    print(\"Another error occurred\")",
      "language": "python",
      "output": "Invalid number",
      "bullets": [
        "ValueError is more specific.",
        "Exception is a general parent class for most application exceptions.",
        "A broad Exception handler placed first can prevent later handlers from being reached."
      ]
    },
    {
      "kicker": "Best Practice",
      "title": "Avoid Bare except",
      "body": "A bare except catches almost all exceptions, including exceptions you may not intend to handle.",
      "bullets": [
        "Prefer catching a specific exception.",
        "Use Exception only when a general fallback is genuinely needed.",
        "Do not hide errors without a useful reason."
      ],
      "code": "try:\n    number = int(input(\"Enter a number: \"))\nexcept ValueError:\n    print(\"Invalid input\")",
      "language": "python"
    },
    {
      "kicker": "Common Mistake",
      "title": "Incorrect Indentation",
      "body": "The except block must align with its try statement.",
      "code": "# Incorrect\ntry:\n    print(10 / 0)\n    except ZeroDivisionError:\n        print(\"Cannot divide by zero\")\n\n# Correct\ntry:\n    print(10 / 0)\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
      "language": "python"
    },
    {
      "kicker": "Common Mistake",
      "title": "Using the Wrong Exception Type",
      "body": "An except block only handles exceptions that match its type or a subclass.",
      "code": "try:\n    number = int(\"hello\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
      "language": "python",
      "bullets": [
        "The code raises ValueError.",
        "The except block only handles ZeroDivisionError.",
        "The ValueError remains unhandled."
      ]
    },
    {
      "kicker": "Common Mistake",
      "title": "Putting Unrelated Code Outside try",
      "body": "Only statements inside the try block are protected by its except handlers.",
      "code": "number = int(input(\"Enter a number: \"))\n\ntry:\n    result = 100 / number\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
      "language": "python",
      "bullets": [
        "If the input is invalid, ValueError occurs before entering try.",
        "The except block cannot catch an exception raised before its try block.",
        "Move the risky conversion inside try when you want to handle it."
      ]
    },
    {
      "kicker": "Combined Example",
      "title": "Handling Two Different Errors",
      "body": "This example handles invalid input and division by zero separately.",
      "code": "try:\n    number = int(input(\"Enter a number: \"))\n    result = 50 / number\n    print(\"Result:\", result)\nexcept ValueError:\n    print(\"Enter a valid integer\")\nexcept ZeroDivisionError:\n    print(\"Zero is not allowed\")",
      "language": "python",
      "output": "Enter a number: 0\nZero is not allowed"
    },
    {
      "kicker": "Review",
      "title": "try vs except",
      "bullets": [
        "try: contains code that might raise an exception.",
        "except: handles a matching exception.",
        "Specific exceptions make error handling clearer.",
        "If no exception occurs, except is skipped."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Safe Division",
      "body": "Write a program that asks the user for two integers and divides the first number by the second.",
      "bullets": [
        "Place input conversion and division inside try.",
        "Handle ValueError if the input is not an integer.",
        "Handle ZeroDivisionError if the second number is zero.",
        "Print the result when the calculation succeeds."
      ]
    },
    {
      "kicker": "Challenge",
      "title": "Exercise: Student Marks",
      "body": "Ask the user to enter a student's mark and convert it to an integer.",
      "bullets": [
        "Use try and except.",
        "Handle ValueError for invalid input.",
        "If the input is valid, display the mark.",
        "Try entering 85, abc, and 90.5."
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Check Your Understanding",
      "body": "Which block contains the code that handles an exception?",
      "bullets": [
        "A. try",
        "B. except",
        "C. print",
        "D. input"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "When Does except Run?",
      "body": "When does a matching except block execute?",
      "bullets": [
        "A. Every time the program starts",
        "B. Only when the matching exception occurs in try",
        "C. Only when the program ends",
        "D. Before try runs"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Specific Exceptions",
      "body": "Which exception is raised when converting the text \"hello\" to an integer?",
      "bullets": [
        "A. ValueError",
        "B. IndexError",
        "C. KeyError",
        "D. ZeroDivisionError"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Exception Information",
      "body": "What does the as keyword do in an except statement?",
      "bullets": [
        "A. Creates a loop",
        "B. Converts an exception to an integer",
        "C. Stores the exception object in a variable",
        "D. Stops the program"
      ]
    },
    {
      "kicker": "Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Use try for code that may raise an exception.",
        "Use except to handle matching exceptions.",
        "Catch specific exceptions whenever possible.",
        "Use multiple except blocks for different errors.",
        "Use as to access exception information.",
        "Avoid hiding unexpected errors with broad exception handling."
      ]
    },
    {
      "kicker": "Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn about finally and how to run cleanup code whether an exception occurs or not.",
      "bullets": [
        "Understand the purpose of finally.",
        "Learn when cleanup code should run.",
        "Compare try, except, and finally."
      ]
    }
  ],
  "example": {
    "explanation": "This program asks for two integers, divides the first by the second, and handles invalid input and division by zero separately.",
    "code": "try:\n    first = int(input(\"Enter the first number: \"))\n    second = int(input(\"Enter the second number: \"))\n    result = first / second\n    print(\"Result:\", result)\nexcept ValueError:\n    print(\"Please enter valid integers\")\nexcept ZeroDivisionError:\n    print(\"The second number cannot be zero\")",
    "language": "python",
    "output": "Enter the first number: 20\nEnter the second number: 0\nThe second number cannot be zero"
  },
  "commonMistakes": [
    "Forgetting the colon after try or except.",
    "Incorrectly indenting the except block.",
    "Catching the wrong exception type.",
    "Assuming except catches errors raised outside its try block.",
    "Using bare except without a good reason.",
    "Placing a general Exception handler before specific exception handlers.",
    "Writing code inside try that does not need exception handling."
  ],
  "exercise": {
    "question": "Create a simple calculator that asks the user for two numbers and divides the first by the second. Handle invalid numeric input with ValueError and division by zero with ZeroDivisionError.",
    "hint": "Place both int conversions and the division inside one try block. Then add two separate except blocks."
  },
  "solution": {
    "explanation": "The program converts both inputs to integers, performs division, and handles invalid input and division by zero separately.",
    "code": "try:\n    first = int(input(\"Enter first number: \"))\n    second = int(input(\"Enter second number: \"))\n    result = first / second\n    print(\"Result:\", result)\nexcept ValueError:\n    print(\"Please enter valid integers\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero\")",
    "output": "Enter first number: 20\nEnter second number: 0\nCannot divide by zero"
  },
  "quiz": [
    {
      "question": "Which statement is used to handle an exception?",
      "options": [
        "try",
        "except",
        "return",
        "import"
      ],
      "answer": 1,
      "explanation": "The except statement handles a matching exception raised inside the try block."
    },
    {
      "question": "What happens when no exception occurs inside try?",
      "options": [
        "The program always stops",
        "The except block runs",
        "The except block is skipped",
        "Python raises ValueError"
      ],
      "answer": 2,
      "explanation": "When try finishes successfully, its except blocks are skipped."
    },
    {
      "question": "Which exception handles int(\"hello\")?",
      "options": [
        "ValueError",
        "ZeroDivisionError",
        "IndexError",
        "KeyError"
      ],
      "answer": 0,
      "explanation": "The text hello cannot be converted into an integer, so Python raises ValueError."
    },
    {
      "question": "What does except ValueError as error do?",
      "options": [
        "Creates a function",
        "Stores the exception object in error",
        "Ignores all exceptions",
        "Repeats the try block"
      ],
      "answer": 1,
      "explanation": "The as keyword gives the caught exception object a variable name."
    },
    {
      "question": "Which is the better practice?",
      "options": [
        "Always use bare except",
        "Catch specific exceptions when possible",
        "Put except before try",
        "Put every statement outside try"
      ],
      "answer": 1,
      "explanation": "Specific exception handling makes programs clearer and avoids hiding unrelated errors."
    }
  ],
  "takeaways": [
    "try contains code that may raise an exception.",
    "except handles a matching exception.",
    "A matching except block runs only when its exception occurs.",
    "Use specific exception types for clear error handling.",
    "Use multiple except blocks when different errors need different responses.",
    "Use as to access the exception object."
  ],
  "teacherNotes": "Focus on the execution flow: try starts, an exception may occur, and Python searches for a matching except block. Demonstrate both successful execution and error cases. Let students test valid numbers, invalid text, and zero. Keep finally for the next lesson.",
  "teachingTime": "35-45 minutes"
};
