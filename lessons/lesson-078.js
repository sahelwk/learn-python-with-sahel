
window.lessonData = window.lessonData || {};
window.lessonData[78] = {
  "id": 78,
  "title": "JSON Files",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to store, read, and exchange structured data using JSON files in Python.",
  "definition": "JSON (JavaScript Object Notation) is a lightweight text format used to store and exchange structured data. Python provides the built-in json module to work with JSON.",
  "whyItMatters": "JSON is widely used in web development, APIs, configuration files, and data storage. It allows Python applications to exchange structured information with websites and other systems.",
  "objectives": [
    "Understand what JSON is and where it is used.",
    "Recognize JSON objects, arrays, strings, numbers, booleans, and null.",
    "Understand the difference between JSON and Python data types.",
    "Import and use Python's built-in json module.",
    "Convert Python data into JSON using dumps() and dump().",
    "Convert JSON text into Python data using loads() and load().",
    "Read and write JSON files using with open().",
    "Handle common JSON errors."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is JSON?",
      "body": "JSON stands for JavaScript Object Notation. It is a text format used to store and exchange structured data.",
      "bullets": [
        "JSON is easy for humans to read.",
        "JSON is easy for computers to process.",
        "It is supported by many programming languages.",
        "It is commonly used in websites and APIs."
      ]
    },
    {
      "kicker": "02 · Real-World Use",
      "title": "Where Is JSON Used?",
      "body": "JSON is one of the most common formats for exchanging information between applications.",
      "bullets": [
        "Web APIs send and receive JSON data.",
        "Web applications use JSON to exchange information with servers.",
        "Applications store settings in JSON files.",
        "Systems exchange user, product, and order information.",
        "Many modern applications use JSON for configuration."
      ]
    },
    {
      "kicker": "03 · JSON Structure",
      "title": "A Simple JSON Example",
      "body": "A JSON object stores information as key-value pairs.",
      "code": "{\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"is_student\": true\n}",
      "language": "json",
      "bullets": [
        "Keys are written inside double quotation marks.",
        "A colon separates each key from its value.",
        "Commas separate items.",
        "Curly braces represent an object."
      ]
    },
    {
      "kicker": "04 · JSON Values",
      "title": "Types of JSON Values",
      "body": "JSON supports several basic data types.",
      "code": "{\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"height\": 1.75,\n    \"is_student\": true,\n    \"has_job\": false,\n    \"address\": null\n}",
      "language": "json",
      "bullets": [
        "String: text inside double quotes.",
        "Number: integer or decimal number.",
        "Boolean: true or false.",
        "Null: represents no value.",
        "Object: a collection of key-value pairs.",
        "Array: an ordered collection of values."
      ]
    },
    {
      "kicker": "05 · Arrays",
      "title": "JSON Arrays",
      "body": "An array stores an ordered collection of values. It is similar to a Python list.",
      "code": "{\n    \"name\": \"Sara\",\n    \"skills\": [\"Python\", \"HTML\", \"CSS\"]\n}",
      "language": "json",
      "bullets": [
        "Arrays use square brackets.",
        "Items are separated by commas.",
        "An array can contain strings, numbers, objects, or other arrays."
      ]
    },
    {
      "kicker": "06 · Nested Data",
      "title": "Nested JSON Objects",
      "body": "JSON objects and arrays can be placed inside other objects and arrays.",
      "code": "{\n    \"student\": {\n        \"name\": \"Ali\",\n        \"age\": 20\n    },\n    \"courses\": [\"Python\", \"Django\"]\n}",
      "language": "json",
      "bullets": [
        "An object can contain another object.",
        "An object can contain an array.",
        "Nested structures help represent complex information."
      ]
    },
    {
      "kicker": "07 · Python vs JSON",
      "title": "JSON and Python Data Types",
      "body": "JSON and Python have similar structures, but some names and rules are different.",
      "bullets": [
        "JSON object → Python dictionary.",
        "JSON array → Python list.",
        "JSON string → Python string.",
        "JSON number → Python int or float.",
        "JSON true and false → Python True and False.",
        "JSON null → Python None."
      ]
    },
    {
      "kicker": "08 · Important Difference",
      "title": "JSON Uses Different Boolean and Null Values",
      "body": "JSON uses lowercase true, false, and null. Python uses capitalized boolean values and None.",
      "code": "# JSON\n{\n    \"active\": true,\n    \"deleted\": false,\n    \"email\": null\n}\n\n# Python\n{\n    \"active\": True,\n    \"deleted\": False,\n    \"email\": None\n}",
      "language": "text",
      "bullets": [
        "JSON true is not written as True.",
        "JSON false is not written as False.",
        "JSON null is not written as None.",
        "The json module handles these conversions."
      ]
    },
    {
      "kicker": "09 · Python Module",
      "title": "The json Module",
      "body": "Python includes a built-in module called json. You do not need to install it separately.",
      "code": "import json\n\nstudent = {\n    \"name\": \"Ali\",\n    \"age\": 20\n}\n\nprint(student)",
      "language": "python",
      "output": "{'name': 'Ali', 'age': 20}",
      "bullets": [
        "import json makes the module available.",
        "The module provides functions for JSON conversion.",
        "It works with JSON text and JSON files."
      ]
    },
    {
      "kicker": "10 · Conversion",
      "title": "Python Data to JSON Text: dumps()",
      "body": "The dumps() function converts a Python object into a JSON-formatted string.",
      "code": "import json\n\nstudent = {\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"is_student\": True\n}\n\njson_text = json.dumps(student)\n\nprint(json_text)\nprint(type(json_text))",
      "language": "python",
      "output": "{\"name\": \"Ali\", \"age\": 20, \"is_student\": true}\n<class 'str'>",
      "bullets": [
        "dumps() means dump string.",
        "It returns JSON text.",
        "The original Python object is not replaced."
      ]
    },
    {
      "kicker": "11 · Readable JSON",
      "title": "Make JSON Output Readable",
      "body": "Use the indent parameter to format JSON with indentation.",
      "code": "import json\n\nstudent = {\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"skills\": [\"Python\", \"HTML\"]\n}\n\njson_text = json.dumps(student, indent=4)\nprint(json_text)",
      "language": "python",
      "output": "{\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"skills\": [\n        \"Python\",\n        \"HTML\"\n    ]\n}",
      "bullets": [
        "indent=4 uses four spaces for each indentation level.",
        "Formatted JSON is easier to read.",
        "Indentation does not change the data."
      ]
    },
    {
      "kicker": "12 · Sorting",
      "title": "Sort JSON Object Keys",
      "body": "Use sort_keys=True to display object keys in alphabetical order.",
      "code": "import json\n\ndata = {\n    \"city\": \"Kabul\",\n    \"age\": 20,\n    \"name\": \"Ali\"\n}\n\nprint(json.dumps(data, indent=4, sort_keys=True))",
      "language": "python",
      "output": "{\n    \"age\": 20,\n    \"city\": \"Kabul\",\n    \"name\": \"Ali\"\n}",
      "bullets": [
        "sort_keys=True sorts dictionary keys.",
        "It can make JSON output more consistent.",
        "It does not sort the values inside arrays."
      ]
    },
    {
      "kicker": "13 · File Writing",
      "title": "Save JSON into a File: dump()",
      "body": "The dump() function writes a Python object directly into an opened file as JSON.",
      "code": "import json\n\nstudent = {\n    \"name\": \"Ali\",\n    \"age\": 20,\n    \"is_student\": True\n}\n\nwith open(\"student.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(student, file, indent=4)\n\nprint(\"JSON file saved\")",
      "language": "python",
      "output": "JSON file saved",
      "bullets": [
        "dump() writes JSON data into a file.",
        "The first argument is the Python object.",
        "The second argument is the opened file.",
        "indent=4 makes the file readable."
      ]
    },
    {
      "kicker": "14 · File Reading",
      "title": "Read JSON from a File: load()",
      "body": "The load() function reads JSON data from an opened file and converts it into Python data.",
      "code": "import json\n\nwith open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n    student = json.load(file)\n\nprint(student)\nprint(student[\"name\"])",
      "language": "python",
      "output": "{'name': 'Ali', 'age': 20, 'is_student': True}\nAli",
      "bullets": [
        "load() reads JSON from a file.",
        "It returns a Python object.",
        "A JSON object becomes a Python dictionary."
      ]
    },
    {
      "kicker": "15 · Four Important Functions",
      "title": "dump, dumps, load, and loads",
      "body": "These four functions are the foundation of JSON handling in Python.",
      "bullets": [
        "dump(): Python object → JSON file.",
        "dumps(): Python object → JSON string.",
        "load(): JSON file → Python object.",
        "loads(): JSON string → Python object."
      ]
    },
    {
      "kicker": "16 · Conversion",
      "title": "JSON Text to Python: loads()",
      "body": "The loads() function converts a JSON-formatted string into a Python object.",
      "code": "import json\n\njson_text = '{\"name\": \"Ali\", \"age\": 20, \"active\": true}'\n\nstudent = json.loads(json_text)\n\nprint(student)\nprint(type(student))",
      "language": "python",
      "output": "{'name': 'Ali', 'age': 20, 'active': True}\n<class 'dict'>",
      "bullets": [
        "loads() means load string.",
        "It receives JSON text.",
        "It returns a Python object."
      ]
    },
    {
      "kicker": "17 · Accessing Data",
      "title": "Access Values from JSON Data",
      "body": "After loading JSON into Python, use normal dictionary and list operations.",
      "code": "import json\n\njson_text = '{\"name\": \"Sara\", \"age\": 22, \"skills\": [\"Python\", \"HTML\"]}'\n\nstudent = json.loads(json_text)\n\nprint(student[\"name\"])\nprint(student[\"age\"])\nprint(student[\"skills\"][0])",
      "language": "python",
      "output": "Sara\n22\nPython"
    },
    {
      "kicker": "18 · Updating Data",
      "title": "Update and Save JSON Data",
      "body": "Load JSON into Python, update its values, and save the updated data.",
      "code": "import json\n\nwith open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n    student = json.load(file)\n\nstudent[\"age\"] = 21\nstudent[\"city\"] = \"Kabul\"\n\nwith open(\"student.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(student, file, indent=4)\n\nprint(\"Student updated\")",
      "language": "python",
      "output": "Student updated",
      "bullets": [
        "Read the existing JSON file.",
        "Update the Python dictionary.",
        "Write the updated dictionary back to the file.",
        "w mode replaces the previous file content."
      ]
    },
    {
      "kicker": "19 · Lists",
      "title": "Save Multiple Records in JSON",
      "body": "A JSON array can store multiple objects, making it useful for lists of records.",
      "code": "import json\n\nstudents = [\n    {\"name\": \"Ali\", \"age\": 20},\n    {\"name\": \"Sara\", \"age\": 22},\n    {\"name\": \"Ahmad\", \"age\": 19}\n]\n\nwith open(\"students.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(students, file, indent=4)",
      "language": "python",
      "bullets": [
        "The outer Python list becomes a JSON array.",
        "Each dictionary becomes a JSON object.",
        "This structure is useful for multiple student records."
      ]
    },
    {
      "kicker": "20 · Looping",
      "title": "Read Multiple JSON Records",
      "body": "After loading a JSON array, use a loop to process each record.",
      "code": "import json\n\nwith open(\"students.json\", \"r\", encoding=\"utf-8\") as file:\n    students = json.load(file)\n\nfor student in students:\n    print(student[\"name\"], student[\"age\"])",
      "language": "python",
      "output": "Ali 20\nSara 22\nAhmad 19"
    },
    {
      "kicker": "21 · Unicode",
      "title": "Store Dari and Pashto Text",
      "body": "Use ensure_ascii=False to keep Unicode characters readable in the JSON output.",
      "code": "import json\n\nstudent = {\n    \"name\": \"احمد\",\n    \"city\": \"کابل\"\n}\n\njson_text = json.dumps(student, indent=4, ensure_ascii=False)\nprint(json_text)",
      "language": "python",
      "output": "{\n    \"name\": \"احمد\",\n    \"city\": \"کابل\"\n}",
      "bullets": [
        "JSON supports Unicode text.",
        "ensure_ascii=False keeps characters readable instead of escaping them.",
        "Use UTF-8 when opening text files."
      ]
    },
    {
      "kicker": "22 · Numbers",
      "title": "JSON Numbers and Python Types",
      "body": "JSON has one number category, while Python distinguishes integers and floating-point numbers.",
      "code": "import json\n\ndata = {\n    \"quantity\": 10,\n    \"price\": 25.5\n}\n\njson_text = json.dumps(data)\nloaded_data = json.loads(json_text)\n\nprint(type(loaded_data[\"quantity\"]))\nprint(type(loaded_data[\"price\"]))",
      "language": "python",
      "output": "<class 'int'>\n<class 'float'>"
    },
    {
      "kicker": "23 · Error Handling",
      "title": "Handling Missing JSON Files",
      "body": "A JSON file may not exist. Handle FileNotFoundError when reading files that may be missing.",
      "code": "import json\n\ntry:\n    with open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n        student = json.load(file)\nexcept FileNotFoundError:\n    print(\"Student file does not exist\")",
      "language": "python",
      "output": "Student file does not exist"
    },
    {
      "kicker": "24 · Error Handling",
      "title": "Handling Invalid JSON",
      "body": "Invalid JSON text cannot be decoded. Python raises JSONDecodeError.",
      "code": "import json\n\njson_text = '{\"name\": \"Ali\",}'\n\ntry:\n    student = json.loads(json_text)\nexcept json.JSONDecodeError:\n    print(\"Invalid JSON format\")",
      "language": "python",
      "output": "Invalid JSON format",
      "bullets": [
        "A trailing comma is not valid JSON.",
        "JSON keys and strings require double quotes.",
        "JSONDecodeError is raised when JSON cannot be decoded."
      ]
    },
    {
      "kicker": "25 · Validation",
      "title": "Check JSON Data Before Using It",
      "body": "Valid JSON does not automatically mean that the data has the structure your application expects.",
      "code": "import json\n\njson_text = '{\"name\": \"Ali\", \"age\": 20}'\n\nstudent = json.loads(json_text)\n\nif \"name\" in student and \"age\" in student:\n    print(\"Student data is available\")\nelse:\n    print(\"Required information is missing\")",
      "language": "python",
      "output": "Student data is available",
      "bullets": [
        "Check required keys.",
        "Check value types when necessary.",
        "Validate data before using it in important operations."
      ]
    },
    {
      "kicker": "26 · JSON Limitations",
      "title": "Not Every Python Object Is JSON-Compatible",
      "body": "JSON supports a limited set of data types. Some Python objects need conversion before they can be serialized.",
      "code": "import json\n\nstudent = {\n    \"name\": \"Ali\",\n    \"skills\": {\"Python\", \"HTML\"}\n}\n\ntry:\n    print(json.dumps(student))\nexcept TypeError:\n    print(\"This Python object cannot be converted directly\")",
      "language": "python",
      "output": "This Python object cannot be converted directly",
      "bullets": [
        "Python sets are not directly supported by JSON.",
        "Tuples are normally converted to JSON arrays.",
        "Custom objects need a conversion strategy.",
        "Convert unsupported values into JSON-compatible data."
      ]
    },
    {
      "kicker": "27 · Practical Use",
      "title": "JSON as an Application Settings File",
      "body": "Applications can store settings in JSON files and load them when they start.",
      "code": "import json\n\nsettings = {\n    \"language\": \"English\",\n    \"theme\": \"dark\",\n    \"notifications\": True\n}\n\nwith open(\"settings.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(settings, file, indent=4)\n\nwith open(\"settings.json\", \"r\", encoding=\"utf-8\") as file:\n    saved_settings = json.load(file)\n\nprint(saved_settings[\"theme\"])",
      "language": "python",
      "output": "dark"
    },
    {
      "kicker": "28 · Web Development",
      "title": "JSON and Web APIs",
      "body": "Web APIs commonly use JSON to send data between a server and a client.",
      "code": "{\n    \"id\": 101,\n    \"name\": \"Laptop\",\n    \"price\": 750,\n    \"available\": true\n}",
      "language": "json",
      "bullets": [
        "A server can send JSON data to a website.",
        "A website can send JSON data to a server.",
        "Python can process API responses as dictionaries and lists.",
        "JSON is a common format in REST APIs."
      ]
    },
    {
      "kicker": "29 · Important Difference",
      "title": "JSON Files Are Not Python Files",
      "body": "A JSON file stores data, while a Python file contains executable Python code.",
      "bullets": [
        ".json is a common JSON file extension.",
        ".py is a Python source-code file extension.",
        "JSON does not contain Python statements or functions.",
        "Python reads JSON using the json module."
      ]
    },
    {
      "kicker": "30 · Best Practices",
      "title": "Working with JSON Correctly",
      "body": "Follow these practices when using JSON in real projects.",
      "bullets": [
        "Use the built-in json module.",
        "Use dump() and load() for files.",
        "Use dumps() and loads() for JSON strings.",
        "Use indent=4 for readable JSON files.",
        "Use ensure_ascii=False for readable Unicode text.",
        "Use UTF-8 encoding for text files.",
        "Handle missing files and invalid JSON.",
        "Validate the data structure before using it."
      ]
    },
    {
      "kicker": "31 · Practice",
      "title": "Exercise: Save Student Data",
      "body": "Create a Python program that saves one student's information into student.json.",
      "bullets": [
        "Create a dictionary with name, age, and city.",
        "Import the json module.",
        "Use with open() and json.dump().",
        "Use indent=4.",
        "Open the file again using json.load().",
        "Print the student's name and city."
      ]
    },
    {
      "kicker": "32 · Challenge",
      "title": "Exercise: Manage Multiple Students",
      "body": "Create a program that stores and displays multiple student records.",
      "bullets": [
        "Create a list containing three student dictionaries.",
        "Save the list in students.json.",
        "Read the JSON file.",
        "Use a loop to display each student's name and age.",
        "Add one more student and save the updated list."
      ]
    },
    {
      "kicker": "33 · Quiz",
      "title": "Check Your Understanding",
      "body": "Which Python module is used to work with JSON?",
      "bullets": [
        "A. csv",
        "B. json",
        "C. math",
        "D. random"
      ]
    },
    {
      "kicker": "34 · Quiz",
      "title": "Choose the Correct Function",
      "body": "Which function writes a Python object directly into a file as JSON?",
      "bullets": [
        "A. json.loads()",
        "B. json.load()",
        "C. json.dump()",
        "D. json.dumps()"
      ]
    },
    {
      "kicker": "35 · Quiz",
      "title": "JSON to Python",
      "body": "Which function converts JSON text into a Python object?",
      "bullets": [
        "A. json.dumps()",
        "B. json.loads()",
        "C. json.dump()",
        "D. json.write()"
      ]
    },
    {
      "kicker": "36 · Quiz",
      "title": "Python and JSON",
      "body": "What is the Python equivalent of JSON true?",
      "bullets": [
        "A. true",
        "B. TRUE",
        "C. True",
        "D. 1"
      ]
    },
    {
      "kicker": "37 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "JSON is a text format for structured data.",
        "Python provides the built-in json module.",
        "dump() writes Python data into a JSON file.",
        "load() reads JSON data from a file.",
        "dumps() converts Python data into JSON text.",
        "loads() converts JSON text into Python data.",
        "JSON objects become dictionaries and arrays become lists.",
        "Handle invalid JSON and missing files."
      ]
    },
    {
      "kicker": "38 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to work with CSV files in Python.",
      "bullets": [
        "Understand the CSV format.",
        "Read rows and columns.",
        "Write structured tabular data.",
        "Use Python's csv module."
      ]
    }
  ],
  "example": {
    "explanation": "This example creates a dictionary, saves it as a readable JSON file, reads the file back into Python, and displays selected values.",
    "code": "import json\n\nstudent = {\n    \"name\": \"Ahmad\",\n    \"age\": 21,\n    \"city\": \"Kabul\",\n    \"skills\": [\"Python\", \"HTML\", \"CSS\"]\n}\n\nwith open(\"student.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(student, file, indent=4, ensure_ascii=False)\n\nwith open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n    saved_student = json.load(file)\n\nprint(\"Name:\", saved_student[\"name\"])\nprint(\"City:\", saved_student[\"city\"])\nprint(\"Skills:\", saved_student[\"skills\"])",
    "language": "python",
    "output": "Name: Ahmad\nCity: Kabul\nSkills: ['Python', 'HTML', 'CSS']"
  },
  "commonMistakes": [
    "Forgetting to import the json module.",
    "Using single quotes for JSON object keys or string values.",
    "Writing Python True, False, or None directly in JSON text instead of true, false, or null.",
    "Confusing dump() with dumps().",
    "Confusing load() with loads().",
    "Passing a file object to loads() instead of JSON text.",
    "Passing JSON text to load() instead of an opened file.",
    "Forgetting that json.load() returns Python data, not a JSON string.",
    "Using unsupported Python objects such as sets directly with json.dump().",
    "Forgetting to use UTF-8 when working with non-English text.",
    "Assuming valid JSON always has the keys and value types required by the application.",
    "Overwriting an existing JSON file unintentionally by using write mode."
  ],
  "exercise": {
    "question": "Create a program that stores three students in a list of dictionaries. Each student should have a name, age, and city. Save the list into students.json using json.dump(). Then read the file using json.load() and display each student's name and city.",
    "hint": "Import json, create a list of dictionaries, save it with with open() and json.dump(), then load it again and use a for loop."
  },
  "solution": {
    "explanation": "The program creates three student records, saves them as a JSON array, reads the file back into a Python list, and loops through the records to display each student's information.",
    "code": "import json\n\nstudents = [\n    {\"name\": \"Ali\", \"age\": 20, \"city\": \"Kabul\"},\n    {\"name\": \"Sara\", \"age\": 22, \"city\": \"Herat\"},\n    {\"name\": \"Ahmad\", \"age\": 19, \"city\": \"Kandahar\"}\n]\n\nwith open(\"students.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(students, file, indent=4, ensure_ascii=False)\n\nwith open(\"students.json\", \"r\", encoding=\"utf-8\") as file:\n    saved_students = json.load(file)\n\nfor student in saved_students:\n    print(student[\"name\"], \"-\", student[\"city\"])",
    "output": "Ali - Kabul\nSara - Herat\nAhmad - Kandahar"
  },
  "quiz": [
    {
      "question": "What does JSON stand for?",
      "options": [
        "Java Standard Object Network",
        "JavaScript Object Notation",
        "Python Object Notation",
        "Java System Online Network"
      ],
      "answer": 1,
      "explanation": "JSON stands for JavaScript Object Notation. It is a text format used to store and exchange structured data."
    },
    {
      "question": "Which Python module is used to work with JSON?",
      "options": [
        "csv",
        "json",
        "math",
        "random"
      ],
      "answer": 1,
      "explanation": "The built-in json module provides functions for reading, writing, and converting JSON data."
    },
    {
      "question": "Which function writes a Python object directly into an opened file?",
      "options": [
        "json.dumps()",
        "json.loads()",
        "json.dump()",
        "json.load()"
      ],
      "answer": 2,
      "explanation": "json.dump() serializes a Python object and writes the JSON data to a file."
    },
    {
      "question": "Which function converts JSON text into a Python object?",
      "options": [
        "json.dumps()",
        "json.loads()",
        "json.dump()",
        "json.write()"
      ],
      "answer": 1,
      "explanation": "json.loads() parses a JSON-formatted string and returns a Python object."
    },
    {
      "question": "What does a JSON object become in Python?",
      "options": [
        "A tuple",
        "A set",
        "A dictionary",
        "A file"
      ],
      "answer": 2,
      "explanation": "A JSON object is converted into a Python dictionary."
    },
    {
      "question": "What is the Python equivalent of JSON null?",
      "options": [
        "None",
        "null",
        "False",
        "0"
      ],
      "answer": 0,
      "explanation": "JSON null is converted into Python None."
    },
    {
      "question": "Which parameter makes JSON output easier to read?",
      "options": [
        "encoding",
        "indent",
        "mode",
        "newline"
      ],
      "answer": 1,
      "explanation": "The indent parameter adds indentation and line breaks to make JSON output more readable."
    },
    {
      "question": "Which exception is commonly raised when JSON text is invalid?",
      "options": [
        "FileNotFoundError",
        "NameError",
        "JSONDecodeError",
        "IndexError"
      ],
      "answer": 2,
      "explanation": "json.JSONDecodeError is raised when the JSON decoder cannot parse the supplied JSON data."
    }
  ],
  "takeaways": [
    "JSON is a common format for storing and exchanging structured data.",
    "Python includes the json module by default.",
    "dump() and load() work with file objects.",
    "dumps() and loads() work with JSON strings.",
    "JSON objects become Python dictionaries.",
    "JSON arrays become Python lists.",
    "Use indent=4 for readable JSON files.",
    "Use ensure_ascii=False for readable Unicode text.",
    "Handle missing files, invalid JSON, and unexpected data structures."
  ],
  "teacherNotes": "Start by showing a small JSON object and explaining its keys, values, braces, brackets, and double quotes. Compare JSON values with Python values, especially true/True, false/False, and null/None. Teach the four functions using a simple distinction: dump and load work with files; dumps and loads work with strings. Demonstrate saving one student, reading it, and then saving a list of students. Connect JSON to web APIs and Laravel or other backend systems as a real-world example. Emphasize that valid JSON is not the same as valid application data.",
  "teachingTime": "50-60 minutes"
};
