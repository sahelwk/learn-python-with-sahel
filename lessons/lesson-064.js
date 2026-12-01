
window.lessonData = window.lessonData || {};
window.lessonData[64] = {
  "id": 64,
  "title": "Clean Code",
  "category": "Professional Python",
  "contentStatus": "authored",
  "introduction": "Clean Code is code that is easy to read, understand, maintain, and improve.",
  "definition": "Clean Code is well-organized, readable, and understandable code that solves a problem without unnecessary complexity.",
  "whyItMatters": "Clean Code makes debugging, teamwork, testing, and future improvements easier.",
  "objectives": [
    "Understand the meaning and importance of Clean Code.",
    "Write meaningful variable and function names.",
    "Keep functions simple and focused.",
    "Avoid duplicated and unnecessary code.",
    "Use clear formatting and comments.",
    "Improve messy code using Clean Code principles."
  ],
  "slides": [
    {
      "kicker": "Professional Python",
      "title": "Clean Code",
      "body": "Write code that is easy to read, understand, and maintain.",
      "bullets": [
        "Readable code",
        "Simple structure",
        "Meaningful names",
        "Easy maintenance"
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is Clean Code?",
      "body": "Clean Code is code that is organized, understandable, and easy to work with.",
      "bullets": [
        "Easy to read",
        "Easy to understand",
        "Easy to debug",
        "Easy to update"
      ]
    },
    {
      "kicker": "Why It Matters",
      "title": "Why Do We Need Clean Code?",
      "body": "A program may work correctly but still be difficult to understand.",
      "bullets": [
        "Reduces confusion",
        "Makes debugging easier",
        "Improves teamwork",
        "Saves development time",
        "Makes future changes easier"
      ]
    },
    {
      "kicker": "Principle 1",
      "title": "Use Meaningful Names",
      "body": "Choose names that clearly describe the purpose of a variable.",
      "code": "# Bad\nx = 500\n\n# Good\nproduct_price = 500",
      "language": "python",
      "output": "product_price clearly describes the stored value."
    },
    {
      "kicker": "Principle 2",
      "title": "Use Meaningful Function Names",
      "body": "Function names should explain what the function does.",
      "code": "# Bad\ndef calc(x, y):\n    return x + y\n\n# Good\ndef calculate_total(price, tax):\n    return price + tax",
      "language": "python",
      "output": "calculate_total describes the purpose of the function."
    },
    {
      "kicker": "Principle 3",
      "title": "Keep Functions Small",
      "body": "A function should focus on one clear responsibility.",
      "code": "def calculate_tax(price, tax_rate):\n    return price * tax_rate\n\n\ndef calculate_total(price, tax):\n    return price + tax",
      "language": "python",
      "output": "Each function performs a focused task."
    },
    {
      "kicker": "Principle 4",
      "title": "Avoid Code Duplication",
      "body": "Do not repeat the same logic in many places. Reuse functions when appropriate.",
      "code": "# Reusable function\ndef calculate_discount(price, discount):\n    return price * discount / 100\n\nfirst_discount = calculate_discount(1000, 10)\nsecond_discount = calculate_discount(2000, 15)",
      "language": "python",
      "output": "One function is reused with different values."
    },
    {
      "kicker": "Principle 5",
      "title": "Keep Code Simple",
      "body": "Prefer clear and simple solutions instead of unnecessary complexity.",
      "code": "# Complicated\nif is_active == True:\n    print(\"Active\")\n\n# Cleaner\nif is_active:\n    print(\"Active\")",
      "language": "python",
      "output": "Both examples work, but the second is simpler."
    },
    {
      "kicker": "Principle 6",
      "title": "Avoid Unnecessary Variables",
      "body": "Create variables when they improve readability or when a value needs to be reused.",
      "code": "# Unnecessary\nnumber = 10\nresult = number\nprint(result)\n\n# Simpler\nprint(10)",
      "language": "python",
      "output": "The simpler version avoids unnecessary variables."
    },
    {
      "kicker": "Principle 7",
      "title": "Use Comments Wisely",
      "body": "Comments should explain important or non-obvious logic.",
      "code": "# Calculate the final price after discount\nfinal_price = price - discount",
      "language": "python",
      "output": "The comment explains the purpose of the calculation."
    },
    {
      "kicker": "Principle 8",
      "title": "Avoid Unnecessary Comments",
      "body": "Do not write comments that simply repeat what the code already says.",
      "code": "# Bad: Set age to 20\nage = 20\n\n# Better: Store the minimum registration age\nminimum_age = 20",
      "language": "python",
      "output": "Clear names reduce the need for unnecessary comments."
    },
    {
      "kicker": "Principle 9",
      "title": "Use Consistent Formatting",
      "body": "Keep indentation, spacing, and naming consistent throughout the project.",
      "code": "def show_student(name, age):\n    print(\"Name:\", name)\n    print(\"Age:\", age)\n\n\nshow_student(\"Ali\", 20)",
      "language": "python",
      "output": "Consistent formatting makes the code easier to read."
    },
    {
      "kicker": "Principle 10",
      "title": "Avoid Deep Nesting",
      "body": "Too many nested conditions make code difficult to follow.",
      "code": "# Use an early return\ndef check_access(is_logged_in):\n    if not is_logged_in:\n        return \"Access denied\"\n\n    return \"Access granted\"",
      "language": "python",
      "output": "The early return keeps the logic simple."
    },
    {
      "kicker": "Principle 11",
      "title": "Handle Errors Clearly",
      "body": "Use clear error handling instead of hiding problems.",
      "code": "try:\n    age = int(input(\"Enter age: \"))\nexcept ValueError:\n    print(\"Please enter a valid number.\")",
      "language": "python",
      "output": "Please enter a valid number. (when invalid input is entered)"
    },
    {
      "kicker": "Principle 12",
      "title": "Avoid Magic Numbers",
      "body": "Use meaningful constants instead of unexplained numbers.",
      "code": "# Less clear\nfinal_price = price + (price * 0.10)\n\n# Clearer\nTAX_RATE = 0.10\nfinal_price = price + (price * TAX_RATE)",
      "language": "python",
      "output": "TAX_RATE explains the meaning of 0.10."
    },
    {
      "kicker": "Practical Example",
      "title": "Before: Messy Code",
      "body": "This code works, but its names and structure are difficult to understand.",
      "code": "def c(p,q):\n x=p*q\n if x>1000:\n  x=x-(x*0.1)\n return x\n\nprint(c(500,3))",
      "language": "python",
      "output": "1350.0"
    },
    {
      "kicker": "Practical Example",
      "title": "After: Clean Code",
      "body": "The same logic is easier to understand when we use meaningful names and clear structure.",
      "code": "DISCOUNT_RATE = 0.10\n\n\ndef calculate_total(price, quantity):\n    \"\"\"Calculate the total price with a discount when applicable.\"\"\"\n    total_price = price * quantity\n\n    if total_price > 1000:\n        discount = total_price * DISCOUNT_RATE\n        total_price -= discount\n\n    return total_price\n\n\nprint(calculate_total(500, 3))",
      "language": "python",
      "output": "1350.0"
    },
    {
      "kicker": "Clean Code Checklist",
      "title": "Before You Finish Your Code",
      "body": "Review your code using these simple questions.",
      "bullets": [
        "Are variable names meaningful?",
        "Are functions focused on clear tasks?",
        "Is duplicated code reduced?",
        "Is formatting consistent?",
        "Are comments useful?",
        "Is unnecessary complexity removed?"
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Clean Up the Code",
      "body": "Improve this program using Clean Code principles.",
      "code": "def f(n,p):\n x=n*p\n if x>500:\n  x=x-50\n print(x)\n\nf(10,60)",
      "language": "python",
      "output": "Your solution should use meaningful names, clear formatting, and a descriptive function."
    },
    {
      "kicker": "Solution",
      "title": "One Possible Solution",
      "body": "This version uses meaningful names and a clear function structure.",
      "code": "def calculate_order_total(price, quantity):\n    \"\"\"Calculate the order total after a fixed discount.\"\"\"\n    total_price = price * quantity\n\n    if total_price > 500:\n        total_price -= 50\n\n    return total_price\n\n\norder_total = calculate_order_total(10, 60)\nprint(order_total)",
      "language": "python",
      "output": "550"
    },
    {
      "kicker": "Review",
      "title": "What Did We Learn?",
      "body": "Clean Code helps developers build readable and maintainable software.",
      "bullets": [
        "Use meaningful names.",
        "Keep functions focused.",
        "Avoid duplicated code.",
        "Prefer simple solutions.",
        "Use comments wisely.",
        "Keep formatting consistent.",
        "Handle errors clearly."
      ]
    }
  ],
  "example": {
    "explanation": "This example demonstrates meaningful names, a constant, a focused function, a docstring, and clear formatting.",
    "code": "TAX_RATE = 0.10\n\n\ndef calculate_total(price, quantity):\n    \"\"\"Calculate the total price including tax.\"\"\"\n    subtotal = price * quantity\n    tax = subtotal * TAX_RATE\n    total_price = subtotal + tax\n    return total_price\n\n\nfinal_total = calculate_total(100, 2)\nprint(final_total)",
    "language": "python",
    "output": "220.0"
  },
  "commonMistakes": [
    "Using unclear variable and function names.",
    "Writing very long functions that perform many unrelated tasks.",
    "Repeating the same code in multiple places.",
    "Adding unnecessary conditions and variables.",
    "Writing comments that repeat the code.",
    "Using unexplained numbers throughout the program.",
    "Ignoring consistent indentation and formatting.",
    "Hiding errors instead of handling them properly."
  ],
  "exercise": {
    "question": "Rewrite the provided order calculation program using Clean Code principles. Use meaningful names, a descriptive function, consistent formatting, and a clear return value.",
    "hint": "Give the function a name that describes its task. Replace short names such as f, n, p, and x with meaningful names.",
    "code": "def f(n,p):\n x=n*p\n if x>500:\n  x=x-50\n print(x)\n\nf(10,60)"
  },
  "solution": {
    "explanation": "The improved version uses a descriptive function name, meaningful variables, a docstring, consistent indentation, and returns the calculated value.",
    "code": "def calculate_order_total(price, quantity):\n    \"\"\"Calculate the order total after a fixed discount.\"\"\"\n    total_price = price * quantity\n\n    if total_price > 500:\n        total_price -= 50\n\n    return total_price\n\n\norder_total = calculate_order_total(10, 60)\nprint(order_total)",
    "output": "550"
  },
  "quiz": [
    {
      "question": "What is Clean Code?",
      "options": [
        "Code with no variables",
        "Code that is easy to read and maintain",
        "Code without functions",
        "Code with many comments"
      ],
      "answer": 1
    },
    {
      "question": "Which variable name is clearer?",
      "options": [
        "x",
        "a",
        "product_price",
        "v"
      ],
      "answer": 2
    },
    {
      "question": "What is one benefit of keeping functions focused?",
      "options": [
        "They become harder to test",
        "They are easier to understand and reuse",
        "They always run faster",
        "They remove the need for variables"
      ],
      "answer": 1
    },
    {
      "question": "What should we do with duplicated code?",
      "options": [
        "Copy it more times",
        "Ignore it",
        "Reuse a function when appropriate",
        "Delete the entire project"
      ],
      "answer": 2
    },
    {
      "question": "What is a magic number?",
      "options": [
        "A number with no clear explanation in the code",
        "A number entered by a user",
        "A Python version",
        "A number stored in a list"
      ],
      "answer": 0
    },
    {
      "question": "Which comment is more useful?",
      "options": [
        "# Add 10 to price",
        "# Calculate the final price after tax",
        "# This is Python",
        "# Print print"
      ],
      "answer": 1
    },
    {
      "question": "Why should we avoid unnecessary complexity?",
      "options": [
        "To make code harder to read",
        "To make code easier to understand and maintain",
        "To avoid using functions",
        "To remove all conditions"
      ],
      "answer": 1
    },
    {
      "question": "What is a good way to improve deeply nested conditions?",
      "options": [
        "Add more conditions",
        "Use early returns when appropriate",
        "Remove all indentation",
        "Use unclear variable names"
      ],
      "answer": 1
    }
  ],
  "takeaways": [
    "Clean Code is readable, understandable, and maintainable.",
    "Use meaningful variable and function names.",
    "Keep functions focused on clear responsibilities.",
    "Avoid duplicated code and unnecessary complexity.",
    "Use comments and constants to clarify important logic.",
    "Handle errors clearly and consistently.",
    "Review code before considering it complete."
  ],
  "teacherNotes": "Focus on comparing messy code with clean code. Use practical examples and ask students to explain why the improved version is easier to understand. Emphasize meaningful names, focused functions, avoiding duplication, simplicity, and clear error handling.",
  "teachingTime": "30-40 minutes"
};
