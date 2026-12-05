
window.lessonData = window.lessonData || {};
window.lessonData[80] = {
  "id": 80,
  "title": "Data Processing",
  "category": "Files and Data",
  "contentStatus": "authored",
  "introduction": "Learn how to collect, clean, transform, filter, analyze, and organize data using Python.",
  "definition": "Data processing is the process of converting raw data into useful and organized information through operations such as cleaning, filtering, sorting, transforming, and calculating.",
  "whyItMatters": "Real-world applications receive data from users, files, APIs, and databases. Data processing helps turn that raw information into accurate reports, useful results, and meaningful decisions.",
  "objectives": [
    "Understand the meaning and stages of data processing.",
    "Work with collections of raw data using Python.",
    "Identify and handle missing or invalid values.",
    "Remove duplicate records.",
    "Filter and sort data using conditions and built-in functions.",
    "Transform values into useful formats.",
    "Calculate totals, averages, minimums, and maximums.",
    "Process records stored in CSV and JSON files.",
    "Build a practical data-processing program."
  ],
  "slides": [
    {
      "kicker": "01 · Introduction",
      "title": "What Is Data Processing?",
      "body": "Data processing means taking raw data and performing operations to make it useful.",
      "bullets": [
        "Raw data may be incomplete or unorganized.",
        "Processing makes data easier to understand.",
        "Python can automate repetitive data tasks.",
        "The result can be a report, summary, or useful information."
      ]
    },
    {
      "kicker": "02 · Real-World Examples",
      "title": "Where Is Data Processing Used?",
      "body": "Almost every application processes data before displaying or using it.",
      "bullets": [
        "A school calculates student grades and averages.",
        "A shop calculates sales and inventory totals.",
        "A hospital organizes patient and appointment records.",
        "A website filters products based on price.",
        "A company prepares monthly financial reports."
      ]
    },
    {
      "kicker": "03 · Data Types",
      "title": "What Is Raw Data?",
      "body": "Raw data is information collected before it has been cleaned or organized.",
      "code": "sales = [120, 250, None, 180, 250, \"invalid\", 300]\n\nprint(sales)",
      "language": "python",
      "output": "[120, 250, None, 180, 250, 'invalid', 300]",
      "bullets": [
        "Some values may be missing.",
        "Some values may have the wrong type.",
        "Some records may be duplicated.",
        "Values may need to be sorted or converted."
      ]
    },
    {
      "kicker": "04 · Processing Stages",
      "title": "Main Stages of Data Processing",
      "body": "A typical data-processing workflow follows several steps.",
      "bullets": [
        "1. Collect data from files, users, APIs, or databases.",
        "2. Inspect the data and understand its structure.",
        "3. Clean missing, duplicated, or invalid values.",
        "4. Transform values into the required format.",
        "5. Analyze data using calculations and conditions.",
        "6. Present the results in reports or visualizations."
      ]
    },
    {
      "kicker": "05 · Collecting Data",
      "title": "Collect Data in Python",
      "body": "Data can be stored in lists, dictionaries, tuples, or read from external sources.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": 92},\n    {\"name\": \"Ahmad\", \"score\": 76}\n]\n\nprint(students)",
      "language": "python",
      "bullets": [
        "A list can store multiple records.",
        "A dictionary can represent one record.",
        "A list of dictionaries is useful for tabular data."
      ]
    },
    {
      "kicker": "06 · Inspecting Data",
      "title": "Understand Your Data First",
      "body": "Before processing data, inspect it to understand what it contains.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": 92},\n    {\"name\": \"Ahmad\", \"score\": 76}\n]\n\nprint(\"Total records:\", len(students))\nprint(\"First record:\", students[0])\nprint(\"Student name:\", students[0][\"name\"])",
      "language": "python",
      "output": "Total records: 3\nFirst record: {'name': 'Ali', 'score': 85}\nStudent name: Ali",
      "bullets": [
        "len() counts the records.",
        "Indexing accesses individual records.",
        "Dictionary keys identify each field.",
        "Inspection helps reveal unexpected data."
      ]
    },
    {
      "kicker": "07 · Cleaning",
      "title": "What Is Data Cleaning?",
      "body": "Data cleaning means identifying and correcting or removing problems in raw data.",
      "bullets": [
        "Remove or handle missing values.",
        "Correct inconsistent formats.",
        "Remove duplicate records when appropriate.",
        "Validate values before using them.",
        "Keep original data when changes must be reversible."
      ]
    },
    {
      "kicker": "08 · Missing Values",
      "title": "Find Missing Values",
      "body": "A missing value may be represented by None, an empty string, or a missing field.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": None},\n    {\"name\": \"Ahmad\", \"score\": 76}\n]\n\nfor student in students:\n    if student[\"score\"] is None:\n        print(student[\"name\"], \"has no score\")",
      "language": "python",
      "output": "Sara has no score",
      "bullets": [
        "None represents the absence of a value.",
        "Use is None to check for None.",
        "An empty string is different from None.",
        "Decide how missing values should be handled."
      ]
    },
    {
      "kicker": "09 · Handling Missing Data",
      "title": "Remove Records with Missing Values",
      "body": "When a record cannot be used without a required value, you may exclude it from processing.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": None},\n    {\"name\": \"Ahmad\", \"score\": 76}\n]\n\nvalid_students = []\n\nfor student in students:\n    if student[\"score\"] is not None:\n        valid_students.append(student)\n\nprint(valid_students)",
      "language": "python",
      "output": "[{'name': 'Ali', 'score': 85}, {'name': 'Ahmad', 'score': 76}]",
      "bullets": [
        "Create a new list for valid records.",
        "Check required values before adding a record.",
        "Do not remove records automatically if missing information can be recovered."
      ]
    },
    {
      "kicker": "10 · Default Values",
      "title": "Replace Missing Values",
      "body": "Sometimes a missing value can be replaced with a suitable default. The choice depends on the meaning of the data.",
      "code": "product = {\n    \"name\": \"Mouse\",\n    \"price\": 15,\n    \"quantity\": None\n}\n\nif product[\"quantity\"] is None:\n    product[\"quantity\"] = 0\n\nprint(product)",
      "language": "python",
      "output": "{'name': 'Mouse', 'price': 15, 'quantity': 0}",
      "bullets": [
        "A default value can make further processing possible.",
        "Only use a default when it is logically correct.",
        "Zero does not always mean that information is missing."
      ]
    },
    {
      "kicker": "11 · Text Cleaning",
      "title": "Remove Extra Spaces",
      "body": "Text values may contain unnecessary spaces at the beginning or end.",
      "code": "names = [\" Ali \", \"Sara  \", \"  Ahmad\"]\n\nclean_names = []\n\nfor name in names:\n    clean_names.append(name.strip())\n\nprint(clean_names)",
      "language": "python",
      "output": "['Ali', 'Sara', 'Ahmad']",
      "bullets": [
        "strip() removes spaces at both ends.",
        "lstrip() removes spaces from the left.",
        "rstrip() removes spaces from the right.",
        "These methods return new strings."
      ]
    },
    {
      "kicker": "12 · Text Cleaning",
      "title": "Standardize Text",
      "body": "The same text may be written with different capitalization. Standardizing it helps comparison and searching.",
      "code": "cities = [\"kabul\", \"KABUL\", \"Kabul\"]\n\nclean_cities = []\n\nfor city in cities:\n    clean_cities.append(city.strip().title())\n\nprint(clean_cities)",
      "language": "python",
      "output": "['Kabul', 'Kabul', 'Kabul']",
      "bullets": [
        "lower() converts text to lowercase.",
        "upper() converts text to uppercase.",
        "title() capitalizes the beginning of words.",
        "Choose a format suitable for the data."
      ]
    },
    {
      "kicker": "13 · Duplicates",
      "title": "Find Duplicate Values",
      "body": "Duplicate data means the same value or record appears more than once.",
      "code": "emails = [\n    \"ali@example.com\",\n    \"sara@example.com\",\n    \"ali@example.com\"\n]\n\nseen = set()\n\ndefault_duplicates = []\n\nfor email in emails:\n    if email in seen:\n        default_duplicates.append(email)\n    else:\n        seen.add(email)\n\nprint(default_duplicates)",
      "language": "python",
      "output": "['ali@example.com']",
      "bullets": [
        "A set stores unique hashable values.",
        "Use membership checks to find repeated values.",
        "Not every repeated value is an error; understand the data first."
      ]
    },
    {
      "kicker": "14 · Removing Duplicates",
      "title": "Remove Duplicate Values",
      "body": "Use a set to remove repeated values when the original order is not important.",
      "code": "numbers = [10, 20, 10, 30, 20, 40]\n\nunique_numbers = list(set(numbers))\n\nprint(unique_numbers)",
      "language": "python",
      "output": "A list containing 10, 20, 30, and 40 in no guaranteed order.",
      "bullets": [
        "set() keeps unique hashable values.",
        "Converting the set back to a list gives a list of unique values.",
        "A set does not guarantee the original list order.",
        "Use a different method if order must be preserved."
      ]
    },
    {
      "kicker": "15 · Preserve Order",
      "title": "Remove Duplicates and Keep the Original Order",
      "body": "Use a set for checking and a list for storing values in their first-seen order.",
      "code": "numbers = [10, 20, 10, 30, 20, 40]\n\nunique_numbers = []\nseen = set()\n\nfor number in numbers:\n    if number not in seen:\n        unique_numbers.append(number)\n        seen.add(number)\n\nprint(unique_numbers)",
      "language": "python",
      "output": "[10, 20, 30, 40]"
    },
    {
      "kicker": "16 · Filtering",
      "title": "Filter Data with Conditions",
      "body": "Filtering selects only the records that satisfy a condition.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": 92},\n    {\"name\": \"Ahmad\", \"score\": 65}\n]\n\npassed = []\n\nfor student in students:\n    if student[\"score\"] >= 70:\n        passed.append(student)\n\nprint(passed)",
      "language": "python",
      "output": "[{'name': 'Ali', 'score': 85}, {'name': 'Sara', 'score': 92}]",
      "bullets": [
        "Use if to define the filtering condition.",
        "Append matching records to a new list.",
        "Filtering does not need to change the original list."
      ]
    },
    {
      "kicker": "17 · Filtering",
      "title": "Filter with List Comprehension",
      "body": "List comprehensions provide a shorter way to create filtered lists.",
      "code": "numbers = [10, 15, 20, 25, 30]\n\neven_numbers = [number for number in numbers if number % 2 == 0]\n\nprint(even_numbers)",
      "language": "python",
      "output": "[10, 20, 30]",
      "bullets": [
        "The expression is evaluated for each item.",
        "The if condition decides which items are included.",
        "Use a normal loop when the logic becomes complex."
      ]
    },
    {
      "kicker": "18 · Sorting",
      "title": "Sort Numeric Data",
      "body": "Sorting arranges values in ascending or descending order.",
      "code": "numbers = [40, 10, 30, 20]\n\nprint(sorted(numbers))\nprint(sorted(numbers, reverse=True))",
      "language": "python",
      "output": "[10, 20, 30, 40]\n[40, 30, 20, 10]",
      "bullets": [
        "sorted() returns a new sorted list.",
        "reverse=True sorts in descending order.",
        "The original list remains unchanged."
      ]
    },
    {
      "kicker": "19 · Sorting Records",
      "title": "Sort Dictionaries by a Field",
      "body": "Use the key parameter to sort records according to a dictionary value.",
      "code": "students = [\n    {\"name\": \"Ali\", \"score\": 85},\n    {\"name\": \"Sara\", \"score\": 92},\n    {\"name\": \"Ahmad\", \"score\": 76}\n]\n\nresult = sorted(students, key=lambda student: student[\"score\"])\n\nfor student in result:\n    print(student[\"name\"], student[\"score\"])",
      "language": "python",
      "output": "Ahmad 76\nAli 85\nSara 92",
      "bullets": [
        "key tells sorted() which value to compare.",
        "lambda provides a small function.",
        "reverse=True can sort the highest score first."
      ]
    },
    {
      "kicker": "20 · Transformation",
      "title": "Transform Data Values",
      "body": "Transformation changes data into a format that is more useful for processing.",
      "code": "prices = [10, 20, 30]\n\nprices_with_tax = []\n\nfor price in prices:\n    prices_with_tax.append(price * 1.10)\n\nprint(prices_with_tax)",
      "language": "python",
      "output": "[11.0, 22.0, 33.0]",
      "bullets": [
        "Convert values to the required data type.",
        "Apply formulas or business rules.",
        "Standardize text and dates.",
        "Keep the original values if they may be needed later."
      ]
    },
    {
      "kicker": "21 · Mapping",
      "title": "Transform Data with map()",
      "body": "The map() function applies a function to every item in an iterable.",
      "code": "numbers = [1, 2, 3, 4]\n\ndoubled = list(map(lambda number: number * 2, numbers))\n\nprint(doubled)",
      "language": "python",
      "output": "[2, 4, 6, 8]",
      "bullets": [
        "map() applies a function to each item.",
        "In Python 3, map() returns an iterator.",
        "list() converts the results into a list.",
        "A list comprehension is often easier to read for simple transformations."
      ]
    },
    {
      "kicker": "22 · Calculations",
      "title": "Calculate the Total",
      "body": "Use sum() to calculate the total of numeric values.",
      "code": "sales = [120, 250, 180, 300]\n\ntotal = sum(sales)\n\nprint(\"Total sales:\", total)",
      "language": "python",
      "output": "Total sales: 850",
      "bullets": [
        "sum() adds numeric values.",
        "The input should contain compatible numeric values.",
        "Clean or convert data before calculating totals."
      ]
    },
    {
      "kicker": "23 · Statistics",
      "title": "Find Minimum, Maximum, and Average",
      "body": "Basic calculations help summarize a collection of numeric data.",
      "code": "scores = [85, 92, 76, 88, 79]\n\nprint(\"Minimum:\", min(scores))\nprint(\"Maximum:\", max(scores))\nprint(\"Average:\", sum(scores) / len(scores))",
      "language": "python",
      "output": "Minimum: 76\nMaximum: 92\nAverage: 84.0",
      "bullets": [
        "min() returns the smallest value.",
        "max() returns the largest value.",
        "sum() calculates the total.",
        "Divide the total by the number of values to calculate the average."
      ]
    },
    {
      "kicker": "24 · Counting",
      "title": "Count Items by Category",
      "body": "A dictionary can count how many times each category appears.",
      "code": "cities = [\"Kabul\", \"Herat\", \"Kabul\", \"Kandahar\", \"Herat\", \"Kabul\"]\n\ncounts = {}\n\nfor city in cities:\n    counts[city] = counts.get(city, 0) + 1\n\nprint(counts)",
      "language": "python",
      "output": "{'Kabul': 3, 'Herat': 2, 'Kandahar': 1}",
      "bullets": [
        "A dictionary stores each category as a key.",
        "get(key, 0) returns zero when the key does not exist.",
        "Increase the count for every occurrence."
      ]
    },
    {
      "kicker": "25 · Aggregation",
      "title": "Group and Summarize Data",
      "body": "Aggregation combines multiple records to produce a summary.",
      "code": "sales = [\n    {\"city\": \"Kabul\", \"amount\": 100},\n    {\"city\": \"Herat\", \"amount\": 80},\n    {\"city\": \"Kabul\", \"amount\": 150}\n]\n\ntotals = {}\n\nfor sale in sales:\n    city = sale[\"city\"]\n    amount = sale[\"amount\"]\n    totals[city] = totals.get(city, 0) + amount\n\nprint(totals)",
      "language": "python",
      "output": "{'Kabul': 250, 'Herat': 80}",
      "bullets": [
        "Group records using a shared field.",
        "Add values belonging to the same group.",
        "Use dictionaries to store group totals."
      ]
    },
    {
      "kicker": "26 · Data Validation",
      "title": "Validate Data Before Processing",
      "body": "Validation checks whether data follows the rules required by an application.",
      "code": "age = 20\n\nif isinstance(age, int) and 0 <= age <= 120:\n    print(\"Valid age\")\nelse:\n    print(\"Invalid age\")",
      "language": "python",
      "output": "Valid age",
      "bullets": [
        "Check the data type.",
        "Check allowed ranges.",
        "Check required fields.",
        "Reject or report values that do not meet the rules."
      ]
    },
    {
      "kicker": "27 · Safe Conversion",
      "title": "Convert Data Safely",
      "body": "When data comes from files or users, numeric conversion may fail. Handle invalid values.",
      "code": "values = [\"10\", \"25\", \"invalid\", \"40\"]\n\nnumbers = []\n\nfor value in values:\n    try:\n        numbers.append(int(value))\n    except ValueError:\n        print(\"Skipped invalid value:\", value)\n\nprint(numbers)",
      "language": "python",
      "output": "Skipped invalid value: invalid\n[10, 25, 40]",
      "bullets": [
        "int() converts valid integer text.",
        "ValueError occurs when text cannot be converted.",
        "Handle invalid values according to the application's rules.",
        "Do not silently discard important errors."
      ]
    },
    {
      "kicker": "28 · Working with CSV",
      "title": "Process Data from a CSV File",
      "body": "CSV files can be read into Python and processed using dictionaries and loops.",
      "code": "import csv\n\nstudents = []\n\nwith open(\"students.csv\", \"r\", encoding=\"utf-8\", newline=\"\") as file:\n    reader = csv.DictReader(file)\n\n    for row in reader:\n        row[\"score\"] = int(row[\"score\"])\n        students.append(row)\n\nfor student in students:\n    if student[\"score\"] >= 80:\n        print(student[\"name\"], student[\"score\"])",
      "language": "python",
      "bullets": [
        "DictReader() reads each row as a dictionary.",
        "Convert numeric fields before calculations.",
        "Store processed records in a list.",
        "Filter or summarize the data after reading."
      ]
    },
    {
      "kicker": "29 · Working with JSON",
      "title": "Process Data from a JSON File",
      "body": "JSON data can be loaded into Python and processed like normal dictionaries and lists.",
      "code": "import json\n\nwith open(\"products.json\", \"r\", encoding=\"utf-8\") as file:\n    products = json.load(file)\n\nfor product in products:\n    if product[\"quantity\"] < 10:\n        print(product[\"name\"], \"needs restocking\")",
      "language": "python",
      "bullets": [
        "json.load() reads JSON from a file.",
        "JSON arrays become Python lists.",
        "JSON objects become Python dictionaries.",
        "Use normal Python operations to process the data."
      ]
    },
    {
      "kicker": "30 · Practical Example",
      "title": "Calculate Product Inventory Value",
      "body": "A shop can process product records to calculate the value of its inventory.",
      "code": "products = [\n    {\"name\": \"Laptop\", \"price\": 750, \"quantity\": 2},\n    {\"name\": \"Mouse\", \"price\": 15, \"quantity\": 5},\n    {\"name\": \"Keyboard\", \"price\": 30, \"quantity\": 3}\n]\n\ntotal_value = 0\n\nfor product in products:\n    value = product[\"price\"] * product[\"quantity\"]\n    total_value += value\n    print(product[\"name\"], value)\n\nprint(\"Total inventory value:\", total_value)",
      "language": "python",
      "output": "Laptop 1500\nMouse 75\nKeyboard 90\nTotal inventory value: 1665",
      "bullets": [
        "Each product has a price and quantity.",
        "Multiply price by quantity to get the item's value.",
        "Add each item's value to the total."
      ]
    },
    {
      "kicker": "31 · Practical Workflow",
      "title": "Build a Complete Processing Pipeline",
      "body": "Combine cleaning, validation, filtering, and calculations into one workflow.",
      "code": "raw_scores = [\"85\", \"92\", \"invalid\", \"76\", \"\", \"88\"]\n\nvalid_scores = []\n\nfor value in raw_scores:\n    try:\n        score = int(value)\n        if 0 <= score <= 100:\n            valid_scores.append(score)\n    except ValueError:\n        continue\n\npassed_scores = [score for score in valid_scores if score >= 70]\n\nprint(\"Valid scores:\", valid_scores)\nprint(\"Passed scores:\", passed_scores)\nprint(\"Average:\", sum(valid_scores) / len(valid_scores))",
      "language": "python",
      "output": "Valid scores: [85, 92, 76, 88]\nPassed scores: [85, 92, 76, 88]\nAverage: 85.25",
      "bullets": [
        "Convert raw values into numbers.",
        "Reject invalid values and out-of-range scores.",
        "Filter the valid records.",
        "Calculate summary statistics."
      ]
    },
    {
      "kicker": "32 · Efficiency",
      "title": "Process Large Data Carefully",
      "body": "Large datasets require attention to memory use and processing efficiency.",
      "bullets": [
        "Process records one at a time when possible.",
        "Avoid loading very large files entirely into memory.",
        "Use generators and file iteration where appropriate.",
        "Avoid repeating expensive calculations unnecessarily.",
        "Use a database or specialized data tools when the dataset grows beyond simple processing."
      ]
    },
    {
      "kicker": "33 · Best Practices",
      "title": "Good Data Processing Practices",
      "body": "Reliable data processing requires clear rules and careful handling of information.",
      "bullets": [
        "Understand the data before changing it.",
        "Keep a backup of important source data.",
        "Validate values before calculations.",
        "Handle missing and invalid values intentionally.",
        "Avoid changing original data unnecessarily.",
        "Use clear variable names and small functions.",
        "Test your processing steps with different inputs.",
        "Keep track of records that were rejected or changed."
      ]
    },
    {
      "kicker": "34 · Practice",
      "title": "Exercise: Process Student Scores",
      "body": "Create a program that processes a list of student scores.",
      "bullets": [
        "Start with scores: [85, 92, 65, 78, 92, None, 55].",
        "Remove missing values.",
        "Remove duplicate scores.",
        "Sort the remaining scores from highest to lowest.",
        "Calculate the total and average.",
        "Display scores that are 70 or higher."
      ]
    },
    {
      "kicker": "35 · Challenge",
      "title": "Exercise: Process Sales Records",
      "body": "Create a program that summarizes sales by city.",
      "bullets": [
        "Create a list of dictionaries containing city and amount.",
        "Use at least four sales records.",
        "Calculate the total sales for each city.",
        "Find the city with the highest total.",
        "Display the overall sales total."
      ]
    },
    {
      "kicker": "36 · Quiz",
      "title": "Check Your Understanding",
      "body": "What is the main purpose of data processing?",
      "bullets": [
        "A. To make programs longer.",
        "B. To convert raw data into useful information.",
        "C. To delete every record.",
        "D. To create Python modules."
      ]
    },
    {
      "kicker": "37 · Quiz",
      "title": "Handling Missing Data",
      "body": "Which expression checks whether a value is None?",
      "bullets": [
        "A. value == empty",
        "B. value is None",
        "C. value = None",
        "D. value is empty"
      ]
    },
    {
      "kicker": "38 · Quiz",
      "title": "Filtering Data",
      "body": "Which function returns a new sorted list?",
      "bullets": [
        "A. sort()",
        "B. sorted()",
        "C. filter()",
        "D. sum()"
      ]
    },
    {
      "kicker": "39 · Quiz",
      "title": "Data Calculations",
      "body": "Which built-in function calculates the total of numeric values?",
      "bullets": [
        "A. len()",
        "B. max()",
        "C. sum()",
        "D. type()"
      ]
    },
    {
      "kicker": "40 · Summary",
      "title": "Key Takeaways",
      "bullets": [
        "Data processing turns raw data into useful information.",
        "Inspect data before processing it.",
        "Clean missing, duplicated, and inconsistent values.",
        "Validate data before using it.",
        "Filter records using conditions.",
        "Sort values using sorted().",
        "Transform data using loops, functions, and comprehensions.",
        "Use sum(), min(), max(), and len() for calculations.",
        "Process CSV and JSON data using Python's built-in modules."
      ]
    },
    {
      "kicker": "41 · Next Lesson",
      "title": "What Comes Next?",
      "body": "Next, we will learn how to use Python libraries to work with more advanced data tasks.",
      "bullets": [
        "Understand what external libraries are.",
        "Explore useful Python packages.",
        "Learn how libraries extend Python's capabilities.",
        "Prepare for practical projects."
      ]
    }
  ],
  "example": {
    "explanation": "This example processes student records by removing missing and invalid scores, cleaning names, filtering passing students, and calculating the average score.",
    "code": "students = [\n    {\"name\": \" Ali \", \"score\": \"85\"},\n    {\"name\": \"Sara\", \"score\": \"92\"},\n    {\"name\": \"Ahmad\", \"score\": None},\n    {\"name\": \"Mina\", \"score\": \"invalid\"},\n    {\"name\": \"Omar\", \"score\": \"65\"}\n]\n\nvalid_students = []\n\nfor student in students:\n    name = student[\"name\"].strip()\n    score_text = student[\"score\"]\n\n    if score_text is None:\n        continue\n\n    try:\n        score = int(score_text)\n    except ValueError:\n        continue\n\n    if 0 <= score <= 100:\n        valid_students.append({\"name\": name, \"score\": score})\n\npassed_students = [student for student in valid_students if student[\"score\"] >= 70]\n\naverage = sum(student[\"score\"] for student in valid_students) / len(valid_students)\n\nprint(\"Valid students:\", valid_students)\nprint(\"Passed students:\", passed_students)\nprint(\"Average score:\", average)",
    "language": "python",
    "output": "Valid students: [{'name': 'Ali', 'score': 85}, {'name': 'Sara', 'score': 92}, {'name': 'Omar', 'score': 65}]\nPassed students: [{'name': 'Ali', 'score': 85}, {'name': 'Sara', 'score': 92}]\nAverage score: 80.66666666666667"
  },
  "commonMistakes": [
    "Processing data without first understanding its structure.",
    "Assuming every value has the expected data type.",
    "Using == None instead of the recommended is None check.",
    "Converting invalid text to numbers without handling ValueError.",
    "Removing missing values without considering their meaning.",
    "Removing duplicates when repeated records are actually valid.",
    "Using set() when the original order must be preserved.",
    "Changing the original data when a separate processed result would be safer.",
    "Calculating an average when there are no valid records.",
    "Sorting dictionaries without specifying which field should be compared.",
    "Ignoring invalid records without keeping track of them.",
    "Assuming data from CSV or JSON is automatically clean and valid."
  ],
  "exercise": {
    "question": "Create a sales-processing program using the following records: [{'city': 'Kabul', 'amount': 100}, {'city': 'Herat', 'amount': 80}, {'city': 'Kabul', 'amount': 150}, {'city': 'Kandahar', 'amount': 70}, {'city': 'Herat', 'amount': 120}]. Calculate total sales for each city, calculate overall sales, and display the city with the highest sales.",
    "hint": "Create an empty dictionary for city totals. Loop through the records and add each amount using totals.get(city, 0) + amount. Use max() with the dictionary key to find the city with the highest total."
  },
  "solution": {
    "explanation": "The program groups sales by city using a dictionary, calculates each city's total, finds the highest-selling city, and calculates the overall total.",
    "code": "sales = [\n    {\"city\": \"Kabul\", \"amount\": 100},\n    {\"city\": \"Herat\", \"amount\": 80},\n    {\"city\": \"Kabul\", \"amount\": 150},\n    {\"city\": \"Kandahar\", \"amount\": 70},\n    {\"city\": \"Herat\", \"amount\": 120}\n]\n\ncity_totals = {}\n\noverall_total = 0\n\nfor sale in sales:\n    city = sale[\"city\"]\n    amount = sale[\"amount\"]\n\n    city_totals[city] = city_totals.get(city, 0) + amount\n    overall_total += amount\n\nfor city, total in city_totals.items():\n    print(city, total)\n\nbest_city = max(city_totals, key=city_totals.get)\n\nprint(\"Overall sales:\", overall_total)\nprint(\"Highest sales city:\", best_city)",
    "output": "Kabul 250\nHerat 200\nKandahar 70\nOverall sales: 520\nHighest sales city: Kabul"
  },
  "quiz": [
    {
      "question": "What is the main purpose of data processing?",
      "options": [
        "To make programs longer",
        "To convert raw data into useful information",
        "To delete every record",
        "To create Python modules"
      ],
      "answer": 1,
      "explanation": "Data processing transforms raw information into organized and useful results."
    },
    {
      "question": "Which expression correctly checks whether a value is None?",
      "options": [
        "value == empty",
        "value is None",
        "value = None",
        "value is empty"
      ],
      "answer": 1,
      "explanation": "The recommended way to check for None is using the identity comparison value is None."
    },
    {
      "question": "Which string method removes spaces from both ends?",
      "options": [
        "split()",
        "strip()",
        "replace()",
        "join()"
      ],
      "answer": 1,
      "explanation": "strip() returns a string with leading and trailing whitespace removed."
    },
    {
      "question": "Which built-in function returns a new sorted list?",
      "options": [
        "sort()",
        "sorted()",
        "filter()",
        "sum()"
      ],
      "answer": 1,
      "explanation": "sorted() returns a new sorted list, while list.sort() changes the list in place."
    },
    {
      "question": "Which function calculates the total of numeric values?",
      "options": [
        "len()",
        "max()",
        "sum()",
        "type()"
      ],
      "answer": 2,
      "explanation": "sum() adds the values in an iterable of numbers."
    },
    {
      "question": "Which exception may occur when converting invalid text with int()?",
      "options": [
        "TypeError",
        "ValueError",
        "IndexError",
        "KeyError"
      ],
      "answer": 1,
      "explanation": "int() raises ValueError when a string does not represent a valid integer."
    },
    {
      "question": "What is aggregation?",
      "options": [
        "Deleting all records",
        "Combining records to produce a summary",
        "Changing every value into text",
        "Creating a new Python file"
      ],
      "answer": 1,
      "explanation": "Aggregation combines data, often using totals, counts, or averages, to produce a summary."
    },
    {
      "question": "Why should you inspect data before processing it?",
      "options": [
        "To make the program slower",
        "To understand its structure and identify problems",
        "To remove all dictionaries",
        "To avoid using loops"
      ],
      "answer": 1,
      "explanation": "Inspecting data helps identify its structure, missing values, unexpected types, and other issues before processing."
    }
  ],
  "takeaways": [
    "Data processing turns raw data into useful information.",
    "Inspect data before changing it.",
    "Clean missing, invalid, duplicated, and inconsistent values.",
    "Use strip(), lower(), and upper() to standardize text.",
    "Use conditions and list comprehensions to filter data.",
    "Use sorted() to create sorted results.",
    "Use sum(), min(), max(), and len() for basic calculations.",
    "Use dictionaries to group and summarize records.",
    "Validate and convert values before calculations.",
    "Keep important source data safe and test processing steps."
  ],
  "teacherNotes": "Start with a practical example containing student scores or shop sales. Ask students what problems they notice in the raw data: missing values, repeated values, spaces, and invalid text. Teach the workflow in stages: inspect, clean, validate, transform, filter, calculate, and summarize. Reuse concepts students already know, especially lists, dictionaries, loops, conditions, functions, and exceptions. Explain that removing duplicates or missing values is not always correct; the decision depends on the meaning of the data. Finish with the sales-by-city exercise and ask students to explain each processing step.",
  "teachingTime": "50-60 minutes"
};
