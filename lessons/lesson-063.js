
window.lessonData = window.lessonData || {};
window.lessonData[63] = {
  "id": 63,
  "title": "PEP 8",
  "category": "Professional Python",
  "contentStatus": "authored",
  "introduction": "This lesson introduces PEP 8, the official Python style guide. Students learn how to write clean, readable, and consistently formatted Python code.",
  "definition": "PEP 8 is the official Python style guide. It provides recommendations for formatting and naming Python code so it is easier to read and maintain.",
  "whyItMatters": "Following a consistent style makes code easier to understand, review, debug, and maintain, especially when developers work together.",
  "objectives": [
    "Explain what PEP 8 is and why Python developers use it.",
    "Use meaningful names and the correct naming conventions.",
    "Apply proper indentation and spacing.",
    "Organize imports, blank lines, and comments.",
    "Recognize common style problems and improve messy code."
  ],
  "slides": [
    {
      "kicker": "Professional Python",
      "title": "PEP 8",
      "body": "PEP 8 is the official Python style guide. It helps developers write clean and readable code.",
      "bullets": [
        "PEP means Python Enhancement Proposal.",
        "PEP 8 focuses on Python code style.",
        "It gives recommendations for writing consistent code."
      ]
    },
    {
      "kicker": "Why It Matters",
      "title": "Why Do We Need a Code Style?",
      "body": "Code is written for computers, but developers also need to read and understand it.",
      "bullets": [
        "Readable code is easier to understand.",
        "Consistent code is easier to review.",
        "Clean formatting helps teams work together.",
        "Good style makes maintenance easier."
      ]
    },
    {
      "kicker": "Important",
      "title": "Is PEP 8 a Python Rule?",
      "body": "PEP 8 is a style guide, not a rule that Python must enforce when running code.",
      "bullets": [
        "Python can run code that does not follow PEP 8.",
        "Following PEP 8 is strongly recommended.",
        "Some projects may define additional style rules."
      ]
    },
    {
      "kicker": "Rule 1",
      "title": "Use Meaningful Names",
      "body": "Choose names that explain what a variable or function does.",
      "code": "student_name = \"Ahmad\"\nstudent_age = 20",
      "language": "python",
      "output": "The names explain what the stored values represent."
    },
    {
      "kicker": "Naming Convention",
      "title": "Variables and Functions: snake_case",
      "body": "Use lowercase words separated by underscores for variable and function names.",
      "code": "total_price = 500\n\n\ndef calculate_total():\n    return total_price",
      "language": "python",
      "output": "Examples: total_price, student_name, calculate_total"
    },
    {
      "kicker": "Naming Convention",
      "title": "Classes: CapWords",
      "body": "Class names normally use CapWords, also known as PascalCase.",
      "code": "class StudentRecord:\n    pass\n\n\nclass BankAccount:\n    pass",
      "language": "python",
      "output": "Examples: StudentRecord, BankAccount"
    },
    {
      "kicker": "Naming Convention",
      "title": "Constants: UPPER_CASE",
      "body": "Use uppercase letters with underscores for constants.",
      "code": "TAX_RATE = 0.10\nMAX_LOGIN_ATTEMPTS = 3",
      "language": "python",
      "output": "Examples: TAX_RATE, MAX_LOGIN_ATTEMPTS"
    },
    {
      "kicker": "Rule 2",
      "title": "Use Four Spaces for Indentation",
      "body": "PEP 8 recommends four spaces for each indentation level.",
      "code": "if age >= 18:\n    print(\"Adult\")\n    print(\"Access allowed\")",
      "language": "python",
      "output": "The two print statements are inside the if block."
    },
    {
      "kicker": "Avoid",
      "title": "Do Not Mix Tabs and Spaces",
      "body": "Use one consistent indentation style. PEP 8 recommends spaces.",
      "bullets": [
        "Use four spaces for each indentation level.",
        "Do not mix tabs and spaces.",
        "Consistent indentation makes code easier to read."
      ]
    },
    {
      "kicker": "Rule 3",
      "title": "Use Spaces Around Operators",
      "body": "Put spaces around common operators to improve readability.",
      "code": "total = price + tax\nis_adult = age >= 18\naverage = total / count",
      "language": "python",
      "output": "Spaces make expressions easier to read."
    },
    {
      "kicker": "Avoid",
      "title": "Unnecessary Spaces",
      "body": "Do not add spaces immediately inside brackets or before commas.",
      "code": "student = [\"Ali\", \"Ahmad\", \"Sara\"]\n\nresult = calculate_total(price, quantity)",
      "language": "python",
      "output": "Use clean spacing around commas, brackets, and function calls."
    },
    {
      "kicker": "Rule 4",
      "title": "Blank Lines",
      "body": "Blank lines help separate different parts of a Python program.",
      "bullets": [
        "Use two blank lines between top-level functions and classes.",
        "Use one blank line between methods inside a class.",
        "Use blank lines when they improve logical grouping."
      ],
      "code": "def first_function():\n    pass\n\n\ndef second_function():\n    pass",
      "language": "python",
      "output": "Two blank lines separate the top-level functions."
    },
    {
      "kicker": "Rule 5",
      "title": "Keep Lines a Reasonable Length",
      "body": "PEP 8 recommends a maximum of 79 characters for regular code lines.",
      "bullets": [
        "Break long expressions into readable parts.",
        "Avoid very long lines.",
        "Use parentheses to split long expressions safely."
      ],
      "code": "total = (\n    product_price\n    + delivery_fee\n    + service_fee\n)",
      "language": "python",
      "output": "The expression is split across multiple readable lines."
    },
    {
      "kicker": "Rule 6",
      "title": "Organize Imports",
      "body": "Place imports at the top of the file and group them clearly.",
      "code": "import os\nimport json\n\nimport requests\n\nfrom my_project.utils import calculate_total",
      "language": "python",
      "output": "Standard library, third-party, and local imports are grouped separately."
    },
    {
      "kicker": "Import Order",
      "title": "Three Import Groups",
      "body": "PEP 8 recommends separating imports into three groups.",
      "bullets": [
        "Standard library imports: os, json, datetime.",
        "Third-party imports: requests, flask.",
        "Local application imports: modules from your project.",
        "Leave a blank line between groups."
      ]
    },
    {
      "kicker": "Rule 7",
      "title": "Write Useful Comments",
      "body": "Comments should explain important or non-obvious parts of the code.",
      "code": "# Calculate the final price after tax\ntotal_price = price + (price * tax_rate)",
      "language": "python",
      "output": "The comment explains the purpose of the calculation."
    },
    {
      "kicker": "Avoid",
      "title": "Do Not Write Unnecessary Comments",
      "body": "A comment should add useful information, not repeat the code.",
      "code": "# Bad: Add 10 and 20\nresult = 10 + 20\n\n# Better: Calculate the total number of students\nstudent_total = boys + girls",
      "language": "python",
      "output": "Useful comments explain purpose or important details."
    },
    {
      "kicker": "Rule 8",
      "title": "Use Docstrings for Functions",
      "body": "A docstring describes what a function, class, or module does.",
      "code": "def calculate_area(width, height):\n    \"\"\"Calculate the area of a rectangle.\"\"\"\n    return width * height",
      "language": "python",
      "output": "The text inside triple quotes is the function's docstring."
    },
    {
      "kicker": "Compare",
      "title": "Comments vs Docstrings",
      "body": "Comments and docstrings both explain code, but they have different purposes.",
      "bullets": [
        "Comments explain a line or a section of code.",
        "Docstrings describe a module, class, or function.",
        "Docstrings are written inside triple quotes."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Before: Messy Code",
      "body": "This code may run, but its naming and formatting are difficult to read.",
      "code": "def CalcTotal(p,q):\n x=p+q\n return x\n\nprice=100\ntax=10\nprint(CalcTotal(price,tax))",
      "language": "python",
      "output": "110"
    },
    {
      "kicker": "Practical Example",
      "title": "After: Cleaner Code",
      "body": "The same logic is easier to understand when we follow consistent naming and spacing.",
      "code": "def calculate_total(price, tax):\n    \"\"\"Return the price including tax.\"\"\"\n    total = price + tax\n    return total\n\n\nprice = 100\ntax = 10\nprint(calculate_total(price, tax))",
      "language": "python",
      "output": "110"
    },
    {
      "kicker": "Tools",
      "title": "Can Tools Check PEP 8?",
      "body": "Python developers can use tools to find style problems automatically.",
      "bullets": [
        "pycodestyle checks many PEP 8 style rules.",
        "Ruff can check and fix many style issues.",
        "Black automatically formats Python code.",
        "Tools help, but developers still need to understand readable code."
      ]
    },
    {
      "kicker": "Common Mistakes",
      "title": "PEP 8 Mistakes to Avoid",
      "body": "Small style problems can make a project difficult to maintain.",
      "bullets": [
        "Using unclear names such as x or data for everything.",
        "Writing variable names in inconsistent styles.",
        "Using incorrect indentation.",
        "Putting imports throughout the file.",
        "Writing very long lines.",
        "Adding comments that do not explain anything."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Improve the Code",
      "body": "Rewrite this code using PEP 8 recommendations.",
      "code": "def studentInfo(n,a):\n x=a>=18\n if x:\n  print(n,\"is adult\")\n else:\n  print(n,\"is minor\")\nstudentInfo(\"Ali\",20)",
      "language": "python",
      "output": "Your improved version should use snake_case, four spaces, clear spacing, and blank lines."
    },
    {
      "kicker": "Solution",
      "title": "One Possible Solution",
      "body": "This version uses clearer names and consistent formatting.",
      "code": "def show_student_status(student_name, age):\n    \"\"\"Display whether a student is an adult or a minor.\"\"\"\n    is_adult = age >= 18\n\n    if is_adult:\n        print(student_name, \"is adult\")\n    else:\n        print(student_name, \"is minor\")\n\n\nshow_student_status(\"Ali\", 20)",
      "language": "python",
      "output": "Ali is adult"
    },
    {
      "kicker": "Review",
      "title": "What Did We Learn?",
      "body": "PEP 8 helps us write Python code that is clean and consistent.",
      "bullets": [
        "Use snake_case for variables and functions.",
        "Use CapWords for classes.",
        "Use UPPER_CASE for constants.",
        "Use four spaces for indentation.",
        "Use clear spacing and blank lines.",
        "Organize imports and write useful comments."
      ]
    }
  ],
  "example": {
    "explanation": "The example shows how to improve variable names, function names, indentation, spacing, docstrings, and blank lines by following PEP 8 recommendations.",
    "code": "TAX_RATE = 0.10\n\n\ndef calculate_total(price):\n    \"\"\"Calculate the price including tax.\"\"\"\n    tax = price * TAX_RATE\n    total_price = price + tax\n    return total_price\n\n\nfinal_price = calculate_total(100)\nprint(final_price)",
    "language": "python",
    "output": "110.0"
  },
  "commonMistakes": [
    "Using camelCase for regular function and variable names instead of snake_case.",
    "Using inconsistent indentation or mixing tabs and spaces.",
    "Forgetting spaces around operators and after commas.",
    "Writing very long lines that are difficult to read.",
    "Placing imports in the middle of the file without a reason.",
    "Using comments that simply repeat the code.",
    "Thinking that PEP 8 style recommendations are required for Python code to run."
  ],
  "exercise": {
    "question": "Rewrite the provided student status program using PEP 8 recommendations. Use a meaningful function name, meaningful variable names, four spaces for indentation, proper spacing, a docstring, and blank lines.",
    "hint": "Use snake_case for the function and variable names. Keep the statements inside the if and else blocks indented by four spaces.",
    "code": "def studentInfo(n,a):\n x=a>=18\n if x:\n  print(n,\"is adult\")\n else:\n  print(n,\"is minor\")\nstudentInfo(\"Ali\",20)"
  },
  "solution": {
    "explanation": "The improved version uses snake_case names, four-space indentation, clear spacing, a docstring, and two blank lines before the function call.",
    "code": "def show_student_status(student_name, age):\n    \"\"\"Display whether a student is an adult or a minor.\"\"\"\n    is_adult = age >= 18\n\n    if is_adult:\n        print(student_name, \"is adult\")\n    else:\n        print(student_name, \"is minor\")\n\n\nshow_student_status(\"Ali\", 20)",
    "output": "Ali is adult"
  },
  "quiz": [
    {
      "question": "What is PEP 8?",
      "options": [
        "A Python database",
        "The official Python style guide",
        "A Python package manager",
        "A programming language"
      ],
      "answer": 1
    },
    {
      "question": "Which naming style is recommended for variables and functions?",
      "options": [
        "camelCase",
        "UPPERCASE",
        "snake_case",
        "PascalCase"
      ],
      "answer": 2
    },
    {
      "question": "Which naming style is commonly recommended for class names?",
      "options": [
        "snake_case",
        "CapWords",
        "lowercase",
        "UPPER_CASE"
      ],
      "answer": 1
    },
    {
      "question": "How many spaces does PEP 8 recommend for each indentation level?",
      "options": [
        "Two",
        "Three",
        "Four",
        "Eight"
      ],
      "answer": 2
    },
    {
      "question": "Which name follows the usual constant naming convention?",
      "options": [
        "taxRate",
        "TaxRate",
        "tax_rate",
        "TAX_RATE"
      ],
      "answer": 3
    },
    {
      "question": "What does PEP 8 recommend for regular code line length?",
      "options": [
        "A maximum of 79 characters",
        "A maximum of 20 characters",
        "Exactly 100 characters",
        "There is no recommendation"
      ],
      "answer": 0
    },
    {
      "question": "Where should imports normally be placed?",
      "options": [
        "At the bottom of the file",
        "At the top of the file",
        "Inside every function",
        "After every print statement"
      ],
      "answer": 1
    },
    {
      "question": "What is a docstring used for?",
      "options": [
        "To install packages",
        "To describe a module, class, or function",
        "To create a variable",
        "To replace every Python statement"
      ],
      "answer": 1
    },
    {
      "question": "Must Python code follow PEP 8 to run?",
      "options": [
        "Yes, always",
        "No, PEP 8 is a style guide",
        "Only when using functions",
        "Only on Windows"
      ],
      "answer": 1
    }
  ],
  "takeaways": [
    "PEP 8 is the official Python style guide.",
    "Readable and consistent code is easier to maintain.",
    "Use snake_case for variables and functions.",
    "Use CapWords for classes and UPPER_CASE for constants.",
    "Use four spaces for indentation.",
    "Organize imports, use clear spacing, and write useful comments and docstrings.",
    "PEP 8 is a style recommendation, not a requirement for Python code execution."
  ],
  "teacherNotes": "Start by showing students two versions of the same small program: one poorly formatted and one following PEP 8. Ask which is easier to understand. Explain that PEP 8 is a style guide, not a syntax requirement. Focus on the practical rules students will use every day: snake_case, CapWords, UPPER_CASE, four-space indentation, spaces around operators, blank lines, import organization, comments, and docstrings. Do not overwhelm beginners with every detail in the official guide. Ask students to rewrite the messy example and explain each improvement.",
  "teachingTime": "30-40 minutes"
};
