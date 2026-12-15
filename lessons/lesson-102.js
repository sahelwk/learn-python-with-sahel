window.lessonData = window.lessonData || {};
window.lessonData[102] = {
  id: 102,
  title: "Requests and Responses",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "In this lesson, students learn how a client sends a request to a server and how the server returns a response. They explore request methods, URLs, headers, query parameters, request bodies, response status codes, response headers, and response bodies through simple school registration examples and practical Python and Django code.",
  definition: "A request is a message sent by a client to a server to ask for information or an operation. A response is the message returned by the server after processing the request.",
  whyItMatters: "Every web application depends on requests and responses. When students build Django applications, they must understand how a browser sends form data, how Django receives it, and how the server returns a page or result.",
  objectives: [
    "Explain the difference between a request and a response.",
    "Identify the main parts of an HTTP request.",
    "Understand request methods such as GET and POST.",
    "Understand URL paths, query parameters, headers, and request bodies.",
    "Identify the main parts of an HTTP response.",
    "Understand response status codes, headers, and bodies.",
    "Read and process requests and responses using Python.",
    "Understand how Django receives requests and returns responses."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What are Requests and Responses?",
      body: "When you open a website, your browser sends a request to a server. The server processes that request and sends a response back. This communication is the foundation of web applications.",
      bullets: [
        "Request: a message sent by the client.",
        "Response: a message returned by the server.",
        "The browser usually sends the request.",
        "The web server processes the request.",
        "The browser receives and displays the response."
      ]
    },
    {
      kicker: "Everyday example",
      title: "Imagine ordering food",
      body: "You visit a restaurant and ask for a meal. The restaurant receives your order and gives you the food. This is similar to how requests and responses work.",
      bullets: [
        "You ask for a meal: Request.",
        "The restaurant receives your order: Request received.",
        "The kitchen prepares the meal: Processing.",
        "The restaurant gives you the meal: Response.",
        "You receive the result: Response received."
      ]
    },
    {
      kicker: "Simple example",
      title: "Opening a school website",
      body: "When a student opens a school website, the browser asks the server to provide the homepage.",
      bullets: [
        "Student opens Chrome.",
        "Student enters the school website address.",
        "Chrome sends a request to the server.",
        "The server finds and prepares the homepage.",
        "The server sends the response.",
        "Chrome displays the homepage."
      ]
    },
    {
      kicker: "Request",
      title: "What is a Request?",
      body: "A request is a message sent by a client asking a server to return information or perform an operation.",
      bullets: [
        "Open the homepage.",
        "Search for a student.",
        "Log in to an account.",
        "Register a new student.",
        "Update a student's information."
      ]
    },
    {
      kicker: "Response",
      title: "What is a Response?",
      body: "A response is the message returned by the server after it receives and processes a request.",
      bullets: [
        "A homepage.",
        "A list of students.",
        "A login success message.",
        "A registration confirmation.",
        "An error message if something goes wrong."
      ]
    },
    {
      kicker: "Communication flow",
      title: "Request and Response cycle",
      body: "A normal web interaction follows a request-response cycle.",
      bullets: [
        "Step 1: Client creates a request.",
        "Step 2: Client sends the request.",
        "Step 3: Server receives the request.",
        "Step 4: Server processes the request.",
        "Step 5: Server creates a response.",
        "Step 6: Client receives and handles the response."
      ]
    },
    {
      kicker: "Request structure",
      title: "What is inside a Request?",
      body: "An HTTP request can contain a method, URL path, headers, and a body. Some requests also contain query parameters.",
      bullets: [
        "Method: describes the intended operation.",
        "Path: identifies the requested resource.",
        "Query parameters: additional values in the URL.",
        "Headers: additional information about the request.",
        "Body: data sent to the server when needed."
      ]
    },
    {
      kicker: "Request method",
      title: "What is a Method?",
      body: "The method tells the server what kind of operation the client intends to perform.",
      bullets: [
        "GET: retrieve information.",
        "POST: submit information or create a resource.",
        "PUT: commonly replace a resource representation.",
        "PATCH: partially update a resource.",
        "DELETE: request deletion of a resource."
      ]
    },
    {
      kicker: "Practical example",
      title: "GET: Ask for student information",
      body: "Imagine you want to see all students in a school system. The browser sends a GET request to the students URL.",
      code: "GET /students/ HTTP/1.1\nHost: school.example.com",
      language: "http",
      output: "The client asks the server to return the students page or student data."
    },
    {
      kicker: "Practical example",
      title: "POST: Register a student",
      body: "When a student fills out a registration form and clicks Save, the browser sends the entered information to the server.",
      code: "POST /students/ HTTP/1.1\nHost: school.example.com\nContent-Type: application/json\n\n{\n  \"name\": \"Ahmad\",\n  \"age\": 22\n}",
      language: "http",
      output: "The request asks the server to process the new student's information."
    },
    {
      kicker: "URL",
      title: "What is a URL Path?",
      body: "The path identifies which resource or endpoint the client wants to access.",
      bullets: [
        "/students/ can represent a list of students.",
        "/students/5/ can represent one student.",
        "/login/ can represent the login page or endpoint.",
        "/products/ can represent a list of products.",
        "The server uses URL routing to decide which code should handle the request."
      ]
    },
    {
      kicker: "Query parameters",
      title: "What are Query Parameters?",
      body: "Query parameters are additional values included in a URL after a question mark. They are commonly used for search, filtering, and pagination.",
      code: "/students/?name=Ahmad&age=22",
      language: "text",
      output: "name = Ahmad\nage = 22\n\nThe client is asking for students matching these search values."
    },
    {
      kicker: "Query parameters",
      title: "A practical search example",
      body: "Imagine a school system where the user wants to search for a student by name. The search value can be sent in the URL.",
      code: "GET /students/?name=Ahmad HTTP/1.1\nHost: school.example.com",
      language: "http",
      output: "The server receives the name parameter and can search for Ahmad."
    },
    {
      kicker: "Headers",
      title: "What are Request Headers?",
      body: "Headers provide additional information about the request. They help the server understand the request and its content.",
      bullets: [
        "Content-Type: describes the request body format.",
        "Accept: describes the response formats the client can handle.",
        "Authorization: may carry an authentication credential or token.",
        "User-Agent: provides information about the client software.",
        "Headers are not the same as the request body."
      ]
    },
    {
      kicker: "Content-Type",
      title: "Understand Content-Type",
      body: "When the client sends JSON data, it can use Content-Type to tell the server that the body contains JSON.",
      code: "Content-Type: application/json",
      language: "http",
      output: "The request body is formatted as JSON."
    },
    {
      kicker: "Request body",
      title: "What is a Request Body?",
      body: "The request body contains information sent from the client to the server. For example, a registration form sends the student's details.",
      code: "{\n  \"name\": \"Sara\",\n  \"age\": 20,\n  \"email\": \"sara@example.com\"\n}",
      language: "json",
      output: "The server receives the name, age, and email values."
    },
    {
      kicker: "Important distinction",
      title: "Do all Requests have a Body?",
      body: "No. A request body is optional. Many GET requests do not have a body. POST and PUT requests commonly include one, but the exact design depends on the application.",
      bullets: [
        "GET: commonly requests information without a body.",
        "POST: commonly sends information in a body.",
        "PUT: commonly sends a resource representation.",
        "PATCH: commonly sends fields to change.",
        "The server must validate any submitted data."
      ]
    },
    {
      kicker: "Response structure",
      title: "What is inside a Response?",
      body: "An HTTP response contains a status code and may contain response headers and a response body.",
      bullets: [
        "Status code: tells the general result.",
        "Headers: describe the response.",
        "Body: contains the returned content when present.",
        "The response body can contain HTML, JSON, text, images, or files."
      ]
    },
    {
      kicker: "Status code",
      title: "What is a Status Code?",
      body: "A status code is a three-digit number that describes the result of processing a request.",
      bullets: [
        "200: request succeeded.",
        "201: resource created.",
        "400: bad request.",
        "401: authentication required or invalid.",
        "403: access forbidden.",
        "404: resource not found.",
        "500: internal server error."
      ]
    },
    {
      kicker: "Successful response",
      title: "Example: 200 OK",
      body: "Imagine the browser asks for the students list and the server successfully returns it.",
      code: "HTTP/1.1 200 OK\nContent-Type: text/html\n\n<h1>Students</h1>",
      language: "http",
      output: "200 means the request succeeded. The response body contains HTML."
    },
    {
      kicker: "Created response",
      title: "Example: 201 Created",
      body: "Imagine the server successfully creates a new student record after receiving a valid registration request.",
      code: "HTTP/1.1 201 Created\nContent-Type: application/json\n\n{\n  \"message\": \"Student created\",\n  \"id\": 15\n}",
      language: "http",
      output: "201 indicates that a resource was created successfully."
    },
    {
      kicker: "Error response",
      title: "Example: 404 Not Found",
      body: "Imagine the user requests a student with ID 999, but that student does not exist.",
      code: "HTTP/1.1 404 Not Found\nContent-Type: text/plain\n\nStudent not found",
      language: "http",
      output: "The server received the request but could not find the requested student."
    },
    {
      kicker: "Server error",
      title: "Example: 500 Internal Server Error",
      body: "A 500 response means the server encountered an unexpected problem while handling the request.",
      bullets: [
        "The client sent a request.",
        "The server started processing it.",
        "An unexpected problem occurred.",
        "The server returned a 500 response.",
        "The developer should inspect server logs."
      ]
    },
    {
      kicker: "Response headers",
      title: "What are Response Headers?",
      body: "Response headers provide information about the response and how the client should handle it.",
      bullets: [
        "Content-Type: describes the response body format.",
        "Content-Length: may describe the body size.",
        "Cache-Control: gives caching instructions.",
        "Set-Cookie: can instruct the browser to store a cookie.",
        "Headers provide metadata rather than the main content."
      ]
    },
    {
      kicker: "Response body",
      title: "What is a Response Body?",
      body: "The response body contains the actual content returned by the server, if there is content to return.",
      code: "{\n  \"message\": \"Student registered successfully\",\n  \"student_id\": 15\n}",
      language: "json",
      output: "The client receives a confirmation message and the new student's ID."
    },
    {
      kicker: "Complete example",
      title: "Follow a Student Registration Request",
      body: "Let's follow a complete registration process from the browser to the server and back.",
      bullets: [
        "The student enters a name and age.",
        "The browser sends a POST request.",
        "The request body contains the entered values.",
        "The server validates the information.",
        "The server saves valid information.",
        "The server returns a response.",
        "The browser displays the result."
      ]
    },
    {
      kicker: "Important",
      title: "Request does not mean successful operation",
      body: "Sending a request does not guarantee that the requested operation will succeed. The server may reject invalid data, deny access, or fail while processing.",
      bullets: [
        "A request is only a message asking for something.",
        "The server checks the request.",
        "The server may accept or reject it.",
        "The response tells the client what happened.",
        "Always inspect the response status and content."
      ]
    },
    {
      kicker: "Python",
      title: "Can Python send a Request?",
      body: "Yes. Python can act as an HTTP client. The requests package makes it easy to send requests and inspect responses.",
      bullets: [
        "Python sends the request.",
        "The website or API receives it.",
        "The server returns a response.",
        "Python stores the response in an object.",
        "We can inspect the status code, headers, and body."
      ]
    },
    {
      kicker: "Python setup",
      title: "Install the requests package",
      body: "The requests package is a third-party Python library. Install it in the active virtual environment before using it.",
      code: "python -m pip install requests",
      language: "bash",
      output: "The requests package is installed in the selected Python environment."
    },
    {
      kicker: "Python practical",
      title: "Send a GET Request",
      body: "This program asks a public demonstration API for one post and prints the response.",
      code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts/1\"\nresponse = requests.get(url, timeout=10)\n\nprint(\"Status:\", response.status_code)\nprint(\"Response body:\")\nprint(response.json())",
      language: "python",
      output: "Status: 200\nResponse body:\n{'userId': 1, 'id': 1, 'title': '...', 'body': '...'}",
      note: "This example requires internet access and the requests package. The endpoint is a public demonstration API."
    },
    {
      kicker: "Python response",
      title: "Understand the Response Object",
      body: "The requests library provides useful properties and methods to inspect the server's response.",
      code: "print(response.status_code)\nprint(response.headers.get(\"Content-Type\"))\nprint(response.text)\nprint(response.json())",
      language: "python",
      output: "status_code: numeric HTTP status.\nheaders: response metadata.\ntext: response body as text.\njson(): parses a valid JSON response body into Python data."
    },
    {
      kicker: "Python practical",
      title: "Send a POST Request",
      body: "This example sends sample student information to a public test API. The API demonstrates the response but does not permanently save the record.",
      code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts\"\ndata = {\n    \"title\": \"Student Registration\",\n    \"body\": \"Ahmad, age 22\",\n    \"userId\": 1\n}\n\nresponse = requests.post(url, json=data, timeout=10)\n\nprint(\"Status:\", response.status_code)\nprint(\"Response:\", response.json())",
      language: "python",
      output: "The demonstration service normally returns status 201 and a sample ID. This is a simulated creation response, not permanent storage.",
      note: "This example requires internet access and the requests package."
    },
    {
      kicker: "Python practical",
      title: "Check whether the Request Succeeded",
      body: "A response object has an ok property. It is True for status codes from 200 through 399. For more detailed handling, inspect the exact status code.",
      code: "if response.ok:\n    print(\"The request was successful.\")\nelse:\n    print(\"The request failed.\")\n    print(\"Status:\", response.status_code)",
      language: "python",
      output: "The program prints a message based on the HTTP response status."
    },
    {
      kicker: "Django",
      title: "How does Django receive a Request?",
      body: "When a browser requests a Django URL, Django finds the matching URL pattern and calls the connected view function. The view receives the request object.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Welcome to our website!\")",
      language: "python",
      output: "The request parameter contains information about the incoming HTTP request. The view returns an HTTP response."
    },
    {
      kicker: "Django request",
      title: "Read the Request Method",
      body: "Django provides request.method so the view can identify which HTTP method was used.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    if request.method == \"GET\":\n        return HttpResponse(\"You sent a GET request.\")\n\n    return HttpResponse(\"Another request method.\")",
      language: "python",
      output: "When a browser opens the page normally, the response is: You sent a GET request."
    },
    {
      kicker: "Django request",
      title: "Read Query Parameters",
      body: "Django uses request.GET to read query parameters from the URL.",
      code: "from django.http import HttpResponse\n\ndef search_student(request):\n    name = request.GET.get(\"name\", \"\")\n    return HttpResponse(f\"Searching for: {name}\")",
      language: "python",
      output: "If the URL is /search/?name=Ahmad, the response is:\nSearching for: Ahmad"
    },
    {
      kicker: "Django request",
      title: "Read Submitted Form Data",
      body: "For a standard HTML form submitted with POST, Django provides request.POST to access submitted form fields.",
      code: "from django.http import HttpResponse\n\ndef register_student(request):\n    if request.method == \"POST\":\n        name = request.POST.get(\"name\", \"\")\n        return HttpResponse(f\"Received student: {name}\")\n\n    return HttpResponse(\"Please submit the registration form.\")",
      language: "python",
      output: "When a POST form submits name=Ahmad, Django responds:\nReceived student: Ahmad",
      note: "This is a simplified teaching example. A real registration view should validate the data, use CSRF protection for normal browser forms, and save records through a model."
    },
    {
      kicker: "Django response",
      title: "Return a JSON Response",
      body: "Django can return JSON data instead of an HTML page. This is common when building APIs for frontend applications.",
      code: "from django.http import JsonResponse\n\ndef student_data(request):\n    data = {\n        \"name\": \"Ahmad\",\n        \"age\": 22\n    }\n    return JsonResponse(data)",
      language: "python",
      output: "{\"name\": \"Ahmad\", \"age\": 22}"
    },
    {
      kicker: "Django response",
      title: "Return a Custom Status Code",
      body: "Django responses can include an HTTP status code. For example, a missing student can return a 404 response.",
      code: "from django.http import HttpResponse\n\ndef student_not_found(request):\n    return HttpResponse(\"Student not found\", status=404)",
      language: "python",
      output: "The browser receives the message Student not found with status code 404."
    },
    {
      kicker: "Security",
      title: "Never Trust Client Data",
      body: "A client can send incorrect or unexpected values. The server must validate submitted data before saving it or performing sensitive actions.",
      bullets: [
        "Check required fields.",
        "Validate numbers and email addresses.",
        "Check whether the user is authenticated.",
        "Check whether the user has permission.",
        "Never rely only on frontend validation."
      ]
    },
    {
      kicker: "Security",
      title: "Protect Form Requests",
      body: "Django provides CSRF protection for normal browser form submissions. A POST form should include a CSRF token when using Django templates.",
      code: "<form method=\"post\">\n    {% csrf_token %}\n    <input type=\"text\" name=\"name\">\n    <button type=\"submit\">Register</button>\n</form>",
      language: "html",
      output: "The CSRF token helps Django verify that the form submission belongs to the expected browser session."
    },
    {
      kicker: "Common mistakes",
      title: "Mistakes to Avoid",
      body: "Students should understand these differences before building larger web applications.",
      bullets: [
        "Request and response are not the same.",
        "The client sends a request; the server returns a response.",
        "Query parameters are part of the URL.",
        "Headers are metadata, not the main body content.",
        "A POST request does not automatically mean the data was saved.",
        "Always inspect status codes and validate submitted information."
      ]
    },
    {
      kicker: "Summary",
      title: "What Have We Learned?",
      body: "Requests and responses are the basic communication cycle used by web applications.",
      bullets: [
        "A request is sent from the client to the server.",
        "A response is returned from the server to the client.",
        "Requests can contain methods, paths, headers, and bodies.",
        "Responses contain status codes and may contain headers and bodies.",
        "Python can send requests using the requests package.",
        "Django receives requests through views.",
        "Django returns responses using HttpResponse or JsonResponse.",
        "The backend must validate client data."
      ]
    }
  ],
  example: {
    explanation: "Create a file named requests_practice.py. Install requests, then run the program. It sends a GET request to a public demonstration API, checks the status code, and prints selected values from the response body.",
    code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts/1\"\n\nresponse = requests.get(url, timeout=10)\n\nprint(\"Status Code:\", response.status_code)\n\nif response.ok:\n    data = response.json()\n    print(\"Post ID:\", data[\"id\"])\n    print(\"Title:\", data[\"title\"])\n    print(\"Body:\", data[\"body\"])\nelse:\n    print(\"Request failed:\", response.status_code)",
    language: "python",
    output: "Status Code: 200\nPost ID: 1\nTitle: ...\nBody: ...\n\nThe exact title and body are returned by the public test API."
  },
  commonMistakes: [
    "Thinking a request and a response are the same message.",
    "Thinking the server sends the request first in the normal browser request-response cycle.",
    "Thinking every request must contain a body.",
    "Confusing URL path with query parameters.",
    "Confusing request headers with request body.",
    "Thinking POST guarantees that data was successfully saved.",
    "Thinking a 200 response always means the user's intended business operation succeeded.",
    "Using request.POST for query parameters instead of request.GET.",
    "Using response.json() when the response body is not valid JSON.",
    "Ignoring response status codes.",
    "Trusting client data without backend validation.",
    "Forgetting CSRF protection in normal Django browser forms."
  ],
  exercise: {
    question: "Create a Python file named requests_practice.py. Use the requests package to send a GET request to https://jsonplaceholder.typicode.com/posts/1. Print the status code, post ID, title, and body. Then explain which part is the request and which part is the response. Finally, create a small Django view that reads a name from a query parameter and returns it in an HttpResponse.",
    hint: "Use requests.get(url, timeout=10), response.status_code, and response.json(). In Django, read the query parameter with request.GET.get(\"name\", \"\")."
  },
  solution: {
    explanation: "The Python requests.get() call creates and sends the HTTP request. The server returns an HTTP response, which is stored in the response variable. The Django view receives a request object and returns an HttpResponse object.",
    code: "# requests_practice.py\nimport requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts/1\"\nresponse = requests.get(url, timeout=10)\n\nprint(\"Status:\", response.status_code)\n\nif response.ok:\n    data = response.json()\n    print(\"ID:\", data[\"id\"])\n    print(\"Title:\", data[\"title\"])\n    print(\"Body:\", data[\"body\"])\nelse:\n    print(\"Request failed:\", response.status_code)\n\n\n# Django view example:\nfrom django.http import HttpResponse\n\ndef search_student(request):\n    name = request.GET.get(\"name\", \"\")\n    return HttpResponse(f\"Searching for: {name}\")",
    output: "Python sends a GET request and receives the API response. The Django view reads the name query parameter and returns it as an HTTP response. The exact API text depends on the demonstration service."
  },
  quiz: [
    {
      question: "What is an HTTP request?",
      options: [
        "A message sent by a client to a server",
        "A message sent only by a database",
        "A Python class",
        "A CSS file"
      ],
      answer: 0,
      explanation: "A request is sent by the client to ask the server for information or an operation."
    },
    {
      question: "What is an HTTP response?",
      options: [
        "A message returned by the server",
        "A message sent by the keyboard",
        "A database table",
        "A programming language"
      ],
      answer: 0,
      explanation: "The server returns a response after processing a request."
    },
    {
      question: "Which side normally sends the request?",
      options: [
        "Client",
        "Server",
        "Database",
        "CSS"
      ],
      answer: 0,
      explanation: "The client normally starts the communication by sending a request."
    },
    {
      question: "Which HTTP method is commonly used to retrieve information?",
      options: [
        "GET",
        "POST",
        "DELETE",
        "PATCH"
      ],
      answer: 0,
      explanation: "GET is commonly used to retrieve information."
    },
    {
      question: "Which HTTP method is commonly used to submit information?",
      options: [
        "POST",
        "GET",
        "HEAD",
        "OPTIONS"
      ],
      answer: 0,
      explanation: "POST is commonly used to submit data or create a resource."
    },
    {
      question: "Where are query parameters normally placed?",
      options: [
        "In the URL after a question mark",
        "Only in a Python file",
        "Inside a database table name",
        "In the browser title"
      ],
      answer: 0,
      explanation: "Query parameters are included in the URL after the question mark."
    },
    {
      question: "What is the purpose of a request header?",
      options: [
        "To provide additional information about the request",
        "To replace the server",
        "To delete the response",
        "To create a database"
      ],
      answer: 0,
      explanation: "Headers provide metadata about the request."
    },
    {
      question: "What does status code 200 mean?",
      options: [
        "The request succeeded",
        "The resource was not found",
        "The server failed",
        "Access is forbidden"
      ],
      answer: 0,
      explanation: "200 OK indicates successful handling of the request."
    },
    {
      question: "What does status code 404 mean?",
      options: [
        "The requested resource was not found",
        "The request succeeded",
        "A new resource was created",
        "The user is always logged out"
      ],
      answer: 0,
      explanation: "404 means the requested resource was not found."
    },
    {
      question: "What does request.GET provide in Django?",
      options: [
        "Query parameters from the URL",
        "Database passwords",
        "CSS styles",
        "Uploaded Python packages"
      ],
      answer: 0,
      explanation: "request.GET provides access to query parameters."
    },
    {
      question: "What does request.POST provide in a standard Django form?",
      options: [
        "Submitted form data",
        "The browser history",
        "The server IP address",
        "CSS classes"
      ],
      answer: 0,
      explanation: "request.POST provides access to form data submitted using POST."
    },
    {
      question: "Which Django class can return a simple text response?",
      options: [
        "HttpResponse",
        "HttpRequest",
        "Student",
        "Database"
      ],
      answer: 0,
      explanation: "HttpResponse creates an HTTP response."
    },
    {
      question: "What does response.json() do in the requests package?",
      options: [
        "Parses a JSON response body into Python data",
        "Sends an email",
        "Starts a web server",
        "Deletes a URL"
      ],
      answer: 0,
      explanation: "response.json() parses a valid JSON response body into Python data."
    },
    {
      question: "Does sending a POST request guarantee that data was saved?",
      options: [
        "No, the server must process and accept the request",
        "Yes, always",
        "Only if the browser is Chrome",
        "Only if the URL contains a question mark"
      ],
      answer: 0,
      explanation: "A request can fail validation, permission checks, or server processing."
    }
  ],
  takeaways: [
    "A request is a message sent by a client to a server.",
    "A response is a message returned by the server.",
    "A request can contain a method, path, query parameters, headers, and body.",
    "A response contains a status code and may contain headers and a body.",
    "GET commonly retrieves information.",
    "POST commonly submits information.",
    "Python can send requests using the requests package.",
    "Django views receive a request object.",
    "Django can return HttpResponse and JsonResponse objects.",
    "Always validate submitted information on the server."
  ],
  teacherNotes: "Teaching time: approximately 75–90 minutes. Start with the restaurant ordering analogy and draw Client → Request → Server → Response → Client on the board. Then use the school registration example throughout the lesson. Explain each request part separately: method, path, query parameters, headers, and body. After that, explain response status code, headers, and body. Keep the first practical exercise simple: send a GET request using requests to the public demonstration API. Ask students to identify the request and response variables. Then show the Django examples for request.method, request.GET, request.POST, HttpResponse, and JsonResponse. Explain that the POST view is simplified and real forms require validation, CSRF protection, and appropriate saving logic. If the internet is unavailable, teach the Django and HTTP message examples locally. Ask students to explain the entire request-response cycle in their own words before finishing.",
  teachingTime: "75-90 minutes"
};