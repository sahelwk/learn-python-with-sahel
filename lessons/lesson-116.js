
window.lessonData = window.lessonData || {};
window.lessonData[116] = {
  "id": 116,
  "title": "JSON APIs",
  "category": "Authentication and APIs",
  "contentStatus": "authored",
  "introduction": "JSON is a lightweight data format commonly used to exchange information between applications. Many APIs return JSON when a client requests data and accept JSON when a client sends information. Python and Django can work with JSON to build applications that communicate with other systems.",
  "definition": "JSON (JavaScript Object Notation) is a lightweight text-based data format used to represent and exchange structured information between applications. A JSON API is an API that uses JSON as a data format for requests, responses, or both.",
  "whyItMatters": "JSON is one of the most common formats used by modern APIs. Understanding JSON helps developers connect frontend applications, mobile apps, Django backends, and external services. It also teaches students how to exchange structured data instead of returning only plain text or HTML.",
  "objectives": [
    "Explain what JSON is and why APIs use it.",
    "Understand JSON objects, arrays, keys, values, and data types.",
    "Recognize the difference between JSON and Python dictionaries.",
    "Convert JSON strings into Python objects and Python objects into JSON strings.",
    "Send and receive JSON data using the Python requests package.",
    "Create a simple JSON response using Django.",
    "Understand Content-Type and application/json."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Is JSON?",
      "body": "JSON stands for JavaScript Object Notation. It is a text format used to store and exchange structured data. Despite its name, JSON is not limited to JavaScript. Python, PHP, Java, C#, and many other languages can use it.",
      "bullets": [
        "JSON is a data format, not a programming language.",
        "It is readable by humans.",
        "It is easy for applications to process.",
        "It is commonly used in web APIs."
      ],
      "code": "{\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"city\": \"Kabul\"\n}",
      "language": "json",
      "output": "A JSON object containing a person's name, age, and city."
    },
    {
      "kicker": "Real-life example",
      "title": "Why Do APIs Use JSON?",
      "body": "Imagine a mobile application wants to display a list of students stored on a Django server. The server can return student information as JSON. The mobile application can read that JSON and display the information on its screen.",
      "bullets": [
        "The mobile app sends an HTTP request.",
        "The Django server receives the request.",
        "The server gets student information.",
        "The server returns JSON.",
        "The mobile app reads and displays the information."
      ],
      "note": "JSON allows applications written in different programming languages to exchange information using a shared format."
    },
    {
      "kicker": "JSON Structure",
      "title": "JSON Objects",
      "body": "A JSON object stores information as key-value pairs. It starts with an opening curly bracket and ends with a closing curly bracket.",
      "bullets": [
        "Keys are strings written inside double quotation marks.",
        "A colon separates each key from its value.",
        "Commas separate key-value pairs.",
        "An object can contain different data types."
      ],
      "code": "{\n    \"name\": \"Sara\",\n    \"age\": 22,\n    \"is_active\": true\n}",
      "language": "json",
      "output": "name = Sara\nage = 22\nis_active = true"
    },
    {
      "kicker": "JSON Structure",
      "title": "JSON Arrays",
      "body": "A JSON array stores an ordered collection of values. It starts with square brackets. An array can contain strings, numbers, objects, or other valid JSON values.",
      "bullets": [
        "Arrays use square brackets.",
        "Items are separated by commas.",
        "Array positions start from zero when accessed by most programming languages.",
        "An array can contain multiple objects."
      ],
      "code": "[\n    \"Ahmad\",\n    \"Sara\",\n    \"Ali\"\n]",
      "language": "json",
      "output": "An array containing three student names."
    },
    {
      "kicker": "JSON Structure",
      "title": "An Array of Objects",
      "body": "APIs often return a list of records. Each record is represented as an object, and all objects are placed inside an array.",
      "bullets": [
        "The outer square brackets represent the list.",
        "Each curly-bracket section represents one student.",
        "Each student has keys such as id, name, and age."
      ],
      "code": "[\n    {\n        \"id\": 1,\n        \"name\": \"Ahmad\",\n        \"age\": 20\n    },\n    {\n        \"id\": 2,\n        \"name\": \"Sara\",\n        \"age\": 22\n    }\n]",
      "language": "json",
      "output": "A list containing two student objects."
    },
    {
      "kicker": "Data Types",
      "title": "JSON Data Types",
      "body": "JSON supports a small set of data types. Every value in a JSON document must follow JSON syntax and use a supported type.",
      "bullets": [
        "String: \"Ahmad\"",
        "Number: 20 or 3.5",
        "Boolean: true or false",
        "Null: null",
        "Object: { }",
        "Array: [ ]"
      ],
      "code": "{\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"height\": 1.75,\n    \"is_student\": true,\n    \"middle_name\": null,\n    \"skills\": [\"Python\", \"Django\"],\n    \"address\": {\n        \"city\": \"Kabul\"\n    }\n}",
      "language": "json",
      "output": "One object containing strings, numbers, a boolean, null, an array, and a nested object."
    },
    {
      "kicker": "Important Difference",
      "title": "JSON vs Python Dictionary",
      "body": "JSON and Python dictionaries look similar, but they are not the same thing. JSON is a text format, while a Python dictionary is an object inside a Python program.",
      "bullets": [
        "JSON strings use double quotation marks.",
        "Python dictionaries can use single or double quotation marks for strings.",
        "JSON uses true and false; Python uses True and False.",
        "JSON uses null; Python uses None.",
        "JSON object keys must be strings."
      ],
      "code": "Python dictionary:\nstudent = {\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": True\n}\n\nJSON text:\n{\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": true\n}",
      "language": "python",
      "output": "Python value: True\nJSON value: true",
      "note": "The Python code and JSON text are two separate examples. Do not paste the JSON object directly as Python code."
    },
    {
      "kicker": "Python JSON",
      "title": "The json Module",
      "body": "Python provides a built-in module called json. We can use it to convert between JSON text and Python objects. There is no need to install an additional package.",
      "bullets": [
        "import json loads the JSON module.",
        "json.loads() converts JSON text into a Python object.",
        "json.dumps() converts a Python object into JSON text.",
        "The letter s means string."
      ],
      "code": "import json\n\njson_text = '{\"name\": \"Ahmad\", \"age\": 20}'\n\nstudent = json.loads(json_text)\n\nprint(student)\nprint(student[\"name\"])\nprint(type(student))",
      "language": "python",
      "output": "{'name': 'Ahmad', 'age': 20}\nAhmad\n<class 'dict'>"
    },
    {
      "kicker": "Python JSON",
      "title": "json.loads() – JSON Text to Python",
      "body": "Use json.loads() when JSON data is already available as a string. Python converts the JSON object into a dictionary and a JSON array into a list.",
      "bullets": [
        "Input: a JSON string.",
        "Output: a Python object.",
        "JSON object becomes dict.",
        "JSON array becomes list.",
        "JSON true and false become True and False."
      ],
      "code": "import json\n\njson_text = '{\"name\": \"Sara\", \"age\": 22, \"active\": true}'\n\nstudent = json.loads(json_text)\n\nprint(student[\"name\"])\nprint(student[\"age\"])\nprint(student[\"active\"])",
      "language": "python",
      "output": "Sara\n22\nTrue"
    },
    {
      "kicker": "Python JSON",
      "title": "json.dumps() – Python to JSON Text",
      "body": "Use json.dumps() when we want to convert a Python object into JSON text. This is useful when preparing data for an API or another application.",
      "bullets": [
        "Input: a Python dictionary or list.",
        "Output: a JSON-formatted string.",
        "JSON strings use double quotation marks.",
        "Python True becomes JSON true.",
        "Python None becomes JSON null."
      ],
      "code": "import json\n\nstudent = {\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": True\n}\n\njson_text = json.dumps(student)\n\nprint(json_text)\nprint(type(json_text))",
      "language": "python",
      "output": "{\"name\": \"Ahmad\", \"age\": 20, \"active\": true}\n<class 'str'>"
    },
    {
      "kicker": "Python JSON",
      "title": "json.load() and json.dump()",
      "body": "The json module also provides functions for working directly with files. load() reads JSON from a file, while dump() writes Python data to a file in JSON format.",
      "bullets": [
        "json.load(file) reads JSON from an opened file.",
        "json.dump(data, file) writes data to an opened file.",
        "loads() and dumps() work with strings.",
        "load() and dump() work with file objects."
      ],
      "code": "import json\n\nstudent = {\n    \"name\": \"Ahmad\",\n    \"age\": 20\n}\n\n# Save data to a file\nwith open(\"student.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(student, file, indent=4)\n\n# Read data from the file\nwith open(\"student.json\", \"r\", encoding=\"utf-8\") as file:\n    loaded_student = json.load(file)\n\nprint(loaded_student)",
      "language": "python",
      "output": "{'name': 'Ahmad', 'age': 20}"
    },
    {
      "kicker": "API Communication",
      "title": "What Is a JSON API Response?",
      "body": "When a client sends a request to an API, the server can return a response containing JSON. The response includes an HTTP status code, headers, and a body containing the JSON text.",
      "bullets": [
        "Status code describes the request result.",
        "Content-Type identifies the response format.",
        "The response body contains the returned data.",
        "The client parses the JSON body."
      ],
      "code": "HTTP/1.1 200 OK\nContent-Type: application/json\n\n{\n    \"id\": 1,\n    \"name\": \"Ahmad\",\n    \"age\": 20\n}",
      "language": "http",
      "output": "The server successfully returned student information in JSON format."
    },
    {
      "kicker": "HTTP Headers",
      "title": "What Is Content-Type?",
      "body": "Content-Type is an HTTP header that tells the receiver what kind of data is in the message body.",
      "bullets": [
        "application/json means JSON data.",
        "text/html means HTML content.",
        "text/plain means plain text.",
        "A request can use Content-Type to describe the data it sends."
      ],
      "code": "Content-Type: application/json",
      "language": "http",
      "output": "The message body is JSON data.",
      "note": "Content-Type describes the body being sent. Accept is another header that can tell a server which response formats the client can accept."
    },
    {
      "kicker": "API Communication",
      "title": "Send JSON Using Python requests",
      "body": "The requests package can send JSON data to an API. Use the json parameter to send a Python dictionary as JSON.",
      "bullets": [
        "Prepare a Python dictionary.",
        "Call requests.post().",
        "Pass the dictionary using json=data.",
        "requests sets the JSON Content-Type header for this request.",
        "Check the response."
      ],
      "code": "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts\"\ndata = {\n    \"title\": \"Learning Python\",\n    \"body\": \"JSON is useful for APIs\",\n    \"userId\": 1\n}\n\nresponse = requests.post(url, json=data, timeout=10)\nprint(response.status_code)\nprint(response.json())",
      "language": "python",
      "output": "201\n{'title': 'Learning Python', 'body': 'JSON is useful for APIs', 'userId': 1, 'id': 101}",
      "note": "JSONPlaceholder simulates creation. The returned ID is part of its test response; the data is not permanently saved."
    },
    {
      "kicker": "API Communication",
      "title": "Receive JSON Using Python requests",
      "body": "When an API returns JSON, requests provides the .json() method to parse the response body into Python objects.",
      "bullets": [
        "Send a GET request.",
        "Check the status code.",
        "Call response.json() when the body contains valid JSON.",
        "Access values like a dictionary."
      ],
      "code": "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/users/1\"\nresponse = requests.get(url, timeout=10)\n\nif response.status_code == 200:\n    user = response.json()\n    print(user[\"name\"])\n    print(user[\"email\"])\nelse:\n    print(\"Request failed:\", response.status_code)",
      "language": "python",
      "output": "Leanne Graham\nSincere@april.biz",
      "note": "The example requires an internet connection. response.json() can raise an error if the response body is not valid JSON."
    },
    {
      "kicker": "JSON in Django",
      "title": "Return JSON from Django",
      "body": "Django provides JsonResponse to return Python dictionaries as JSON responses. It is useful when building a simple API endpoint.",
      "bullets": [
        "Import JsonResponse.",
        "Create a Python dictionary.",
        "Return JsonResponse(data).",
        "Django converts the dictionary into JSON.",
        "The response Content-Type is application/json."
      ],
      "code": "from django.http import JsonResponse\n\ndef student_api(request):\n    student = {\n        \"id\": 1,\n        \"name\": \"Ahmad\",\n        \"age\": 20\n    }\n    return JsonResponse(student)",
      "language": "python",
      "output": "{\n    \"id\": 1,\n    \"name\": \"Ahmad\",\n    \"age\": 20\n}",
      "note": "JsonResponse expects a dictionary by default. For a top-level list, use JsonResponse(data, safe=False)."
    },
    {
      "kicker": "JSON in Django",
      "title": "Return a List of Students",
      "body": "A JSON API often needs to return multiple records. JsonResponse normally expects a dictionary, so use safe=False when the top-level data is a list.",
      "bullets": [
        "Create a list of dictionaries.",
        "Each dictionary represents one student.",
        "Pass the list to JsonResponse.",
        "Set safe=False because the top-level value is a list."
      ],
      "code": "from django.http import JsonResponse\n\ndef student_list_api(request):\n    students = [\n        {\"id\": 1, \"name\": \"Ahmad\"},\n        {\"id\": 2, \"name\": \"Sara\"},\n        {\"id\": 3, \"name\": \"Ali\"}\n    ]\n    return JsonResponse(students, safe=False)",
      "language": "python",
      "output": "[\n    {\"id\": 1, \"name\": \"Ahmad\"},\n    {\"id\": 2, \"name\": \"Sara\"},\n    {\"id\": 3, \"name\": \"Ali\"}\n]"
    },
    {
      "kicker": "JSON in Django",
      "title": "Read JSON from a Django Request",
      "body": "When a client sends JSON in the request body, Django does not automatically place that data inside request.POST. We can read request.body and parse it using json.loads().",
      "bullets": [
        "The client sends a JSON request body.",
        "Django receives the raw body in request.body.",
        "Decode the bytes into text.",
        "Use json.loads() to create a Python object.",
        "Validate the data before using it."
      ],
      "code": "import json\nfrom django.http import JsonResponse\n\n\ndef create_student_api(request):\n    if request.method != \"POST\":\n        return JsonResponse({\"error\": \"Method not allowed\"}, status=405)\n\n    try:\n        data = json.loads(request.body)\n    except (json.JSONDecodeError, UnicodeDecodeError):\n        return JsonResponse({\"error\": \"Invalid JSON\"}, status=400)\n\n    name = data.get(\"name\")\n    if not isinstance(name, str) or not name.strip():\n        return JsonResponse({\"error\": \"Name is required\"}, status=400)\n\n    return JsonResponse({\"message\": \"Student received\", \"name\": name}, status=201)",
      "language": "python",
      "output": "POST with {\"name\": \"Ahmad\"}:\n{\"message\": \"Student received\", \"name\": \"Ahmad\"}\n\nStatus: 201",
      "note": "This example validates a simple field but does not save it to a database. Production APIs need complete validation, authentication, authorization, and appropriate CSRF protection."
    },
    {
      "kicker": "Complete Practical",
      "title": "Build a Simple JSON API in Django",
      "body": "Now combine what we have learned. We will create a simple endpoint that returns a list of students as JSON. This example uses sample data so students can understand the response format without first creating a database model.",
      "bullets": [
        "Open your Django app.",
        "Create the API view in views.py.",
        "Create an app-level urls.py if it does not exist.",
        "Connect the app URLs to the project.",
        "Run the server and open the endpoint."
      ],
      "code": "from django.http import JsonResponse\n\n\ndef students_api(request):\n    students = [\n        {\"id\": 1, \"name\": \"Ahmad\", \"age\": 20},\n        {\"id\": 2, \"name\": \"Sara\", \"age\": 22}\n    ]\n\n    return JsonResponse(students, safe=False)",
      "language": "python",
      "output": "[\n    {\"id\": 1, \"name\": \"Ahmad\", \"age\": 20},\n    {\"id\": 2, \"name\": \"Sara\", \"age\": 22}\n]"
    },
    {
      "kicker": "Complete Practical",
      "title": "Connect the JSON API URL",
      "body": "A view must be connected to a URL before a browser or API client can access it.",
      "bullets": [
        "Create an app-level urls.py.",
        "Import students_api.",
        "Add the students/ route.",
        "Include the app URLs in the project's main urls.py."
      ],
      "code": "from django.urls import path\nfrom .views import students_api\n\nurlpatterns = [\n    path(\"students/\", students_api, name=\"students_api\"),\n]\n\n# In the project's main urls.py:\nfrom django.urls import include, path\n\nurlpatterns = [\n    path(\"api/\", include(\"students.urls\")),\n]",
      "language": "python",
      "output": "API URL:\nhttp://127.0.0.1:8000/api/students/",
      "note": "Replace students in include(\"students.urls\") with your actual Django app name. If you already have project URL patterns, add the include without removing existing routes."
    },
    {
      "kicker": "Testing",
      "title": "Test the JSON API",
      "body": "After starting the Django development server, open the API URL in a browser. You should see JSON instead of a normal HTML page.",
      "bullets": [
        "Run python manage.py runserver.",
        "Open http://127.0.0.1:8000/api/students/.",
        "Observe the JSON response.",
        "Notice that the response is a list of student objects.",
        "You can also test the endpoint using requests."
      ],
      "code": "import requests\n\nurl = \"http://127.0.0.1:8000/api/students/\"\nresponse = requests.get(url, timeout=10)\n\nprint(response.status_code)\nprint(response.headers.get(\"Content-Type\"))\nprint(response.json())",
      "language": "python",
      "output": "200\napplication/json\n[{'id': 1, 'name': 'Ahmad', 'age': 20}, {'id': 2, 'name': 'Sara', 'age': 22}]"
    },
    {
      "kicker": "Important",
      "title": "JSON Is Not the Same as an API",
      "body": "JSON is a data format, while an API is an interface that allows applications to communicate. An API can return JSON, HTML, XML, plain text, or other formats.",
      "bullets": [
        "JSON describes how data is represented.",
        "An API defines how applications communicate.",
        "Many modern web APIs use JSON.",
        "Not every JSON document is an API.",
        "Not every API must use JSON."
      ],
      "note": "An endpoint that returns JSON is commonly called a JSON API endpoint."
    },
    {
      "kicker": "Common Mistakes",
      "title": "JSON Mistakes to Avoid",
      "body": "Small syntax differences can make JSON invalid. Always follow JSON rules when creating or reading JSON data.",
      "bullets": [
        "Using single quotation marks around JSON keys or strings.",
        "Writing True or False instead of true or false in JSON.",
        "Writing None instead of null in JSON.",
        "Adding a trailing comma after the last item.",
        "Forgetting quotation marks around object keys.",
        "Using json.loads() with an invalid JSON string.",
        "Assuming request.POST contains JSON request bodies.",
        "Assuming every API response is JSON."
      ]
    },
    {
      "kicker": "Security",
      "title": "Validate JSON Data",
      "body": "JSON is only a data format. It does not make submitted information trustworthy. A client can send incorrect, incomplete, or harmful values.",
      "bullets": [
        "Check required fields.",
        "Check the correct data types.",
        "Validate email, numbers, and other values.",
        "Check authentication and permissions.",
        "Do not expose passwords or secret information.",
        "Handle invalid JSON and unexpected input safely."
      ],
      "note": "Never trust data simply because it is formatted as valid JSON."
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "JSON is a common way for APIs to exchange structured information. Python and Django provide built-in tools to create, read, and return JSON data.",
      "bullets": [
        "JSON stands for JavaScript Object Notation.",
        "JSON supports objects, arrays, strings, numbers, booleans, and null.",
        "Python dictionaries are not the same as JSON text.",
        "json.loads() converts JSON text into Python objects.",
        "json.dumps() converts Python objects into JSON text.",
        "json.load() reads JSON from a file.",
        "json.dump() writes JSON to a file.",
        "requests can send and receive JSON.",
        "Django JsonResponse returns JSON.",
        "Django request.body can be parsed to read incoming JSON."
      ]
    }
  ],
  "example": {
    "explanation": "This complete example demonstrates JSON conversion in Python. Students can paste it into VS Code and run it without installing any extra package.",
    "code": "import json\n\n# 1. Create a Python dictionary\nstudent = {\n    \"id\": 1,\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": True,\n    \"skills\": [\"Python\", \"Django\"]\n}\n\n# 2. Convert Python dictionary to JSON text\njson_text = json.dumps(student, indent=4)\nprint(\"JSON DATA:\")\nprint(json_text)\n\n# 3. Convert JSON text back to a Python dictionary\nloaded_student = json.loads(json_text)\nprint(\"\\nSTUDENT INFORMATION:\")\nprint(\"Name:\", loaded_student[\"name\"])\nprint(\"Age:\", loaded_student[\"age\"])\nprint(\"Skills:\", loaded_student[\"skills\"])\nprint(\"Active:\", loaded_student[\"active\"])",
    "language": "python",
    "output": "JSON DATA:\n{\n    \"id\": 1,\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": true,\n    \"skills\": [\n        \"Python\",\n        \"Django\"\n    ]\n}\n\nSTUDENT INFORMATION:\nName: Ahmad\nAge: 20\nSkills: ['Python', 'Django']\nActive: True"
  },
  "commonMistakes": [
    "Thinking JSON is a programming language rather than a data format.",
    "Thinking JSON and Python dictionaries are exactly the same.",
    "Using single quotation marks in JSON strings.",
    "Writing Python True, False, or None directly in JSON.",
    "Forgetting that JSON object keys must be strings.",
    "Using json.loads() for a file object instead of json.load().",
    "Using json.dumps() when the goal is to write directly to a file instead of json.dump().",
    "Assuming requests.get().json() always succeeds even when the response is not valid JSON.",
    "Assuming Django request.POST automatically reads JSON bodies.",
    "Forgetting safe=False when returning a top-level list with Django JsonResponse.",
    "Trusting incoming JSON without validating it.",
    "Exposing passwords or secret information in an API response."
  ],
  "exercise": {
    "question": "Create a Python program for a small school system. First, create a dictionary containing a student's id, name, age, active status, and a list of skills. Convert the dictionary into formatted JSON text using json.dumps(). Then convert that JSON text back into a Python dictionary using json.loads(). Finally, print the student's name, age, and skills. After completing the Python exercise, create a simple Django view that returns two students as a JSON array using JsonResponse.",
    "hint": "Import json. Use json.dumps(student, indent=4) to create formatted JSON text. Use json.loads(json_text) to get the Python dictionary again. In Django, use JsonResponse(students, safe=False) when the top-level response is a list."
  },
  "solution": {
    "explanation": "The solution creates a student dictionary, converts it into JSON text, and converts it back into a Python dictionary. It then accesses individual fields. The Django example returns a list of student objects as JSON.",
    "code": "import json\n\nstudent = {\n    \"id\": 1,\n    \"name\": \"Ahmad\",\n    \"age\": 20,\n    \"active\": True,\n    \"skills\": [\"Python\", \"Django\"]\n}\n\njson_text = json.dumps(student, indent=4)\nprint(\"JSON:\")\nprint(json_text)\n\nloaded_student = json.loads(json_text)\nprint(\"\\nStudent Name:\", loaded_student[\"name\"])\nprint(\"Student Age:\", loaded_student[\"age\"])\nprint(\"Student Skills:\", loaded_student[\"skills\"])\n\n# Django view example:\n# from django.http import JsonResponse\n#\n# def students_api(request):\n#     students = [\n#         {\"id\": 1, \"name\": \"Ahmad\"},\n#         {\"id\": 2, \"name\": \"Sara\"}\n#     ]\n#     return JsonResponse(students, safe=False)",
    "output": "Student Name: Ahmad\nStudent Age: 20\nStudent Skills: ['Python', 'Django']\n\nDjango API response:\n[{\"id\": 1, \"name\": \"Ahmad\"}, {\"id\": 2, \"name\": \"Sara\"}]"
  },
  "quiz": [
    {
      "question": "What does JSON stand for?",
      "options": [
        "Java Standard Object Network",
        "JavaScript Object Notation",
        "Python Object Number",
        "Java Source Open Network"
      ],
      "answer": 1,
      "explanation": "JSON stands for JavaScript Object Notation."
    },
    {
      "question": "What is JSON mainly used for?",
      "options": [
        "Designing websites",
        "Writing Python loops",
        "Storing and exchanging structured data",
        "Installing software"
      ],
      "answer": 2,
      "explanation": "JSON is a data format commonly used to exchange structured information between applications."
    },
    {
      "question": "Which brackets are used for a JSON object?",
      "options": [
        "[ ]",
        "( )",
        "{ }",
        "< >"
      ],
      "answer": 2,
      "explanation": "JSON objects use curly brackets."
    },
    {
      "question": "Which brackets are used for a JSON array?",
      "options": [
        "{ }",
        "[ ]",
        "( )",
        "< >"
      ],
      "answer": 1,
      "explanation": "JSON arrays use square brackets."
    },
    {
      "question": "Which value represents true in JSON?",
      "options": [
        "True",
        "TRUE",
        "true",
        "1"
      ],
      "answer": 2,
      "explanation": "JSON boolean values are written as lowercase true and false."
    },
    {
      "question": "What is the JSON equivalent of Python None?",
      "options": [
        "None",
        "null",
        "empty",
        "false"
      ],
      "answer": 1,
      "explanation": "JSON uses null, while Python uses None."
    },
    {
      "question": "Which Python function converts JSON text into a Python object?",
      "options": [
        "json.dumps()",
        "json.loads()",
        "json.dump()",
        "json.write()"
      ],
      "answer": 1,
      "explanation": "json.loads() parses a JSON string and returns a Python object."
    },
    {
      "question": "Which Python function converts a Python dictionary into JSON text?",
      "options": [
        "json.loads()",
        "json.read()",
        "json.dumps()",
        "json.open()"
      ],
      "answer": 2,
      "explanation": "json.dumps() serializes a Python object into a JSON string."
    },
    {
      "question": "Which function reads JSON directly from a file?",
      "options": [
        "json.loads()",
        "json.load()",
        "json.dumps()",
        "json.convert()"
      ],
      "answer": 1,
      "explanation": "json.load() reads JSON data from a file object."
    },
    {
      "question": "Which function writes Python data to a JSON file?",
      "options": [
        "json.dump()",
        "json.loads()",
        "json.read()",
        "json.parse()"
      ],
      "answer": 0,
      "explanation": "json.dump() writes serialized JSON data to a file object."
    },
    {
      "question": "What does application/json mean?",
      "options": [
        "The body contains an image",
        "The body contains JSON data",
        "The body contains HTML only",
        "The server is offline"
      ],
      "answer": 1,
      "explanation": "application/json is the media type used to identify JSON data."
    },
    {
      "question": "Which Django class can return a JSON response?",
      "options": [
        "HttpRequest",
        "JsonResponse",
        "ModelForm",
        "URLPattern"
      ],
      "answer": 1,
      "explanation": "Django's JsonResponse converts suitable Python data into an HTTP JSON response."
    },
    {
      "question": "Why do we use safe=False with JsonResponse in the list example?",
      "options": [
        "To encrypt the response",
        "To allow a top-level list instead of a dictionary",
        "To install JSON",
        "To delete old records"
      ],
      "answer": 1,
      "explanation": "JsonResponse expects a dictionary by default. safe=False allows a top-level list or another JSON-serializable type."
    },
    {
      "question": "Where can Django read the raw body of a JSON request?",
      "options": [
        "request.GET",
        "request.POST",
        "request.body",
        "request.user"
      ],
      "answer": 2,
      "explanation": "request.body provides the raw request body as bytes. It can be decoded and parsed with json.loads()."
    },
    {
      "question": "Does valid JSON guarantee that submitted data is safe and correct?",
      "options": [
        "Yes, always",
        "No, the server must validate the data",
        "Yes, because JSON is encrypted",
        "No, JSON cannot contain numbers"
      ],
      "answer": 1,
      "explanation": "Valid JSON only means the data follows JSON syntax. The application must still validate values and enforce security rules."
    }
  ],
  "takeaways": [
    "JSON stands for JavaScript Object Notation.",
    "JSON is a text-based data format, not a programming language.",
    "JSON objects use curly brackets and key-value pairs.",
    "JSON arrays use square brackets and contain ordered values.",
    "JSON supports strings, numbers, booleans, null, objects, and arrays.",
    "Python dictionaries and JSON text are different.",
    "json.loads() converts JSON text into Python objects.",
    "json.dumps() converts Python objects into JSON text.",
    "json.load() reads JSON from a file.",
    "json.dump() writes JSON to a file.",
    "The requests package can send and receive JSON data.",
    "Django JsonResponse returns JSON to a client.",
    "Django request.body provides the raw body of an incoming JSON request.",
    "Content-Type: application/json identifies JSON message data.",
    "Always validate incoming JSON and protect sensitive information."
  ],
  "teacherNotes": "Teaching time: 80–100 minutes. Begin by asking students how a mobile app can receive student information from a Django server. Introduce JSON as a shared data format. Teach objects and arrays before discussing Python conversion. Clearly distinguish JSON text from Python dictionaries, especially true/false/null versus True/False/None. Demonstrate json.loads and json.dumps in VS Code, then explain load and dump briefly as a connection to file handling. Use requests to retrieve JSON from JSONPlaceholder and explain that it is a public testing API. Next, demonstrate Django JsonResponse and explain safe=False for a top-level list. Explain that incoming JSON is read from request.body, not automatically from request.POST. The Django POST example only receives and validates a name; it does not save data to a database. Remind students that JSON syntax does not guarantee valid or safe application data. Validate fields and enforce authentication and permissions before using submitted information. Students should leave knowing the difference between JSON, Python dictionaries, APIs, and HTTP requests."
};
