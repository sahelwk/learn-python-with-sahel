
window.lessonData = window.lessonData || {};
window.lessonData[74] = {
  "id": 74,
  "title": "Reading Files",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to open, read, and work with text files in Python.",
  "definition": "Reading files means opening an existing file and retrieving its stored content using Python.",
  "whyItMatters": "Files allow programs to access information saved on a computer, such as notes, reports, settings, and user data.",
  "objectives": [
    "Understand why programs read files.",
    "Open a text file using Python.",
    "Use read(), readline(), and readlines().",
    "Understand file modes and file paths.",
    "Use with to manage files safely.",
    "Handle missing files and common reading errors."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is File Reading?",
      "body": "File reading means retrieving information that has already been saved in a file.",
      "bullets": [
        "A file can contain text, numbers, or structured information.",
        "Python can open a file and read its content.",
        "The program can then display, search, or process that information."
      ]
    },
    {
      "kicker": "02 · Why Files?",
      "title": "Why Do Programs Read Files?",
      "body": "Files allow information to remain available after a program closes.",
      "bullets": [
        "Read student records.",
        "Load application settings.",
        "Read product information.",
        "Display saved reports.",
        "Process data stored in text files."
      ]
    },
    {
      "kicker": "03 · File Types",
      "title": "Common File Types",
      "body": "Python can work with many file formats. This lesson focuses on ordinary text files.",
      "bullets": [
        ".txt — plain text files.",
        ".csv — tabular data stored as text.",
        ".json — structured data.",
        ".log — application log files.",
        ".py — Python source code."
      ]
    },
    {
      "kicker": "04 · Preparation",
      "title": "Create a Text File",
      "body": "Before reading a file, create a file named notes.txt in your project folder.",
      "code": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file.",
      "language": "text",
      "bullets": [
        "Create a project folder.",
        "Create notes.txt inside it.",
        "Write the three lines shown above.",
        "Save the file before running Python."
      ]
    },
    {
      "kicker": "05 · Basic Syntax",
      "title": "Opening a File with open()",
      "body": "The open() function opens a file and returns a file object that we can use to read its contents.",
      "code": "file = open(\"notes.txt\", \"r\")",
      "language": "python",
      "bullets": [
        "open() is the built-in function.",
        "notes.txt is the file name.",
        "r means read mode.",
        "file stores the returned file object."
      ]
    },
    {
      "kicker": "06 · Read Mode",
      "title": "Understanding the r Mode",
      "body": "The r mode opens an existing file for reading.",
      "code": "file = open(\"notes.txt\", \"r\")\ncontent = file.read()\nprint(content)\nfile.close()",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file.",
      "bullets": [
        "r means read.",
        "The file must normally exist.",
        "Reading does not change the file's content.",
        "The file should be closed after use."
      ]
    },
    {
      "kicker": "07 · Read Method",
      "title": "Using read()",
      "body": "The read() method retrieves the file content as a string.",
      "code": "file = open(\"notes.txt\", \"r\")\ncontent = file.read()\nprint(content)\nfile.close()",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file."
    },
    {
      "kicker": "08 · Modern Approach",
      "title": "Using with open()",
      "body": "The with statement manages the file automatically and closes it when the block finishes.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    content = file.read()\n    print(content)",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file.",
      "bullets": [
        "with opens the file using a context manager.",
        "as file gives the file object a variable name.",
        "The file closes automatically when the block exits."
      ]
    },
    {
      "kicker": "09 · Best Practice",
      "title": "Why Use with Instead of close()?",
      "body": "Using with is usually safer and simpler than manually opening and closing files.",
      "bullets": [
        "The file closes automatically.",
        "Cleanup happens even if an exception occurs inside the block.",
        "You do not need to remember file.close().",
        "It makes file-handling code easier to maintain."
      ]
    },
    {
      "kicker": "10 · Reading Methods",
      "title": "Three Common Reading Methods",
      "body": "Python provides different methods depending on how much file content you want to read.",
      "bullets": [
        "read() — reads the whole file or a specified number of characters.",
        "readline() — reads one line.",
        "readlines() — reads all lines and returns a list of strings."
      ]
    },
    {
      "kicker": "11 · Read One Line",
      "title": "Using readline()",
      "body": "readline() reads one line from the current file position.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    first_line = file.readline()\n    print(first_line)",
      "language": "python",
      "output": "Welcome to Python.",
      "bullets": [
        "It reads one line at a time.",
        "The line usually includes its newline character.",
        "Calling it again reads the next line."
      ]
    },
    {
      "kicker": "12 · Read Multiple Lines",
      "title": "Calling readline() Again",
      "body": "Each call normally moves the file position forward to the next line.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    first = file.readline()\n    second = file.readline()\n\nprint(first, end=\"\")\nprint(second, end=\"\")",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful."
    },
    {
      "kicker": "13 · List of Lines",
      "title": "Using readlines()",
      "body": "readlines() reads the remaining lines and returns them as a list of strings.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    lines = file.readlines()\n\nprint(lines)",
      "language": "python",
      "output": "['Welcome to Python.\\n', 'Learning file handling is useful.\\n', 'This is my first text file.']",
      "bullets": [
        "Each list item represents one line.",
        "Newline characters may be included.",
        "Useful when you need the lines as a list."
      ]
    },
    {
      "kicker": "14 · Looping",
      "title": "Read a File Line by Line",
      "body": "You can loop directly over a file object to process its lines one at a time.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    for line in file:\n        print(line, end=\"\")",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file.",
      "bullets": [
        "Each loop iteration provides the next line.",
        "This approach avoids loading the entire file into a list.",
        "It is useful for large text files."
      ]
    },
    {
      "kicker": "15 · Character Count",
      "title": "Reading a Limited Number of Characters",
      "body": "You can pass a number to read() to retrieve only that many characters.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    content = file.read(7)\n    print(content)",
      "language": "python",
      "output": "Welcome",
      "bullets": [
        "read(7) reads up to seven characters.",
        "The next read begins from the current file position.",
        "If fewer characters remain, Python returns what is available."
      ]
    },
    {
      "kicker": "16 · File Position",
      "title": "Understanding the File Position",
      "body": "Reading a file moves its current position forward.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    print(file.read(7))\n    print(file.read(6))",
      "language": "python",
      "output": "Welcome\n to Py",
      "bullets": [
        "The first read starts at the beginning.",
        "The second read continues from the current position.",
        "It does not automatically start from the beginning again."
      ]
    },
    {
      "kicker": "17 · Reset Position",
      "title": "Using seek()",
      "body": "seek() moves the file position to a specified location.",
      "code": "with open(\"notes.txt\", \"r\") as file:\n    print(file.read(7))\n    file.seek(0)\n    print(file.read(7))",
      "language": "python",
      "output": "Welcome\nWelcome",
      "bullets": [
        "seek(0) moves to the beginning.",
        "You can read the same content again.",
        "The position is measured in bytes for binary files and in text-stream positioning units for text files."
      ]
    },
    {
      "kicker": "18 · File Paths",
      "title": "Understanding File Paths",
      "body": "A file path tells Python where the file is located.",
      "bullets": [
        "Relative path: notes.txt",
        "Subfolder path: data/notes.txt",
        "Absolute path: C:/Users/SahelWk/Desktop/project/notes.txt",
        "The file location must be correct."
      ]
    },
    {
      "kicker": "19 · Relative Paths",
      "title": "What Is a Relative Path?",
      "body": "A relative path describes a file location from the program's current working directory.",
      "code": "with open(\"data/notes.txt\", \"r\") as file:\n    print(file.read())",
      "language": "python",
      "bullets": [
        "Python searches for the data folder relative to the current working directory.",
        "The working directory may differ from the folder containing the script.",
        "Use the correct relative path for your project."
      ]
    },
    {
      "kicker": "20 · Absolute Paths",
      "title": "What Is an Absolute Path?",
      "body": "An absolute path identifies a file from a specific location in the file system.",
      "code": "with open(\"C:/Users/SahelWk/Desktop/project/notes.txt\", \"r\") as file:\n    print(file.read())",
      "language": "python",
      "bullets": [
        "It starts from a drive or root location.",
        "It does not depend on the current working directory.",
        "The path must match the actual computer."
      ]
    },
    {
      "kicker": "21 · Encoding",
      "title": "Understanding File Encoding",
      "body": "Encoding describes how text characters are represented in a file.",
      "code": "with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\n    print(content)",
      "language": "python",
      "bullets": [
        "UTF-8 supports many languages and characters.",
        "It is a good default for modern text files.",
        "It is especially useful when working with Dari, Pashto, and other non-English text."
      ]
    },
    {
      "kicker": "22 · File Errors",
      "title": "What If the File Does Not Exist?",
      "body": "Opening a missing file in read mode raises FileNotFoundError.",
      "code": "with open(\"missing.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())",
      "language": "python",
      "output": "FileNotFoundError: [Errno 2] No such file or directory: 'missing.txt'",
      "bullets": [
        "Check the file name.",
        "Check the folder and path.",
        "Make sure the file exists."
      ]
    },
    {
      "kicker": "23 · Error Handling",
      "title": "Handle FileNotFoundError",
      "body": "Use try and except to handle a missing file without allowing the exception to stop the program unexpectedly.",
      "code": "try:\n    with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n        print(file.read())\nexcept FileNotFoundError:\n    print(\"The file was not found\")",
      "language": "python",
      "output": "The file was not found"
    },
    {
      "kicker": "24 · Empty Files",
      "title": "Reading an Empty File",
      "body": "If a file exists but contains no content, read() returns an empty string.",
      "code": "with open(\"empty.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\n\nif content == \"\":\n    print(\"The file is empty\")",
      "language": "python",
      "output": "The file is empty"
    },
    {
      "kicker": "25 · Practical Example",
      "title": "Count Lines in a File",
      "body": "Read each line and count how many lines are present.",
      "code": "count = 0\n\nwith open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    for line in file:\n        count += 1\n\nprint(\"Total lines:\", count)",
      "language": "python",
      "output": "Total lines: 3"
    },
    {
      "kicker": "26 · Practical Example",
      "title": "Search for a Word",
      "body": "You can search file content using ordinary string operations.",
      "code": "with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\n\nif \"Python\" in content:\n    print(\"Word found\")\nelse:\n    print(\"Word not found\")",
      "language": "python",
      "output": "Word found"
    },
    {
      "kicker": "27 · Practical Example",
      "title": "Read Student Records",
      "body": "A text file can store simple student information, with each line representing one record.",
      "code": "with open(\"students.txt\", \"r\", encoding=\"utf-8\") as file:\n    for line in file:\n        student = line.strip()\n        print(\"Student:\", student)",
      "language": "python",
      "output": "Student: Ali\nStudent: Sara\nStudent: Ahmad",
      "bullets": [
        "Each line contains one student name.",
        "strip() removes surrounding whitespace, including newline characters.",
        "The program processes one record at a time."
      ]
    },
    {
      "kicker": "28 · Common Mistake",
      "title": "Forgetting to Close a File",
      "body": "When using open() without with, the file should be closed after use.",
      "code": "# Less safe\nfile = open(\"notes.txt\", \"r\", encoding=\"utf-8\")\ncontent = file.read()\nfile.close()\n\n# Preferred\nwith open(\"notes.txt\", encoding=\"utf-8\") as file:\n    content = file.read()",
      "language": "python"
    },
    {
      "kicker": "29 · Common Mistake",
      "title": "Using the Wrong File Name",
      "body": "A small difference in the file name or extension can cause FileNotFoundError.",
      "bullets": [
        "Check spelling carefully.",
        "Check the file extension.",
        "Check uppercase and lowercase differences where relevant.",
        "Verify the folder location."
      ]
    },
    {
      "kicker": "30 · Common Mistake",
      "title": "Confusing read() and readlines()",
      "body": "These methods return different data types.",
      "bullets": [
        "read() returns a string.",
        "readline() returns one line as a string.",
        "readlines() returns a list of strings.",
        "Choose the method based on how you need to process the content."
      ]
    },
    {
      "kicker": "31 · Common Mistake",
      "title": "Reading the File Twice",
      "body": "After reading to the end of a file, another read() normally returns an empty string because the file position is already at the end.",
      "code": "with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    print(file.read())\n    print(\"Again:\", file.read())",
      "language": "python",
      "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file.\nAgain:",
      "bullets": [
        "Reading moves the file position.",
        "Use seek(0) to return to the beginning.",
        "Or open the file again when a new reading session is needed."
      ]
    },
    {
      "kicker": "32 · Best Practices",
      "title": "Good File Reading Practices",
      "body": "Use clear and safe file-handling patterns in your programs.",
      "bullets": [
        "Prefer with open() for file management.",
        "Specify encoding=\"utf-8\" for text files.",
        "Use the correct file path.",
        "Handle FileNotFoundError when appropriate.",
        "Use line-by-line reading for large files."
      ]
    },
    {
      "kicker": "33 · Practice",
      "title": "Exercise: Read a Notes File",
      "body": "Create notes.txt with three lines of text, then write a Python program to read and display the full content.",
      "bullets": [
        "Use with open().",
        "Use read().",
        "Specify UTF-8 encoding.",
        "Display the content."
      ]
    },
    {
      "kicker": "34 · Challenge",
      "title": "Exercise: Count Student Records",
      "body": "Create students.txt with five student names, one name per line.",
      "bullets": [
        "Open the file using with.",
        "Loop through the file line by line.",
        "Count the number of records.",
        "Print the total number of students."
      ]
    },
    {
      "kicker": "35 · Quiz",
      "title": "Check Your Understanding",
      "body": "Which function is used to open a file in Python?",
      "bullets": [
        "A. read()",
        "B. open()",
        "C. file()",
        "D. start()"
      ]
    },
    {
      "kicker": "36 · Quiz",
      "title": "Read Mode",
      "body": "What does the r mode mean?",
      "bullets": [
        "A. Rename a file",
        "B. Read a file",
        "C. Remove a file",
        "D. Run a program"
      ]
    },
    {
      "kicker": "37 · Quiz",
      "title": "Reading Methods",
      "body": "Which method reads all lines and returns a list of strings?",
      "bullets": [
        "A. read()",
        "B. readline()",
        "C. readlines()",
        "D. write()"
      ]
    },
    {
      "kicker": "38 · Quiz",
      "title": "File Management",
      "body": "What happens when a with open() block finishes?",
      "bullets": [
        "A. The file is automatically closed.",
        "B. The file is automatically deleted.",
        "C. The file is renamed.",
        "D. Python is restarted."
      ]
    },
    {
      "kicker": "39 · Quiz",
      "title": "File Errors",
      "body": "Which exception is raised when a file cannot be found?",
      "bullets": [
        "A. ValueError",
        "B. FileNotFoundError",
        "C. IndexError",
        "D. ZeroDivisionError"
      ]
    },
    {
      "kicker": "40 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Use open() to open a file.",
        "Use r mode to read an existing file.",
        "Use read(), readline(), and readlines() for different reading needs.",
        "Use with open() to manage files safely.",
        "Specify UTF-8 encoding for text files.",
        "Use correct paths and handle missing files."
      ]
    },
    {
      "kicker": "41 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to write information into files using Python.",
      "bullets": [
        "Understand write mode.",
        "Use write() to save text.",
        "Learn how to add content to an existing file."
      ]
    }
  ],
  "example": {
    "explanation": "This example opens notes.txt, reads its complete content, and displays it. The with statement closes the file automatically.",
    "code": "with open(\"notes.txt\", \"r\", encoding=\"utf-8\") as file:\n    content = file.read()\n\nprint(content)",
    "language": "python",
    "output": "Welcome to Python.\nLearning file handling is useful.\nThis is my first text file."
  },
  "commonMistakes": [
    "Trying to read a file that does not exist.",
    "Using an incorrect file path.",
    "Forgetting to close a file when not using with.",
    "Confusing read(), readline(), and readlines().",
    "Assuming a second read() starts from the beginning.",
    "Forgetting to specify an appropriate encoding for text files.",
    "Assuming a relative path is always based on the script's folder."
  ],
  "exercise": {
    "question": "Create a file named students.txt containing five student names, one name per line. Write a Python program that reads the file, displays each name, and prints the total number of students.",
    "hint": "Use with open(), a for loop, strip(), and a counter variable."
  },
  "solution": {
    "explanation": "The program reads the file one line at a time. strip() removes surrounding whitespace and the counter tracks the number of student records.",
    "code": "count = 0\n\nwith open(\"students.txt\", \"r\", encoding=\"utf-8\") as file:\n    for line in file:\n        student = line.strip()\n        if student:\n            print(\"Student:\", student)\n            count += 1\n\nprint(\"Total students:\", count)",
    "output": "Student: Ali\nStudent: Sara\nStudent: Ahmad\nStudent: Maryam\nStudent: Omar\nTotal students: 5"
  },
  "quiz": [
    {
      "question": "Which function opens a file?",
      "options": [
        "read()",
        "open()",
        "close()",
        "print()"
      ],
      "answer": 1,
      "explanation": "The built-in open() function opens a file and returns a file object."
    },
    {
      "question": "What does the r mode mean?",
      "options": [
        "Read",
        "Remove",
        "Rename",
        "Repeat"
      ],
      "answer": 0,
      "explanation": "The r mode opens an existing file for reading."
    },
    {
      "question": "Which method returns all remaining file content as a string?",
      "options": [
        "read()",
        "readlines()",
        "write()",
        "seek()"
      ],
      "answer": 0,
      "explanation": "read() returns the remaining file content as a string."
    },
    {
      "question": "What does readlines() return?",
      "options": [
        "An integer",
        "A list of strings",
        "A dictionary",
        "A Boolean"
      ],
      "answer": 1,
      "explanation": "readlines() returns a list containing the remaining lines."
    },
    {
      "question": "Why is with open() recommended?",
      "options": [
        "It automatically manages and closes the file",
        "It deletes the file",
        "It changes the file extension",
        "It converts the file to Python code"
      ],
      "answer": 0,
      "explanation": "The with statement ensures that the file is closed when its block exits."
    },
    {
      "question": "Which exception is associated with a missing file?",
      "options": [
        "TypeError",
        "IndexError",
        "FileNotFoundError",
        "KeyError"
      ],
      "answer": 2,
      "explanation": "Opening a file that does not exist in read mode normally raises FileNotFoundError."
    }
  ],
  "takeaways": [
    "Files allow programs to retrieve saved information.",
    "Use open() with r mode to read existing files.",
    "read() returns a string, readline() returns one line, and readlines() returns a list.",
    "Use with open() to manage file resources safely.",
    "Specify encoding=\"utf-8\" for text files.",
    "Use correct paths and handle file-related exceptions."
  ],
  "teacherNotes": "Use a real notes.txt file in the same project folder as the Python script. Demonstrate read(), readline(), readlines(), and direct iteration. Ask learners to predict the output before running each example. Make sure students understand that relative paths depend on the current working directory.",
  "teachingTime": "45-60 minutes"
};
