
window.lessonData = window.lessonData || {};
window.lessonData[67] = {
  "id": 67,
  "title": "Runtime Errors",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Runtime Errors occur while a program is executing, even when its code has valid syntax.",
  "definition": "A Runtime Error is an error that happens during program execution and interrupts the normal flow of the program.",
  "whyItMatters": "Understanding Runtime Errors helps developers identify problems that only appear when code runs and learn how to handle them safely.",
  "objectives": [
    "Understand what Runtime Errors are.",
    "Recognize common Python Runtime Errors.",
    "Understand the difference between Syntax Errors and Runtime Errors.",
    "Read error messages and tracebacks.",
    "Prevent common runtime problems using validation and exception handling."
  ],
  "slides": [
    {
      "kicker": "Errors and Debugging",
      "title": "Runtime Errors",
      "body": "Runtime Errors happen while Python is executing a program.",
      "bullets": [
        "The code may have correct syntax.",
        "The program starts running.",
        "An operation fails during execution.",
        "The program may stop unexpectedly."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is a Runtime Error?",
      "body": "A Runtime Error occurs when Python cannot successfully perform an operation during execution.",
      "code": "number = 10\nresult = number / 0\nprint(result)",
      "language": "python",
      "output": "ZeroDivisionError: division by zero"
    },
    {
      "kicker": "Understand the Difference",
      "title": "Syntax Error vs Runtime Error",
      "body": "These errors happen at different stages of program execution.",
      "bullets": [
        "Syntax Error: Python cannot understand the code structure.",
        "Runtime Error: The code starts executing, but an operation fails.",
        "Both can prevent the program from completing successfully."
      ]
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "ZeroDivisionError",
      "body": "This error happens when a number is divided by zero.",
      "code": "price = 100\nquantity = 0\naverage = price / quantity\nprint(average)",
      "language": "python",
      "output": "ZeroDivisionError: division by zero"
    },
    {
      "kicker": "Correction",
      "title": "Prevent Division by Zero",
      "body": "Check the denominator before performing division.",
      "code": "price = 100\nquantity = 0\n\nif quantity != 0:\n    average = price / quantity\n    print(average)\nelse:\n    print(\"Quantity cannot be zero\")",
      "language": "python",
      "output": "Quantity cannot be zero"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "NameError",
      "body": "NameError occurs when Python cannot find the name being used.",
      "code": "print(student_name)",
      "language": "python",
      "output": "NameError: name 'student_name' is not defined"
    },
    {
      "kicker": "Correction",
      "title": "Define the Variable First",
      "body": "Create the variable before using it and check its spelling.",
      "code": "student_name = \"Ahmad\"\nprint(student_name)",
      "language": "python",
      "output": "Ahmad"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "TypeError",
      "body": "TypeError occurs when an operation or function is used with an inappropriate type.",
      "code": "age = 20\nmessage = \"Age: \" + age\nprint(message)",
      "language": "python",
      "output": "TypeError: can only concatenate str (not \"int\") to str"
    },
    {
      "kicker": "Correction",
      "title": "Convert the Value to a String",
      "body": "Use str() when you want to combine a number with text using +.",
      "code": "age = 20\nmessage = \"Age: \" + str(age)\nprint(message)",
      "language": "python",
      "output": "Age: 20"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "ValueError",
      "body": "ValueError occurs when a value has the correct general type but is not suitable for an operation.",
      "code": "age = int(\"twenty\")\nprint(age)",
      "language": "python",
      "output": "ValueError: invalid literal for int() with base 10: 'twenty'"
    },
    {
      "kicker": "Correction",
      "title": "Provide a Valid Value",
      "body": "Make sure the text can be converted into an integer.",
      "code": "age = int(\"20\")\nprint(age)",
      "language": "python",
      "output": "20"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "IndexError",
      "body": "IndexError happens when you access a sequence position that does not exist.",
      "code": "numbers = [10, 20, 30]\nprint(numbers[5])",
      "language": "python",
      "output": "IndexError: list index out of range"
    },
    {
      "kicker": "Correction",
      "title": "Use a Valid Index",
      "body": "Check the length of the list and access an existing position.",
      "code": "numbers = [10, 20, 30]\nprint(numbers[2])",
      "language": "python",
      "output": "30"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "KeyError",
      "body": "KeyError happens when you try to access a dictionary key that does not exist.",
      "code": "student = {\"name\": \"Ali\", \"age\": 20}\nprint(student[\"email\"])",
      "language": "python",
      "output": "KeyError: 'email'"
    },
    {
      "kicker": "Correction",
      "title": "Use get() to Check a Dictionary Key",
      "body": "The get() method returns a default value when the key is missing.",
      "code": "student = {\"name\": \"Ali\", \"age\": 20}\nprint(student.get(\"email\", \"Not provided\"))",
      "language": "python",
      "output": "Not provided"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "AttributeError",
      "body": "AttributeError occurs when an object does not have the requested attribute or method.",
      "code": "name = \"Ahmad\"\nname.append(\" Ali\")",
      "language": "python",
      "output": "AttributeError: 'str' object has no attribute 'append'"
    },
    {
      "kicker": "Correction",
      "title": "Use a Suitable Method",
      "body": "Strings do not have the list append() method. Use a string operation instead.",
      "code": "name = \"Ahmad\"\nname = name + \" Ali\"\nprint(name)",
      "language": "python",
      "output": "Ahmad Ali"
    },
    {
      "kicker": "Common Runtime Errors",
      "title": "FileNotFoundError",
      "body": "FileNotFoundError occurs when Python tries to open a file that cannot be found at the specified path.",
      "code": "with open(\"students.txt\", \"r\") as file:\n    content = file.read()\n\nprint(content)",
      "language": "python",
      "output": "FileNotFoundError: [Errno 2] No such file or directory: 'students.txt'",
      "bullets": [
        "The file may not exist.",
        "The file path may be incorrect.",
        "The program may be running from a different working directory."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Check the File Before Opening",
      "body": "Use os.path.exists() to check whether a file exists.",
      "code": "import os\n\nfile_path = \"students.txt\"\n\nif os.path.exists(file_path):\n    with open(file_path, \"r\") as file:\n        print(file.read())\nelse:\n    print(\"File not found\")",
      "language": "python",
      "output": "File not found",
      "bullets": [
        "This example avoids opening a missing file.",
        "The file path must still point to the intended location."
      ]
    },
    {
      "kicker": "Important",
      "title": "Runtime Errors Can Have Different Causes",
      "body": "The same program can fail for different reasons depending on its input and environment.",
      "bullets": [
        "A user enters invalid data.",
        "A required file is missing.",
        "A list does not contain the requested item.",
        "A variable is not defined.",
        "An operation uses incompatible types."
      ]
    },
    {
      "kicker": "Debugging",
      "title": "How to Read a Traceback",
      "body": "A traceback shows the sequence of function calls that led to an error.",
      "code": "def calculate_total(price, quantity):\n    return price / quantity\n\n\ndef process_order():\n    return calculate_total(100, 0)\n\n\nprocess_order()",
      "language": "python",
      "output": "Traceback (most recent call last):\n  File \"main.py\", line 10, in <module>\n    process_order()\n  File \"main.py\", line 7, in process_order\n    return calculate_total(100, 0)\n  File \"main.py\", line 2, in calculate_total\n    return price / quantity\nZeroDivisionError: division by zero",
      "bullets": [
        "Read the final error type and message.",
        "Check the file names and line numbers.",
        "Follow the traceback to find where the failure happened."
      ]
    },
    {
      "kicker": "Prevention",
      "title": "How to Prevent Runtime Errors",
      "body": "Careful coding and input validation can prevent many common runtime problems.",
      "bullets": [
        "Validate user input.",
        "Check values before calculations.",
        "Check whether files exist.",
        "Check list indexes and dictionary keys.",
        "Use the correct data types.",
        "Test different input values."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Fix the Runtime Error",
      "body": "This program crashes when the user enters zero as the quantity. Improve it so division by zero does not happen.",
      "code": "price = 100\nquantity = 0\naverage = price / quantity\nprint(average)",
      "language": "python",
      "output": "Hint: Check quantity before performing division."
    },
    {
      "kicker": "Solution",
      "title": "Safe Calculation",
      "body": "Check the quantity before dividing.",
      "code": "price = 100\nquantity = 0\n\nif quantity != 0:\n    average = price / quantity\n    print(average)\nelse:\n    print(\"Quantity cannot be zero\")",
      "language": "python",
      "output": "Quantity cannot be zero"
    },
    {
      "kicker": "Review",
      "title": "Key Takeaways",
      "body": "Runtime Errors happen during program execution.",
      "bullets": [
        "Syntax Errors prevent invalid code from executing normally.",
        "Runtime Errors happen when an operation fails during execution.",
        "Learn common errors such as TypeError, ValueError, and IndexError.",
        "Read tracebacks to locate problems.",
        "Validate data and handle expected failures carefully."
      ]
    }
  ],
  "example": {
    "explanation": "This example demonstrates a ZeroDivisionError and prevents it by checking the denominator first.",
    "code": "price = 100\nquantity = 0\n\nif quantity != 0:\n    average = price / quantity\n    print(average)\nelse:\n    print(\"Quantity cannot be zero\")",
    "language": "python",
    "output": "Quantity cannot be zero"
  },
  "commonMistakes": [
    "Assuming that code with correct syntax cannot fail during execution.",
    "Trying to divide a number by zero.",
    "Using a variable before defining it.",
    "Combining incompatible data types.",
    "Accessing a list index that does not exist.",
    "Accessing a missing dictionary key without checking it.",
    "Assuming a file exists without checking its path.",
    "Ignoring the final error type and message in a traceback.",
    "Confusing a Runtime Error with a Logic Error."
  ],
  "exercise": {
    "question": "Fix this program so it does not crash when quantity is zero. If quantity is zero, display a helpful message; otherwise, calculate and display the average price.",
    "hint": "Use an if statement to check whether quantity is different from zero before dividing.",
    "code": "price = 150\nquantity = 0\naverage = price / quantity\nprint(average)"
  },
  "solution": {
    "explanation": "The program checks quantity before division. This prevents ZeroDivisionError when the quantity is zero.",
    "code": "price = 150\nquantity = 0\n\nif quantity != 0:\n    average = price / quantity\n    print(\"Average price:\", average)\nelse:\n    print(\"Quantity cannot be zero\")",
    "output": "Quantity cannot be zero"
  },
  "quiz": [
    {
      "question": "When does a Runtime Error happen?",
      "options": [
        "Before writing code",
        "While the program is executing",
        "Only when installing Python",
        "Only when saving a file"
      ],
      "answer": 1
    },
    {
      "question": "Which error occurs when dividing by zero?",
      "options": [
        "NameError",
        "IndexError",
        "ZeroDivisionError",
        "KeyError"
      ],
      "answer": 2
    },
    {
      "question": "Which error occurs when a variable name is not defined?",
      "options": [
        "NameError",
        "ValueError",
        "TypeError",
        "FileNotFoundError"
      ],
      "answer": 0
    },
    {
      "question": "Which error can occur when converting int(\"hello\")?",
      "options": [
        "IndexError",
        "ValueError",
        "KeyError",
        "AttributeError"
      ],
      "answer": 1
    },
    {
      "question": "What happens when you access a list index that does not exist?",
      "options": [
        "NameError",
        "TypeError",
        "IndexError",
        "SyntaxError"
      ],
      "answer": 2
    },
    {
      "question": "Which method can safely retrieve a dictionary value when a key may be missing?",
      "options": [
        "append()",
        "get()",
        "sort()",
        "remove()"
      ],
      "answer": 1
    },
    {
      "question": "What does a traceback show?",
      "options": [
        "Only the Python version",
        "The sequence of calls that led to an error",
        "All installed packages",
        "The computer's hardware information"
      ],
      "answer": 1
    },
    {
      "question": "Which error can happen when a requested file does not exist?",
      "options": [
        "FileNotFoundError",
        "ZeroDivisionError",
        "NameError",
        "IndentationError"
      ],
      "answer": 0
    }
  ],
  "takeaways": [
    "Runtime Errors happen while a program is executing.",
    "Valid syntax does not guarantee that a program will run successfully.",
    "Different errors describe different kinds of failures.",
    "Tracebacks help identify where an error occurred.",
    "Input validation and checks can prevent many runtime problems.",
    "The next step in debugging is learning how to handle exceptions."
  ],
  "teacherNotes": "Demonstrate the errors by running short examples. Explain the difference between syntax and runtime errors. Focus on reading the error type and message. Exception handling with try and except should be covered in the following lessons.",
  "teachingTime": "35-45 minutes"
};
