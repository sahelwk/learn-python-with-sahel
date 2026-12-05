
window.lessonData = window.lessonData || {};
window.lessonData[76] = {
  "id": 76,
  "title": "Appending Files",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to add new information to existing files without deleting previously saved content.",
  "definition": "Appending files means adding new information to the end of an existing file while preserving its previous content.",
  "whyItMatters": "Appending allows applications to keep records over time, such as student registrations, transactions, activity logs, and daily reports.",
  "objectives": [
    "Understand the purpose of appending files.",
    "Use append mode (a) with open().",
    "Add new text without replacing existing content.",
    "Understand how append mode behaves when a file does not exist.",
    "Use newline characters when adding separate records.",
    "Append multiple records using loops.",
    "Handle common file errors and avoid duplicate or unwanted records."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Appending Files?",
      "body": "Appending means adding new information to the end of a file without removing its existing content.",
      "bullets": [
        "Old information remains in the file.",
        "New information is added after existing content.",
        "It is useful when records must be collected over time."
      ]
    },
    {
      "kicker": "02 · Real-World Use",
      "title": "Where Is Appending Used?",
      "body": "Many applications continuously add new records to existing files.",
      "bullets": [
        "Add newly registered students.",
        "Save new sales transactions.",
        "Record user activities.",
        "Add new application log entries.",
        "Store daily attendance records."
      ]
    },
    {
      "kicker": "03 · File Modes",
      "title": "Remember the File Modes",
      "body": "The file mode determines what happens when Python opens a file.",
      "bullets": [
        "r — read existing content.",
        "w — write and replace existing content.",
        "a — append new content at the end.",
        "x — create a new file only if it does not exist."
      ]
    },
    {
      "kicker": "04 · Append Mode",
      "title": "Understanding the a Mode",
      "body": "The a mode opens a file for appending. New content is written at the end of the file.",
      "code": "with open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"New information\")",
      "language": "python",
      "bullets": [
        "Existing content is preserved.",
        "New content is added at the end.",
        "If the file does not exist, Python creates it."
      ]
    },
    {
      "kicker": "05 · First Example",
      "title": "Append Text to a File",
      "body": "Suppose notes.txt already contains Welcome to Python. Add another sentence without deleting the first one.",
      "code": "with open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Learning file handling.\")",
      "language": "python",
      "output": "Before:\nWelcome to Python.\n\nAfter:\nWelcome to Python.Learning file handling."
    },
    {
      "kicker": "06 · New Lines",
      "title": "Append on a New Line",
      "body": "Use \\n before the new text when you want it to start on a separate line.",
      "code": "with open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"\\nLearning file handling.\")",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling."
    },
    {
      "kicker": "07 · Important",
      "title": "Does Append Mode Start on a New Line?",
      "body": "No. Append mode starts writing at the end of the file, but it does not automatically add a line break.",
      "bullets": [
        "If the old content ends with a newline, the new text starts on the next line.",
        "If it does not end with a newline, new text may appear on the same line.",
        "Add \\n when a separate line is required."
      ]
    },
    {
      "kicker": "08 · Compare",
      "title": "Write Mode vs Append Mode",
      "body": "Understand the difference before choosing a file mode.",
      "code": "# Write mode\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"New content\")\n\n# Append mode\nwith open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"\\nAdditional content\")",
      "language": "python",
      "bullets": [
        "w replaces the previous content.",
        "a preserves the previous content.",
        "Use a when old records must remain available."
      ]
    },
    {
      "kicker": "09 · File Creation",
      "title": "What If the File Does Not Exist?",
      "body": "Append mode creates the file automatically when the specified file does not exist.",
      "code": "with open(\"new_notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"My first record\\n\")",
      "language": "python",
      "bullets": [
        "No separate file creation command is required.",
        "The file is created in the current working directory.",
        "The parent folder must already exist."
      ]
    },
    {
      "kicker": "10 · Multiple Records",
      "title": "Append Several Lines",
      "body": "You can call write() multiple times to add several records.",
      "code": "with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Ali\\n\")\n    file.write(\"Sara\\n\")\n    file.write(\"Ahmad\\n\")",
      "language": "python",
      "output": "New records:\nAli\nSara\nAhmad"
    },
    {
      "kicker": "11 · Using Lists",
      "title": "Append Items from a List",
      "body": "Use a loop to append every item from a list.",
      "code": "students = [\"Maryam\", \"Omar\", \"Zahra\"]\n\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    for student in students:\n        file.write(student + \"\\n\")",
      "language": "python",
      "bullets": [
        "The loop visits each student name.",
        "Each name is written on a separate line.",
        "Existing records are preserved."
      ]
    },
    {
      "kicker": "12 · Using writelines()",
      "title": "Append Multiple Strings",
      "body": "writelines() can append several strings from a list or another iterable.",
      "code": "new_students = [\"Maryam\\n\", \"Omar\\n\", \"Zahra\\n\"]\n\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.writelines(new_students)",
      "language": "python",
      "bullets": [
        "writelines() writes multiple strings.",
        "It does not automatically add newline characters.",
        "Include \\n in each string when separate lines are needed."
      ]
    },
    {
      "kicker": "13 · User Input",
      "title": "Append Information from input()",
      "body": "A program can ask the user for new information and save it at the end of a file.",
      "code": "name = input(\"Enter student name: \")\n\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(name + \"\\n\")\n\nprint(\"Student added successfully!\")",
      "language": "python",
      "output": "Enter student name: Ahmad\nStudent added successfully!"
    },
    {
      "kicker": "14 · Practical Example",
      "title": "Build a Student Registration List",
      "body": "Each time the program runs, it can add a new student to the existing file.",
      "code": "name = input(\"Student name: \")\n\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(name + \"\\n\")\n\nprint(\"Registration saved\")",
      "language": "python",
      "output": "Student name: Sara\nRegistration saved",
      "bullets": [
        "Run the program several times.",
        "Enter a different name each time.",
        "Open students.txt to see all saved names."
      ]
    },
    {
      "kicker": "15 · Practical Example",
      "title": "Save Daily Activity Logs",
      "body": "Append mode is useful when an application needs to preserve previous activity records.",
      "code": "activity = input(\"Enter activity: \")\n\nwith open(\"activity.log\", \"a\", encoding=\"utf-8\") as file:\n    file.write(activity + \"\\n\")\n\nprint(\"Activity recorded\")",
      "language": "python",
      "output": "Enter activity: User logged in\nActivity recorded"
    },
    {
      "kicker": "16 · Practical Example",
      "title": "Append Sales Records",
      "body": "A simple program can append new sales information to a text file.",
      "code": "product = input(\"Product name: \")\nquantity = int(input(\"Quantity: \"))\n\nwith open(\"sales.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(f\"{product}, {quantity}\\n\")\n\nprint(\"Sale saved\")",
      "language": "python",
      "output": "Product name: Keyboard\nQuantity: 3\nSale saved",
      "bullets": [
        "The product and quantity are combined into one string.",
        "Each sale is stored on a separate line.",
        "This is a simple text-based example, not a complete accounting system."
      ]
    },
    {
      "kicker": "17 · Encoding",
      "title": "Append Dari and Pashto Text",
      "body": "Use UTF-8 encoding to save text in different languages.",
      "code": "with open(\"messages.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"سلام، ښه راغلاست!\\n\")\n    file.write(\"سلام، خوش آمدید!\\n\")",
      "language": "python",
      "bullets": [
        "UTF-8 supports many writing systems.",
        "It is suitable for Dari and Pashto text.",
        "Use a compatible encoding when reading the same file."
      ]
    },
    {
      "kicker": "18 · File Paths",
      "title": "Append to a File in a Folder",
      "body": "You can append to a file using a relative or absolute path.",
      "code": "with open(\"data/students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"New student\\n\")",
      "language": "python",
      "bullets": [
        "The data folder must already exist.",
        "The file is created if it does not exist.",
        "A missing parent folder causes a file error."
      ]
    },
    {
      "kicker": "19 · Safe File Handling",
      "title": "Use with open()",
      "body": "The with statement automatically closes the file when the block finishes.",
      "code": "with open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Another note\\n\")",
      "language": "python",
      "bullets": [
        "No manual close() is required.",
        "The file is properly managed when the block exits.",
        "Prefer this pattern in normal file operations."
      ]
    },
    {
      "kicker": "20 · Error Handling",
      "title": "Handle File Errors",
      "body": "Appending can fail because of permission problems, missing folders, or other operating-system errors.",
      "code": "try:\n    with open(\"data/notes.txt\", \"a\", encoding=\"utf-8\") as file:\n        file.write(\"New note\\n\")\nexcept OSError as error:\n    print(\"Could not save the file:\", error)",
      "language": "python",
      "bullets": [
        "OSError covers many file-system errors.",
        "Check the folder path and permissions.",
        "Display a useful message instead of silently ignoring the problem."
      ]
    },
    {
      "kicker": "21 · Common Mistake",
      "title": "Using w Instead of a",
      "body": "Using w mode by mistake can delete all previously saved records.",
      "code": "# This replaces existing content\nwith open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"New student\\n\")\n\n# This preserves old content\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"New student\\n\")",
      "language": "python",
      "bullets": [
        "Check the mode before opening the file.",
        "Use a when adding records.",
        "Test with sample data before using important files."
      ]
    },
    {
      "kicker": "22 · Common Mistake",
      "title": "Forgetting the Newline",
      "body": "Without a newline, appended records may appear beside the previous record.",
      "code": "with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Ahmad\")",
      "language": "python",
      "output": "Previous content:\nAli\nSara\n\nPossible result:\nAli\nSaraAhmad",
      "bullets": [
        "Use name + \"\\n\" when writing a new line.",
        "Remember that the previous file may not end with a newline."
      ]
    },
    {
      "kicker": "23 · Common Mistake",
      "title": "Appending Duplicate Records",
      "body": "Running an append operation repeatedly adds the same information repeatedly unless the program checks for duplicates.",
      "code": "with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Ali\\n\")",
      "language": "python",
      "bullets": [
        "Every execution adds another Ali record.",
        "Append mode does not check whether a record already exists.",
        "Add validation when duplicate records are not allowed."
      ]
    },
    {
      "kicker": "24 · Validation",
      "title": "Avoid Empty Records",
      "body": "Validate user input before saving it.",
      "code": "name = input(\"Enter student name: \").strip()\n\nif name:\n    with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n        file.write(name + \"\\n\")\n    print(\"Student saved\")\nelse:\n    print(\"Name cannot be empty\")",
      "language": "python",
      "output": "Enter student name: Ali\nStudent saved",
      "bullets": [
        "strip() removes surrounding whitespace.",
        "An empty string is treated as False.",
        "Only valid input is saved."
      ]
    },
    {
      "kicker": "25 · Important Detail",
      "title": "Append Position",
      "body": "Append mode writes new content at the end of the file, even if you move the file position using seek().",
      "code": "with open(\"notes.txt\", \"a+\", encoding=\"utf-8\") as file:\n    file.seek(0)\n    print(\"Existing:\", file.read())\n    file.write(\"\\nNew information\")",
      "language": "python",
      "bullets": [
        "a+ allows both reading and appending.",
        "seek(0) moves the reading position to the beginning.",
        "Writing in append mode still adds content at the end."
      ]
    },
    {
      "kicker": "26 · File Modes",
      "title": "Understanding a and a+",
      "body": "Both modes append content, but a+ also allows reading.",
      "bullets": [
        "a — open for appending only.",
        "a+ — open for reading and appending.",
        "In a+ mode, the initial reading position is at the end.",
        "Use seek(0) when you need to read from the beginning."
      ]
    },
    {
      "kicker": "27 · Performance",
      "title": "Appending Large Amounts of Data",
      "body": "For many records, collect or generate the records and write them efficiently.",
      "code": "students = [\"Ali\", \"Sara\", \"Ahmad\", \"Maryam\"]\n\nwith open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.writelines(student + \"\\n\" for student in students)",
      "language": "python",
      "bullets": [
        "A generator expression creates each line.",
        "writelines() writes the generated strings.",
        "For very large files or concurrent writers, consider more suitable data storage and synchronization."
      ]
    },
    {
      "kicker": "28 · Best Practices",
      "title": "Good Appending Practices",
      "body": "Use a predictable and safe approach when adding information to files.",
      "bullets": [
        "Use a mode to preserve existing content.",
        "Use with open() for automatic file closing.",
        "Specify encoding=\"utf-8\" for text files.",
        "Add newline characters where needed.",
        "Validate user input.",
        "Check for duplicate records when necessary.",
        "Handle file-system errors."
      ]
    },
    {
      "kicker": "29 · Practice",
      "title": "Exercise: Add Student Names",
      "body": "Write a program that asks the user for one student name and appends it to students.txt.",
      "bullets": [
        "Use input() to get the name.",
        "Use append mode.",
        "Write the name on a separate line.",
        "Display a success message."
      ]
    },
    {
      "kicker": "30 · Challenge",
      "title": "Exercise: Save Three Activities",
      "body": "Create a program that asks the user for three activities and appends all of them to activity.txt.",
      "bullets": [
        "Use a for loop.",
        "Ask for one activity in each iteration.",
        "Append each activity on a new line.",
        "Open the file in read mode and display the saved records."
      ]
    },
    {
      "kicker": "31 · Quiz",
      "title": "Check Your Understanding",
      "body": "Which mode adds new information to the end of a file?",
      "bullets": [
        "A. r",
        "B. w",
        "C. a",
        "D. x"
      ]
    },
    {
      "kicker": "32 · Quiz",
      "title": "Preserving Content",
      "body": "What happens to existing content when a file is opened in append mode?",
      "bullets": [
        "A. It is deleted.",
        "B. It is preserved.",
        "C. It is renamed.",
        "D. It is converted to a list."
      ]
    },
    {
      "kicker": "33 · Quiz",
      "title": "Missing Files",
      "body": "What happens when append mode opens a file that does not exist?",
      "bullets": [
        "A. Python always raises FileNotFoundError.",
        "B. Python creates the file.",
        "C. Python deletes the folder.",
        "D. Python stops permanently."
      ]
    },
    {
      "kicker": "34 · Quiz",
      "title": "New Lines",
      "body": "Does write() automatically add a new line when appending?",
      "bullets": [
        "A. Yes",
        "B. No",
        "C. Only for numbers",
        "D. Only for lists"
      ]
    },
    {
      "kicker": "35 · Quiz",
      "title": "Reading and Appending",
      "body": "Which mode allows both reading and appending?",
      "bullets": [
        "A. r",
        "B. w",
        "C. a",
        "D. a+"
      ]
    },
    {
      "kicker": "36 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Append mode is represented by a.",
        "Existing content is preserved.",
        "New content is added at the end.",
        "A missing file is created automatically.",
        "Use \\n to separate records.",
        "Use with open() and UTF-8 encoding.",
        "Validate input and handle file errors."
      ]
    },
    {
      "kicker": "37 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to work with paths and folders in Python.",
      "bullets": [
        "Understand file and directory paths.",
        "Create and inspect folders.",
        "Organize files inside projects."
      ]
    }
  ],
  "example": {
    "explanation": "This program asks for a student name, appends it to students.txt, and then reads the file to show all saved names. Existing student records remain unchanged.",
    "code": "name = input(\"Enter student name: \").strip()\n\nif name:\n    with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n        file.write(name + \"\\n\")\n\n    print(\"Student saved successfully!\")\n\n    with open(\"students.txt\", \"r\", encoding=\"utf-8\") as file:\n        print(\"\\nAll students:\")\n        print(file.read())\nelse:\n    print(\"Name cannot be empty\")",
    "language": "python",
    "output": "Enter student name: Ahmad\nStudent saved successfully!\n\nAll students:\nAli\nSara\nAhmad"
  },
  "commonMistakes": [
    "Using w instead of a and accidentally replacing old content.",
    "Assuming append mode automatically creates a new line.",
    "Forgetting that repeated executions can create duplicate records.",
    "Appending an empty string or invalid user input.",
    "Assuming append mode creates missing parent directories.",
    "Using an incorrect file path.",
    "Forgetting UTF-8 encoding when saving non-English text.",
    "Assuming seek() changes where writes happen in append mode."
  ],
  "exercise": {
    "question": "Create a program that asks the user for three activity descriptions and appends them to activity.txt, one activity per line. After saving, read the file and display all its contents.",
    "hint": "Use a for loop with range(3), input(), with open() in append mode, write(), and a second with open() in read mode."
  },
  "solution": {
    "explanation": "The program collects three activities and appends each one to activity.txt. It then opens the file in read mode and displays all records, including those saved during previous runs.",
    "code": "with open(\"activity.txt\", \"a\", encoding=\"utf-8\") as file:\n    for number in range(1, 4):\n        activity = input(f\"Enter activity {number}: \").strip()\n        if activity:\n            file.write(activity + \"\\n\")\n\nprint(\"\\nAll saved activities:\")\n\nwith open(\"activity.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
    "output": "Enter activity 1: Studied Python\nEnter activity 2: Completed homework\nEnter activity 3: Practiced coding\n\nAll saved activities:\nStudied Python\nCompleted homework\nPracticed coding"
  },
  "quiz": [
    {
      "question": "Which file mode is used to append information?",
      "options": [
        "r",
        "w",
        "a",
        "x"
      ],
      "answer": 2,
      "explanation": "The a mode opens a file for appending new content."
    },
    {
      "question": "Does append mode remove the previous content?",
      "options": [
        "Yes",
        "No",
        "Only when the file is large",
        "Only for text files"
      ],
      "answer": 1,
      "explanation": "Append mode preserves the existing content and adds new information at the end."
    },
    {
      "question": "What happens if the file does not exist when opened in a mode?",
      "options": [
        "The file is automatically created.",
        "The computer restarts.",
        "The folder is deleted.",
        "The file is automatically renamed."
      ],
      "answer": 0,
      "explanation": "Append mode creates the specified file if it does not already exist, provided its parent directory exists."
    },
    {
      "question": "Which character sequence creates a new line?",
      "options": [
        "\\t",
        "\\n",
        "\\r",
        "\\\\"
      ],
      "answer": 1,
      "explanation": "The \\n escape sequence represents a newline."
    },
    {
      "question": "Which mode allows reading and appending?",
      "options": [
        "r",
        "w",
        "a",
        "a+"
      ],
      "answer": 3,
      "explanation": "The a+ mode allows reading and appending. Its initial file position is at the end."
    },
    {
      "question": "What happens if you append the same record every time a program runs?",
      "options": [
        "The record is automatically removed.",
        "The record may be added repeatedly.",
        "The file becomes read-only.",
        "The program skips the record automatically."
      ],
      "answer": 1,
      "explanation": "Append mode does not automatically detect duplicates. The program must check for duplicates if that is required."
    }
  ],
  "takeaways": [
    "Appending adds new information without deleting existing content.",
    "Use a mode with open() to append.",
    "Append mode creates the file if it does not exist.",
    "Use \\n to place each record on a separate line.",
    "Use loops and writelines() to append multiple records.",
    "Validate input and consider duplicate records.",
    "Use with open() and UTF-8 encoding for safe text handling."
  ],
  "teacherNotes": "Demonstrate this lesson with students.txt. First create a file with two names. Run a program using append mode several times and show how the list grows. Then compare it with write mode to demonstrate why old content can disappear. Make students observe the actual file in VS Code or File Explorer. Emphasize that append mode does not automatically add a newline or prevent duplicate records.",
  "teachingTime": "40-50 minutes"
};
