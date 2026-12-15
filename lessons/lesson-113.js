
window.lessonData = window.lessonData || {};
window.lessonData[113] = {
  id: 113,
  title: "REST APIs",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "REST APIs allow different applications to communicate over HTTP. A web application, mobile application, or another server can send a request to an API and receive data, commonly in JSON format. In this lesson, students learn REST principles, HTTP methods, endpoints, status codes, and how to build a simple REST API using Django REST Framework.",

  definition: "A REST API is an HTTP-based interface designed according to REST architectural principles. It allows clients and servers to exchange data about resources using standard HTTP methods such as GET, POST, PUT, PATCH, and DELETE.",

  whyItMatters: "Modern applications often have multiple clients, such as websites, mobile applications, and desktop software. REST APIs allow these clients to use the same backend and database through a common interface. Understanding REST APIs is an essential skill for building connected applications and working with frontend frameworks.",

  objectives: [
    "Explain what an API is.",
    "Explain what REST means.",
    "Understand how a REST API communicates with clients.",
    "Distinguish between a client, server, endpoint, and resource.",
    "Understand JSON as a common API data format.",
    "Recognize common REST API HTTP methods.",
    "Connect CRUD operations with HTTP methods.",
    "Understand HTTP status codes used by APIs.",
    "Read and understand API request and response examples.",
    "Build a simple REST API using Django REST Framework.",
    "Use serializers to convert model data into JSON-friendly data.",
    "Test API endpoints using a browser or API testing tool.",
    "Send requests to an API using Python requests.",
    "Understand basic API authentication and permissions.",
    "Recognize common REST API security and design practices."
  ],

  slides: [
    {
      kicker: "01 · Introduction",
      title: "What Is an API?",
      body: "API stands for Application Programming Interface. It is a defined way for one software application to communicate with another application.",
      bullets: [
        "A website can request data from a backend.",
        "A mobile application can communicate with a server.",
        "One backend can provide data to multiple applications.",
        "An API defines how requests and responses are exchanged."
      ],
      note: "API is a general concept. Not every API is a REST API."
    },
    {
      kicker: "02 · Real Example",
      title: "Why Do We Need APIs?",
      body: "Imagine a clinic has a website and a mobile application. Both applications need to display the same patient information. Instead of building two separate backends, both can communicate with one API.",
      bullets: [
        "Website requests patient information.",
        "Mobile application requests patient information.",
        "The API processes both requests.",
        "The backend communicates with the database.",
        "The API returns the requested data."
      ]
    },
    {
      kicker: "03 · Definition",
      title: "What Is REST?",
      body: "REST stands for Representational State Transfer. It is an architectural style for designing network-based applications. REST APIs commonly use HTTP methods and resource-based URLs.",
      bullets: [
        "REST is an architectural style, not a programming language.",
        "REST commonly uses HTTP.",
        "Resources are identified through URLs.",
        "Representations are commonly exchanged as JSON.",
        "A REST API follows several architectural constraints."
      ]
    },
    {
      kicker: "04 · Important Difference",
      title: "API vs REST API",
      body: "API is the general concept of an interface between software systems. REST API is one approach to designing an API.",
      bullets: [
        "API: a general communication interface.",
        "REST API: an API designed around REST principles.",
        "SOAP API: uses a different protocol and message style.",
        "GraphQL API: allows clients to request specific data.",
        "Not every API is REST."
      ]
    },
    {
      kicker: "05 · Communication",
      title: "How Does a REST API Work?",
      body: "A client sends an HTTP request to an API endpoint. The server processes the request and sends an HTTP response.",
      bullets: [
        "1. Client creates a request.",
        "2. Request reaches the API endpoint.",
        "3. Backend processes the request.",
        "4. Backend may communicate with a database.",
        "5. Server sends an HTTP response.",
        "6. Client reads the response."
      ]
    },
    {
      kicker: "06 · Main Components",
      title: "Client and Server",
      body: "The client is the application requesting a service. The server receives the request, processes it, and returns a response.",
      bullets: [
        "Client: browser, mobile app, or another program.",
        "Server: backend application.",
        "API: the interface used for communication.",
        "Database: stores application data.",
        "The client normally does not access the database directly."
      ]
    },
    {
      kicker: "07 · Resources",
      title: "What Is a Resource?",
      body: "A resource is an item or collection of items that an API makes available. Resources are commonly represented by nouns in API URLs.",
      bullets: [
        "Students.",
        "Patients.",
        "Doctors.",
        "Appointments.",
        "Payments.",
        "Each resource has an endpoint."
      ]
    },
    {
      kicker: "08 · Endpoints",
      title: "What Is an API Endpoint?",
      body: "An endpoint is a URL through which a client accesses an API resource or performs an operation.",
      code: "GET /api/students/\nGET /api/students/5/\nPOST /api/students/",
      language: "http",
      bullets: [
        "/api/students/ represents the student collection.",
        "/api/students/5/ represents one student.",
        "The HTTP method helps define the operation.",
        "The same URL can support different HTTP methods."
      ]
    },
    {
      kicker: "09 · URL Structure",
      title: "Understand an API URL",
      body: "An API URL contains the protocol, host, optional port, and resource path.",
      code: "http://127.0.0.1:8000/api/students/5/",
      language: "text",
      bullets: [
        "http: communication protocol.",
        "127.0.0.1: local computer.",
        "8000: server port.",
        "/api/students/5/: resource path.",
        "The number 5 identifies a particular student."
      ]
    },
    {
      kicker: "10 · Data Format",
      title: "What Is JSON?",
      body: "JSON stands for JavaScript Object Notation. It is a lightweight data format commonly used to exchange information between applications. Python can work with JSON using dictionaries, lists, and the built-in json module.",
      code: "{\n  \"id\": 5,\n  \"name\": \"Ahmad\",\n  \"age\": 22,\n  \"is_active\": true\n}",
      language: "json",
      bullets: [
        "JSON objects contain key-value pairs.",
        "JSON arrays contain lists of values.",
        "JSON supports strings, numbers, booleans, null, objects, and arrays.",
        "JSON is commonly used in REST API responses."
      ]
    },
    {
      kicker: "11 · Python and JSON",
      title: "Convert a Python Dictionary to JSON",
      body: "Python dictionaries and JSON objects look similar, but they are different data representations. The json module converts between them.",
      code: "import json\n\nstudent = {\n    \"name\": \"Ahmad\",\n    \"age\": 22\n}\n\njson_data = json.dumps(student)\nprint(json_data)",
      language: "python",
      output: "{\"name\": \"Ahmad\", \"age\": 22}",
      note: "json.dumps() converts a Python value into a JSON string."
    },
    {
      kicker: "12 · HTTP Methods",
      title: "REST API HTTP Methods",
      body: "HTTP methods describe the operation a client wants to perform on a resource.",
      bullets: [
        "GET: retrieve information.",
        "POST: create a resource or submit data.",
        "PUT: replace a resource representation.",
        "PATCH: partially update a resource.",
        "DELETE: request deletion of a resource."
      ]
    },
    {
      kicker: "13 · CRUD",
      title: "Connect CRUD with HTTP Methods",
      body: "CRUD describes common data operations. REST APIs commonly use HTTP methods to perform these operations.",
      bullets: [
        "Create → POST.",
        "Read → GET.",
        "Update → PUT or PATCH.",
        "Delete → DELETE.",
        "The backend determines how each request is processed."
      ]
    },
    {
      kicker: "14 · GET",
      title: "GET: Read Data",
      body: "GET requests information from the server. It should not be used to change or delete application data.",
      code: "GET /api/students/",
      language: "http",
      bullets: [
        "Retrieve all students.",
        "Retrieve one student.",
        "Search or filter records.",
        "GET requests commonly return JSON.",
        "GET is intended to be safe and should not change server state."
      ]
    },
    {
      kicker: "15 · POST",
      title: "POST: Create Data",
      body: "POST submits data to the server. A common use is creating a new resource.",
      code: "POST /api/students/\n\n{\n  \"name\": \"Sara\",\n  \"age\": 21\n}",
      language: "http",
      bullets: [
        "The client sends information.",
        "The backend validates the submitted data.",
        "The backend may create a database record.",
        "A successful creation commonly returns status 201."
      ]
    },
    {
      kicker: "16 · PUT",
      title: "PUT: Replace a Resource",
      body: "PUT is generally used to replace the representation of an existing resource. The client normally sends the complete set of fields expected by the endpoint.",
      code: "PUT /api/students/5/\n\n{\n  \"name\": \"Sara Ahmad\",\n  \"age\": 22\n}",
      language: "http",
      bullets: [
        "Targets an existing resource.",
        "Usually sends the complete representation.",
        "Missing required fields may cause validation errors.",
        "PUT is intended to be idempotent."
      ]
    },
    {
      kicker: "17 · PATCH",
      title: "PATCH: Partially Update a Resource",
      body: "PATCH updates only the fields included in the request, according to the API's update rules.",
      code: "PATCH /api/students/5/\n\n{\n  \"age\": 23\n}",
      language: "http",
      bullets: [
        "Only the age field is being updated.",
        "Other fields remain unchanged.",
        "Useful for small updates.",
        "PATCH is not guaranteed to be idempotent by the HTTP method definition."
      ]
    },
    {
      kicker: "18 · DELETE",
      title: "DELETE: Remove a Resource",
      body: "DELETE requests removal of a resource from the server.",
      code: "DELETE /api/students/5/",
      language: "http",
      bullets: [
        "Targets one resource.",
        "The server checks whether deletion is allowed.",
        "The server performs the deletion according to application rules.",
        "A successful deletion may return 204 No Content."
      ]
    },
    {
      kicker: "19 · HTTP Responses",
      title: "What Is an API Response?",
      body: "The server returns an HTTP response after processing a request. The response can include a status code, headers, and a body.",
      bullets: [
        "Status code: indicates the result.",
        "Headers: provide response information.",
        "Body: contains returned data when available.",
        "The body may contain JSON."
      ]
    },
    {
      kicker: "20 · Status Codes",
      title: "Common API Status Codes",
      body: "Status codes tell the client what happened to its request.",
      bullets: [
        "200 OK: request succeeded.",
        "201 Created: a resource was created.",
        "204 No Content: succeeded without a response body.",
        "400 Bad Request: invalid request.",
        "401 Unauthorized: authentication is required or failed.",
        "403 Forbidden: access is not allowed.",
        "404 Not Found: resource does not exist.",
        "500 Internal Server Error: server encountered an unexpected error."
      ]
    },
    {
      kicker: "21 · Authentication",
      title: "Authentication in REST APIs",
      body: "Some API endpoints are public, while others require the client to prove its identity. Authentication verifies who is making the request.",
      bullets: [
        "Public endpoint: may not require login.",
        "Protected endpoint: requires valid credentials or a token.",
        "The client sends authentication information with the request.",
        "The server verifies the information.",
        "Authentication does not automatically grant every permission."
      ]
    },
    {
      kicker: "22 · Authorization",
      title: "Permissions in REST APIs",
      body: "After authentication, the API may check whether the user is allowed to perform the requested action.",
      bullets: [
        "A doctor may view authorized patient records.",
        "A receptionist may register patients.",
        "An accountant may manage payments.",
        "The API must check permissions on the backend.",
        "A logged-in user does not automatically have access to everything."
      ]
    },
    {
      kicker: "23 · REST Principles",
      title: "Stateless Communication",
      body: "One important REST constraint is statelessness. Each request should contain the information needed to understand and process that request. The server should not rely on hidden client session context to understand the request.",
      bullets: [
        "Each request is processed independently.",
        "A request contains the required authentication information when needed.",
        "The server may still store application data in a database.",
        "Stateless does not mean the application has no database."
      ]
    },
    {
      kicker: "24 · REST Principles",
      title: "Other Important REST Constraints",
      body: "REST is an architectural style with several constraints. Real RESTful systems are designed around these principles, not just JSON and HTTP URLs.",
      bullets: [
        "Client-server separation: client and server have separate responsibilities.",
        "Statelessness: each request contains the information needed to process it.",
        "Cacheability: responses should indicate whether they can be cached.",
        "Uniform interface: resources are accessed through a consistent interface.",
        "Layered system: intermediaries can exist between client and server.",
        "Code on demand is an optional constraint."
      ]
    },
    {
      kicker: "25 · RESTful Design",
      title: "Use Resource-Based URLs",
      body: "A well-designed REST API usually identifies resources with nouns rather than action names.",
      code: "GET    /api/students/\nPOST   /api/students/\nGET    /api/students/5/\nPATCH  /api/students/5/\nDELETE /api/students/5/",
      language: "http",
      bullets: [
        "Use /students/ instead of /getStudents/.",
        "Use the HTTP method to describe the operation.",
        "Use an identifier to access one resource.",
        "Keep endpoint naming consistent."
      ]
    },
    {
      kicker: "26 · Query Parameters",
      title: "Search and Filter API Data",
      body: "Query parameters allow a client to send optional filtering or searching information in the URL.",
      code: "GET /api/students/?name=Ahmad\nGET /api/students/?age=22\nGET /api/students/?page=2",
      language: "http",
      bullets: [
        "Query parameters appear after ?.",
        "Multiple parameters are separated by &.",
        "They can support search, filtering, ordering, and pagination.",
        "The backend must validate and process them."
      ]
    },
    {
      kicker: "27 · Pagination",
      title: "What Is Pagination?",
      body: "Pagination divides a large collection of records into smaller pages. It helps APIs return manageable responses.",
      bullets: [
        "Instead of returning 10,000 students at once, return a smaller page.",
        "The client requests the next page when needed.",
        "Pagination can improve response size and user experience.",
        "The API defines the pagination format."
      ]
    },
    {
      kicker: "28 · Error Handling",
      title: "Return Clear API Errors",
      body: "When a request fails, the API should return an appropriate status code and a useful error message without exposing private server information.",
      code: "{\n  \"age\": [\n    \"Ensure this value is greater than or equal to 0.\"\n  ]\n}",
      language: "json",
      bullets: [
        "Use meaningful status codes.",
        "Explain which input is invalid.",
        "Do not return passwords or private internal details.",
        "Handle unexpected server errors safely."
      ]
    },
    {
      kicker: "29 · Django REST Framework",
      title: "What Is Django REST Framework?",
      body: "Django REST Framework, commonly called DRF, is a third-party Python package that helps developers build Web APIs with Django.",
      bullets: [
        "Django provides the main web framework.",
        "DRF adds API tools and features.",
        "Serializers convert data between Python objects and representations such as JSON.",
        "API views process requests.",
        "Authentication and permissions can be configured.",
        "Browsable API helps developers test endpoints."
      ]
    },
    {
      kicker: "30 · Installation",
      title: "Install Django REST Framework",
      body: "DRF is not included in Django by default. Install it in the active virtual environment.",
      code: "python -m pip install djangorestframework",
      language: "bash",
      bullets: [
        "Activate your project's virtual environment.",
        "Install the package.",
        "Add rest_framework to INSTALLED_APPS.",
        "Restart the development server if needed."
      ]
    },
    {
      kicker: "31 · Project Setup",
      title: "Register DRF in Django",
      body: "Open the project's settings.py file and add rest_framework to INSTALLED_APPS.",
      code: "INSTALLED_APPS = [\n    \"django.contrib.admin\",\n    \"django.contrib.auth\",\n    \"django.contrib.contenttypes\",\n    \"django.contrib.sessions\",\n    \"django.contrib.messages\",\n    \"django.contrib.staticfiles\",\n    \"rest_framework\",\n    \"students\",\n]",
      language: "python",
      note: "The students app must also be created and registered."
    },
    {
      kicker: "32 · Model",
      title: "Create a Student Model",
      body: "The model defines the structure of the data stored in the database. Our API will provide access to Student records.",
      code: "# students/models.py\n\nfrom django.db import models\n\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name",
      language: "python"
    },
    {
      kicker: "33 · Database",
      title: "Create the Database Table",
      body: "After defining the model, create and apply migrations to create the database table.",
      code: "python manage.py makemigrations\npython manage.py migrate",
      language: "bash",
      bullets: [
        "makemigrations creates migration files.",
        "migrate applies migrations.",
        "The Student table becomes available to Django.",
        "The API can now work with Student records."
      ]
    },
    {
      kicker: "34 · Serializer",
      title: "What Is a Serializer?",
      body: "A serializer converts complex Python objects, such as Django model instances, into data types that can be rendered as JSON. It can also validate incoming data before saving it.",
      bullets: [
        "Model instance → serialized data.",
        "Incoming JSON data → validated Python data.",
        "Serializer helps validate input.",
        "Serializer can create and update model records.",
        "A serializer is not the same as a model."
      ]
    },
    {
      kicker: "35 · Serializer Code",
      title: "Create a Student Serializer",
      body: "Create a serializers.py file inside the students app. ModelSerializer automatically derives fields from the model.",
      code: "# students/serializers.py\n\nfrom rest_framework import serializers\nfrom .models import Student\n\n\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = [\"id\", \"name\", \"age\"]",
      language: "python",
      note: "Explicitly listing fields is a good practice because it controls which model data is exposed through the API."
    },
    {
      kicker: "36 · Views",
      title: "Create an API ViewSet",
      body: "A ModelViewSet provides common operations for listing, creating, retrieving, updating, and deleting model records.",
      code: "# students/views.py\n\nfrom rest_framework.viewsets import ModelViewSet\nfrom .models import Student\nfrom .serializers import StudentSerializer\n\n\nclass StudentViewSet(ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer",
      language: "python",
      note: "This example uses DRF's default permission configuration for a simple learning project. Production APIs should configure suitable authentication and permissions."
    },
    {
      kicker: "37 · URLs",
      title: "Connect the API URLs",
      body: "A router can automatically create URL patterns for a ViewSet.",
      code: "# students/urls.py\n\nfrom rest_framework.routers import DefaultRouter\nfrom .views import StudentViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"students\", StudentViewSet)\n\nurlpatterns = router.urls",
      language: "python"
    },
    {
      kicker: "38 · Project URLs",
      title: "Include the API URLs",
      body: "Connect the students app URL configuration to the main project URL configuration.",
      code: "# config/urls.py\n\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"api/\", include(\"students.urls\")),\n]",
      language: "python",
      note: "If your project package is not named config, use your actual project package."
    },
    {
      kicker: "39 · Run the Server",
      title: "Start the Django Development Server",
      body: "Start the server and open the API endpoint in your browser.",
      code: "python manage.py runserver",
      language: "bash",
      bullets: [
        "Open http://127.0.0.1:8000/api/students/.",
        "DRF displays a browsable API when configured.",
        "You can view the student collection.",
        "The collection may initially be empty."
      ]
    },
    {
      kicker: "40 · Test the API",
      title: "Create a Student",
      body: "Use the browsable API or an API testing tool to submit a POST request with student information.",
      code: "POST /api/students/\nContent-Type: application/json\n\n{\n  \"name\": \"Ahmad\",\n  \"age\": 22\n}",
      language: "http",
      bullets: [
        "Send the name and age.",
        "The serializer validates the data.",
        "The ViewSet creates the database record.",
        "The API returns the created student."
      ]
    },
    {
      kicker: "41 · Test the API",
      title: "Retrieve a Student",
      body: "Send a GET request to retrieve the student collection or one specific student.",
      code: "GET /api/students/\n\nGET /api/students/1/",
      language: "http",
      output: "{\n  \"id\": 1,\n  \"name\": \"Ahmad\",\n  \"age\": 22\n}",
      note: "The example assumes a student with ID 1 exists."
    },
    {
      kicker: "42 · Test the API",
      title: "Update and Delete a Student",
      body: "Use PATCH to update selected fields and DELETE to request removal of a student.",
      code: "PATCH /api/students/1/\nContent-Type: application/json\n\n{\n  \"age\": 23\n}\n\nDELETE /api/students/1/",
      language: "http",
      bullets: [
        "PATCH changes the age field.",
        "DELETE requests removal of the student.",
        "The server checks permissions and processes the operation.",
        "Test destructive operations using sample data."
      ]
    },
    {
      kicker: "43 · Python Client",
      title: "Call an API Using Python",
      body: "Python applications can use the requests package to communicate with REST APIs.",
      code: "import requests\n\nurl = \"http://127.0.0.1:8000/api/students/\"\n\nresponse = requests.get(url, timeout=10)\n\nprint(response.status_code)\nprint(response.json())",
      language: "python",
      output: "200\n[]",
      note: "The empty list is an example response when no students have been created. Install requests with python -m pip install requests. The Django server must be running."
    },
    {
      kicker: "44 · Python Client",
      title: "Send Data Using Python",
      body: "Use requests.post() to send JSON data to an API endpoint.",
      code: "import requests\n\nurl = \"http://127.0.0.1:8000/api/students/\"\n\ndata = {\n    \"name\": \"Sara\",\n    \"age\": 21\n}\n\nresponse = requests.post(\n    url,\n    json=data,\n    timeout=10\n)\n\nprint(response.status_code)\nprint(response.json())",
      language: "python",
      output: "201\n{'id': 2, 'name': 'Sara', 'age': 21}",
      note: "The sample ID and output assume the request succeeds and the database's next available ID is 2."
    },
    {
      kicker: "45 · API Security",
      title: "Protect Your REST API",
      body: "An API may expose sensitive data and operations. It must validate requests and enforce access rules on the server.",
      bullets: [
        "Use authentication for protected endpoints.",
        "Use permissions for restricted operations.",
        "Validate all incoming data.",
        "Avoid exposing passwords and sensitive fields.",
        "Use HTTPS in production.",
        "Do not expose secret API keys in frontend code.",
        "Apply appropriate throttling and rate limits."
      ]
    },
    {
      kicker: "46 · Authentication",
      title: "Token-Based Authentication",
      body: "Some APIs use tokens to authenticate clients. A client sends its token with requests to protected endpoints.",
      code: "Authorization: Bearer YOUR_ACCESS_TOKEN",
      language: "http",
      bullets: [
        "The client obtains a token through an authentication process.",
        "The client sends the token with a request.",
        "The server validates the token.",
        "A valid token does not automatically grant every permission.",
        "Use a real token from a secure authentication flow."
      ],
      note: "This is a common token header format. The authentication mechanism must be configured on the server."
    },
    {
      kicker: "47 · Common Mistakes",
      title: "REST API Mistakes to Avoid",
      body: "Good API design requires consistent URLs, correct methods, clear responses, and secure backend checks.",
      bullets: [
        "Using POST for every operation without a reason.",
        "Using action names instead of resource-based URLs.",
        "Returning incorrect status codes.",
        "Exposing sensitive model fields.",
        "Forgetting authentication and permissions.",
        "Trusting frontend validation only.",
        "Returning too many records without pagination."
      ]
    },
    {
      kicker: "48 · Review",
      title: "REST API Request and Response",
      body: "The client sends an HTTP request to an endpoint. The server processes the request and returns an HTTP response, commonly containing JSON.",
      bullets: [
        "Client → HTTP request → API endpoint.",
        "API endpoint → backend logic.",
        "Backend → database when required.",
        "Backend → HTTP response.",
        "Client reads the response."
      ]
    },
    {
      kicker: "49 · Review",
      title: "What Have We Learned?",
      body: "REST APIs provide a common way for applications to communicate through HTTP and exchange resource representations.",
      bullets: [
        "API is a software communication interface.",
        "REST is an architectural style.",
        "Endpoints identify resources.",
        "JSON is a common exchange format.",
        "GET, POST, PUT, PATCH, and DELETE support common operations.",
        "Status codes describe request results.",
        "Django REST Framework helps build APIs.",
        "Serializers validate and represent data.",
        "Authentication and permissions protect endpoints."
      ]
    }
  ],

  example: {
    explanation: "Build a simple Student REST API using Django REST Framework. The API will support listing students, creating students, retrieving one student, updating students, and deleting students. The same API can be used by a browser, mobile application, or another Python program. Follow the file paths carefully. This example assumes a new or existing Django project with an app named students.",

    code: "# STEP 1: Install Django REST Framework\n# Run in your activated virtual environment:\n# python -m pip install djangorestframework\n\n\n# STEP 2: Create the students app if it does not exist\n# python manage.py startapp students\n\n\n# STEP 3: Register the apps\n# config/settings.py\n\nINSTALLED_APPS = [\n    \"django.contrib.admin\",\n    \"django.contrib.auth\",\n    \"django.contrib.contenttypes\",\n    \"django.contrib.sessions\",\n    \"django.contrib.messages\",\n    \"django.contrib.staticfiles\",\n    \"rest_framework\",\n    \"students\",\n]\n\n\n# STEP 4: Create the model\n# students/models.py\n\nfrom django.db import models\n\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name\n\n\n# STEP 5: Create the serializer\n# students/serializers.py\n\nfrom rest_framework import serializers\nfrom .models import Student\n\n\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = [\"id\", \"name\", \"age\"]\n\n\n# STEP 6: Create the API ViewSet\n# students/views.py\n\nfrom rest_framework.viewsets import ModelViewSet\nfrom .models import Student\nfrom .serializers import StudentSerializer\n\n\nclass StudentViewSet(ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n\n\n# STEP 7: Create app URLs\n# students/urls.py\n\nfrom rest_framework.routers import DefaultRouter\nfrom .views import StudentViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"students\", StudentViewSet)\n\nurlpatterns = router.urls\n\n\n# STEP 8: Connect project URLs\n# config/urls.py\n\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"api/\", include(\"students.urls\")),\n]\n\n\n# STEP 9: Create and apply migrations\n# Run these commands in the terminal:\n# python manage.py makemigrations\n# python manage.py migrate\n\n\n# STEP 10: Start the server\n# python manage.py runserver\n\n\n# STEP 11: Open this URL in your browser\n# http://127.0.0.1:8000/api/students/\n\n\n# STEP 12: Test using Python\n# Install requests if necessary:\n# python -m pip install requests\n\nimport requests\n\napi_url = \"http://127.0.0.1:8000/api/students/\"\n\n# Create a student\nnew_student = {\n    \"name\": \"Ahmad\",\n    \"age\": 22\n}\n\ncreate_response = requests.post(\n    api_url,\n    json=new_student,\n    timeout=10\n)\n\nprint(\"Create status:\", create_response.status_code)\nprint(\"Created student:\", create_response.json())\n\n\n# Read all students\nlist_response = requests.get(api_url, timeout=10)\n\nprint(\"All students:\")\nprint(list_response.json())\n\n\n# Get the created student's ID\nstudent_id = create_response.json()[\"id\"]\nstudent_url = f\"{api_url}{student_id}/\"\n\n\n# Update the student's age\nupdate_response = requests.patch(\n    student_url,\n    json={\"age\": 23},\n    timeout=10\n)\n\nprint(\"Updated student:\", update_response.json())\n\n\n# Read one student\ndetail_response = requests.get(\n    student_url,\n    timeout=10\n)\n\nprint(\"Student details:\", detail_response.json())\n\n\n# Delete the student\n# This removes the test record from the database.\ndelete_response = requests.delete(\n    student_url,\n    timeout=10\n)\n\nprint(\"Delete status:\", delete_response.status_code)",

    language: "python",

    output: "Create status: 201\nCreated student: {'id': 1, 'name': 'Ahmad', 'age': 22}\n\nAll students:\n[{'id': 1, 'name': 'Ahmad', 'age': 22}]\n\nUpdated student: {'id': 1, 'name': 'Ahmad', 'age': 23}\n\nStudent details: {'id': 1, 'name': 'Ahmad', 'age': 23}\n\nDelete status: 204\n\nNote: The exact ID depends on your database. The example assumes an empty database and successful requests. The final DELETE removes the test student."
  },

  commonMistakes: [
    "Thinking REST is a programming language.",
    "Thinking every API is a REST API.",
    "Confusing an API endpoint with a Python function.",
    "Thinking JSON and Python dictionaries are exactly the same thing.",
    "Using GET to create, update, or delete records.",
    "Confusing PUT with PATCH.",
    "Thinking every successful response must have status code 200.",
    "Thinking a 401 and a 403 mean the same thing.",
    "Forgetting to install Django REST Framework.",
    "Forgetting to add rest_framework to INSTALLED_APPS.",
    "Forgetting to create and apply model migrations.",
    "Thinking a serializer is the same as a model.",
    "Exposing every model field without reviewing the API's data requirements.",
    "Assuming a ViewSet automatically makes an API secure.",
    "Forgetting to configure authentication and permissions for protected endpoints.",
    "Testing a Python API client without starting the Django server.",
    "Forgetting that requests is a third-party package.",
    "Calling response.json() when the server did not return valid JSON.",
    "Ignoring request timeouts and error handling.",
    "Using real or sensitive data while practicing destructive API operations."
  ],

  exercise: {
    question: "Create a REST API for a Book model using Django REST Framework. The Book model should contain title, author, and publication_year. Create a BookSerializer, a BookViewSet, and API URLs. Test the API by creating two books, listing all books, retrieving one book, changing its publication year with PATCH, and deleting one test book. Finally, write a short explanation of how GET, POST, PATCH, and DELETE work in your API.",

    hint: "Create a model in books/models.py. Create a ModelSerializer in books/serializers.py. Create a ModelViewSet in books/views.py. Register the ViewSet with DefaultRouter in books/urls.py and include the URLs in the project. Run makemigrations and migrate before testing."
  },

  solution: {
    explanation: "The solution creates a Book model, exposes its fields through a serializer, and uses a ModelViewSet to provide the common CRUD operations. A router creates the API URLs automatically. The client can then send HTTP requests to create, read, update, and delete books.",

    code: "# books/models.py\n\nfrom django.db import models\n\n\nclass Book(models.Model):\n    title = models.CharField(max_length=150)\n    author = models.CharField(max_length=100)\n    publication_year = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.title\n\n\n# books/serializers.py\n\nfrom rest_framework import serializers\nfrom .models import Book\n\n\nclass BookSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Book\n        fields = [\"id\", \"title\", \"author\", \"publication_year\"]\n\n\n# books/views.py\n\nfrom rest_framework.viewsets import ModelViewSet\nfrom .models import Book\nfrom .serializers import BookSerializer\n\n\nclass BookViewSet(ModelViewSet):\n    queryset = Book.objects.all()\n    serializer_class = BookSerializer\n\n\n# books/urls.py\n\nfrom rest_framework.routers import DefaultRouter\nfrom .views import BookViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"books\", BookViewSet)\n\nurlpatterns = router.urls\n\n\n# config/urls.py\n\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"api/\", include(\"books.urls\")),\n]\n\n\n# Terminal commands:\n# python manage.py makemigrations\n# python manage.py migrate\n# python manage.py runserver\n\n\n# Test with Python\nimport requests\n\nurl = \"http://127.0.0.1:8000/api/books/\"\n\nbook = {\n    \"title\": \"Python Basics\",\n    \"author\": \"Ahmad\",\n    \"publication_year\": 2025\n}\n\nresponse = requests.post(url, json=book, timeout=10)\nprint(\"Create:\", response.status_code)\nprint(response.json())\n\n# List books\nresponse = requests.get(url, timeout=10)\nprint(\"List:\", response.json())\n\n# Get one book\nbook_id = response.json()[0][\"id\"]\ndetail_url = f\"{url}{book_id}/\"\n\nresponse = requests.get(detail_url, timeout=10)\nprint(\"Details:\", response.json())\n\n# Update one field\nresponse = requests.patch(\n    detail_url,\n    json={\"publication_year\": 2026},\n    timeout=10\n)\nprint(\"Updated:\", response.json())\n\n# Delete the test book\nresponse = requests.delete(detail_url, timeout=10)\nprint(\"Delete status:\", response.status_code)",

    output: "Create: 201\n{'id': 1, 'title': 'Python Basics', 'author': 'Ahmad', 'publication_year': 2025}\n\nList: [{'id': 1, 'title': 'Python Basics', 'author': 'Ahmad', 'publication_year': 2025}]\n\nDetails: {'id': 1, 'title': 'Python Basics', 'author': 'Ahmad', 'publication_year': 2025}\n\nUpdated: {'id': 1, 'title': 'Python Basics', 'author': 'Ahmad', 'publication_year': 2026}\n\nDelete status: 204\n\nNote: The sample output assumes an empty database and successful requests. The exact ID may be different."
  },

  quiz: [
    {
      question: "What does API stand for?",
      options: [
        "Application Programming Interface",
        "Automatic Python Installation",
        "Application Program Internet",
        "Advanced Programming Information"
      ],
      answer: 0,
      explanation: "API stands for Application Programming Interface. It defines how software components communicate."
    },
    {
      question: "What does REST stand for?",
      options: [
        "Remote Electronic System Transfer",
        "Representational State Transfer",
        "Regular Server Technology",
        "Request State Transaction"
      ],
      answer: 1,
      explanation: "REST stands for Representational State Transfer."
    },
    {
      question: "Is REST a programming language?",
      options: [
        "Yes",
        "No, it is an architectural style",
        "Only in Python",
        "Only in Django"
      ],
      answer: 1,
      explanation: "REST is an architectural style used to design network-based applications."
    },
    {
      question: "Which format is commonly used to exchange data through REST APIs?",
      options: [
        "JSON",
        "MP3",
        "EXE",
        "ZIP only"
      ],
      answer: 0,
      explanation: "JSON is a common lightweight format for API data exchange."
    },
    {
      question: "Which HTTP method is commonly used to retrieve data?",
      options: [
        "POST",
        "DELETE",
        "GET",
        "PATCH"
      ],
      answer: 2,
      explanation: "GET requests information from a server."
    },
    {
      question: "Which HTTP method is commonly used to create a resource?",
      options: [
        "GET",
        "POST",
        "DELETE",
        "HEAD"
      ],
      answer: 1,
      explanation: "POST commonly submits data to create a resource."
    },
    {
      question: "What is the general difference between PUT and PATCH?",
      options: [
        "PUT deletes; PATCH creates",
        "PUT generally replaces a representation; PATCH partially updates it",
        "They are always identical",
        "PATCH is only for reading"
      ],
      answer: 1,
      explanation: "PUT generally replaces a resource representation, while PATCH applies partial modifications."
    },
    {
      question: "Which status code commonly means Created?",
      options: [
        "200",
        "201",
        "404",
        "500"
      ],
      answer: 1,
      explanation: "201 Created indicates that a resource was successfully created."
    },
    {
      question: "What does HTTP status code 404 mean?",
      options: [
        "Success",
        "Created",
        "Not Found",
        "Server Error"
      ],
      answer: 2,
      explanation: "404 means the requested resource was not found."
    },
    {
      question: "What is an API endpoint?",
      options: [
        "A URL used to access an API resource or operation",
        "A Python variable",
        "A database password",
        "A Django template"
      ],
      answer: 0,
      explanation: "An endpoint is a URL through which a client communicates with an API."
    },
    {
      question: "What is the purpose of a serializer in Django REST Framework?",
      options: [
        "To start the server",
        "To represent and validate data",
        "To create HTML styles",
        "To replace the database"
      ],
      answer: 1,
      explanation: "Serializers convert complex data into representable formats and validate incoming data."
    },
    {
      question: "Which Django REST Framework class provides common CRUD operations for a model?",
      options: [
        "ModelViewSet",
        "HttpResponse",
        "AdminSite",
        "TemplateView only"
      ],
      answer: 0,
      explanation: "ModelViewSet provides common list, create, retrieve, update, and destroy actions."
    },
    {
      question: "Which package helps Python programs send HTTP requests?",
      options: [
        "requests",
        "random",
        "math",
        "turtle"
      ],
      answer: 0,
      explanation: "The third-party requests package makes it convenient to send HTTP requests."
    },
    {
      question: "What does statelessness mean in REST?",
      options: [
        "The server cannot use a database",
        "Each request contains the information needed to process it",
        "The client cannot send JSON",
        "The API cannot use authentication"
      ],
      answer: 1,
      explanation: "Statelessness means the server does not rely on hidden client session context to understand each request."
    },
    {
      question: "Does a logged-in user automatically have permission to access every API endpoint?",
      options: [
        "Yes",
        "No, authorization rules must also be checked",
        "Only on mobile",
        "Only when using JSON"
      ],
      answer: 1,
      explanation: "Authentication verifies identity. Authorization checks what that identity is allowed to do."
    }
  ],

  takeaways: [
    "API stands for Application Programming Interface.",
    "REST stands for Representational State Transfer.",
    "REST is an architectural style, not a programming language.",
    "REST APIs commonly communicate through HTTP.",
    "Endpoints identify resources.",
    "JSON is a common API data format.",
    "GET retrieves data.",
    "POST commonly creates data.",
    "PUT generally replaces a resource representation.",
    "PATCH partially updates a resource.",
    "DELETE requests resource removal.",
    "HTTP status codes describe the result of a request.",
    "Django REST Framework helps build APIs with Django.",
    "Serializers represent and validate data.",
    "ModelViewSet provides common CRUD operations.",
    "Authentication verifies identity, while permissions control access.",
    "API security must be enforced on the backend."
  ],

  teacherNotes: "Teaching plan: Start by asking students how a mobile application can display information stored in a website's database. Explain API using the clinic example: website and mobile application both communicate with one backend. Clarify the difference between API and REST API before teaching HTTP methods. Draw the request-response flow on the board. Introduce JSON with a small dictionary example. Then connect CRUD with GET, POST, PUT, PATCH, and DELETE. Explain common status codes and the difference between authentication and authorization. For the practical part, create the Student API step by step. Explain each file: models.py stores the data structure, serializers.py converts and validates data, views.py processes API requests, and urls.py connects endpoints. Let students open the browsable API and create a sample student. After that, demonstrate requests.get() and requests.post() from a separate Python script while the Django server is running. Explain that a REST API is not automatically secure just because it uses Django REST Framework. The example uses default permissions for learning only; production endpoints need deliberate authentication, permission, field exposure, validation, and ownership rules. Do not use real patient information in classroom exercises.",

  teachingTime: "90-120 minutes"
};
