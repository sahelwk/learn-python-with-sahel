
window.lessonData = window.lessonData || {};
window.lessonData[66] = {
  "id": 66,
  "title": "Syntax Errors",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Syntax Errors happen when Python code breaks the language's grammar and rules.",
  "definition": "A Syntax Error is an error that occurs when Python cannot understand the structure of the written code.",
  "whyItMatters": "Understanding Syntax Errors helps developers identify and fix code-writing mistakes before a program can run.",
  "objectives": [
    "Understand what Syntax Errors are.",
    "Identify common causes of Syntax Errors.",
    "Understand common Python SyntaxError messages.",
    "Fix missing colons, brackets, quotation marks, and incorrect indentation.",
    "Use error messages to locate problems in code."
  ],
  "slides": [
    {
      "kicker": "Errors and Debugging",
      "title": "Syntax Errors",
      "body": "A Syntax Error occurs when Python code does not follow the language's grammar rules.",
      "bullets": [
        "Python cannot understand the code structure.",
        "The program cannot execute normally.",
        "The code must be corrected before it can run."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is Syntax?",
      "body": "Syntax means the rules for writing valid Python code.",
      "code": "name = \"Ahmad\"\nprint(name)",
      "language": "python",
      "output": "Ahmad",
      "bullets": [
        "Python has specific writing rules.",
        "Missing symbols or incorrect structures can cause errors."
      ]
    },
    {
      "kicker": "First Example",
      "title": "A Simple Syntax Error",
      "body": "A missing closing parenthesis makes the code invalid.",
      "code": "print(\"Hello World\"",
      "language": "python",
      "output": "SyntaxError: '(' was never closed"
    },
    {
      "kicker": "Correction",
      "title": "Fix the Missing Parenthesis",
      "body": "Every opening parenthesis must have a matching closing parenthesis.",
      "code": "print(\"Hello World\")",
      "language": "python",
      "output": "Hello World"
    },
    {
      "kicker": "Common Causes",
      "title": "Missing Colon",
      "body": "Python requires a colon after statements that begin an indented block.",
      "code": "if age >= 18\n    print(\"Adult\")",
      "language": "python",
      "output": "SyntaxError: expected ':'"
    },
    {
      "kicker": "Correction",
      "title": "Add the Missing Colon",
      "body": "Place a colon at the end of the if statement.",
      "code": "age = 20\n\nif age >= 18:\n    print(\"Adult\")",
      "language": "python",
      "output": "Adult"
    },
    {
      "kicker": "Common Causes",
      "title": "Unclosed Quotation Marks",
      "body": "String values must have matching quotation marks.",
      "code": "message = \"Welcome to Python\nprint(message)",
      "language": "python",
      "output": "SyntaxError: unterminated string literal"
    },
    {
      "kicker": "Correction",
      "title": "Close the String",
      "body": "Use matching quotation marks around the string.",
      "code": "message = \"Welcome to Python\"\nprint(message)",
      "language": "python",
      "output": "Welcome to Python"
    },
    {
      "kicker": "Common Causes",
      "title": "Unclosed Brackets",
      "body": "Opening brackets must have matching closing brackets.",
      "code": "numbers = [10, 20, 30\nprint(numbers)",
      "language": "python",
      "output": "SyntaxError: '[' was never closed"
    },
    {
      "kicker": "Correction",
      "title": "Close the List Bracket",
      "body": "Add the missing square bracket before the next statement.",
      "code": "numbers = [10, 20, 30]\nprint(numbers)",
      "language": "python",
      "output": "[10, 20, 30]"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Indentation",
      "body": "Python uses indentation to define code blocks. Inconsistent or unexpected indentation can cause syntax-related errors.",
      "code": "if True:\nprint(\"Hello\")",
      "language": "python",
      "output": "IndentationError: expected an indented block"
    },
    {
      "kicker": "Correction",
      "title": "Use Proper Indentation",
      "body": "Indent the statements that belong inside the block.",
      "code": "if True:\n    print(\"Hello\")",
      "language": "python",
      "output": "Hello"
    },
    {
      "kicker": "Common Causes",
      "title": "Invalid Variable Assignment",
      "body": "Python variable names cannot start with a number.",
      "code": "2name = \"Ali\"\nprint(2name)",
      "language": "python",
      "output": "SyntaxError: invalid decimal literal"
    },
    {
      "kicker": "Correction",
      "title": "Use a Valid Variable Name",
      "body": "Start variable names with a letter or underscore.",
      "code": "name2 = \"Ali\"\nprint(name2)",
      "language": "python",
      "output": "Ali"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Function Definition",
      "body": "Function definitions require parentheses and a colon.",
      "code": "def greet name:\n    print(\"Hello\", name)",
      "language": "python",
      "output": "SyntaxError: invalid syntax"
    },
    {
      "kicker": "Correction",
      "title": "Write a Valid Function",
      "body": "Use parentheses around the parameter list and finish the definition with a colon.",
      "code": "def greet(name):\n    print(\"Hello\", name)\n\ngreet(\"Ali\")",
      "language": "python",
      "output": "Hello Ali"
    },
    {
      "kicker": "Error Messages",
      "title": "How to Read a Syntax Error",
      "body": "Python usually provides information that helps locate the problem.",
      "code": "print(\"Hello\"",
      "language": "python",
      "output": "  File \"main.py\", line 1\n    print(\"Hello\"\n                 ^\nSyntaxError: '(' was never closed",
      "bullets": [
        "File: the file containing the error.",
        "Line: the reported line number.",
        "^: points to the location Python identifies.",
        "Message: describes the possible problem."
      ]
    },
    {
      "kicker": "Important",
      "title": "Is the Error Always on the Marked Line?",
      "body": "Not always. The actual mistake may be on an earlier line.",
      "bullets": [
        "A missing quotation mark can affect later lines.",
        "An unclosed bracket can make Python report a later location.",
        "Check the reported line and the lines immediately before it."
      ]
    },
    {
      "kicker": "Common Messages",
      "title": "Syntax Error vs Indentation Error",
      "body": "IndentationError is a specific kind of SyntaxError.",
      "bullets": [
        "SyntaxError: invalid syntax",
        "IndentationError: expected an indented block",
        "IndentationError: unexpected indent",
        "TabError: inconsistent use of tabs and spaces"
      ]
    },
    {
      "kicker": "Debugging",
      "title": "How to Fix Syntax Errors",
      "body": "Follow a simple process to find and correct syntax problems.",
      "bullets": [
        "Read the complete error message.",
        "Check the reported line number.",
        "Look for missing or extra symbols.",
        "Check quotation marks and brackets.",
        "Check colons and indentation.",
        "Run the program again."
      ]
    },
    {
      "kicker": "Editor Support",
      "title": "Use Your Code Editor",
      "body": "Editors such as VS Code can help identify syntax problems.",
      "bullets": [
        "Red underlines can highlight suspicious code.",
        "The Problems panel shows reported issues.",
        "Syntax highlighting makes code easier to inspect.",
        "Always run the code to confirm the correction."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Find the Syntax Errors",
      "body": "Identify and fix the mistakes in this code.",
      "code": "name = \"Ahmad\nage = 20\n\nif age >= 18\n    print(\"Adult\")\n\nprint(name)",
      "language": "python",
      "output": "Hint: Check quotation marks and the if statement."
    },
    {
      "kicker": "Solution",
      "title": "Corrected Code",
      "body": "The string needs a closing quotation mark, and the if statement needs a colon.",
      "code": "name = \"Ahmad\"\nage = 20\n\nif age >= 18:\n    print(\"Adult\")\n\nprint(name)",
      "language": "python",
      "output": "Adult\nAhmad"
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Fix the Function",
      "body": "Find and correct all syntax errors in this example.",
      "code": "def calculate_total(price, quantity)\n    total = price * quantity\n    print(\"Total:\", total\n\ncalculate_total(100, 3)",
      "language": "python",
      "output": "Check the function definition and the print statement."
    },
    {
      "kicker": "Solution",
      "title": "Correct Function",
      "body": "Add the missing colon and closing parenthesis.",
      "code": "def calculate_total(price, quantity):\n    total = price * quantity\n    print(\"Total:\", total)\n\ncalculate_total(100, 3)",
      "language": "python",
      "output": "Total: 300"
    },
    {
      "kicker": "Review",
      "title": "Key Takeaways",
      "body": "Syntax Errors happen when code breaks Python's grammar rules.",
      "bullets": [
        "Check quotation marks and brackets.",
        "Do not forget colons after block statements.",
        "Use correct indentation.",
        "Read error messages carefully.",
        "Fix syntax problems before investigating runtime behavior."
      ]
    }
  ],
  "example": {
    "explanation": "The first version has a missing colon after the if condition. The corrected version follows Python syntax rules.",
    "code": "age = 20\n\nif age >= 18:\n    print(\"Adult\")",
    "language": "python",
    "output": "Adult"
  },
  "commonMistakes": [
    "Forgetting a colon after if, for, while, def, or class statements.",
    "Leaving quotation marks unclosed.",
    "Forgetting closing parentheses, square brackets, or curly braces.",
    "Using unexpected or inconsistent indentation.",
    "Writing invalid variable names that begin with numbers.",
    "Assuming the error is always exactly where the caret points.",
    "Ignoring the line number and full error message."
  ],
  "exercise": {
    "question": "Find and fix the syntax errors in this function: def calculate_total(price, quantity) total = price * quantity print(\"Total:\", total",
    "hint": "Check the function definition, indentation, and closing parenthesis.",
    "code": "def calculate_total(price, quantity)\n    total = price * quantity\n    print(\"Total:\", total\n\ncalculate_total(100, 3)"
  },
  "solution": {
    "explanation": "The function definition needs a colon, and the print function needs a closing parenthesis. The function body must also be indented.",
    "code": "def calculate_total(price, quantity):\n    total = price * quantity\n    print(\"Total:\", total)\n\ncalculate_total(100, 3)",
    "output": "Total: 300"
  },
  "quiz": [
    {
      "question": "What is a Syntax Error?",
      "options": [
        "An error caused by incorrect code structure",
        "An error caused by slow internet",
        "An error caused by a missing package only",
        "An error caused by incorrect output"
      ],
      "answer": 0
    },
    {
      "question": "Which symbol is required after an if condition?",
      "options": [
        ";",
        ":",
        ",",
        "."
      ],
      "answer": 1
    },
    {
      "question": "What does an unclosed quotation mark commonly cause?",
      "options": [
        "SyntaxError",
        "ImportError",
        "ZeroDivisionError",
        "KeyError"
      ],
      "answer": 0
    },
    {
      "question": "Which variable name is valid?",
      "options": [
        "2student",
        "student-name",
        "student_name",
        "student name"
      ],
      "answer": 2
    },
    {
      "question": "What does IndentationError usually relate to?",
      "options": [
        "Incorrect code indentation",
        "A missing Python package",
        "A wrong password",
        "A slow computer"
      ],
      "answer": 0
    },
    {
      "question": "What should you check when Python reports a syntax error?",
      "options": [
        "Only the computer date",
        "The error message and nearby code",
        "Only the internet connection",
        "Only the file name"
      ],
      "answer": 1
    },
    {
      "question": "Is the actual mistake always exactly where the caret points?",
      "options": [
        "Yes, always",
        "No, it may be on an earlier line",
        "Only in functions",
        "Only in loops"
      ],
      "answer": 1
    },
    {
      "question": "Which statement is written correctly?",
      "options": [
        "if age > 18",
        "if age > 18:",
        "if: age > 18",
        "if (age > 18)"
      ],
      "answer": 1
    }
  ],
  "takeaways": [
    "Syntax Errors occur when Python code breaks its grammar rules.",
    "Common causes include missing colons, quotation marks, and brackets.",
    "IndentationError is a specific type of SyntaxError.",
    "Python error messages help locate possible problems.",
    "The actual mistake may appear before the reported location.",
    "Read the error message, correct the code, and run it again."
  ],
  "teacherNotes": "Demonstrate each error by running the incorrect code, reading the error message, and correcting it. Keep the focus on identifying syntax problems rather than introducing runtime or logic errors.",
  "teachingTime": "30-40 minutes"
};
