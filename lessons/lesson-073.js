
window.lessonData = window.lessonData || {};
window.lessonData[73] = {
  "id": 73,
  "title": "Debugging Techniques",
  "category": "Errors and Debugging",
  "contentStatus": "authored",
  "introduction": "Learn practical techniques for finding, understanding, and fixing bugs in Python programs.",
  "definition": "Debugging is the process of identifying, investigating, and fixing problems in a program.",
  "whyItMatters": "Debugging helps developers find the real cause of problems, correct incorrect behavior, and build more reliable applications.",
  "objectives": [
    "Understand what debugging means.",
    "Identify and investigate different types of bugs.",
    "Use print statements to inspect program values.",
    "Use breakpoints and step-by-step execution.",
    "Use the VS Code debugger.",
    "Test code after fixing errors."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Is Debugging?",
      "body": "Debugging is the process of finding and fixing problems in a program.",
      "bullets": [
        "Find where the problem occurs.",
        "Understand why it happens.",
        "Correct the code.",
        "Run the program again to verify the solution."
      ]
    },
    {
      "kicker": "Basic Concepts",
      "title": "What Is a Bug?",
      "body": "A bug is a problem in a program that causes it to behave incorrectly or unexpectedly.",
      "bullets": [
        "A calculation produces the wrong result.",
        "A program crashes during execution.",
        "A button does not perform its expected action.",
        "A program works for some inputs but fails for others."
      ]
    },
    {
      "kicker": "Why It Matters",
      "title": "Why Is Debugging Important?",
      "body": "Writing code is only part of software development. Developers must also investigate and fix problems.",
      "bullets": [
        "Improve program correctness.",
        "Find problems faster.",
        "Prevent repeated mistakes.",
        "Improve code quality and reliability."
      ]
    },
    {
      "kicker": "Bug Types",
      "title": "Common Types of Bugs",
      "body": "Different problems require different debugging approaches.",
      "bullets": [
        "Syntax errors: Python cannot understand the code structure.",
        "Runtime errors: an exception occurs during execution.",
        "Logic errors: the program runs but produces an incorrect result."
      ]
    },
    {
      "kicker": "First Technique",
      "title": "Read the Error Message",
      "body": "When Python displays an exception, start by reading its message and traceback.",
      "code": "number = int(\"hello\")",
      "language": "python",
      "output": "ValueError: invalid literal for int() with base 10: 'hello'",
      "bullets": [
        "Identify the exception type.",
        "Read the error message.",
        "Find the file and line number.",
        "Inspect the code around that line."
      ]
    },
    {
      "kicker": "Second Technique",
      "title": "Use print() for Debugging",
      "body": "Print statements can help you inspect variable values while a program runs.",
      "code": "price = 100\nquantity = 3\n\nprint(\"Price:\", price)\nprint(\"Quantity:\", quantity)\n\ntotal = price + quantity\nprint(\"Total:\", total)",
      "language": "python",
      "output": "Price: 100\nQuantity: 3\nTotal: 103",
      "bullets": [
        "Display important variable values.",
        "Check whether values are correct.",
        "Find where the program starts producing unexpected results."
      ]
    },
    {
      "kicker": "Find the Logic Error",
      "title": "Correct the Calculation",
      "body": "The previous example contains a logic error. The total should be price multiplied by quantity, not added.",
      "code": "price = 100\nquantity = 3\n\ntotal = price * quantity\nprint(\"Total:\", total)",
      "language": "python",
      "output": "Total: 300",
      "bullets": [
        "Compare expected and actual results.",
        "Check the calculation.",
        "Correct the operator.",
        "Run the program again."
      ]
    },
    {
      "kicker": "Third Technique",
      "title": "Check Variable Values",
      "body": "Inspect variables at important points to understand how their values change.",
      "code": "total = 0\n\nfor number in [10, 20, 30]:\n    total += number\n    print(\"Current total:\", total)\n\nprint(\"Final total:\", total)",
      "language": "python",
      "output": "Current total: 10\nCurrent total: 30\nCurrent total: 60\nFinal total: 60"
    },
    {
      "kicker": "Fourth Technique",
      "title": "Use Comments to Isolate Code",
      "body": "Temporarily disabling a small section of code can help identify which part causes a problem.",
      "code": "price = 100\nquantity = 2\n\n# Temporarily disable this line while testing\n# discount = 20\n\ntotal = price * quantity\nprint(total)",
      "language": "python",
      "output": "200",
      "bullets": [
        "Use # to temporarily disable a line.",
        "Test a smaller part of the program.",
        "Do not permanently remove code without understanding its purpose."
      ]
    },
    {
      "kicker": "Fifth Technique",
      "title": "Use Breakpoints",
      "body": "A breakpoint pauses program execution at a selected line so you can inspect what is happening.",
      "bullets": [
        "Pause execution at an important line.",
        "Inspect variable values.",
        "Execute the next statements step by step.",
        "Find the point where behavior becomes incorrect."
      ]
    },
    {
      "kicker": "VS Code",
      "title": "Open the Run and Debug Panel",
      "body": "VS Code provides a built-in debugging interface for Python programs.",
      "bullets": [
        "Open your Python file.",
        "Select the Run and Debug option.",
        "Choose the Python debugger if prompted.",
        "Start debugging."
      ]
    },
    {
      "kicker": "VS Code",
      "title": "Set a Breakpoint in VS Code",
      "body": "Click beside a line number in the editor to set a breakpoint.",
      "bullets": [
        "Open the Python file.",
        "Click in the left margin beside the line number.",
        "A red breakpoint marker appears.",
        "Start the debugger to pause at that line."
      ]
    },
    {
      "kicker": "VS Code",
      "title": "Start Debugging",
      "body": "Start the debugger with the Run and Debug controls or press F5 when the Python debugging setup is available.",
      "bullets": [
        "The program runs until it reaches a breakpoint.",
        "Execution pauses at the selected line.",
        "You can inspect variables and continue execution.",
        "Use the debug toolbar to control execution."
      ]
    },
    {
      "kicker": "Debugger Controls",
      "title": "Step Over",
      "body": "Step Over executes the current line and moves to the next line without entering a function call.",
      "bullets": [
        "Useful when you want to move through the program line by line.",
        "A called function runs normally.",
        "The debugger does not enter that function's internal code."
      ]
    },
    {
      "kicker": "Debugger Controls",
      "title": "Step Into",
      "body": "Step Into moves into a function call so you can inspect the function's internal execution.",
      "code": "def calculate_total(price, quantity):\n    total = price * quantity\n    return total\n\nresult = calculate_total(100, 3)\nprint(result)",
      "language": "python",
      "bullets": [
        "Place a breakpoint on the function call.",
        "Use Step Into.",
        "The debugger enters calculate_total().",
        "Inspect the function's parameters and calculations."
      ]
    },
    {
      "kicker": "Debugger Controls",
      "title": "Step Out",
      "body": "Step Out finishes the current function and returns to the code that called it.",
      "bullets": [
        "Useful when you have finished inspecting a function.",
        "The remaining function code executes.",
        "The debugger returns to the caller."
      ]
    },
    {
      "kicker": "Debugger Controls",
      "title": "Continue Execution",
      "body": "Continue resumes the program until it reaches another breakpoint or finishes.",
      "bullets": [
        "Use Continue when you do not need to inspect every line.",
        "Execution resumes normally.",
        "The debugger pauses at the next active breakpoint."
      ]
    },
    {
      "kicker": "Variable Inspection",
      "title": "Watch Variables in VS Code",
      "body": "The debugger allows you to inspect variable values while execution is paused.",
      "bullets": [
        "Open the Variables section.",
        "Check local and global variables.",
        "Observe how values change.",
        "Use the Watch section to monitor selected expressions."
      ]
    },
    {
      "kicker": "Sixth Technique",
      "title": "Use Assertions",
      "body": "An assert statement checks whether a condition is true. If it is false, Python raises AssertionError.",
      "code": "age = 20\n\nassert age >= 0\nprint(\"Age is valid\")",
      "language": "python",
      "output": "Age is valid",
      "bullets": [
        "Useful for checking assumptions during development.",
        "A failed assertion raises AssertionError.",
        "Assertions are not a replacement for normal input validation."
      ]
    },
    {
      "kicker": "Seventh Technique",
      "title": "Test Different Inputs",
      "body": "A program should be tested with more than one input to find problems that appear only in certain situations.",
      "bullets": [
        "Normal input: an expected value.",
        "Boundary input: a value at a limit.",
        "Invalid input: a value in the wrong format.",
        "Empty input: no value provided."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Debugging a Discount Calculator",
      "body": "The program should calculate a discount correctly. Inspect the values and compare the expected result with the actual result.",
      "code": "price = 200\nquantity = 2\ndiscount = 20\n\nsubtotal = price * quantity\nfinal_total = subtotal - discount\n\nprint(\"Subtotal:\", subtotal)\nprint(\"Discount:\", discount)\nprint(\"Final total:\", final_total)",
      "language": "python",
      "output": "Subtotal: 400\nDiscount: 20\nFinal total: 380",
      "bullets": [
        "Check each variable.",
        "Verify the subtotal.",
        "Verify the discount calculation.",
        "Compare the final result with the expected result."
      ]
    },
    {
      "kicker": "Debugging Process",
      "title": "A Simple Debugging Workflow",
      "body": "Follow a consistent process whenever you discover a problem.",
      "bullets": [
        "Step 1: Reproduce the problem.",
        "Step 2: Read the error or observe the incorrect result.",
        "Step 3: Locate the relevant code.",
        "Step 4: Inspect variables and execution.",
        "Step 5: Identify the root cause.",
        "Step 6: Fix the problem and test again."
      ]
    },
    {
      "kicker": "Best Practices",
      "title": "Debugging Tips",
      "body": "Good debugging is systematic. Avoid making random changes.",
      "bullets": [
        "Understand the problem before changing code.",
        "Investigate one issue at a time.",
        "Use meaningful print messages.",
        "Remove temporary debugging prints when finished.",
        "Test the corrected code.",
        "Keep useful error messages and logs."
      ]
    },
    {
      "kicker": "Common Mistake",
      "title": "Changing Many Things at Once",
      "body": "Changing several parts of a program simultaneously makes it difficult to know which change fixed or caused the problem.",
      "bullets": [
        "Change one relevant thing at a time.",
        "Run the program after each meaningful correction.",
        "Keep track of what you changed."
      ]
    },
    {
      "kicker": "Common Mistake",
      "title": "Ignoring the Actual Error",
      "body": "Guessing the problem without reading the error message can waste time.",
      "bullets": [
        "Read the traceback.",
        "Identify the exception type.",
        "Check the reported line.",
        "Understand the message before making changes."
      ]
    },
    {
      "kicker": "Common Mistake",
      "title": "Forgetting to Test the Fix",
      "body": "A change is not complete until the program has been tested again.",
      "bullets": [
        "Run the program after fixing the bug.",
        "Test the input that originally caused the problem.",
        "Try other relevant inputs.",
        "Check that the correction did not introduce another problem."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Find the Logic Error",
      "body": "The following program should calculate the total price of products.",
      "code": "price = 50\nquantity = 4\n\ntotal = price + quantity\nprint(\"Total:\", total)",
      "language": "python",
      "bullets": [
        "Run the program.",
        "Identify the incorrect result.",
        "Use print statements to inspect the values.",
        "Correct the calculation.",
        "Verify the expected result."
      ]
    },
    {
      "kicker": "Challenge",
      "title": "Exercise: Debug a Function",
      "body": "The function should return the average of three numbers, but the result is incorrect.",
      "code": "def calculate_average(a, b, c):\n    total = a + b + c\n    average = total / 2\n    return average\n\nprint(calculate_average(10, 20, 30))",
      "language": "python",
      "output": "30.0",
      "bullets": [
        "Find the logic error.",
        "Use a breakpoint or print statement.",
        "Correct the calculation.",
        "Test with different numbers."
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Check Your Understanding",
      "body": "What is debugging?",
      "bullets": [
        "A. Installing Python",
        "B. Finding and fixing program problems",
        "C. Creating variables",
        "D. Writing comments only"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Print Debugging",
      "body": "Why do developers use print() while debugging?",
      "bullets": [
        "A. To install packages",
        "B. To inspect variable values",
        "C. To delete functions",
        "D. To stop Python permanently"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Breakpoints",
      "body": "What happens when execution reaches an active breakpoint?",
      "bullets": [
        "A. The program pauses",
        "B. Python is uninstalled",
        "C. All variables are deleted",
        "D. The program always restarts"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Step Into",
      "body": "What does Step Into do when execution reaches a function call?",
      "bullets": [
        "A. Deletes the function",
        "B. Enters the function to inspect its execution",
        "C. Skips the entire program",
        "D. Closes VS Code"
      ]
    },
    {
      "kicker": "Quiz",
      "title": "Assertions",
      "body": "What happens when an assert condition is false?",
      "bullets": [
        "A. Python raises AssertionError",
        "B. Python automatically fixes the code",
        "C. The function returns None",
        "D. The program installs a package"
      ]
    },
    {
      "kicker": "Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Debugging means finding and fixing program problems.",
        "Read error messages and tracebacks carefully.",
        "Use print statements to inspect values.",
        "Use breakpoints to pause execution.",
        "Use Step Over, Step Into, and Step Out to inspect program flow.",
        "Test normal, boundary, and invalid inputs.",
        "Always test your code after fixing a bug."
      ]
    },
    {
      "kicker": "Next Lesson",
      "title": "Errors and Debugging Completed",
      "body": "You have completed the main topics in the Errors and Debugging category.",
      "bullets": [
        "Syntax Errors",
        "Runtime Errors",
        "Logic Errors",
        "Exceptions",
        "try and except",
        "finally",
        "Tracebacks",
        "Debugging Techniques"
      ]
    }
  ],
  "example": {
    "explanation": "This example contains a logic error. The expected total is 200, but the program adds price and quantity. Debugging reveals that multiplication is required.",
    "code": "price = 50\nquantity = 4\n\nprint(\"Price:\", price)\nprint(\"Quantity:\", quantity)\n\ntotal = price * quantity\nprint(\"Correct total:\", total)",
    "language": "python",
    "output": "Price: 50\nQuantity: 4\nCorrect total: 200"
  },
  "commonMistakes": [
    "Changing code without first understanding the problem.",
    "Ignoring the traceback or error message.",
    "Using print statements without checking the actual values.",
    "Confusing Step Over with Step Into.",
    "Setting breakpoints on lines that are not executed.",
    "Changing many parts of the program at once.",
    "Forgetting to test the program after fixing a bug.",
    "Leaving temporary debugging code in the final program."
  ],
  "exercise": {
    "question": "Debug the following average calculator. It should calculate the average of three numbers, but the result is incorrect. Find the problem, use print statements or a breakpoint to investigate it, correct the code, and test it with different values.",
    "hint": "Check how many numbers are added and what number is used to divide the total.",
  },
  "solution": {
    "explanation": "The original function divides the sum of three numbers by 2 instead of 3. Correcting the divisor produces the expected average.",
    "code": "def calculate_average(a, b, c):\n    total = a + b + c\n    average = total / 3\n    return average\n\nprint(calculate_average(10, 20, 30))",
    "output": "20.0"
  },
  "quiz": [
    {
      "question": "What is debugging?",
      "options": [
        "Installing Python",
        "Finding and fixing problems in a program",
        "Creating a database",
        "Writing comments"
      ],
      "answer": 1,
      "explanation": "Debugging is the process of identifying, investigating, and fixing program problems."
    },
    {
      "question": "What is one purpose of print debugging?",
      "options": [
        "Inspecting variable values",
        "Installing Python packages",
        "Deleting errors automatically",
        "Creating a new project"
      ],
      "answer": 0,
      "explanation": "Print statements help developers see the values of variables during program execution."
    },
    {
      "question": "What does a breakpoint do?",
      "options": [
        "Deletes a line",
        "Pauses execution at a selected point",
        "Restarts the computer",
        "Changes the Python version"
      ],
      "answer": 1,
      "explanation": "A breakpoint pauses the program so the developer can inspect its state."
    },
    {
      "question": "Which debugger command enters a function call?",
      "options": [
        "Step Over",
        "Step Into",
        "Continue",
        "Stop"
      ],
      "answer": 1,
      "explanation": "Step Into moves execution into the called function so its internal code can be inspected."
    },
    {
      "question": "What happens when an assert condition is false?",
      "options": [
        "AssertionError is raised",
        "The condition becomes true",
        "The function is deleted",
        "Python installs a package"
      ],
      "answer": 0,
      "explanation": "A failed assert statement raises AssertionError."
    },
    {
      "question": "What should you do after fixing a bug?",
      "options": [
        "Delete the project",
        "Ignore the code",
        "Run and test the program again",
        "Uninstall Python"
      ],
      "answer": 2,
      "explanation": "Testing confirms whether the fix works and helps detect new problems."
    }
  ],
  "takeaways": [
    "Debugging is a systematic process of finding and fixing bugs.",
    "Read error messages and tracebacks before changing code.",
    "Use print statements to inspect variable values.",
    "Use breakpoints to pause program execution.",
    "Use Step Over, Step Into, and Step Out to investigate execution.",
    "Test different types of input.",
    "Always verify that the correction works."
  ],
  "teacherNotes": "Demonstrate debugging in VS Code using a small program with an intentional logic error. First inspect values with print statements, then set a breakpoint and demonstrate Step Over and Step Into. Keep the focus on practical debugging rather than advanced debugger configuration.",
  "teachingTime": "45-60 minutes"
};
