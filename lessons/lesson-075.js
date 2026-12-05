
window.lessonData = window.lessonData || {};
window.lessonData[75] = {
  "id": 75,
  "title": "Writing Files",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to create files, write text, overwrite existing content, and append new information using Python.",
  "definition": "Writing files means saving information from a Python program into a file on the computer.",
  "whyItMatters": "File writing allows programs to save user information, reports, student records, application data, and other results for future use.",
  "objectives": [
    "Understand how Python writes information into files.",
    "Use open() with write mode.",
    "Create a new file and write text into it.",
    "Understand the difference between write mode and append mode.",
    "Use write() and writelines().",
    "Write multiple lines and use newline characters.",
    "Use with open() and UTF-8 encoding safely."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Writing Files?",
      "body": "Writing files means saving information from a Python program into a file.",
      "bullets": [
        "A program can save text and results.",
        "Saved information remains available after the program closes.",
        "Python can create new files or modify existing files."
      ]
    },
    {
      "kicker": "02 · Why Files?",
      "title": "Why Do Programs Write Files?",
      "body": "Many applications need to save information for later use.",
      "bullets": [
        "Save student names and marks.",
        "Generate reports.",
        "Save application settings.",
        "Store user information.",
        "Create logs and text documents."
      ]
    },
    {
      "kicker": "03 · File Modes",
      "title": "Understanding File Modes",
      "body": "The mode tells Python what operation to perform when opening a file.",
      "bullets": [
        "r — read an existing file.",
        "w — write and replace existing content, or create a new file.",
        "a — append new content at the end, or create a new file.",
        "x — create a new file and fail if it already exists."
      ]
    },
    {
      "kicker": "04 · Write Mode",
      "title": "Understanding the w Mode",
      "body": "The w mode opens a file for writing. If the file already exists, its previous content is removed.",
      "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Hello, Python!\")",
      "language": "python",
      "bullets": [
        "Creates the file if it does not exist.",
        "Replaces existing content if the file already exists.",
        "Use carefully when you need to preserve old information."
      ]
    },
    {
      "kicker": "05 · First File",
      "title": "Create Your First File",
      "body": "Use open() with w mode to create a text file and save information inside it.",
      "code": "with open(\"message.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Welcome to Python!\")",
      "language": "python",
      "bullets": [
        "message.txt is the file name.",
        "w means write mode.",
        "write() saves the text.",
        "The file is created in the current working directory if it does not exist."
      ]
    },
    {
      "kicker": "06 · Verify",
      "title": "Read the Saved File",
      "body": "After writing information, open the file in read mode to check its content.",
      "code": "with open(\"message.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Welcome to Python!\")\n\nwith open(\"message.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
      "language": "python",
      "output": "Welcome to Python!"
    },
    {
      "kicker": "07 · Write Method",
      "title": "Understanding write()",
      "body": "The write() method writes a string into a file and returns the number of characters written.",
      "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    result = file.write(\"Learn Python\")\n    print(result)",
      "language": "python",
      "output": "12",
      "bullets": [
        "write() accepts a string.",
        "It does not automatically add a new line.",
        "It returns the number of characters written."
      ]
    },
    {
      "kicker": "08 · Multiple Lines",
      "title": "Writing Multiple Lines",
      "body": "Use the newline character \\n to move text to the next line.",
      "code": "with open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Ali\\n\")\n    file.write(\"Sara\\n\")\n    file.write(\"Ahmad\\n\")",
      "language": "python",
      "output": "students.txt contains:\nAli\nSara\nAhmad"
    },
    {
      "kicker": "09 · Newline",
      "title": "Understanding \\n",
      "body": "The \\n escape sequence represents a line break in a text string.",
      "code": "text = \"First line\\nSecond line\\nThird line\"\n\nwith open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(text)",
      "language": "python",
      "output": "First line\nSecond line\nThird line",
      "bullets": [
        "Each \\n creates a new line.",
        "Without \\n, text continues on the same line.",
        "Use it when saving multiple lines."
      ]
    },
    {
      "kicker": "10 · Append Mode",
      "title": "Understanding the a Mode",
      "body": "The a mode adds new content at the end of a file without replacing its existing content.",
      "code": "with open(\"notes.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"\\nAnother lesson\")",
      "language": "python",
      "bullets": [
        "Existing content is preserved.",
        "New content is added at the end.",
        "The file is created if it does not exist."
      ]
    },
    {
      "kicker": "11 · Compare Modes",
      "title": "Write Mode vs Append Mode",
      "body": "Both modes write information, but they behave differently when a file already contains data.",
      "bullets": [
        "w — replaces the existing content.",
        "a — keeps existing content and adds new content at the end.",
        "Choose the mode based on whether old information must be preserved."
      ]
    },
    {
      "kicker": "12 · Practical Example",
      "title": "Append a Student Name",
      "body": "Use append mode when adding a new student to an existing list.",
      "code": "with open(\"students.txt\", \"a\", encoding=\"utf-8\") as file:\n    file.write(\"Maryam\\n\")",
      "language": "python",
      "output": "If the file previously contained:\nAli\nSara\n\nIt now contains:\nAli\nSara\nMaryam"
    },
    {
      "kicker": "13 · Create Safely",
      "title": "Understanding the x Mode",
      "body": "The x mode creates a new file but raises FileExistsError if the file already exists.",
      "code": "with open(\"new_file.txt\", \"x\", encoding=\"utf-8\") as file:\n    file.write(\"This is a new file.\")",
      "language": "python",
      "bullets": [
        "Creates a new file.",
        "Does not overwrite an existing file.",
        "Useful when an existing file must not be replaced accidentally."
      ]
    },
    {
      "kicker": "14 · Write Several Lines",
      "title": "Using writelines()",
      "body": "writelines() writes multiple strings from an iterable into a file.",
      "code": "lines = [\"Ali\\n\", \"Sara\\n\", \"Ahmad\\n\"]\n\nwith open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.writelines(lines)",
      "language": "python",
      "output": "students.txt contains:\nAli\nSara\nAhmad",
      "bullets": [
        "It accepts an iterable of strings.",
        "It does not automatically add newline characters.",
        "Include \\n in each string when separate lines are needed."
      ]
    },
    {
      "kicker": "15 · Important Difference",
      "title": "write() vs writelines()",
      "body": "Both methods write text, but they accept different kinds of input.",
      "bullets": [
        "write() writes one string.",
        "writelines() writes multiple strings from an iterable.",
        "Neither method automatically adds line breaks."
      ]
    },
    {
      "kicker": "16 · File Encoding",
      "title": "Use UTF-8 Encoding",
      "body": "UTF-8 is a good choice when saving text in different languages.",
      "code": "with open(\"message.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"سلام، Python!\")",
      "language": "python",
      "bullets": [
        "Supports English and many other languages.",
        "Useful for Dari and Pashto text.",
        "Use the same suitable encoding when reading the file."
      ]
    },
    {
      "kicker": "17 · File Paths",
      "title": "Where Is the File Saved?",
      "body": "When you use a relative file name, Python writes the file relative to the current working directory.",
      "code": "with open(\"reports/result.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Monthly report\")",
      "language": "python",
      "bullets": [
        "result.txt is inside the reports folder.",
        "The reports folder must already exist.",
        "open() does not automatically create missing parent folders."
      ]
    },
    {
      "kicker": "18 · Parent Folders",
      "title": "Create a Folder Before Writing",
      "body": "Use os.makedirs() to create a directory when it does not already exist.",
      "code": "import os\n\nos.makedirs(\"reports\", exist_ok=True)\n\nwith open(\"reports/result.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Monthly report\")",
      "language": "python",
      "bullets": [
        "os.makedirs() creates the directory.",
        "exist_ok=True avoids an error if the folder already exists.",
        "The file can then be created inside that folder."
      ]
    },
    {
      "kicker": "19 · Error Handling",
      "title": "Handle File Writing Errors",
      "body": "Writing can fail because of permissions, invalid paths, or other operating-system problems.",
      "code": "try:\n    with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n        file.write(\"Hello!\")\nexcept OSError as error:\n    print(\"File error:\", error)",
      "language": "python",
      "bullets": [
        "OSError covers many operating-system file errors.",
        "Use specific exceptions when you need to handle a particular problem.",
        "Do not hide errors without understanding them."
      ]
    },
    {
      "kicker": "20 · Practical Example",
      "title": "Save User Information",
      "body": "A program can collect information and save it into a text file.",
      "code": "name = input(\"Enter your name: \")\n\nwith open(\"user.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(name)\n\nprint(\"Information saved successfully!\")",
      "language": "python",
      "output": "Enter your name: Ali\nInformation saved successfully!"
    },
    {
      "kicker": "21 · Practical Example",
      "title": "Create a Simple Report",
      "body": "Combine variables and strings to generate a report and save it into a file.",
      "code": "student = \"Ali\"\nscore = 85\n\nreport = f\"Student: {student}\\nScore: {score}\"\n\nwith open(\"report.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(report)\n\nprint(\"Report created!\")",
      "language": "python",
      "output": "Report created!",
      "bullets": [
        "An f-string combines text and variable values.",
        "The report variable stores the final text.",
        "write() saves the report."
      ]
    },
    {
      "kicker": "22 · Practical Example",
      "title": "Create a Simple Activity Log",
      "body": "Append mode can store new activity records without deleting older records.",
      "code": "activity = \"User logged in\"\n\nwith open(\"activity.log\", \"a\", encoding=\"utf-8\") as file:\n    file.write(activity + \"\\n\")\n\nprint(\"Activity saved\")",
      "language": "python",
      "output": "Activity saved",
      "bullets": [
        "Each activity is saved as a new line.",
        "Previous log entries remain available.",
        "This is a simple example of file-based logging."
      ]
    },
    {
      "kicker": "23 · Common Mistake",
      "title": "Accidentally Overwriting a File",
      "body": "Opening an existing file with w mode removes its previous content.",
      "code": "with open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Maryam\\n\")",
      "language": "python",
      "bullets": [
        "Old student records will be replaced.",
        "Use a mode that preserves existing content when needed.",
        "Use a as the append mode."
      ]
    },
    {
      "kicker": "24 · Common Mistake",
      "title": "Forgetting the Newline",
      "body": "write() does not automatically move to the next line.",
      "code": "with open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Ali\")\n    file.write(\"Sara\")",
      "language": "python",
      "output": "AliSara",
      "bullets": [
        "Both strings are written next to each other.",
        "Add \\n when you need separate lines."
      ]
    },
    {
      "kicker": "25 · Common Mistake",
      "title": "Writing Non-String Values",
      "body": "The text write() method expects a string, not an integer or a floating-point number.",
      "code": "age = 20\n\nwith open(\"user.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(str(age))",
      "language": "python",
      "bullets": [
        "Convert numbers to strings using str().",
        "Use f-strings when combining values with text.",
        "For structured data, consider JSON or CSV in later lessons."
      ]
    },
    {
      "kicker": "26 · Common Mistake",
      "title": "Using a Missing Folder",
      "body": "Python can create a file, but open() does not create missing parent directories.",
      "bullets": [
        "Check that the destination folder exists.",
        "Use os.makedirs() when a folder needs to be created.",
        "Check the spelling of every folder in the path."
      ]
    },
    {
      "kicker": "27 · Best Practice",
      "title": "Use with open()",
      "body": "The with statement automatically manages the file and closes it when the block exits.",
      "code": "with open(\"notes.txt\", \"w\", encoding=\"utf-8\") as file:\n    file.write(\"Python file handling\")",
      "language": "python",
      "bullets": [
        "Prefer with over manually managing file closure.",
        "Keep file operations inside the with block.",
        "Use meaningful file and variable names."
      ]
    },
    {
      "kicker": "28 · Best Practice",
      "title": "Choose the Correct Mode",
      "body": "Think about what should happen to the existing information before opening a file.",
      "bullets": [
        "Use w when replacing content is intended.",
        "Use a when adding new content is intended.",
        "Use x when creating a new file without overwriting an existing one.",
        "Use r when retrieving existing content."
      ]
    },
    {
      "kicker": "29 · Practice",
      "title": "Exercise: Save Student Names",
      "body": "Create a Python program that saves three student names into students.txt.",
      "bullets": [
        "Use write mode.",
        "Save each name on a separate line.",
        "Use UTF-8 encoding.",
        "Open the file afterward to verify the result."
      ]
    },
    {
      "kicker": "30 · Challenge",
      "title": "Exercise: Add New Records",
      "body": "Create a program that adds a new student name to the end of students.txt without deleting previous names.",
      "bullets": [
        "Use append mode.",
        "Read the name using input().",
        "Add a newline after the name.",
        "Display a success message."
      ]
    },
    {
      "kicker": "31 · Quiz",
      "title": "Check Your Understanding",
      "body": "Which mode replaces the existing file content?",
      "bullets": [
        "A. r",
        "B. a",
        "C. w",
        "D. x"
      ]
    },
    {
      "kicker": "32 · Quiz",
      "title": "Append Mode",
      "body": "What does append mode do?",
      "bullets": [
        "A. Deletes the file",
        "B. Adds new content at the end",
        "C. Reads the file",
        "D. Renames the file"
      ]
    },
    {
      "kicker": "33 · Quiz",
      "title": "Writing Methods",
      "body": "Which method writes multiple strings from a list into a file?",
      "bullets": [
        "A. read()",
        "B. readline()",
        "C. writelines()",
        "D. seek()"
      ]
    },
    {
      "kicker": "34 · Quiz",
      "title": "New Lines",
      "body": "Which character sequence creates a new line in a string?",
      "bullets": [
        "A. \\t",
        "B. \\n",
        "C. \\r",
        "D. \\\\"
      ]
    },
    {
      "kicker": "35 · Quiz",
      "title": "Safe File Creation",
      "body": "Which mode creates a new file and raises an error if it already exists?",
      "bullets": [
        "A. r",
        "B. w",
        "C. a",
        "D. x"
      ]
    },
    {
      "kicker": "36 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Use open() to open a file.",
        "Use w to write or replace content.",
        "Use a to append content.",
        "Use x to create a new file without overwriting.",
        "Use write() for a string and writelines() for multiple strings.",
        "Use \\n to create line breaks.",
        "Use with open() and UTF-8 encoding."
      ]
    },
    {
      "kicker": "37 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to work with structured data using Python.",
      "bullets": [
        "Understand structured data formats.",
        "Learn how programs store and retrieve organized information.",
        "Connect file handling to real-world applications."
      ]
    }
  ],
  "example": {
    "explanation": "This example creates students.txt or replaces its existing content, writes three student names on separate lines, and then reads the saved content to verify it.",
    "code": "students = [\"Ali\", \"Sara\", \"Ahmad\"]\n\nwith open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    for student in students:\n        file.write(student + \"\\n\")\n\nwith open(\"students.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
    "language": "python",
    "output": "Ali\nSara\nAhmad"
  },
  "commonMistakes": [
    "Using w mode when existing information must be preserved.",
    "Forgetting that write() does not automatically add a newline.",
    "Trying to write an integer directly without converting it to a string.",
    "Assuming open() creates missing parent folders.",
    "Using an incorrect file path.",
    "Forgetting to use with open() for safe file management.",
    "Using writelines() without adding newline characters when separate lines are required.",
    "Ignoring file permission and operating-system errors."
  ],
  "exercise": {
    "question": "Create a program that asks the user for three student names and saves them into students.txt, with each name on a separate line. Then open the file again and display all saved names.",
    "hint": "Use input(), a loop, with open() in w mode, write(), and finally open the file in r mode to verify the saved information."
  },
  "solution": {
    "explanation": "The program collects three names, writes each name with a newline character, then opens the same file in read mode and displays the saved records.",
    "code": "with open(\"students.txt\", \"w\", encoding=\"utf-8\") as file:\n    for number in range(1, 4):\n        name = input(f\"Enter student {number}: \")\n        file.write(name + \"\\n\")\n\nprint(\"\\nSaved student names:\")\n\nwith open(\"students.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
    "output": "Enter student 1: Ali\nEnter student 2: Sara\nEnter student 3: Ahmad\n\nSaved student names:\nAli\nSara\nAhmad"
  },
  "quiz": [
    {
      "question": "Which file mode replaces existing content?",
      "options": [
        "r",
        "a",
        "w",
        "x"
      ],
      "answer": 2,
      "explanation": "The w mode creates a file or replaces its existing content."
    },
    {
      "question": "Which mode adds new content at the end of a file?",
      "options": [
        "r",
        "a",
        "w",
        "x"
      ],
      "answer": 1,
      "explanation": "The a mode preserves existing content and appends new content."
    },
    {
      "question": "What does write() expect when writing text?",
      "options": [
        "An integer",
        "A string",
        "A dictionary",
        "A Boolean"
      ],
      "answer": 1,
      "explanation": "The text file write() method expects a string."
    },
    {
      "question": "Does write() automatically add a new line?",
      "options": [
        "Yes, always",
        "Only in append mode",
        "No",
        "Only for numbers"
      ],
      "answer": 2,
      "explanation": "Use the newline character \\n when a line break is required."
    },
    {
      "question": "Which method writes multiple strings from an iterable?",
      "options": [
        "read()",
        "readline()",
        "writelines()",
        "seek()"
      ],
      "answer": 2,
      "explanation": "writelines() writes each string from the supplied iterable without automatically inserting line breaks."
    },
    {
      "question": "Which mode prevents overwriting an existing file during creation?",
      "options": [
        "w",
        "a",
        "r",
        "x"
      ],
      "answer": 3,
      "explanation": "The x mode creates a new file and raises FileExistsError if the file already exists."
    }
  ],
  "takeaways": [
    "Writing files saves program information for future use.",
    "Use w to create or replace file content.",
    "Use a to preserve existing content and add new information.",
    "Use x to create a file only when it does not already exist.",
    "write() writes a string, while writelines() writes multiple strings.",
    "Use \\n when separate lines are needed.",
    "Use with open() and encoding=\"utf-8\" for safer text file handling."
  ],
  "teacherNotes": "Demonstrate the lesson using a real students.txt file. First write content with w mode, run the program again to show that old content is replaced, then use a mode to demonstrate appending. Ask students to inspect the file in VS Code or File Explorer after each operation. Emphasize that write() does not automatically add new lines.",
  "teachingTime": "45-60 minutes"
};
