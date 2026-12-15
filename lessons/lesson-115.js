
window.lessonData = window.lessonData || {};
window.lessonData[115] = {
  "id": 115,
  "title": "HTTP Methods",
  "category": "Authentication and APIs",
  "contentStatus": "authored",
  "introduction": "When a browser or application communicates with a web server, it sends an HTTP request. An HTTP method tells the server what kind of action the client wants to perform. For example, GET requests information, POST submits new information, PUT replaces information, PATCH updates part of information, and DELETE requests removal of information.",
  "definition": "HTTP methods are request methods that describe the intended action a client wants to perform on a resource through an HTTP request.",
  "whyItMatters": "HTTP methods help developers build predictable websites and APIs. They allow clients and servers to communicate clearly when reading, creating, updating, or deleting data. Understanding them is essential for Django development and REST APIs.",
  "objectives": [
    "Explain what an HTTP method is and why it is used.",
    "Understand the difference between GET, POST, PUT, PATCH, and DELETE.",
    "Identify the correct HTTP method for common website and API operations.",
    "Use HTTP methods in Django views and API requests.",
    "Understand safe and idempotent HTTP methods."
  ],
  "slides": [
    {
      "kicker": "Introduction",
      "title": "What Is an HTTP Method?",
      "body": "An HTTP method tells the server what the client wants to do with a resource. A resource can be a student, patient, product, appointment, or any other data.",
      "bullets": [
        "The browser or application sends an HTTP request.",
        "The request contains a method.",
        "The server processes the request.",
        "The server sends an HTTP response."
      ],
      "code": "GET /api/students/ HTTP/1.1\nHost: example.com",
      "language": "http",
      "output": "The client is requesting the list of students."
    },
    {
      "kicker": "Real-life example",
      "title": "Think About a Student Management System",
      "body": "Imagine that we have a system for managing students. We need to view students, register a new student, edit student information, and delete a student.",
      "bullets": [
        "View students: GET",
        "Register a student: POST",
        "Replace student information: PUT",
        "Change part of student information: PATCH",
        "Delete a student: DELETE"
      ],
      "note": "These five methods cover many common operations in web applications and APIs."
    },
    {
      "kicker": "Method 1",
      "title": "GET – Retrieve Data",
      "body": "GET asks the server to return information. It is normally used when we want to display data without changing it.",
      "bullets": [
        "Get all students.",
        "Get one student.",
        "Search for products.",
        "Display patient information."
      ],
      "code": "GET /api/students/\nGET /api/students/5/",
      "language": "http",
      "output": "The first request asks for the student list.\nThe second request asks for student number 5.",
      "note": "GET should not be used for operations that change or delete important data."
    },
    {
      "kicker": "Method 1 – Practical",
      "title": "GET in Python",
      "body": "The requests package allows Python applications to send HTTP requests. We can use GET to retrieve information from an API.",
      "bullets": [
        "Install requests if it is not installed.",
        "Send a GET request.",
        "Check the response status.",
        "Read the returned JSON data."
      ],
      "code": "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/users\"\nresponse = requests.get(url, timeout=10)\n\nprint(response.status_code)\nprint(response.json()[0])",
      "language": "python",
      "output": "200\n{'id': 1, 'name': 'Leanne Graham', ...}",
      "note": "The exact displayed dictionary contains additional fields. The example uses a public testing API and requires internet access."
    },
    {
      "kicker": "Method 2",
      "title": "POST – Create or Submit Data",
      "body": "POST sends data to the server. It is commonly used to submit forms or create a new resource.",
      "bullets": [
        "Register a new student.",
        "Create a patient record.",
        "Submit a contact form.",
        "Create a new appointment."
      ],
      "code": "POST /api/students/\nContent-Type: application/json\n\n{\n    \"name\": \"Ahmad\",\n    \"age\": 20\n}",
      "language": "http",
      "output": "The client sends student information to the server.",
      "note": "POST commonly creates a new resource, but its exact behavior depends on the API."
    },
    {
      "kicker": "Method 2 – Practical",
      "title": "POST in Python",
      "body": "We can send a Python dictionary as JSON data using the json parameter of requests.post().",
      "bullets": [
        "Prepare the student information.",
        "Send it to the API.",
        "Check the response.",
        "Read the returned result."
      ],
      "code": "import requests\n\nurl = \"https://jsonplaceholder.typicode.com/users\"\ndata = {\n    \"name\": \"Ahmad\",\n    \"username\": \"ahmad20\",\n    \"email\": \"ahmad@example.com\"\n}\n\nresponse = requests.post(url, json=data, timeout=10)\nprint(response.status_code)\nprint(response.json())",
      "language": "python",
      "output": "201\n{'name': 'Ahmad', 'username': 'ahmad20', 'email': 'ahmad@example.com', 'id': 11}",
      "note": "JSONPlaceholder simulates creation for learning. It does not permanently save the new user."
    },
    {
      "kicker": "Method 3",
      "title": "PUT – Replace a Resource",
      "body": "PUT is generally used to replace the complete representation of an existing resource. The client sends the new representation to the server.",
      "bullets": [
        "Replace a student's complete editable information.",
        "Send the full set of fields expected by the API.",
        "Fields omitted from the replacement may be reset or removed, depending on the API."
      ],
      "code": "PUT /api/students/5/\nContent-Type: application/json\n\n{\n    \"name\": \"Ahmad Khan\",\n    \"age\": 21,\n    \"email\": \"ahmad@example.com\"\n}",
      "language": "http",
      "output": "The client requests replacement of student number 5."
    },
    {
      "kicker": "Method 4",
      "title": "PATCH – Update Part of a Resource",
      "body": "PATCH is used when we want to change only some fields of an existing resource instead of sending the complete representation.",
      "bullets": [
        "Change only a student's email.",
        "Update only a patient's phone number.",
        "Change only a product's price.",
        "Leave other fields unchanged."
      ],
      "code": "PATCH /api/students/5/\nContent-Type: application/json\n\n{\n    \"email\": \"new@example.com\"\n}",
      "language": "http",
      "output": "Only the email address is requested to change."
    },
    {
      "kicker": "PUT vs PATCH",
      "title": "Understand the Difference",
      "body": "Both methods update an existing resource, but they communicate different intentions. PUT generally sends a complete replacement, while PATCH sends a partial update.",
      "bullets": [
        "PUT: send the complete representation.",
        "PATCH: send only the fields to change.",
        "The API must implement these behaviors correctly.",
        "Do not assume every API handles omitted fields in exactly the same way."
      ],
      "code": "PUT:\n{\n    \"name\": \"Ahmad\",\n    \"age\": 21,\n    \"email\": \"ahmad@example.com\"\n}\n\nPATCH:\n{\n    \"age\": 21\n}",
      "language": "json",
      "output": "PUT sends the complete example.\nPATCH sends only the age field."
    },
    {
      "kicker": "Method 5",
      "title": "DELETE – Remove a Resource",
      "body": "DELETE asks the server to remove a resource. The server may permanently delete it or use a soft-delete approach, depending on the application's design.",
      "bullets": [
        "Delete a student record.",
        "Remove a product.",
        "Cancel or remove an appointment.",
        "Always check authorization before deletion."
      ],
      "code": "DELETE /api/students/5/",
      "language": "http",
      "output": "The client requests deletion of student number 5.",
      "note": "DELETE may return 204 No Content or another suitable response. Do not test deletion on real data."
    },
    {
      "kicker": "Comparison",
      "title": "The Five Main HTTP Methods",
      "body": "Memorize the main purpose of each method. The method tells the server what action the client intends to perform.",
      "bullets": [
        "GET – Read data.",
        "POST – Submit or create data.",
        "PUT – Replace a resource.",
        "PATCH – Partially update a resource.",
        "DELETE – Request removal of a resource."
      ],
      "code": "GET     /api/students/\nPOST    /api/students/\nPUT     /api/students/5/\nPATCH   /api/students/5/\nDELETE  /api/students/5/",
      "language": "http",
      "output": "Collection URL: /api/students/\nDetail URL: /api/students/5/"
    },
    {
      "kicker": "API Design",
      "title": "Methods and Endpoints Work Together",
      "body": "An endpoint identifies the resource or operation, while the HTTP method describes the intended action. The same endpoint can support different methods.",
      "bullets": [
        "GET /api/products/ – retrieve products.",
        "POST /api/products/ – create a product.",
        "GET /api/products/10/ – retrieve product 10.",
        "PATCH /api/products/10/ – update part of product 10.",
        "DELETE /api/products/10/ – request removal of product 10."
      ],
      "note": "The server must explicitly support each method. A URL does not automatically support every HTTP method."
    },
    {
      "kicker": "HTTP Properties",
      "title": "What Does Safe Mean?",
      "body": "A safe HTTP method is intended to retrieve information without asking the server to change the resource's state.",
      "bullets": [
        "GET is safe.",
        "HEAD is safe.",
        "OPTIONS is safe.",
        "Safe does not mean that no logs or technical activity occur on the server.",
        "Do not perform business actions through GET requests."
      ],
      "code": "GET /api/students/",
      "language": "http",
      "output": "The intended action is to retrieve information, not modify student records."
    },
    {
      "kicker": "HTTP Properties",
      "title": "What Does Idempotent Mean?",
      "body": "A method is idempotent when repeating the same request has the same intended effect on the server as sending it once.",
      "bullets": [
        "GET is idempotent.",
        "PUT is idempotent.",
        "DELETE is idempotent.",
        "HEAD and OPTIONS are idempotent.",
        "POST is not generally idempotent.",
        "PATCH is not guaranteed to be idempotent."
      ],
      "note": "For example, deleting the same student twice should not delete additional students. The second request may return 404, but the intended final state remains the same."
    },
    {
      "kicker": "Comparison",
      "title": "Safe and Idempotent Methods",
      "body": "Safe and idempotent describe different properties. A method can be idempotent without being safe.",
      "bullets": [
        "GET: safe and idempotent.",
        "HEAD: safe and idempotent.",
        "OPTIONS: safe and idempotent.",
        "PUT: not safe, but idempotent.",
        "DELETE: not safe, but idempotent.",
        "POST: not generally safe or idempotent."
      ],
      "note": "PATCH is neither guaranteed safe nor guaranteed idempotent. Its behavior depends on the operation."
    },
    {
      "kicker": "Other Methods",
      "title": "HEAD and OPTIONS",
      "body": "HTTP includes other methods beyond the five commonly used CRUD methods.",
      "bullets": [
        "HEAD: similar to GET, but asks for response headers without the response body.",
        "OPTIONS: asks which communication options or methods are supported.",
        "These methods are useful for clients, servers, and API tools.",
        "CORS preflight requests commonly use OPTIONS."
      ],
      "code": "HEAD /api/students/\nOPTIONS /api/students/",
      "language": "http",
      "output": "HEAD requests headers.\nOPTIONS requests supported communication options."
    },
    {
      "kicker": "Status Codes",
      "title": "HTTP Methods and Response Status",
      "body": "The method describes the requested action. The status code describes the result of processing the request.",
      "bullets": [
        "200 OK – request succeeded.",
        "201 Created – a resource was created.",
        "204 No Content – request succeeded without a response body.",
        "400 Bad Request – request data is invalid or unacceptable.",
        "401 Unauthorized – authentication is required or failed.",
        "403 Forbidden – the server refuses access.",
        "404 Not Found – resource was not found.",
        "405 Method Not Allowed – this endpoint does not support the method."
      ],
      "note": "A successful HTTP request does not always mean the business operation succeeded. Read the response body when appropriate."
    },
    {
      "kicker": "Django Connection",
      "title": "HTTP Methods in Django Views",
      "body": "Django receives an HTTP request in a view. The request.method property tells us which method the client used.",
      "bullets": [
        "request.method returns the method name as a string.",
        "GET requests can be handled using request.method == \"GET\".",
        "POST requests can be handled using request.method == \"POST\".",
        "Other methods can be handled explicitly."
      ],
      "code": "from django.http import HttpResponse\n\ndef student_view(request):\n    if request.method == \"GET\":\n        return HttpResponse(\"Show students\")\n\n    if request.method == \"POST\":\n        return HttpResponse(\"Create student\")\n\n    return HttpResponse(\"Method not supported\", status=405)",
      "language": "python",
      "output": "GET request: Show students\nPOST request: Create student\nOther method: Method not supported"
    },
    {
      "kicker": "Django Connection",
      "title": "Allow Only Specific Methods",
      "body": "Django provides decorators that restrict a view to selected HTTP methods.",
      "bullets": [
        "require_GET allows GET requests.",
        "require_POST allows POST requests.",
        "require_http_methods allows a chosen list of methods.",
        "Unsupported methods normally receive a 405 response."
      ],
      "code": "from django.http import HttpResponse\nfrom django.views.decorators.http import require_http_methods\n\n@require_http_methods([\"GET\", \"POST\"])\ndef student_view(request):\n    if request.method == \"GET\":\n        return HttpResponse(\"Student list\")\n\n    return HttpResponse(\"Student created\")",
      "language": "python",
      "output": "GET and POST are accepted.\nPUT, PATCH, and DELETE are not accepted by this view."
    },
    {
      "kicker": "Django Connection",
      "title": "GET and POST Data in Django",
      "body": "Django provides different properties for reading query parameters and submitted form data.",
      "bullets": [
        "request.GET reads query-string data.",
        "request.POST reads submitted form data.",
        "request.POST is commonly used with HTML forms.",
        "For JSON request bodies, use request.body and parse JSON carefully."
      ],
      "code": "def student_search(request):\n    name = request.GET.get(\"name\", \"\")\n    return HttpResponse(f\"Searching for: {name}\")\n\n# Example URL:\n# /students/?name=Ahmad",
      "language": "python",
      "output": "Searching for: Ahmad",
      "note": "The request.POST property is for form-encoded or multipart form data; JSON data is not automatically placed there."
    },
    {
      "kicker": "Security",
      "title": "Important Security Rules",
      "body": "Choosing the correct HTTP method is important, but it does not provide security by itself.",
      "bullets": [
        "Check that the user is authenticated when required.",
        "Check permissions before changing or deleting records.",
        "Validate all submitted data.",
        "Use CSRF protection for cookie-authenticated browser forms.",
        "Never trust a request simply because it uses POST.",
        "Do not change important data through GET."
      ],
      "note": "Hiding a button in the frontend is not enough. The server must enforce authorization."
    },
    {
      "kicker": "Practical Project",
      "title": "Build a Simple Django Method Demo",
      "body": "Create a small Django view that handles GET and POST. This practical demonstrates how the same URL can behave differently depending on the HTTP method.",
      "bullets": [
        "Create or open a Django project.",
        "Open the app's views.py file.",
        "Create the student_demo view.",
        "Connect the view to a URL.",
        "Test GET in a browser and POST using Python requests."
      ],
      "code": "from django.http import JsonResponse\n\ndef student_demo(request):\n    if request.method == \"GET\":\n        return JsonResponse({\n            \"message\": \"Student list\",\n            \"students\": [\"Ahmad\", \"Sara\"]\n        })\n\n    if request.method == \"POST\":\n        return JsonResponse({\n            \"message\": \"Student data received\"\n        }, status=201)\n\n    return JsonResponse({\n        \"error\": \"Method not allowed\"\n    }, status=405)",
      "language": "python",
      "output": "GET:\n{\"message\": \"Student list\", \"students\": [\"Ahmad\", \"Sara\"]}\n\nPOST:\n{\"message\": \"Student data received\"}",
      "note": "This is a learning demonstration. The POST example does not save a student in a database."
    },
    {
      "kicker": "Practical Project",
      "title": "Connect the Django URL",
      "body": "Django needs a URL pattern to connect the browser's address to the view.",
      "bullets": [
        "Open the app's urls.py.",
        "Import the student_demo view.",
        "Add a URL pattern.",
        "Include the app URLs in the project URL configuration if necessary."
      ],
      "code": "from django.urls import path\nfrom .views import student_demo\n\nurlpatterns = [\n    path(\"students/\", student_demo, name=\"student_demo\"),\n]",
      "language": "python",
      "output": "http://127.0.0.1:8000/students/",
      "note": "This code belongs in the app-level urls.py file. The project's main urls.py must include the app URL configuration."
    },
    {
      "kicker": "Practical Project",
      "title": "Test GET and POST",
      "body": "The browser address bar sends a GET request. To test POST, use Python requests or an API testing tool.",
      "bullets": [
        "Start Django with python manage.py runserver.",
        "Open the students URL in a browser.",
        "Send a POST request using Python.",
        "Compare the response messages and status codes."
      ],
      "code": "import requests\n\nurl = \"http://127.0.0.1:8000/students/\"\n\nget_response = requests.get(url, timeout=10)\nprint(get_response.status_code)\nprint(get_response.json())\n\npost_response = requests.post(url, json={\"name\": \"Ahmad\"}, timeout=10)\nprint(post_response.status_code)\nprint(post_response.json())",
      "language": "python",
      "output": "200\n{'message': 'Student list', 'students': ['Ahmad', 'Sara']}\n\n201\n{'message': 'Student data received'}",
      "note": "Install requests using python -m pip install requests. Keep the Django development server running while testing."
    },
    {
      "kicker": "Classroom Activity",
      "title": "Choose the Correct HTTP Method",
      "body": "Imagine that we are developing a clinic management system. Choose the correct method for each operation.",
      "bullets": [
        "Display all patients.",
        "Register a new patient.",
        "Change only a patient's phone number.",
        "Replace all editable patient information.",
        "Remove a patient record."
      ],
      "note": "Expected answers: GET, POST, PATCH, PUT, DELETE."
    },
    {
      "kicker": "Review",
      "title": "Common Mistakes",
      "body": "Beginners often confuse HTTP methods or assume that choosing a method automatically makes an operation secure.",
      "bullets": [
        "Using GET to create or delete records.",
        "Confusing PUT with PATCH.",
        "Thinking POST automatically makes a request secure.",
        "Assuming every endpoint supports all HTTP methods.",
        "Confusing HTTP methods with status codes.",
        "Forgetting to check permissions on the server."
      ]
    },
    {
      "kicker": "Summary",
      "title": "What Have We Learned?",
      "body": "HTTP methods describe what the client wants the server to do with a resource.",
      "bullets": [
        "GET retrieves information.",
        "POST submits or creates information.",
        "PUT replaces a resource representation.",
        "PATCH partially updates a resource.",
        "DELETE requests removal.",
        "Safe and idempotent are different HTTP properties.",
        "Django can check request.method and restrict allowed methods.",
        "The server must validate data and enforce permissions."
      ]
    }
  ],
  "example": {
    "explanation": "This complete Python example demonstrates five HTTP methods using a public testing API. Run it with an internet connection. JSONPlaceholder is a learning service; create, update, and delete requests are simulated and are not permanently stored.",
    "code": "import requests\n\nBASE_URL = \"https://jsonplaceholder.typicode.com/users\"\n\n# 1. GET: Read a user\nresponse = requests.get(f\"{BASE_URL}/1\", timeout=10)\nprint(\"GET:\", response.status_code)\nprint(response.json()[\"name\"])\n\n# 2. POST: Simulate creating a user\nnew_user = {\n    \"name\": \"Ahmad\",\n    \"username\": \"ahmad20\",\n    \"email\": \"ahmad@example.com\"\n}\nresponse = requests.post(BASE_URL, json=new_user, timeout=10)\nprint(\"POST:\", response.status_code)\nprint(response.json())\n\n# 3. PUT: Simulate replacing a user\nreplacement = {\n    \"name\": \"Ahmad Khan\",\n    \"username\": \"ahmad_khan\",\n    \"email\": \"ahmad.khan@example.com\"\n}\nresponse = requests.put(f\"{BASE_URL}/1\", json=replacement, timeout=10)\nprint(\"PUT:\", response.status_code)\nprint(response.json())\n\n# 4. PATCH: Simulate changing one field\nresponse = requests.patch(\n    f\"{BASE_URL}/1\",\n    json={\"email\": \"new@example.com\"},\n    timeout=10\n)\nprint(\"PATCH:\", response.status_code)\nprint(response.json())\n\n# 5. DELETE: Simulate deleting a user\nresponse = requests.delete(f\"{BASE_URL}/1\", timeout=10)\nprint(\"DELETE:\", response.status_code)",
    "language": "python",
    "output": "GET: 200\nLeanne Graham\n\nPOST: 201\n...created user response...\n\nPUT: 200\n...updated user response...\n\nPATCH: 200\n...partially updated user response...\n\nDELETE: 200\n\nExact response bodies may vary."
  },
  "commonMistakes": [
    "Using GET for an operation that changes or deletes data.",
    "Thinking PUT and PATCH have exactly the same meaning.",
    "Thinking POST always creates a database record; its behavior depends on the server.",
    "Assuming that a URL automatically supports every HTTP method.",
    "Confusing HTTP methods such as GET and POST with response status codes such as 200 and 404.",
    "Thinking that POST is secure simply because its data is not normally displayed in the URL.",
    "Assuming PATCH is always idempotent.",
    "Assuming DELETE must physically remove a database row; applications may use soft deletion.",
    "Forgetting to validate submitted data and check permissions.",
    "Forgetting that requests is an external Python package and must be installed."
  ],
  "exercise": {
    "question": "Create a Python program using the requests package and JSONPlaceholder API. Perform five operations: GET user 1, POST a new sample user, PUT user 1, PATCH only the email of user 1, and DELETE user 1. Print each method name, response status code, and response JSON when available. Remember that this is a testing API and does not permanently save changes.",
    "hint": "Use requests.get(), requests.post(), requests.put(), requests.patch(), and requests.delete(). Use the same base URL: https://jsonplaceholder.typicode.com/users. Use the json parameter when sending dictionaries."
  },
  "solution": {
    "explanation": "The solution sends five different HTTP requests. Each request uses the method that matches the intended operation. The program prints the status code and displays JSON responses where available.",
    "code": "import requests\n\nbase_url = \"https://jsonplaceholder.typicode.com/users\"\n\n# GET\nresponse = requests.get(f\"{base_url}/1\", timeout=10)\nprint(\"GET:\", response.status_code, response.json())\n\n# POST\nnew_user = {\n    \"name\": \"Ahmad\",\n    \"username\": \"ahmad20\",\n    \"email\": \"ahmad@example.com\"\n}\nresponse = requests.post(base_url, json=new_user, timeout=10)\nprint(\"POST:\", response.status_code, response.json())\n\n# PUT\nreplacement = {\n    \"name\": \"Ahmad Khan\",\n    \"username\": \"ahmad_khan\",\n    \"email\": \"ahmad@example.com\"\n}\nresponse = requests.put(f\"{base_url}/1\", json=replacement, timeout=10)\nprint(\"PUT:\", response.status_code, response.json())\n\n# PATCH\nresponse = requests.patch(\n    f\"{base_url}/1\",\n    json={\"email\": \"new@example.com\"},\n    timeout=10\n)\nprint(\"PATCH:\", response.status_code, response.json())\n\n# DELETE\nresponse = requests.delete(f\"{base_url}/1\", timeout=10)\nprint(\"DELETE:\", response.status_code, response.text)",
    "output": "GET: 200 {...}\nPOST: 201 {...}\nPUT: 200 {...}\nPATCH: 200 {...}\nDELETE: 200\n\nThe exact response body depends on the testing API."
  },
  "quiz": [
    {
      "question": "What is the main purpose of an HTTP method?",
      "options": [
        "To describe the action the client wants to perform",
        "To create a database automatically",
        "To design a webpage",
        "To install Python packages"
      ],
      "answer": 0,
      "explanation": "An HTTP method describes the intended action of the client, such as retrieving or updating a resource."
    },
    {
      "question": "Which method is normally used to retrieve data?",
      "options": [
        "POST",
        "GET",
        "DELETE",
        "PATCH"
      ],
      "answer": 1,
      "explanation": "GET is used to retrieve information from the server."
    },
    {
      "question": "Which method is commonly used to create a new resource?",
      "options": [
        "GET",
        "DELETE",
        "POST",
        "HEAD"
      ],
      "answer": 2,
      "explanation": "POST commonly submits data to create a new resource."
    },
    {
      "question": "Which method generally replaces the complete representation of a resource?",
      "options": [
        "PATCH",
        "PUT",
        "GET",
        "OPTIONS"
      ],
      "answer": 1,
      "explanation": "PUT generally requests replacement of the resource representation."
    },
    {
      "question": "Which method is normally used to update only one field?",
      "options": [
        "GET",
        "POST",
        "PATCH",
        "HEAD"
      ],
      "answer": 2,
      "explanation": "PATCH is designed for partial updates."
    },
    {
      "question": "Which method requests removal of a resource?",
      "options": [
        "DELETE",
        "GET",
        "OPTIONS",
        "HEAD"
      ],
      "answer": 0,
      "explanation": "DELETE requests removal of the identified resource."
    },
    {
      "question": "Which HTTP method is intended to be safe?",
      "options": [
        "POST",
        "DELETE",
        "GET",
        "PATCH"
      ],
      "answer": 2,
      "explanation": "GET is safe because it is intended to retrieve information without changing resource state."
    },
    {
      "question": "What does idempotent mean?",
      "options": [
        "The request must return JSON",
        "Repeating the same request has the same intended effect as sending it once",
        "The request always creates a record",
        "The request cannot fail"
      ],
      "answer": 1,
      "explanation": "Idempotency describes the intended effect of repeating the same request."
    },
    {
      "question": "Which method is generally idempotent but not safe?",
      "options": [
        "GET",
        "HEAD",
        "PUT",
        "OPTIONS"
      ],
      "answer": 2,
      "explanation": "PUT can change a resource, so it is not safe, but repeating the same replacement has the same intended effect."
    },
    {
      "question": "Which Django property tells us the HTTP method?",
      "options": [
        "request.url",
        "request.method",
        "request.user",
        "request.path_info_only"
      ],
      "answer": 1,
      "explanation": "request.method contains the HTTP method, such as GET or POST."
    },
    {
      "question": "Which Django property normally contains submitted form data?",
      "options": [
        "request.POST",
        "request.path",
        "request.method",
        "request.user"
      ],
      "answer": 0,
      "explanation": "request.POST contains form-encoded or multipart form submission data."
    },
    {
      "question": "What does HTTP status code 405 mean?",
      "options": [
        "Resource created",
        "Method not allowed",
        "User authenticated",
        "Server not found"
      ],
      "answer": 1,
      "explanation": "405 Method Not Allowed means the resource does not support the requested HTTP method."
    },
    {
      "question": "Which method is similar to GET but does not request the response body?",
      "options": [
        "POST",
        "PUT",
        "HEAD",
        "DELETE"
      ],
      "answer": 2,
      "explanation": "HEAD requests response headers without the response body."
    },
    {
      "question": "Does using POST automatically make a request secure?",
      "options": [
        "Yes, always",
        "No, security also requires HTTPS and appropriate server-side protections",
        "Yes, if the URL is short",
        "No, because POST cannot send data"
      ],
      "answer": 1,
      "explanation": "POST does not encrypt data. HTTPS and proper validation, authentication, authorization, and CSRF protection are important where applicable."
    },
    {
      "question": "Which method should normally be used to display a list of clinic patients?",
      "options": [
        "DELETE",
        "PATCH",
        "GET",
        "PUT"
      ],
      "answer": 2,
      "explanation": "GET is the correct method for retrieving and displaying the patient list."
    }
  ],
  "takeaways": [
    "HTTP methods describe the intended action of a client request.",
    "GET retrieves data.",
    "POST submits or commonly creates data.",
    "PUT generally replaces a resource representation.",
    "PATCH updates part of a resource.",
    "DELETE requests removal of a resource.",
    "Safe and idempotent describe different HTTP properties.",
    "Django uses request.method to identify the request method.",
    "A method does not automatically provide authentication, authorization, or data validation.",
    "The server must enforce security and support the methods that its API promises."
  ],
  "teacherNotes": "Teaching time: 75–90 minutes. Start with the student management example before introducing technical definitions. Explain the five main methods using one collection endpoint and one detail endpoint. Spend extra time comparing PUT and PATCH because beginners commonly confuse them. Explain safe and idempotent with simple real-life examples, but do not let these terms distract from the main five methods. Demonstrate GET in the browser and POST using requests. For the Django practical, make clear that the example POST only returns a response and does not save a database record. Ask students to identify the correct method for patient registration, patient search, phone-number updates, complete record replacement, and deletion. Do not use real clinic data in classroom API tests. Explain that the server must validate submitted data and enforce permissions regardless of the HTTP method."
};
