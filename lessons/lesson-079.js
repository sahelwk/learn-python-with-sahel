
window.lessonData = window.lessonData || {};
window.lessonData[79] = {
  "id": 79,
  "title": "CSV Files",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to store, read, and manage tabular data using CSV files in Python.",
  "definition": "CSV stands for Comma-Separated Values. It is a plain-text file format used to store tabular data, where each line represents a row and values are separated by delimiters, commonly commas.",
  "whyItMatters": "CSV files are widely used to exchange data between applications, spreadsheets, databases, and reporting systems. Python makes it easy to read, create, update, and process CSV data.",
  "objectives": [
    "Understand what CSV files are and where they are used.",
    "Recognize rows, columns, headers, and delimiters.",
    "Import and use Python's built-in csv module.",
    "Read CSV files using reader() and DictReader().",
    "Write CSV files using writer() and DictWriter().",
    "Append records to existing CSV files.",
    "Handle headers, encoding, and common CSV errors.",
    "Process CSV data using loops and dictionaries."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is a CSV File?",
      "body": "CSV stands for Comma-Separated Values. It is a simple text format for storing information in rows and columns.",
      "code": "name,age,city\nAli,20,Kabul\nSara,22,Herat\nAhmad,19,Kandahar",
      "language": "text",
      "bullets": [
        "Each line represents one row.",
        "Values are commonly separated by commas.",
        "The first row often contains column names.",
        "CSV files usually have the .csv extension."
      ]
    },
    {
      "kicker": "02 · Real-World Use",
      "title": "Where Are CSV Files Used?",
      "body": "CSV is a common format for transferring and processing tabular information.",
      "bullets": [
        "Exporting data from Excel and Google Sheets.",
        "Importing customer and product records.",
        "Generating reports from databases.",
        "Exchanging information between applications.",
        "Processing large lists of structured records."
      ]
    },
    {
      "kicker": "03 · Structure",
      "title": "Rows and Columns",
      "body": "CSV data is organized into rows and columns, just like a spreadsheet.",
      "code": "name,age,city\nAli,20,Kabul\nSara,22,Herat",
      "language": "text",
      "bullets": [
        "Column: a type of information, such as name or age.",
        "Row: one complete record.",
        "Header: the first row containing column names.",
        "Record: a row of related information."
      ]
    },
    {
      "kicker": "04 · Delimiters",
      "title": "What Is a Delimiter?",
      "body": "A delimiter is the character used to separate values in a CSV file.",
      "code": "name,age,city\nAli,20,Kabul\n\nname;age;city\nAli;20;Kabul",
      "language": "text",
      "bullets": [
        "Comma is the most common delimiter.",
        "Some files use semicolons.",
        "Other files may use tabs or different separators.",
        "Python's csv module allows you to specify the delimiter."
      ]
    },
    {
      "kicker": "05 · CSV and Excel",
      "title": "CSV Compared with Excel",
      "body": "CSV and Excel can both represent tabular data, but they are different formats.",
      "bullets": [
        "CSV stores plain text values.",
        "Excel files can store formatting, formulas, charts, and multiple worksheets.",
        "CSV does not preserve spreadsheet formatting.",
        "CSV is supported by many programming languages and applications.",
        "A CSV file can be opened in spreadsheet software."
      ]
    },
    {
      "kicker": "06 · Python Module",
      "title": "The csv Module",
      "body": "Python includes a built-in module called csv for reading and writing CSV files.",
      "code": "import csv\n\nprint(\"CSV module is ready\")",
      "language": "python",
      "output": "CSV module is ready",
      "bullets": [
        "No separate installation is required.",
        "The module handles common CSV formatting rules.",
        "It supports reading, writing, and dictionary-based operations."
      ]
    },
    {
      "kicker": "07 · Reading",
      "title": "Read a CSV File with reader()",
      "body": "The reader() function reads a CSV file and returns rows as lists.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file)\n\n    for row in reader:\n        print(row)",
      "language": "python",
      "output": "['name', 'age', 'city']\n['Ali', '20', 'Kabul']\n['Sara', '22', 'Herat']",
      "bullets": [
        "csv.reader() reads rows from the file.",
        "Each row is returned as a list.",
        "Values are normally returned as strings.",
        "A for loop processes rows one by one."
      ]
    },
    {
      "kicker": "08 · First Row",
      "title": "Read CSV Data Without the Header",
      "body": "Use next() to skip the first row when it contains column names.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file)\n    next(reader, None)\n\n    for row in reader:\n        print(row)",
      "language": "python",
      "output": "['Ali', '20', 'Kabul']\n['Sara', '22', 'Herat']",
      "bullets": [
        "next(reader) reads the next available row.",
        "The first row is commonly the header.",
        "next(reader, None) avoids StopIteration when the file is empty."
      ]
    },
    {
      "kicker": "09 · Accessing Values",
      "title": "Access Individual CSV Values",
      "body": "Since reader() returns lists, use indexes to access individual values.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file)\n    next(reader, None)\n\n    for row in reader:\n        print(\"Name:\", row[0])\n        print(\"Age:\", row[1])\n        print(\"City:\", row[2])",
      "language": "python",
      "output": "Name: Ali\nAge: 20\nCity: Kabul\nName: Sara\nAge: 22\nCity: Herat"
    },
    {
      "kicker": "10 · Dictionary Reading",
      "title": "Read CSV with DictReader()",
      "body": "DictReader() reads each row as a dictionary using the column names as keys.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for student in reader:\n        print(student[\"name\"], student[\"city\"])",
      "language": "python",
      "output": "Ali Kabul\nSara Herat",
      "bullets": [
        "Column headers become dictionary keys.",
        "Each row becomes a dictionary.",
        "You can access values using column names.",
        "The first row is normally used as the header."
      ]
    },
    {
      "kicker": "11 · Reader Comparison",
      "title": "reader() vs DictReader()",
      "body": "Both functions read CSV data, but they return different structures.",
      "bullets": [
        "reader(): returns each row as a list.",
        "DictReader(): returns each row as a dictionary.",
        "reader() uses numeric indexes.",
        "DictReader() uses column names.",
        "Choose the method that makes your code easier to understand."
      ]
    },
    {
      "kicker": "12 · Writing",
      "title": "Create a CSV File with writer()",
      "body": "The writer() function writes rows into a CSV file.",
      "code": "import csv\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n\n    writer.writerow([\"name\", \"age\", \"city\"])\n    writer.writerow([\"Ali\", 20, \"Kabul\"])\n    writer.writerow([\"Sara\", 22, \"Herat\"])\n\nprint(\"CSV file created\")",
      "language": "python",
      "output": "CSV file created",
      "bullets": [
        "csv.writer() creates a writer object.",
        "writerow() writes one row.",
        "The first row can contain column names.",
        "w mode creates or replaces the file."
      ]
    },
    {
      "kicker": "13 · Multiple Rows",
      "title": "Write Multiple Rows with writerows()",
      "body": "Use writerows() when you want to write several rows at once.",
      "code": "import csv\n\nstudents = [\n    [\"name\", \"age\", \"city\"],\n    [\"Ali\", 20, \"Kabul\"],\n    [\"Sara\", 22, \"Herat\"],\n    [\"Ahmad\", 19, \"Kandahar\"]\n]\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerows(students)",
      "language": "python",
      "bullets": [
        "writerow() writes one row.",
        "writerows() writes multiple rows.",
        "Each item in the outer collection represents a row."
      ]
    },
    {
      "kicker": "14 · Dictionary Writing",
      "title": "Write CSV with DictWriter()",
      "body": "DictWriter() writes dictionary records using specified column names.",
      "code": "import csv\n\nfieldnames = [\"name\", \"age\", \"city\"]\n\nstudents = [\n    {\"name\": \"Ali\", \"age\": 20, \"city\": \"Kabul\"},\n    {\"name\": \"Sara\", \"age\": 22, \"city\": \"Herat\"}\n]\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerows(students)",
      "language": "python",
      "bullets": [
        "fieldnames defines the column names and their order.",
        "writeheader() writes the header row.",
        "writerows() writes multiple dictionary records.",
        "Dictionary keys should match the field names."
      ]
    },
    {
      "kicker": "15 · Dictionary Writing",
      "title": "Write One Dictionary Record",
      "body": "Use writerow() with DictWriter() to write a single dictionary record.",
      "code": "import csv\n\nfieldnames = [\"name\", \"age\"]\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerow({\"name\": \"Ali\", \"age\": 20})",
      "language": "python",
      "bullets": [
        "writerow() writes one dictionary.",
        "writeheader() is optional if the file should not contain a header.",
        "Use fieldnames to control the column order."
      ]
    },
    {
      "kicker": "16 · Appending",
      "title": "Add Rows Without Replacing Existing Data",
      "body": "Use append mode to add new records to an existing CSV file.",
      "code": "import csv\n\nwith open(\"students.csv\", \"a\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerow([\"Ahmad\", 19, \"Kandahar\"])\n\nprint(\"New student added\")",
      "language": "python",
      "output": "New student added",
      "bullets": [
        "a mode appends data to the end of the file.",
        "Existing rows are preserved.",
        "If the file does not exist, it is created.",
        "Do not write the header again for every appended record."
      ]
    },
    {
      "kicker": "17 · Append with Dictionaries",
      "title": "Append a Dictionary Record",
      "body": "DictWriter() can also append a dictionary to an existing CSV file.",
      "code": "import csv\n\nfieldnames = [\"name\", \"age\", \"city\"]\n\nwith open(\"students.csv\", \"a\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writerow({\n        \"name\": \"Ahmad\",\n        \"age\": 19,\n        \"city\": \"Kandahar\"\n    })",
      "language": "python",
      "bullets": [
        "Append mode preserves existing records.",
        "Use the same column names and order as the existing file.",
        "The header should normally be written only when creating a new file."
      ]
    },
    {
      "kicker": "18 · Headers",
      "title": "Check Whether a CSV File Is Empty",
      "body": "When creating or appending records, you may need to write the header only if the file is empty.",
      "code": "import csv\nimport os\n\nfile_exists = os.path.exists(\"students.csv\")\nfile_is_empty = not file_exists or os.path.getsize(\"students.csv\") == 0\n\nwith open(\"students.csv\", \"a\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n\n    if file_is_empty:\n        writer.writerow([\"name\", \"age\", \"city\"])\n\n    writer.writerow([\"Ali\", 20, \"Kabul\"])",
      "language": "python",
      "bullets": [
        "os.path.exists() checks whether the file exists.",
        "os.path.getsize() returns the file size in bytes.",
        "A header should not be repeated for every new record."
      ]
    },
    {
      "kicker": "19 · Delimiters",
      "title": "Read a CSV File with a Semicolon",
      "body": "Some CSV files use semicolons instead of commas. Specify the delimiter when reading them.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file, delimiter=\";\")\n\n    for row in reader:\n        print(row)",
      "language": "python",
      "bullets": [
        "The default delimiter is a comma.",
        "delimiter=\";\" tells Python to separate values using semicolons.",
        "Use the same delimiter when writing a file with a different separator."
      ]
    },
    {
      "kicker": "20 · Quotation Marks",
      "title": "CSV Values Can Contain Commas",
      "body": "A value containing a comma can be enclosed in quotation marks. The csv module handles this correctly.",
      "code": "import csv\n\nwith open(\"contacts.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerow([\"name\", \"address\"])\n    writer.writerow([\"Ali\", \"Kabul, Afghanistan\"])\n\nwith open(\"contacts.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)",
      "language": "python",
      "output": "['name', 'address']\n['Ali', 'Kabul, Afghanistan']",
      "bullets": [
        "Do not split CSV rows manually using split(',').",
        "A field may contain commas or quotation marks.",
        "The csv module handles quoting and escaping rules."
      ]
    },
    {
      "kicker": "21 · Newlines",
      "title": "Why Use newline=\"\"?",
      "body": "When opening CSV files, use newline=\"\" so the csv module can manage newline handling correctly.",
      "code": "with open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerow([\"name\", \"age\"])\n    writer.writerow([\"Ali\", 20])",
      "language": "python",
      "bullets": [
        "Use newline=\"\" when opening CSV files for reading or writing.",
        "It allows the csv module to handle line endings.",
        "It helps prevent extra blank lines on some platforms, especially Windows."
      ]
    },
    {
      "kicker": "22 · Encoding",
      "title": "Work with Dari and Pashto Text",
      "body": "Use UTF-8 encoding to work with non-English text in CSV files.",
      "code": "import csv\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.writer(file)\n    writer.writerow([\"name\", \"city\"])\n    writer.writerow([\"احمد\", \"کابل\"])\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.reader(file)\n    for row in reader:\n        print(row)",
      "language": "python",
      "output": "['name', 'city']\n['احمد', 'کابل']",
      "bullets": [
        "UTF-8 supports many languages and characters.",
        "Use the same expected encoding when reading and writing.",
        "Some CSV files exported from other applications may use a different encoding."
      ]
    },
    {
      "kicker": "23 · Data Types",
      "title": "CSV Values Are Read as Strings",
      "body": "The csv module normally returns field values as strings, even when they look like numbers.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for student in reader:\n        age = int(student[\"age\"])\n        print(age + 1)",
      "language": "python",
      "bullets": [
        "Convert numeric values when calculations are needed.",
        "Use int() for whole numbers.",
        "Use float() for decimal numbers.",
        "Handle empty or invalid values before conversion."
      ]
    },
    {
      "kicker": "24 · Filtering",
      "title": "Filter CSV Records",
      "body": "You can use conditions to select only the records you need.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for student in reader:\n        age = int(student[\"age\"])\n\n        if age >= 21:\n            print(student[\"name\"])",
      "language": "python",
      "bullets": [
        "Read each record.",
        "Convert values when necessary.",
        "Use if statements to filter records.",
        "Display or process matching records."
      ]
    },
    {
      "kicker": "25 · Counting",
      "title": "Count Records in a CSV File",
      "body": "Use a counter to count the number of data rows in a CSV file.",
      "code": "import csv\n\ncount = 0\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for row in reader:\n        count += 1\n\nprint(\"Total students:\", count)",
      "language": "python",
      "output": "Total students: 2",
      "bullets": [
        "Initialize the counter at zero.",
        "Increase it for each record.",
        "DictReader() uses the first row as the header by default."
      ]
    },
    {
      "kicker": "26 · Updating Data",
      "title": "Update a CSV Record",
      "body": "CSV files do not provide a direct editing operation for individual rows. A common approach is to read all records, modify them, and rewrite the file.",
      "code": "import csv\n\nstudents = []\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n    for student in reader:\n        if student[\"name\"] == \"Ali\":\n            student[\"city\"] = \"Herat\"\n        students.append(student)\n\nfieldnames = [\"name\", \"age\", \"city\"]\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerows(students)",
      "language": "python",
      "bullets": [
        "Read the existing records.",
        "Change the required dictionary value.",
        "Keep the updated records in a list.",
        "Rewrite the file with the updated data.",
        "For important data, keep a backup before rewriting."
      ]
    },
    {
      "kicker": "27 · Error Handling",
      "title": "Handle a Missing CSV File",
      "body": "Reading a file that does not exist raises FileNotFoundError.",
      "code": "import csv\n\ntry:\n    with open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n        reader = csv.reader(file)\n        for row in reader:\n            print(row)\nexcept FileNotFoundError:\n    print(\"CSV file was not found\")",
      "language": "python",
      "output": "CSV file was not found"
    },
    {
      "kicker": "28 · Error Handling",
      "title": "Handle Invalid Numeric Values",
      "body": "A CSV field may contain text or an empty value when you expect a number.",
      "code": "age_text = \"twenty\"\n\ntry:\n    age = int(age_text)\n    print(age)\nexcept ValueError:\n    print(\"Age must be a valid number\")",
      "language": "python",
      "output": "Age must be a valid number",
      "bullets": [
        "int() raises ValueError for invalid integer text.",
        "Check values before using them in calculations.",
        "Do not assume every CSV row contains valid data."
      ]
    },
    {
      "kicker": "29 · File Formats",
      "title": "CSV vs JSON",
      "body": "CSV and JSON both store data, but they are designed for different structures.",
      "bullets": [
        "CSV is suitable for rows and columns.",
        "JSON supports nested objects and arrays.",
        "CSV is commonly used for spreadsheets and reports.",
        "JSON is commonly used for APIs and application data.",
        "Choose the format that matches the data structure."
      ]
    },
    {
      "kicker": "30 · Practical Project",
      "title": "Build a Simple Student Report",
      "body": "Use CSV files to create a small student report.",
      "code": "import csv\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for student in reader:\n        name = student[\"name\"]\n        age = int(student[\"age\"])\n        city = student[\"city\"]\n\n        print(f\"{name} is {age} years old and lives in {city}.\")",
      "language": "python",
      "bullets": [
        "Read student records.",
        "Access values using column names.",
        "Convert age to an integer.",
        "Format each record as a readable sentence."
      ]
    },
    {
      "kicker": "31 · Best Practices",
      "title": "Working with CSV Correctly",
      "body": "Follow these practices to make CSV programs reliable and easy to maintain.",
      "bullets": [
        "Use the csv module instead of manually splitting lines.",
        "Use newline=\"\" when opening CSV files.",
        "Use UTF-8 encoding when appropriate.",
        "Use DictReader() and DictWriter() when column names improve readability.",
        "Validate and convert values before calculations.",
        "Do not write headers repeatedly when appending records.",
        "Keep backups before replacing important files.",
        "Handle missing files and invalid data."
      ]
    },
    {
      "kicker": "32 · Practice",
      "title": "Exercise: Create a Product CSV",
      "body": "Create a CSV file that stores information about three products.",
      "bullets": [
        "Create a list of product records.",
        "Each product should have name, price, and quantity.",
        "Use csv.writer() to save the records.",
        "Read the file using csv.reader().",
        "Display every product's name and price."
      ]
    },
    {
      "kicker": "33 · Challenge",
      "title": "Exercise: Calculate Total Inventory Value",
      "body": "Read product records from a CSV file and calculate the total inventory value.",
      "bullets": [
        "Create a products.csv file.",
        "Include name, price, and quantity columns.",
        "Read the records using csv.DictReader().",
        "Convert price to float and quantity to int.",
        "Calculate price multiplied by quantity for each product.",
        "Calculate and display the total value."
      ]
    },
    {
      "kicker": "34 · Quiz",
      "title": "Check Your Understanding",
      "body": "What does CSV stand for?",
      "bullets": [
        "A. Computer Stored Values",
        "B. Comma-Separated Values",
        "C. Common System Variables",
        "D. Code Structure Values"
      ]
    },
    {
      "kicker": "35 · Quiz",
      "title": "Choose the Correct Function",
      "body": "Which function reads CSV rows as lists?",
      "bullets": [
        "A. csv.writer()",
        "B. csv.DictWriter()",
        "C. csv.reader()",
        "D. csv.write()"
      ]
    },
    {
      "kicker": "36 · Quiz",
      "title": "Dictionary-Based Reading",
      "body": "Which function reads each CSV row as a dictionary?",
      "bullets": [
        "A. csv.reader()",
        "B. csv.DictReader()",
        "C. csv.writer()",
        "D. csv.open()"
      ]
    },
    {
      "kicker": "37 · Quiz",
      "title": "Writing Multiple Rows",
      "body": "Which method writes multiple rows to a CSV file?",
      "bullets": [
        "A. writerow()",
        "B. readrow()",
        "C. writerows()",
        "D. readrows()"
      ]
    },
    {
      "kicker": "38 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "CSV stores tabular data in rows and columns.",
        "Python provides the built-in csv module.",
        "reader() returns rows as lists.",
        "DictReader() returns rows as dictionaries.",
        "writer() writes list-based rows.",
        "DictWriter() writes dictionary-based records.",
        "writerow() writes one row; writerows() writes multiple rows.",
        "Use append mode to add records without replacing existing data.",
        "Use newline=\"\" and suitable encoding when opening CSV files."
      ]
    },
    {
      "kicker": "39 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to work with databases in Python.",
      "bullets": [
        "Understand what a database is.",
        "Learn how Python connects to a database.",
        "Store and retrieve structured information.",
        "Explore practical database operations."
      ]
    }
  ],
  "example": {
    "explanation": "This example creates a CSV file with student records, reads the records back using DictReader(), converts the age field to an integer, and displays each student's information.",
    "code": "import csv\n\nstudents = [\n    {\"name\": \"Ali\", \"age\": 20, \"city\": \"Kabul\"},\n    {\"name\": \"Sara\", \"age\": 22, \"city\": \"Herat\"},\n    {\"name\": \"Ahmad\", \"age\": 19, \"city\": \"Kandahar\"}\n]\n\nfieldnames = [\"name\", \"age\", \"city\"]\n\nwith open(\"students.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerows(students)\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for student in reader:\n        print(\n            student[\"name\"],\n            int(student[\"age\"]),\n            student[\"city\"]\n        )",
    "language": "python",
    "output": "Ali 20 Kabul\nSara 22 Herat\nAhmad 19 Kandahar"
  },
  "commonMistakes": [
    "Forgetting to import the csv module.",
    "Using split(',') to process CSV rows instead of csv.reader().",
    "Forgetting newline=\"\" when opening CSV files.",
    "Assuming that values read from CSV are automatically integers or floats.",
    "Using numeric indexes with DictReader() instead of column names.",
    "Using column names that do not match the actual CSV headers.",
    "Writing the header again every time a record is appended.",
    "Using write mode when the intention is to preserve existing records.",
    "Assuming every CSV file uses commas as its delimiter.",
    "Forgetting to use UTF-8 when working with non-English text.",
    "Not handling missing files or invalid numeric values.",
    "Rewriting important CSV files without keeping a backup."
  ],
  "exercise": {
    "question": "Create a products.csv file containing three products. Each product must have a name, price, and quantity. Use DictWriter() to save the products, then use DictReader() to read them. Calculate the total inventory value by multiplying each product's price by its quantity, and display the final total.",
    "hint": "Create a list of dictionaries, define fieldnames, write the records, then read them with DictReader(). Convert price using float() and quantity using int() before calculating."
  },
  "solution": {
    "explanation": "The program writes three product records to a CSV file, reads them back as dictionaries, converts numeric values, calculates each product's inventory value, and adds the results.",
    "code": "import csv\n\nproducts = [\n    {\"name\": \"Laptop\", \"price\": 750, \"quantity\": 2},\n    {\"name\": \"Mouse\", \"price\": 15, \"quantity\": 5},\n    {\"name\": \"Keyboard\", \"price\": 30, \"quantity\": 3}\n]\n\nfieldnames = [\"name\", \"price\", \"quantity\"]\n\nwith open(\"products.csv\", \"w\", encoding=\"utf-8\", newline=\"\") as file:\n    writer = csv.DictWriter(file, fieldnames=fieldnames)\n    writer.writeheader()\n    writer.writerows(products)\n\ntotal_value = 0\n\nwith open(\"products.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for product in reader:\n        price = float(product[\"price\"])\n        quantity = int(product[\"quantity\"])\n        item_value = price * quantity\n        total_value += item_value\n\n        print(product[\"name\"], \"Value:\", item_value)\n\nprint(\"Total inventory value:\", total_value)",
    "output": "Laptop Value: 1500.0\nMouse Value: 75.0\nKeyboard Value: 90.0\nTotal inventory value: 1665.0"
  },
  "quiz": [
    {
      "question": "What does CSV stand for?",
      "options": [
        "Computer Stored Values",
        "Comma-Separated Values",
        "Common System Variables",
        "Code Structure Values"
      ],
      "answer": 1,
      "explanation": "CSV stands for Comma-Separated Values. It is a text format commonly used to store tabular data."
    },
    {
      "question": "Which Python module is used to work with CSV files?",
      "options": [
        "json",
        "math",
        "csv",
        "random"
      ],
      "answer": 2,
      "explanation": "Python's built-in csv module provides functions for reading and writing CSV files."
    },
    {
      "question": "What does csv.reader() return for each row?",
      "options": [
        "A dictionary",
        "A list",
        "A set",
        "A tuple"
      ],
      "answer": 1,
      "explanation": "csv.reader() returns each row as a list of values."
    },
    {
      "question": "Which function reads CSV rows as dictionaries?",
      "options": [
        "csv.reader()",
        "csv.writer()",
        "csv.DictReader()",
        "csv.DictWriter()"
      ],
      "answer": 2,
      "explanation": "DictReader() uses the header row as dictionary keys and returns each record as a dictionary."
    },
    {
      "question": "Which method writes multiple rows?",
      "options": [
        "writerow()",
        "writerows()",
        "readrows()",
        "writeall()"
      ],
      "answer": 1,
      "explanation": "writerows() writes multiple rows from an iterable of row data."
    },
    {
      "question": "Why do we use newline=\"\" when opening CSV files?",
      "options": [
        "To delete empty rows",
        "To convert values into numbers",
        "To let the csv module handle newline characters correctly",
        "To sort the rows"
      ],
      "answer": 2,
      "explanation": "newline=\"\" allows the csv module to handle newline processing and helps avoid extra blank lines on some platforms."
    },
    {
      "question": "What type of value does csv.reader() normally return for a numeric field?",
      "options": [
        "int",
        "float",
        "str",
        "bool"
      ],
      "answer": 2,
      "explanation": "CSV values are normally read as strings. Convert them with int() or float() when numeric operations are required."
    },
    {
      "question": "Which file mode adds records without replacing existing content?",
      "options": [
        "r",
        "w",
        "a",
        "x"
      ],
      "answer": 2,
      "explanation": "Append mode a writes new data at the end of the file and preserves existing content."
    }
  ],
  "takeaways": [
    "CSV is a text format for storing tabular data.",
    "The csv module is built into Python.",
    "reader() returns rows as lists.",
    "DictReader() returns rows as dictionaries.",
    "writer() and DictWriter() write CSV data.",
    "writerow() writes one row, while writerows() writes multiple rows.",
    "Use append mode to preserve existing records.",
    "CSV values are normally read as strings.",
    "Use newline=\"\" when opening CSV files.",
    "Validate and convert data before calculations."
  ],
  "teacherNotes": "Begin by showing a small CSV file and comparing it with a spreadsheet. Explain rows, columns, headers, and delimiters. Demonstrate csv.reader() first, then DictReader() to show why column names can make code easier to understand. Teach writing with writer() and DictWriter(), and explain the difference between write mode and append mode. Emphasize newline=\"\", UTF-8 encoding, and the fact that CSV values are normally strings. Finish with the product inventory exercise and connect CSV to real-world reporting and database exports.",
  "teachingTime": "50-60 minutes"
};
