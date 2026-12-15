window.lessonData = window.lessonData || {};
window.lessonData[101] = {
  id: 101,
  title: "HTTP",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "In this lesson, students learn what HTTP is and how web browsers and servers communicate. They will understand requests, responses, HTTP methods, status codes, headers, and simple practical examples using a browser and Python.",
  definition: "HTTP (Hypertext Transfer Protocol) is a communication protocol that defines how clients and web servers send requests and responses to exchange information.",
  whyItMatters: "HTTP is the foundation of communication on the web. When students build websites with Django, they need to understand how browsers send requests and how Django returns responses.",
  objectives: [
    "Explain HTTP in simple words.",
    "Understand how an HTTP request and response work.",
    "Recognize common HTTP methods such as GET, POST, PUT, PATCH, and DELETE.",
    "Understand common HTTP status codes.",
    "Recognize the purpose of HTTP headers and request bodies.",
    "Send a simple HTTP request using Python."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What is HTTP?",
      body: "HTTP stands for Hypertext Transfer Protocol. It is a set of communication rules used by clients and web servers to exchange information.",
      bullets: [
        "A browser sends an HTTP request.",
        "A web server receives the request.",
        "The server processes the request.",
        "The server sends an HTTP response.",
        "The browser uses the response to display information."
      ]
    },
    {
      kicker: "Everyday example",
      title: "Imagine asking a question",
      body: "Imagine you ask a teacher a question. The teacher listens, prepares an answer, and gives you the answer. HTTP works in a similar way between a browser and a server.",
      bullets: [
        "You ask a question: Request.",
        "The teacher receives it: Server receives request.",
        "The teacher prepares an answer: Server processes request.",
        "The teacher answers: Response.",
        "You read the answer: Browser uses response."
      ]
    },
    {
      kicker: "Web example",
      title: "What happens when you open a website?",
      body: "When you enter a website address in Chrome, the browser communicates with the website's server using HTTP or HTTPS.",
      bullets: [
        "Open Chrome.",
        "Enter https://example.com.",
        "The browser sends a request.",
        "The server sends a response.",
        "The browser displays the website."
      ]
    },
    {
      kicker: "Important",
      title: "HTTP is a protocol, not a programming language",
      body: "HTTP defines the rules of communication. It is not a programming language like Python or JavaScript.",
      bullets: [
        "Python can send HTTP requests.",
        "JavaScript can send HTTP requests.",
        "Django can receive HTTP requests.",
        "Chrome can send HTTP requests.",
        "All of them can communicate using the HTTP protocol."
      ]
    },
    {
      kicker: "Basic flow",
      title: "How HTTP works",
      body: "HTTP follows a request-response communication model.",
      bullets: [
        "Step 1: Client sends a request.",
        "Step 2: Server receives the request.",
        "Step 3: Server processes the request.",
        "Step 4: Server sends a response.",
        "Step 5: Client handles the response."
      ]
    },
    {
      kicker: "Request",
      title: "What is an HTTP Request?",
      body: "An HTTP request is a message sent by a client to ask a server for information or to perform an operation.",
      bullets: [
        "Open a homepage.",
        "Search for a product.",
        "Submit a login form.",
        "Register a student.",
        "Request a list of patients."
      ]
    },
    {
      kicker: "Request example",
      title: "A simple GET request",
      body: "This simplified example shows a browser asking a server for the homepage.",
      code: "GET / HTTP/1.1\nHost: example.com",
      language: "http",
      output: "GET means retrieve information. / represents the homepage path. Host identifies the requested website."
    },
    {
      kicker: "Request parts",
      title: "What is inside an HTTP request?",
      body: "An HTTP request can contain a method, path, headers, and sometimes a body.",
      bullets: [
        "Method: what kind of operation is requested.",
        "Path: which resource is requested.",
        "Headers: additional information about the request.",
        "Body: data sent with methods such as POST or PUT.",
        "Not every request needs a body."
      ]
    },
    {
      kicker: "Method",
      title: "What is an HTTP Method?",
      body: "An HTTP method tells the server the intended action of the request.",
      bullets: [
        "GET: retrieve information.",
        "POST: submit information or create a resource.",
        "PUT: replace a resource or its representation.",
        "PATCH: partially update a resource.",
        "DELETE: request deletion of a resource."
      ]
    },
    {
      kicker: "GET",
      title: "GET: Retrieve information",
      body: "GET is used when the client wants to receive information from the server.",
      bullets: [
        "Display all students.",
        "Open a product page.",
        "View a patient profile.",
        "Search for available courses.",
        "GET should not be used to perform actions that change server data."
      ],
      code: "GET /students/ HTTP/1.1\nHost: example.com",
      language: "http",
      output: "The client requests the list of students."
    },
    {
      kicker: "POST",
      title: "POST: Send information",
      body: "POST is commonly used when a client sends new information to the server.",
      bullets: [
        "Register a new student.",
        "Create a new patient record.",
        "Submit a contact form.",
        "Send login information for verification.",
        "The server decides how to process the submitted data."
      ],
      code: "POST /students/ HTTP/1.1\nHost: example.com\nContent-Type: application/json\n\n{\n  \"name\": \"Ahmad\",\n  \"age\": 22\n}",
      language: "http",
      output: "The client sends student information to the server."
    },
    {
      kicker: "PUT and PATCH",
      title: "Update information",
      body: "PUT and PATCH are both used for updates, but their usual intentions are different.",
      bullets: [
        "PUT commonly replaces the complete resource representation.",
        "PATCH commonly changes only selected fields.",
        "PUT example: replace a complete student record.",
        "PATCH example: change only the student's age.",
        "The exact behavior depends on the API design."
      ]
    },
    {
      kicker: "DELETE",
      title: "DELETE: Request deletion",
      body: "DELETE is used to request removal of a resource from the server.",
      bullets: [
        "Delete a test student.",
        "Remove an item from a system.",
        "Delete an appointment.",
        "The server checks permissions and rules before deleting.",
        "Do not test deletion on real business records."
      ],
      code: "DELETE /students/5/ HTTP/1.1\nHost: example.com",
      language: "http",
      output: "The client asks the server to delete the student resource with ID 5."
    },
    {
      kicker: "Response",
      title: "What is an HTTP Response?",
      body: "An HTTP response is the message sent by the server after processing a client's request.",
      bullets: [
        "It contains a status code.",
        "It can contain response headers.",
        "It may contain a response body.",
        "The body may be HTML, JSON, text, an image, or another format."
      ]
    },
    {
      kicker: "Response example",
      title: "A simple HTTP response",
      body: "The server can respond with a status code and a small text message.",
      code: "HTTP/1.1 200 OK\nContent-Type: text/plain\n\nWelcome to our website!",
      language: "http",
      output: "200 OK means the request succeeded. The response body contains the text Welcome to our website!"
    },
    {
      kicker: "Status codes",
      title: "What is an HTTP Status Code?",
      body: "A status code is a three-digit number that tells the client the general result of its request.",
      bullets: [
        "1xx: informational responses.",
        "2xx: successful responses.",
        "3xx: redirection responses.",
        "4xx: client error responses.",
        "5xx: server error responses."
      ]
    },
    {
      kicker: "Success",
      title: "Common 2xx Status Codes",
      body: "These status codes indicate that the request was successfully handled.",
      bullets: [
        "200 OK: request succeeded.",
        "201 Created: a resource was created.",
        "202 Accepted: request was accepted for processing.",
        "204 No Content: request succeeded, but there is no response body."
      ]
    },
    {
      kicker: "Redirection",
      title: "Common 3xx Status Codes",
      body: "Redirection responses tell the client that additional action may be needed to reach the requested resource.",
      bullets: [
        "301 Moved Permanently: resource has a permanent new location.",
        "302 Found: temporary redirection.",
        "304 Not Modified: a cached resource can still be used.",
        "Browsers often follow redirects automatically."
      ]
    },
    {
      kicker: "Client errors",
      title: "Common 4xx Status Codes",
      body: "These codes usually mean there is a problem with the request or the client's access.",
      bullets: [
        "400 Bad Request: request is invalid or cannot be understood.",
        "401 Unauthorized: valid authentication is required.",
        "403 Forbidden: access is not allowed.",
        "404 Not Found: requested resource was not found.",
        "405 Method Not Allowed: this method is not supported for the resource."
      ]
    },
    {
      kicker: "Server errors",
      title: "Common 5xx Status Codes",
      body: "These codes indicate that the server failed to complete a request.",
      bullets: [
        "500 Internal Server Error: unexpected server problem.",
        "502 Bad Gateway: a gateway received an invalid response from another server.",
        "503 Service Unavailable: server is temporarily unable to handle the request.",
        "Developers should inspect server logs to investigate server errors."
      ]
    },
    {
      kicker: "Practical understanding",
      title: "Understand status codes with examples",
      body: "Imagine a student opens a page or submits a form in a school application.",
      bullets: [
        "200: student list loaded successfully.",
        "201: new student was created.",
        "400: submitted information is invalid.",
        "401: user needs to log in.",
        "403: user does not have permission.",
        "404: student record does not exist.",
        "500: an unexpected server problem occurred."
      ]
    },
    {
      kicker: "Headers",
      title: "What are HTTP Headers?",
      body: "Headers provide additional information about a request or response.",
      bullets: [
        "Content-Type describes the format of the message body.",
        "Authorization can carry authentication credentials or tokens.",
        "Accept describes response formats the client can handle.",
        "User-Agent identifies information about the client software.",
        "Headers are different from the request or response body."
      ]
    },
    {
      kicker: "Content-Type",
      title: "What is Content-Type?",
      body: "Content-Type tells the receiver what format the message body uses.",
      bullets: [
        "text/html: HTML document.",
        "application/json: JSON data.",
        "text/plain: ordinary text.",
        "image/png: PNG image.",
        "The server and client use this information to interpret the content."
      ],
      code: "Content-Type: application/json",
      language: "http",
      output: "The message body is JSON data."
    },
    {
      kicker: "Request body",
      title: "What is a Request Body?",
      body: "The request body contains data sent from the client to the server. For example, a registration form can send the student's information in its body.",
      code: "{\n  \"name\": \"Sara\",\n  \"age\": 20,\n  \"email\": \"sara@example.com\"\n}",
      language: "json",
      output: "The client sends three fields: name, age, and email."
    },
    {
      kicker: "Response body",
      title: "What is a Response Body?",
      body: "The response body contains the information returned by the server.",
      code: "{\n  \"message\": \"Student registered successfully\",\n  \"student_id\": 12\n}",
      language: "json",
      output: "The server tells the client that registration succeeded and returns the new student ID."
    },
    {
      kicker: "HTTP and HTTPS",
      title: "What is the difference?",
      body: "HTTPS is HTTP communication protected by TLS encryption. It helps protect information while it travels between the client and server.",
      bullets: [
        "HTTP uses no TLS encryption by itself.",
        "HTTPS uses TLS to protect communication.",
        "HTTPS helps protect login details and submitted data during transmission.",
        "Modern websites should use HTTPS.",
        "HTTPS alone does not guarantee that an application is secure."
      ]
    },
    {
      kicker: "Practical example",
      title: "Open a website and inspect its HTTP response",
      body: "Modern browsers allow developers to inspect requests and responses using Developer Tools.",
      bullets: [
        "Open Chrome.",
        "Press F12.",
        "Open the Network tab.",
        "Visit a website or refresh the page.",
        "Select one request.",
        "Inspect its method, status code, headers, and response."
      ]
    },
    {
      kicker: "Python",
      title: "Can Python send HTTP requests?",
      body: "Yes. Python can send HTTP requests to web servers. A popular third-party library for this task is requests.",
      bullets: [
        "Python acts as the client in this example.",
        "The website acts as the server.",
        "Python sends a GET request.",
        "The server returns a response.",
        "Python can inspect the status code and response text."
      ]
    },
    {
      kicker: "Python installation",
      title: "Install the requests package",
      body: "The requests library is not part of Python's standard library, so install it in your active virtual environment.",
      code: "python -m pip install requests",
      language: "bash",
      output: "The requests package is installed in the Python environment selected by the command."
    },
    {
      kicker: "Python practical",
      title: "Send your first GET request",
      body: "This example sends a GET request to a public test endpoint and prints the status code and response data.",
      code: "import requests\n\nresponse = requests.get(\"https://jsonplaceholder.typicode.com/posts/1\", timeout=10)\n\nprint(\"Status:\", response.status_code)\nprint(\"Response:\")\nprint(response.json())",
      language: "python",
      output: "Status: 200\nResponse:\n{'userId': 1, 'id': 1, 'title': '...', 'body': '...'}\n\nThe exact title and body are returned by the test service.",
      note: "This example needs an internet connection and the requests package. The endpoint is a public demonstration API."
    },
    {
      kicker: "Understanding Python",
      title: "What does response.status_code mean?",
      body: "The requests library stores information about the server's response in the response object.",
      bullets: [
        "response.status_code gives the HTTP status code.",
        "response.text gives the response body as text.",
        "response.json() parses a JSON response into Python data.",
        "response.headers gives response headers.",
        "response.url shows the final response URL."
      ],
      code: "print(response.status_code)\nprint(response.text)\nprint(response.headers.get(\"Content-Type\"))",
      language: "python",
      output: "The program prints the status code, response text, and the Content-Type response header."
    },
    {
      kicker: "Python practical",
      title: "Send data using POST",
      body: "A POST request can send data to a test API. The example service demonstrates the request and returns a sample response; it does not create a permanent real student record.",
      code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts\"\ndata = {\n    \"title\": \"Python Lesson\",\n    \"body\": \"Learning HTTP with Python\",\n    \"userId\": 1\n}\n\nresponse = requests.post(url, json=data, timeout=10)\nprint(\"Status:\", response.status_code)\nprint(response.json())",
      language: "python",
      output: "The demonstration API normally returns a created-style response with status 201 and a sample ID. The service is for testing and does not permanently store the new post.",
      note: "This example needs internet access and the requests package."
    },
    {
      kicker: "Django",
      title: "How does Django use HTTP?",
      body: "Django receives HTTP requests and returns HTTP responses. Every Django view works with a request and produces a response.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Welcome to Django!\")",
      language: "python",
      output: "The browser sends an HTTP request. Django calls the home view and returns an HTTP response containing Welcome to Django!"
    },
    {
      kicker: "Django request",
      title: "What information is available in request?",
      body: "Django provides a request object to a view. It contains information about the incoming HTTP request.",
      bullets: [
        "request.method: HTTP method such as GET or POST.",
        "request.GET: query parameters in the URL.",
        "request.POST: submitted form data for supported form requests.",
        "request.path: requested URL path.",
        "request.headers: request headers."
      ],
      code: "def home(request):\n    print(request.method)\n    print(request.path)\n    return HttpResponse(\"Hello!\")",
      language: "python",
      output: "When the browser visits the page, Django may print:\nGET\n/\nThe exact path depends on the URL."
    },
    {
      kicker: "Django response",
      title: "Return a JSON response",
      body: "Django can return JSON instead of an HTML page. This is common when building APIs.",
      code: "from django.http import JsonResponse\n\ndef student_data(request):\n    data = {\n        \"name\": \"Ahmad\",\n        \"age\": 22\n    }\n    return JsonResponse(data)",
      language: "python",
      output: "{\"name\": \"Ahmad\", \"age\": 22}"
    },
    {
      kicker: "Security",
      title: "Why must we validate submitted data?",
      body: "A client can send incorrect or unexpected data. The backend must validate data before saving it or performing sensitive operations.",
      bullets: [
        "Never trust data just because it came from your own form.",
        "Check required fields.",
        "Validate email addresses and numeric values.",
        "Check permissions before changing records.",
        "Use Django forms or serializers for structured validation."
      ]
    },
    {
      kicker: "Security",
      title: "What is CSRF protection?",
      body: "Cross-Site Request Forgery (CSRF) is an attack that can trick a logged-in user's browser into sending an unwanted request. Django provides CSRF protection for unsafe form requests.",
      bullets: [
        "Django includes CSRF protection for many form workflows.",
        "Django templates commonly use the csrf_token template tag inside POST forms.",
        "Do not disable CSRF protection just to make a form work.",
        "API authentication and CSRF requirements depend on the application's authentication design."
      ],
      code: "<form method=\"post\">\n    {% csrf_token %}\n    <input type=\"text\" name=\"name\">\n    <button type=\"submit\">Save</button>\n</form>",
      language: "html",
      output: "The CSRF token helps Django verify that the form submission belongs to the expected browser session."
    },
    {
      kicker: "Common mistakes",
      title: "Mistakes beginners should avoid",
      body: "Understanding these points helps students avoid confusion when building web applications.",
      bullets: [
        "HTTP is not a programming language.",
        "GET and POST are methods, not status codes.",
        "404 is a response status code, not a Python error.",
        "A response body is not the same thing as a response header.",
        "A successful HTTP response does not always mean the business operation was correct."
      ]
    },
    {
      kicker: "Summary",
      title: "What have we learned?",
      body: "HTTP defines how clients and servers exchange information on the web.",
      bullets: [
        "HTTP means Hypertext Transfer Protocol.",
        "A request travels from client to server.",
        "A response travels from server to client.",
        "Methods describe the intended action.",
        "Status codes describe the result.",
        "Headers provide additional information.",
        "HTTPS protects communication using TLS.",
        "Python and Django can work with HTTP."
      ]
    }
  ],
  example: {
    explanation: "Create a file named http_client.py. Install requests using python -m pip install requests. Then run this program to send a GET request to a public demonstration API. It prints the status code, content type, and returned JSON data.",
    code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts/1\"\n\nresponse = requests.get(url, timeout=10)\n\nprint(\"Status Code:\", response.status_code)\nprint(\"Content Type:\", response.headers.get(\"Content-Type\"))\n\nif response.ok:\n    post = response.json()\n    print(\"Title:\", post[\"title\"])\n    print(\"Body:\", post[\"body\"])\nelse:\n    print(\"Request failed:\", response.status_code)",
    language: "python",
    output: "Status Code: 200\nContent Type: application/json; charset=utf-8\nTitle: ...\nBody: ...\n\nThe exact title and body are provided by the demonstration API."
  },
  commonMistakes: [
    "Thinking HTTP is a programming language. HTTP is a communication protocol.",
    "Confusing a request with a response. The client sends a request and the server sends a response.",
    "Confusing HTTP methods with status codes. GET and POST are methods; 200 and 404 are status codes.",
    "Thinking every request must contain a body. Many GET requests do not need one.",
    "Thinking 200 always means the requested business operation achieved the user's intended result. It only indicates successful HTTP handling according to the response.",
    "Thinking 401 and 403 mean the same thing. 401 indicates that authentication is required or invalid; 403 means access is forbidden.",
    "Thinking 404 means the server is completely offline. It usually means the requested resource was not found.",
    "Confusing request headers with request body.",
    "Thinking HTTPS guarantees the entire application is secure.",
    "Forgetting to install requests before importing it in Python.",
    "Using response.json() when the response body is not valid JSON.",
    "Ignoring timeouts when making network requests."
  ],
  exercise: {
    question: "Create a Python file named http_practice.py. Use the requests library to send a GET request to https://jsonplaceholder.typicode.com/posts/1. Print the status code, the post title, and the post body. Then explain what the client sent and what the server returned. Finally, identify which HTTP method was used.",
    hint: "Install requests with python -m pip install requests. Use requests.get(url, timeout=10), inspect response.status_code, and read the JSON data with response.json()."
  },
  solution: {
    explanation: "The requests.get() function sends a GET request. The server returns a response. The program checks the status code and reads the JSON body. This example uses a public test API and requires an internet connection.",
    code: "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/posts/1\"\nresponse = requests.get(url, timeout=10)\n\nprint(\"Status:\", response.status_code)\n\nif response.ok:\n    data = response.json()\n    print(\"Title:\", data[\"title\"])\n    print(\"Body:\", data[\"body\"])\nelse:\n    print(\"Request failed:\", response.status_code)",
    output: "Status: 200\nTitle: ...\nBody: ...\n\nThe exact text comes from the test API. The HTTP method is GET."
  },
  quiz: [
    {
      question: "What does HTTP stand for?",
      options: [
        "Hypertext Transfer Protocol",
        "High Text Programming",
        "Hyper Tool Python",
        "Home Transfer Program"
      ],
      answer: 0,
      explanation: "HTTP stands for Hypertext Transfer Protocol."
    },
    {
      question: "What is the main purpose of HTTP?",
      options: [
        "To define communication between web clients and servers",
        "To design web page colors",
        "To create database tables",
        "To install Python"
      ],
      answer: 0,
      explanation: "HTTP defines how clients and servers exchange requests and responses."
    },
    {
      question: "Which side normally sends an HTTP request?",
      options: [
        "Client",
        "Server",
        "Database only",
        "CSS"
      ],
      answer: 0,
      explanation: "The client normally initiates communication by sending a request."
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
      question: "Which HTTP method is commonly used to submit new information?",
      options: [
        "POST",
        "GET",
        "HEAD",
        "OPTIONS"
      ],
      answer: 0,
      explanation: "POST is commonly used to submit information or create a resource."
    },
    {
      question: "What does HTTP status code 200 mean?",
      options: [
        "OK, request succeeded",
        "Page not found",
        "Server error",
        "Access forbidden"
      ],
      answer: 0,
      explanation: "200 OK indicates that the request succeeded."
    },
    {
      question: "What does HTTP status code 404 mean?",
      options: [
        "Resource not found",
        "Request succeeded",
        "New record created",
        "Server is always offline"
      ],
      answer: 0,
      explanation: "404 means the requested resource was not found."
    },
    {
      question: "What does HTTP status code 500 usually mean?",
      options: [
        "Internal server error",
        "Successful request",
        "Permanent redirect",
        "Authentication required"
      ],
      answer: 0,
      explanation: "500 indicates an internal server error."
    },
    {
      question: "What is the purpose of a Content-Type header?",
      options: [
        "To describe the format of the message body",
        "To identify the user's password",
        "To delete a database record",
        "To change a website domain"
      ],
      answer: 0,
      explanation: "Content-Type tells the receiver what type of content is in the message body."
    },
    {
      question: "What does HTTPS add to HTTP?",
      options: [
        "TLS protection for communication",
        "Automatic database backups",
        "A new programming language",
        "Automatic user registration"
      ],
      answer: 0,
      explanation: "HTTPS uses TLS to protect communication between clients and servers."
    },
    {
      question: "Which Python library is used in our practical HTTP example?",
      options: [
        "requests",
        "random",
        "math",
        "os"
      ],
      answer: 0,
      explanation: "The requests library makes HTTP requests from Python."
    },
    {
      question: "What does response.json() do in the requests library?",
      options: [
        "Parses a JSON response body into Python data",
        "Deletes the response",
        "Starts a Django server",
        "Changes the HTTP method"
      ],
      answer: 0,
      explanation: "response.json() parses a valid JSON response body into Python objects."
    }
  ],
  takeaways: [
    "HTTP stands for Hypertext Transfer Protocol.",
    "HTTP defines communication between clients and servers.",
    "A request is sent by the client and a response is returned by the server.",
    "GET retrieves information and POST commonly submits information.",
    "PUT and PATCH are used for updates; DELETE requests deletion.",
    "Status codes indicate the result of an HTTP request.",
    "Headers provide additional information about messages.",
    "HTTPS protects communication using TLS.",
    "Python's requests library can send HTTP requests.",
    "Django receives HTTP requests and returns HTTP responses."
  ],
  teacherNotes: "Teaching time: approximately 75–90 minutes. Begin with the simple question-and-answer analogy. Explain the request-response flow before introducing technical vocabulary. Use the browser address bar to demonstrate opening a website. Then show GET, POST, and status codes using familiar school examples. Explain the five status-code groups, but focus on 200, 201, 400, 401, 403, 404, and 500. Open Chrome Developer Tools with F12 and inspect the Network tab. For the Python activity, install requests in the active environment and run the GET example against the public demonstration API. Explain that the test POST endpoint simulates creation and does not permanently store data. If internet access is unavailable, teach the HTTP message examples and Django HttpResponse example without the external API. Emphasize that HTTP is a protocol, not a programming language.",
  teachingTime: "75-90 minutes"
};