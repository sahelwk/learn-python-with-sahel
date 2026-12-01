
window.lessonData = window.lessonData || {};
window.lessonData[68] = {
  "id": 68,
  "title": "Logic Errors",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Logic Errors happen when a program runs successfully but produces an incorrect result because its logic is wrong.",
  "definition": "A Logic Error is a mistake in the program's logic that causes unexpected or incorrect results without necessarily stopping execution.",
  "whyItMatters": "Understanding Logic Errors helps developers find mistakes that Python cannot automatically identify, ensuring programs produce correct results.",
  "objectives": [
    "Understand what Logic Errors are.",
    "Distinguish Logic Errors from Syntax Errors and Runtime Errors.",
    "Identify common causes of incorrect program results.",
    "Use print statements and debugging techniques to find logic problems.",
    "Correct logical conditions, calculations, and loop behavior."
  ],
  "slides": [
    {
      "kicker": "Errors and Debugging",
      "title": "Logic Errors",
      "body": "A Logic Error occurs when a program runs but produces the wrong result.",
      "bullets": [
        "The code usually has valid syntax.",
        "The program does not necessarily crash.",
        "The output is different from what we expect.",
        "The developer must find the incorrect logic."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is a Logic Error?",
      "body": "A Logic Error happens when the instructions or calculations in a program do not match the intended result.",
      "code": "price = 100\nquantity = 3\n\ntotal = price + quantity\nprint(total)",
      "language": "python",
      "output": "103",
      "bullets": [
        "The program runs successfully.",
        "But the expected total is 300, not 103."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Fix the Incorrect Calculation",
      "body": "The correct operation for calculating a total price is multiplication.",
      "code": "price = 100\nquantity = 3\n\ntotal = price * quantity\nprint(total)",
      "language": "python",
      "output": "300"
    },
    {
      "kicker": "Understand the Difference",
      "title": "Three Main Types of Errors",
      "body": "Syntax, Runtime, and Logic Errors affect programs in different ways.",
      "bullets": [
        "Syntax Error: Python cannot understand the code structure.",
        "Runtime Error: An operation fails while the program runs.",
        "Logic Error: The program runs but produces an incorrect result."
      ]
    },
    {
      "kicker": "Example",
      "title": "A Program with a Wrong Condition",
      "body": "The program runs, but the condition does not correctly identify adults.",
      "code": "age = 16\n\nif age >= 15:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")",
      "language": "python",
      "output": "Adult",
      "bullets": [
        "The intended adult age is 18 or above.",
        "The condition uses 15 instead of 18."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Fix the Condition",
      "body": "Use the correct comparison value.",
      "code": "age = 16\n\nif age >= 18:\n    print(\"Adult\")\nelse:\n    print(\"Minor\")",
      "language": "python",
      "output": "Minor"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Mathematical Operations",
      "body": "Using the wrong operator can produce an incorrect result.",
      "code": "length = 10\nwidth = 5\n\narea = length + width\nprint(area)",
      "language": "python",
      "output": "15",
      "bullets": [
        "The correct area formula is length multiplied by width.",
        "The program runs, but the calculation is incorrect."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Use the Correct Formula",
      "body": "Calculate the area by multiplying length and width.",
      "code": "length = 10\nwidth = 5\n\narea = length * width\nprint(area)",
      "language": "python",
      "output": "50"
    },
    {
      "kicker": "Common Causes",
      "title": "Wrong Comparison Operators",
      "body": "A small mistake in a comparison operator can change the result.",
      "code": "score = 50\n\nif score > 50:\n    print(\"Passed\")\nelse:\n    print(\"Failed\")",
      "language": "python",
      "output": "Failed",
      "bullets": [
        "The requirement is to pass with 50 or more.",
        "The condition should use >= instead of >."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Use the Correct Comparison",
      "body": "Use greater than or equal to when the boundary value should also pass.",
      "code": "score = 50\n\nif score >= 50:\n    print(\"Passed\")\nelse:\n    print(\"Failed\")",
      "language": "python",
      "output": "Passed"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Loop Conditions",
      "body": "A loop can run successfully but repeat the wrong number of times.",
      "code": "count = 1\n\nwhile count < 5:\n    print(count)\n    count += 1",
      "language": "python",
      "output": "1\n2\n3\n4",
      "bullets": [
        "The requirement is to print numbers from 1 to 5.",
        "The loop condition stops before 5."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Fix the Loop Condition",
      "body": "Change the condition to include the final number.",
      "code": "count = 1\n\nwhile count <= 5:\n    print(count)\n    count += 1",
      "language": "python",
      "output": "1\n2\n3\n4\n5"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Variable Updates",
      "body": "Updating a variable incorrectly can cause a wrong result.",
      "code": "total = 0\n\nfor number in range(1, 4):\n    total = number\n\nprint(total)",
      "language": "python",
      "output": "3",
      "bullets": [
        "The intention is to calculate the sum of 1, 2, and 3.",
        "The assignment replaces the previous total each time."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Accumulate the Values",
      "body": "Use += to add each new number to the existing total.",
      "code": "total = 0\n\nfor number in range(1, 4):\n    total += number\n\nprint(total)",
      "language": "python",
      "output": "6"
    },
    {
      "kicker": "Common Causes",
      "title": "Incorrect Function Return",
      "body": "A function can return a valid value that does not match the intended calculation.",
      "code": "def calculate_discount(price):\n    discount = price * 0.10\n    return price + discount\n\nprint(calculate_discount(100))",
      "language": "python",
      "output": "110.0",
      "bullets": [
        "The intention is to subtract a 10% discount.",
        "The function adds the discount instead."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Correct the Discount Calculation",
      "body": "Subtract the discount amount from the original price.",
      "code": "def calculate_discount(price):\n    discount = price * 0.10\n    return price - discount\n\nprint(calculate_discount(100))",
      "language": "python",
      "output": "90.0"
    },
    {
      "kicker": "Debugging",
      "title": "How to Find Logic Errors",
      "body": "Finding logic problems requires checking what the program should do against what it actually does.",
      "bullets": [
        "Understand the expected result.",
        "Run the program with known test values.",
        "Compare actual output with expected output.",
        "Check calculations and conditions.",
        "Inspect variable values during execution.",
        "Test different situations and boundary values."
      ]
    },
    {
      "kicker": "Debugging Technique",
      "title": "Use print() for Debugging",
      "body": "Temporary print statements can show variable values and help locate incorrect logic.",
      "code": "price = 100\nquantity = 3\n\ntotal = price + quantity\n\nprint(\"Price:\", price)\nprint(\"Quantity:\", quantity)\nprint(\"Calculated total:\", total)",
      "language": "python",
      "output": "Price: 100\nQuantity: 3\nCalculated total: 103"
    },
    {
      "kicker": "Debugging Technique",
      "title": "Use a Debugger",
      "body": "A debugger allows developers to execute code step by step and inspect variable values.",
      "bullets": [
        "Set breakpoints.",
        "Run the program step by step.",
        "Inspect variables.",
        "Follow the program's execution flow.",
        "Find the point where the result becomes incorrect."
      ]
    },
    {
      "kicker": "Testing",
      "title": "Test Normal and Boundary Values",
      "body": "Testing different inputs helps reveal logic mistakes.",
      "bullets": [
        "Normal values: typical inputs such as 20 or 50.",
        "Boundary values: values around a limit, such as 17, 18, and 19.",
        "Zero values: test calculations with zero.",
        "Empty values: test empty lists or strings when relevant."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Calculate Employee Salary",
      "body": "A program should add a bonus to the basic salary, but the original formula is incorrect.",
      "code": "basic_salary = 30000\nbonus = 5000\n\ntotal_salary = basic_salary - bonus\nprint(\"Total salary:\", total_salary)",
      "language": "python",
      "output": "Total salary: 25000",
      "bullets": [
        "The program runs without an error.",
        "The intended result is 35000.",
        "The calculation uses subtraction instead of addition."
      ]
    },
    {
      "kicker": "Correction",
      "title": "Correct the Salary Calculation",
      "body": "Use addition to include the bonus.",
      "code": "basic_salary = 30000\nbonus = 5000\n\ntotal_salary = basic_salary + bonus\nprint(\"Total salary:\", total_salary)",
      "language": "python",
      "output": "Total salary: 35000"
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Find the Logic Error",
      "body": "A shop calculates the total price of an order. The program should multiply price by quantity.",
      "code": "price = 200\nquantity = 4\n\ntotal = price + quantity\nprint(\"Order total:\", total)",
      "language": "python",
      "output": "Expected output: Order total: 800",
      "bullets": [
        "Identify the incorrect operation.",
        "Correct the calculation.",
        "Run the program again."
      ]
    },
    {
      "kicker": "Solution",
      "title": "Correct Order Calculation",
      "body": "Use multiplication to calculate the total order price.",
      "code": "price = 200\nquantity = 4\n\ntotal = price * quantity\nprint(\"Order total:\", total)",
      "language": "python",
      "output": "Order total: 800"
    },
    {
      "kicker": "Review",
      "title": "Key Takeaways",
      "body": "Logic Errors produce incorrect results even when a program runs.",
      "bullets": [
        "Check mathematical operations and formulas.",
        "Review conditions and comparison operators.",
        "Check loop conditions and variable updates.",
        "Compare expected and actual output.",
        "Use print statements and debuggers.",
        "Test normal and boundary values."
      ]
    }
  ],
  "example": {
    "explanation": "The original program adds price and quantity instead of multiplying them. The corrected version calculates the order total properly.",
    "code": "price = 100\nquantity = 3\n\ntotal = price * quantity\nprint(\"Total:\", total)",
    "language": "python",
    "output": "Total: 300"
  },
  "commonMistakes": [
    "Assuming a program is correct just because it runs without crashing.",
    "Using the wrong mathematical operator.",
    "Writing incorrect comparison conditions.",
    "Using incorrect loop boundaries.",
    "Replacing an accumulated total instead of adding to it.",
    "Returning the wrong calculation from a function.",
    "Testing only one input value.",
    "Ignoring boundary values and expected results."
  ],
  "exercise": {
    "question": "A shop sells 4 products at 200 each. The program should calculate the total order price, but it produces the wrong result. Find and fix the Logic Error.",
    "hint": "Think about which mathematical operation calculates the price of multiple identical products.",
    "code": "price = 200\nquantity = 4\n\ntotal = price + quantity\nprint(\"Order total:\", total)"
  },
  "solution": {
    "explanation": "The program must multiply the unit price by the quantity instead of adding them.",
    "code": "price = 200\nquantity = 4\n\ntotal = price * quantity\nprint(\"Order total:\", total)",
    "output": "Order total: 800"
  },
  "quiz": [
    {
      "question": "What is a Logic Error?",
      "options": [
        "An error that always stops Python immediately",
        "A mistake that causes an incorrect result",
        "An error caused only by missing brackets",
        "An error caused by installing packages"
      ],
      "answer": 1
    },
    {
      "question": "What usually happens when a program has a Logic Error?",
      "options": [
        "It always refuses to start",
        "It runs but may produce the wrong output",
        "Python automatically fixes it",
        "The computer shuts down"
      ],
      "answer": 1
    },
    {
      "question": "Which operation calculates the total price of multiple identical products?",
      "options": [
        "Addition",
        "Subtraction",
        "Multiplication",
        "Division"
      ],
      "answer": 2
    },
    {
      "question": "A student passes with 50 marks or more. Which condition is correct?",
      "options": [
        "score > 50",
        "score < 50",
        "score >= 50",
        "score == 100"
      ],
      "answer": 2
    },
    {
      "question": "Which operator adds a value to an existing total?",
      "options": [
        "==",
        "+=",
        "!=",
        "<="
      ],
      "answer": 1
    },
    {
      "question": "Which technique helps inspect variable values during execution?",
      "options": [
        "print()",
        "pip install",
        "import",
        "comments only"
      ],
      "answer": 0
    },
    {
      "question": "Why should we test boundary values?",
      "options": [
        "To make the program longer",
        "To find mistakes around important limits",
        "To remove all variables",
        "To avoid writing functions"
      ],
      "answer": 1
    },
    {
      "question": "Which tool allows developers to execute code step by step?",
      "options": [
        "Debugger",
        "Package manager",
        "Text editor only",
        "Terminal theme"
      ],
      "answer": 0
    }
  ],
  "takeaways": [
    "Logic Errors cause incorrect program results.",
    "A program with a Logic Error may run without crashing.",
    "Incorrect formulas, conditions, and loop logic are common causes.",
    "Compare expected output with actual output.",
    "Use print statements, debuggers, and tests to find problems.",
    "Test different inputs, including boundary values."
  ],
  "teacherNotes": "Show students that a program can run without errors and still be wrong. Ask them to predict the output before running each example. Focus on expected versus actual results and simple debugging techniques.",
  "teachingTime": "35-45 minutes"
};
