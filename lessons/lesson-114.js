t
window.lessonData = window.lessonData || {};
window.lessonData[114] = {
  id: 114,
  title: "API Endpoints",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "API endpoints are the URLs through which clients access resources and operations provided by an API. In this lesson, students learn how endpoints are structured, how HTTP methods work with endpoints, how to use path and query parameters, and how to organize endpoints in a Django REST Framework project.",

  definition: "An API endpoint is a specific URL that a client uses to communicate with an API resource or operation. The HTTP method, URL path, and optional parameters together determine what the client is requesting.",

  whyItMatters: "Every REST API needs clear and organized endpoints. Websites, mobile applications, and other software use endpoints to retrieve, create, update, and delete information. Well-designed endpoints make APIs easier to understand, test, maintain, and secure.",

  objectives: [
    "Define an API endpoint.",
    "Understand the difference between an API, URL, endpoint, and resource.",
    "Identify the parts of an API endpoint URL.",
    "Understand collection and detail endpoints.",
    "Use HTTP methods with API endpoints.",
    "Understand path parameters and query parameters.",
    "Design endpoints using resource-based naming.",
    "Understand trailing slashes in Django URLs.",
    "Understand nested resource endpoints.",
    "Recognize API versioning in endpoint URLs.",
    "Connect endpoints with Django URL routing.",
    "Create API endpoints using Django REST Framework routers.",
    "Test endpoints using a browser and Python requests.",
    "Understand endpoint authentication and permissions.",
    "Recognize common endpoint design mistakes."
  ],

  slides: [
    {
      kicker: "01 · Introduction",
      title: "What Is an API Endpoint?",
      body: "An API endpoint is a specific URL through which a client communicates with an API. It provides access to a resource or an operation.",
      bullets: [
        "A client sends a request to an endpoint.",
        "The endpoint identifies where the request should go.",
        "The HTTP method describes the requested operation.",
        "The server processes the request and returns a response."
      ]
    },
    {
      kicker: "02 · Example",
      title: "A Student API Endpoint",
      body: "Imagine we have an API that manages students. This endpoint provides access to the student collection.",
      code: "http://127.0.0.1:8000/api/students/",
      language: "text",
      bullets: [
        "The client sends a request to this address.",
        "The API receives the request.",
        "The backend processes it.",
        "The server returns a response."
      ]
    },
    {
      kicker: "03 · Important Difference",
      title: "API, URL, Endpoint, and Resource",
      body: "These terms are related, but they do not mean exactly the same thing.",
      bullets: [
        "API: the interface that allows software systems to communicate.",
        "URL: the address of a resource or endpoint.",
        "Endpoint: a specific API access point.",
        "Resource: the data or entity being accessed, such as a student.",
        "HTTP method: describes the operation requested."
      ]
    },
    {
      kicker: "04 · Real Example",
      title: "Endpoints in a Clinic System",
      body: "A clinic API can provide separate endpoints for different resources.",
      bullets: [
        "/api/patients/ — patient collection.",
        "/api/doctors/ — doctor collection.",
        "/api/appointments/ — appointment collection.",
        "/api/payments/ — payment collection.",
        "Each endpoint provides access to a particular resource."
      ]
    },
    {
      kicker: "05 · URL Structure",
      title: "Parts of an API Endpoint",
      body: "An API endpoint URL can contain a protocol, domain or IP address, port, and resource path.",
      code: "http://127.0.0.1:8000/api/students/5/",
      language: "text",
      bullets: [
        "http: protocol.",
        "127.0.0.1: host address.",
        "8000: port number.",
        "/api/students/5/: path.",
        "5: identifies a particular student."
      ]
    },
    {
      kicker: "06 · Base URL",
      title: "What Is a Base URL?",
      body: "The base URL is the common starting address used by an API. Individual endpoints are built by adding resource paths to it.",
      code: "Base URL:\nhttp://127.0.0.1:8000/api/\n\nResource path:\nstudents/\n\nComplete endpoint:\nhttp://127.0.0.1:8000/api/students/",
      language: "text",
      bullets: [
        "Base URL is shared by many endpoints.",
        "Resource paths identify specific API resources.",
        "Keeping the base URL in one place makes client code easier to maintain."
      ]
    },
    {
      kicker: "07 · Collection",
      title: "Collection Endpoint",
      body: "A collection endpoint represents a group of resources, such as all students.",
      code: "GET /api/students/",
      language: "http",
      bullets: [
        "Returns a collection of students.",
        "Can support filtering and pagination.",
        "POST can commonly create a new student.",
        "The response may contain a JSON array or a paginated response object."
      ]
    },
    {
      kicker: "08 · Detail",
      title: "Detail Endpoint",
      body: "A detail endpoint represents one specific resource, usually identified by an ID or another unique identifier.",
      code: "GET /api/students/5/",
      language: "http",
      bullets: [
        "The number 5 identifies one student.",
        "GET retrieves that student.",
        "PATCH can update selected fields.",
        "DELETE can request removal.",
        "A missing student may result in 404 Not Found."
      ]
    },
    {
      kicker: "09 · Collection vs Detail",
      title: "Compare Two Endpoints",
      body: "The collection endpoint accesses a group of records. The detail endpoint accesses one particular record.",
      code: "GET /api/students/\nGET /api/students/5/",
      language: "http",
      bullets: [
        "/students/ represents the collection.",
        "/students/5/ represents one student.",
        "The collection usually returns multiple records.",
        "The detail endpoint usually returns one record."
      ]
    },
    {
      kicker: "10 · HTTP Methods",
      title: "Methods Work with Endpoints",
      body: "The same endpoint can support different operations depending on the HTTP method.",
      code: "GET    /api/students/\nPOST   /api/students/\nGET    /api/students/5/\nPATCH  /api/students/5/\nDELETE /api/students/5/",
      language: "http",
      bullets: [
        "GET: retrieve information.",
        "POST: submit data, commonly to create a resource.",
        "PUT: replace a resource representation.",
        "PATCH: partially update a resource.",
        "DELETE: request resource deletion."
      ]
    },
    {
      kicker: "11 · Collection Operations",
      title: "Operations on a Collection",
      body: "Collection endpoints commonly support GET and POST.",
      code: "GET /api/students/\n\nPOST /api/students/\nContent-Type: application/json\n\n{\n  \"name\": \"Ahmad\",\n  \"age\": 22\n}",
      language: "http",
      bullets: [
        "GET retrieves the student collection.",
        "POST submits information for a new student.",
        "The server validates the submitted information.",
        "A successful creation commonly returns 201 Created."
      ]
    },
    {
      kicker: "12 · Detail Operations",
      title: "Operations on One Resource",
      body: "Detail endpoints commonly support GET, PUT, PATCH, and DELETE.",
      code: "GET    /api/students/5/\nPUT    /api/students/5/\nPATCH  /api/students/5/\nDELETE /api/students/5/",
      language: "http",
      bullets: [
        "GET retrieves one student.",
        "PUT generally replaces the resource representation.",
        "PATCH changes selected fields.",
        "DELETE requests removal of the student."
      ]
    },
    {
      kicker: "13 · Path Parameters",
      title: "What Is a Path Parameter?",
      body: "A path parameter is a value included directly in the URL path. It commonly identifies a specific resource.",
      code: "GET /api/students/5/",
      language: "http",
      bullets: [
        "5 is a path parameter.",
        "It identifies the student.",
        "Different IDs access different students.",
        "The server uses the ID to find the requested record."
      ]
    },
    {
      kicker: "14 · Dynamic IDs",
      title: "Different IDs, Same Endpoint Pattern",
      body: "The endpoint pattern stays the same, but the ID changes depending on which student the client wants.",
      code: "GET /api/students/1/\nGET /api/students/2/\nGET /api/students/10/",
      language: "http",
      bullets: [
        "Each URL follows the same pattern.",
        "The ID identifies a different student.",
        "The server retrieves the matching record.",
        "An ID that does not exist may return 404."
      ]
    },
    {
      kicker: "15 · Query Parameters",
      title: "What Is a Query Parameter?",
      body: "Query parameters are optional values added after a question mark in the URL. They are commonly used for filtering, searching, sorting, and pagination.",
      code: "GET /api/students/?age=22",
      language: "http",
      bullets: [
        "The question mark begins the query string.",
        "age is the parameter name.",
        "22 is the parameter value.",
        "The backend decides how to process the parameter."
      ]
    },
    {
      kicker: "16 · Multiple Parameters",
      title: "Use More Than One Query Parameter",
      body: "Multiple query parameters are separated by an ampersand.",
      code: "GET /api/students/?age=22&name=Ahmad",
      language: "http",
      bullets: [
        "age=22 filters by age.",
        "name=Ahmad filters by name.",
        "Parameters can be used together.",
        "The server must implement the filtering behavior."
      ]
    },
    {
      kicker: "17 · Path vs Query",
      title: "Path Parameters vs Query Parameters",
      body: "Path parameters commonly identify a specific resource. Query parameters commonly provide optional instructions for filtering or changing how a collection is returned.",
      bullets: [
        "Path: /api/students/5/.",
        "Query: /api/students/?age=22.",
        "Path identifies student 5.",
        "Query asks for students matching age 22.",
        "Both are part of the URL."
      ]
    },
    {
      kicker: "18 · Search",
      title: "Search Using an Endpoint",
      body: "An API can support search through query parameters.",
      code: "GET /api/students/?search=Ahmad",
      language: "http",
      bullets: [
        "The client sends a search term.",
        "The server reads the query parameter.",
        "The backend searches the available records.",
        "The API returns matching results.",
        "Search behavior must be implemented on the server."
      ]
    },
    {
      kicker: "19 · Filtering",
      title: "Filter API Data",
      body: "Filtering allows clients to request only records matching certain conditions.",
      code: "GET /api/students/?age=22\nGET /api/appointments/?status=pending\nGET /api/payments/?method=cash",
      language: "http",
      bullets: [
        "Filter students by age.",
        "Filter appointments by status.",
        "Filter payments by method.",
        "Filtering reduces unnecessary data."
      ]
    },
    {
      kicker: "20 · Pagination",
      title: "Pagination in Endpoints",
      body: "Pagination divides large collections into smaller pages so clients do not need to retrieve every record at once.",
      code: "GET /api/students/?page=1\nGET /api/students/?page=2",
      language: "http",
      bullets: [
        "page=1 requests the first page.",
        "page=2 requests the second page.",
        "The server controls page size and response structure.",
        "Pagination is especially useful for large collections."
      ]
    },
    {
      kicker: "21 · Naming",
      title: "Use Resource-Based Endpoint Names",
      body: "REST API endpoints commonly use nouns to identify resources rather than action names.",
      code: "Good:\nGET /api/students/\n\nAvoid:\nGET /api/getAllStudents/",
      language: "http",
      bullets: [
        "Use /students/ for student resources.",
        "Use HTTP methods to describe operations.",
        "Keep naming consistent.",
        "Use plural resource names as a common convention."
      ]
    },
    {
      kicker: "22 · Nested Resources",
      title: "Nested API Endpoints",
      body: "A nested endpoint can represent a relationship between resources. For example, appointments belonging to a specific patient.",
      code: "GET /api/patients/5/appointments/",
      language: "http",
      bullets: [
        "patients/ identifies the parent resource.",
        "5 identifies a particular patient.",
        "appointments/ identifies related appointments.",
        "The backend must verify the relationship."
      ],
      note: "Nested endpoints are useful, but avoid unnecessarily deep URL structures."
    },
    {
      kicker: "23 · API Versioning",
      title: "Version Endpoints",
      body: "API versioning allows developers to introduce changes while maintaining support for older clients.",
      code: "/api/v1/students/\n/api/v2/students/",
      language: "http",
      bullets: [
        "v1 represents the first API version.",
        "v2 can introduce new behavior or response formats.",
        "Older clients may continue using v1.",
        "Versioning should be planned consistently."
      ]
    },
    {
      kicker: "24 · Trailing Slash",
      title: "Why Does Django Use a Trailing Slash?",
      body: "Many Django URL patterns and DRF router-generated endpoints use a trailing slash by default.",
      code: "/api/students/\n/api/students/5/",
      language: "text",
      bullets: [
        "Follow the URL pattern defined by your application.",
        "DRF routers normally generate trailing slashes by default.",
        "The router configuration can change this behavior.",
        "Do not randomly mix both styles."
      ]
    },
    {
      kicker: "25 · HTTP Status",
      title: "Endpoint Response Codes",
      body: "An endpoint returns an HTTP status code that describes the result of the request.",
      bullets: [
        "200 OK: successful request.",
        "201 Created: resource created.",
        "204 No Content: successful request without response content.",
        "400 Bad Request: invalid request.",
        "401 Unauthorized: authentication required or unsuccessful.",
        "403 Forbidden: access denied.",
        "404 Not Found: resource not found.",
        "405 Method Not Allowed: HTTP method not supported."
      ]
    },
    {
      kicker: "26 · Error Example",
      title: "What If an Endpoint Does Not Exist?",
      body: "When a requested endpoint or resource cannot be found, the server may return a 404 response.",
      code: "GET /api/unknown-resource/",
      language: "http",
      output: "404 Not Found",
      bullets: [
        "The URL may be incorrect.",
        "The route may not be registered.",
        "The resource may not exist.",
        "Check the URL configuration and response."
      ]
    },
    {
      kicker: "27 · Django",
      title: "How Does Django Connect Endpoints?",
      body: "Django URL configurations connect URL patterns to views. The view receives the request and processes it.",
      bullets: [
        "Client requests a URL.",
        "Django checks URL patterns.",
        "The matching view handles the request.",
        "The view returns a response.",
        "DRF views can process API requests."
      ]
    },
    {
      kicker: "28 · DRF Router",
      title: "Create Endpoints with a Router",
      body: "Django REST Framework routers automatically generate URL patterns for ViewSets.",
      code: "from rest_framework.routers import DefaultRouter\nfrom .views import StudentViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"students\", StudentViewSet)\n\nurlpatterns = router.urls",
      language: "python",
      bullets: [
        "DefaultRouter creates common endpoint patterns.",
        "The router connects a resource name to a ViewSet.",
        "The ViewSet defines the operations.",
        "The router reduces repetitive URL configuration."
      ]
    },
    {
      kicker: "29 · Generated Routes",
      title: "Which Endpoints Does ModelViewSet Provide?",
      body: "When a ModelViewSet is registered with a router, DRF normally generates collection and detail routes.",
      code: "GET     /api/students/\nPOST    /api/students/\nGET     /api/students/5/\nPUT     /api/students/5/\nPATCH   /api/students/5/\nDELETE  /api/students/5/",
      language: "http",
      bullets: [
        "Collection route: list and create.",
        "Detail route: retrieve, update, and delete.",
        "The router maps HTTP methods to ViewSet actions.",
        "Available actions depend on the ViewSet and configuration."
      ]
    },
    {
      kicker: "30 · Custom Actions",
      title: "Create a Custom Endpoint",
      body: "Sometimes an API needs an operation that is not part of standard CRUD. DRF provides the action decorator for additional ViewSet endpoints.",
      code: "from rest_framework.decorators import action\nfrom rest_framework.response import Response\nfrom rest_framework.viewsets import ModelViewSet\n\nclass StudentViewSet(ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n\n    @action(detail=False, methods=[\"get\"])\n    def active(self, request):\n        return Response({\"message\": \"Active students\"})",
      language: "python",
      note: "This simplified example returns a message. A real implementation should filter and serialize active student records."
    },
    {
      kicker: "31 · Custom Endpoint URL",
      title: "Understand the Custom Action Route",
      body: "The DRF router creates an additional endpoint for the custom action.",
      code: "GET /api/students/active/",
      language: "http",
      bullets: [
        "detail=False means the action applies to the collection.",
        "active is the action name.",
        "The action supports GET in this example.",
        "The action is connected to StudentViewSet."
      ]
    },
    {
      kicker: "32 · APIView",
      title: "Create an Endpoint Without a Router",
      body: "You can also create API endpoints using APIView and connect them manually with Django path().",
      code: "from rest_framework.views import APIView\nfrom rest_framework.response import Response\n\n\nclass HelloAPIView(APIView):\n    def get(self, request):\n        return Response({\"message\": \"Hello API\"})",
      language: "python",
      bullets: [
        "APIView gives control over individual HTTP methods.",
        "get() handles GET requests.",
        "post() can handle POST requests.",
        "The URL is connected manually."
      ]
    },
    {
      kicker: "33 · Manual URL",
      title: "Connect an APIView Endpoint",
      body: "Use Django's path() function to connect a URL to the APIView.",
      code: "from django.urls import path\nfrom .views import HelloAPIView\n\nurlpatterns = [\n    path(\"hello/\", HelloAPIView.as_view(), name=\"hello-api\"),\n]",
      language: "python",
      output: "GET /api/hello/",
      note: "If these are app-level URLs included under the /api/ prefix, the final endpoint is /api/hello/."
    },
    {
      kicker: "34 · Testing",
      title: "Test an Endpoint in a Browser",
      body: "A browser can send GET requests to endpoints and display the returned response.",
      bullets: [
        "Start the Django server.",
        "Open the endpoint URL.",
        "Read the returned JSON or browsable API.",
        "A browser address bar normally sends GET requests.",
        "Use another API testing tool for POST, PATCH, and DELETE."
      ]
    },
    {
      kicker: "35 · Python Client",
      title: "Send a GET Request to an Endpoint",
      body: "The requests package allows a Python program to call an API endpoint.",
      code: "import requests\n\nurl = \"http://127.0.0.1:8000/api/students/\"\n\nresponse = requests.get(url, timeout=10)\n\nprint(response.status_code)\nprint(response.json())",
      language: "python",
      output: "200\n[]",
      note: "The empty list is an example response when no students exist. Install requests using python -m pip install requests."
    },
    {
      kicker: "36 · Python Client",
      title: "Send a Path Parameter",
      body: "To retrieve one student, include the student's ID in the endpoint URL.",
      code: "import requests\n\nstudent_id = 5\n\nurl = f\"http://127.0.0.1:8000/api/students/{student_id}/\"\n\nresponse = requests.get(url, timeout=10)\n\nprint(response.status_code)\nprint(response.json())",
      language: "python",
      note: "The request succeeds only if student 5 exists and the user has access."
    },
    {
      kicker: "37 · Python Client",
      title: "Send Query Parameters",
      body: "The requests package can build query strings using the params argument.",
      code: "import requests\n\nurl = \"http://127.0.0.1:8000/api/students/\"\n\nresponse = requests.get(\n    url,\n    params={\"age\": 22},\n    timeout=10\n)\n\nprint(response.url)\nprint(response.status_code)",
      language: "python",
      output: "http://127.0.0.1:8000/api/students/?age=22\n200",
      note: "The server must implement age filtering for this query parameter to affect the returned records."
    },
    {
      kicker: "38 · Security",
      title: "Authentication and Permissions",
      body: "Not every endpoint should be publicly accessible. Protected endpoints must verify the user's identity and access rights.",
      bullets: [
        "Authentication verifies who the client is.",
        "Permissions determine what the user can do.",
        "Some endpoints can be public.",
        "Some endpoints require login or a token.",
        "Object-level checks may be required for individual records."
      ]
    },
    {
      kicker: "39 · Security",
      title: "Never Trust the Endpoint Alone",
      body: "Knowing an endpoint URL does not mean a user is allowed to use it.",
      bullets: [
        "Protect sensitive operations on the backend.",
        "Validate submitted information.",
        "Check permissions before changing records.",
        "Check ownership when necessary.",
        "Avoid exposing sensitive fields.",
        "Use HTTPS in production."
      ]
    },
    {
      kicker: "40 · Best Practice",
      title: "Design Clear and Consistent Endpoints",
      body: "A well-designed API should be predictable and easy to understand.",
      bullets: [
        "Use clear resource names.",
        "Use consistent plural naming.",
        "Use HTTP methods correctly.",
        "Keep URL structures simple.",
        "Use query parameters for filtering.",
        "Use versioning when needed.",
        "Document endpoints and expected responses."
      ]
    },
    {
      kicker: "41 · Common Mistakes",
      title: "Endpoint Design Mistakes",
      body: "Poor endpoint design makes APIs difficult to use and maintain.",
      bullets: [
        "Using action names everywhere.",
        "Confusing path parameters with query parameters.",
        "Using different naming styles without a reason.",
        "Returning the wrong status codes.",
        "Forgetting URL routing.",
        "Ignoring authentication and permissions.",
        "Creating unnecessarily deep nested URLs."
      ]
    },
    {
      kicker: "42 · Practical Review",
      title: "Design a Clinic API",
      body: "A clinic needs endpoints for patients and appointments. Identify the resource, collection endpoint, detail endpoint, and HTTP methods.",
      bullets: [
        "GET /api/patients/",
        "POST /api/patients/",
        "GET /api/patients/5/",
        "PATCH /api/patients/5/",
        "GET /api/patients/5/appointments/",
        "DELETE /api/appointments/10/"
      ]
    },
    {
      kicker: "43 · Final Review",
      title: "What Have We Learned?",
      body: "API endpoints provide specific access points for clients to communicate with backend resources and operations.",
      bullets: [
        "An endpoint is a specific API access URL.",
        "Resources represent application data.",
        "Collection endpoints represent groups of records.",
        "Detail endpoints represent individual records.",
        "Path parameters identify resources.",
        "Query parameters filter or customize requests.",
        "HTTP methods describe requested operations.",
        "Django REST Framework routers generate endpoints.",
        "Authentication and permissions protect endpoints."
      ]
    }
  ],

  example: {
    explanation: "Build a simple Student API and examine its endpoints. The project uses Django REST Framework and ModelViewSet. Students will see how the collection endpoint and detail endpoint work, how the HTTP method changes the operation, and how path and query parameters appear in requests. This example assumes that Django and the students app already exist.",

    code: "# STEP 1: Install Django REST Framework\n# Run in your activated virtual environment:\n# python -m pip install djangorestframework\n\n\n# STEP 2: Register applications\n# config/settings.py\n\nINSTALLED_APPS = [\n    \"django.contrib.admin\",\n    \"django.contrib.auth\",\n    \"django.contrib.contenttypes\",\n    \"django.contrib.sessions\",\n    \"django.contrib.messages\",\n    \"django.contrib.staticfiles\",\n    \"rest_framework\",\n    \"students\",\n]\n\n\n# STEP 3: Create the model\n# students/models.py\n\nfrom django.db import models\n\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name\n\n\n# STEP 4: Create the serializer\n# students/serializers.py\n\nfrom rest_framework import serializers\nfrom .models import Student\n\n\nclass StudentSerializer(serializers.ModelSerializer):\n    class Meta:\n        model = Student\n        fields = [\"id\", \"name\", \"age\"]\n\n\n# STEP 5: Create the ViewSet\n# students/views.py\n\nfrom rest_framework.viewsets import ModelViewSet\nfrom .models import Student\nfrom .serializers import StudentSerializer\n\n\nclass StudentViewSet(ModelViewSet):\n    queryset = Student.objects.all()\n    serializer_class = StudentSerializer\n\n\n# STEP 6: Create the app URL configuration\n# students/urls.py\n\nfrom rest_framework.routers import DefaultRouter\nfrom .views import StudentViewSet\n\nrouter = DefaultRouter()\nrouter.register(\"students\", StudentViewSet)\n\nurlpatterns = router.urls\n\n\n# STEP 7: Connect app URLs to the project\n# config/urls.py\n\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"api/\", include(\"students.urls\")),\n]\n\n\n# STEP 8: Create and apply migrations\n# Run in the terminal:\n# python manage.py makemigrations\n# python manage.py migrate\n\n\n# STEP 9: Start the server\n# python manage.py runserver\n\n\n# STEP 10: Open the collection endpoint\n# http://127.0.0.1:8000/api/students/\n\n\n# STEP 11: Open a detail endpoint\n# http://127.0.0.1:8000/api/students/1/\n# This requires a student with ID 1.\n\n\n# STEP 12: Test endpoints using Python\n# Install requests if necessary:\n# python -m pip install requests\n\nimport requests\n\nbase_url = \"http://127.0.0.1:8000/api/students/\"\n\n\n# A. Create a student using the collection endpoint\nstudent_data = {\n    \"name\": \"Ahmad\",\n    \"age\": 22\n}\n\ncreate_response = requests.post(\n    base_url,\n    json=student_data,\n    timeout=10\n)\n\nprint(\"Create status:\", create_response.status_code)\nprint(\"Created student:\", create_response.json())\n\n\n# B. Read the student collection\nlist_response = requests.get(\n    base_url,\n    timeout=10\n)\n\nprint(\"Collection:\", list_response.json())\n\n\n# C. Get the ID of the newly created student\nstudent_id = create_response.json()[\"id\"]\ndetail_url = f\"{base_url}{student_id}/\"\n\n\n# D. Read one student using a path parameter\nstudent_response = requests.get(\n    detail_url,\n    timeout=10\n)\n\nprint(\"Student:\", student_response.json())\n\n\n# E. Update one field using PATCH\nupdate_response = requests.patch(\n    detail_url,\n    json={\"age\": 23},\n    timeout=10\n)\n\nprint(\"Updated:\", update_response.json())\n\n\n# F. Delete the test student\n# This permanently removes this test record from the database.\ndelete_response = requests.delete(\n    detail_url,\n    timeout=10\n)\n\nprint(\"Delete status:\", delete_response.status_code)",

    language: "python",

    output: "Create status: 201\nCreated student: {'id': 1, 'name': 'Ahmad', 'age': 22}\n\nCollection: [{'id': 1, 'name': 'Ahmad', 'age': 22}]\n\nStudent: {'id': 1, 'name': 'Ahmad', 'age': 22}\n\nUpdated: {'id': 1, 'name': 'Ahmad', 'age': 23}\n\nDelete status: 204\n\nNote: These are example results. The actual ID depends on the database. The final DELETE removes the test student."
  },

  commonMistakes: [
    "Thinking an API endpoint is the same as an entire API.",
    "Thinking every endpoint must have a different base URL.",
    "Confusing a resource with its endpoint.",
    "Confusing a collection endpoint with a detail endpoint.",
    "Confusing path parameters with query parameters.",
    "Using query parameters to identify a resource when a clear detail path is more appropriate.",
    "Using action names instead of resource-based endpoint names without a good reason.",
    "Using GET for operations that change application data.",
    "Thinking a URL alone determines the operation without considering the HTTP method.",
    "Forgetting the trailing slash when the application's route expects it.",
    "Forgetting to connect app URLs to project URLs.",
    "Registering a ViewSet incorrectly with a DRF router.",
    "Assuming query parameters automatically filter database records.",
    "Creating deeply nested endpoints that are difficult to maintain.",
    "Returning incorrect HTTP status codes.",
    "Assuming that knowing an endpoint URL grants permission to access it.",
    "Forgetting authentication and backend permission checks.",
    "Testing a detail endpoint with an ID that does not exist.",
    "Forgetting that requests is a third-party Python package.",
    "Deleting real data while practicing DELETE requests."
  ],

  exercise: {
    question: "Design API endpoints for a clinic system with Patients and Appointments. Write endpoints for listing all patients, creating a patient, retrieving one patient, updating one patient, deleting one patient, and viewing appointments belonging to a particular patient. Include the correct HTTP methods. Then create a Student API using Django REST Framework and test its collection and detail endpoints using Python requests.",

    hint: "Use /api/patients/ for the collection and /api/patients/5/ for a particular patient. Use GET for reading, POST for creation, PATCH for partial updates, and DELETE for deletion. For appointments belonging to a patient, use a nested endpoint such as /api/patients/5/appointments/."
  },

  solution: {
    explanation: "The solution uses resource-based URLs. The patients collection endpoint handles listing and creation. The detail endpoint handles retrieving, updating, and deleting one patient. The nested appointment endpoint represents appointments associated with a particular patient. The HTTP method determines the requested operation.",

    code: "# Clinic API endpoint design\n\n# List all patients\nGET /api/patients/\n\n# Create a patient\nPOST /api/patients/\n\n# Retrieve patient with ID 5\nGET /api/patients/5/\n\n# Replace patient with ID 5\nPUT /api/patients/5/\n\n# Partially update patient with ID 5\nPATCH /api/patients/5/\n\n# Delete patient with ID 5\nDELETE /api/patients/5/\n\n# View appointments belonging to patient 5\nGET /api/patients/5/appointments/\n\n\n# Example Python client\nimport requests\n\nbase_url = \"http://127.0.0.1:8000/api/students/\"\n\n# Collection endpoint\nresponse = requests.get(base_url, timeout=10)\nprint(\"Collection status:\", response.status_code)\nprint(response.json())\n\n# Detail endpoint\nstudent_id = 1\ndetail_url = f\"{base_url}{student_id}/\"\n\nresponse = requests.get(detail_url, timeout=10)\nprint(\"Detail status:\", response.status_code)\nprint(response.json())\n\n# Search/filter query parameter example\nresponse = requests.get(\n    base_url,\n    params={\"age\": 22},\n    timeout=10\n)\nprint(\"Request URL:\", response.url)\nprint(\"Filter status:\", response.status_code)\nprint(response.json())",

    output: "Clinic endpoint design:\nGET    /api/patients/\nPOST   /api/patients/\nGET    /api/patients/5/\nPUT    /api/patients/5/\nPATCH  /api/patients/5/\nDELETE /api/patients/5/\nGET    /api/patients/5/appointments/\n\nThe Python client sends requests to the collection and detail endpoints. The filtering example only filters records if the backend has implemented age filtering."
  },

  quiz: [
    {
      question: "What is an API endpoint?",
      options: [
        "A specific URL used to access an API resource or operation",
        "A Python class",
        "A database table",
        "A password"
      ],
      answer: 0,
      explanation: "An endpoint is a specific access point through which a client communicates with an API."
    },
    {
      question: "Which endpoint represents a collection of students?",
      options: [
        "/api/students/5/",
        "/api/students/",
        "/api/student-name/",
        "/api/5/"
      ],
      answer: 1,
      explanation: "The collection endpoint commonly represents all students."
    },
    {
      question: "Which endpoint represents one student with ID 5?",
      options: [
        "/api/students/",
        "/api/students/5/",
        "/api/students/all/",
        "/api/5/students/all/"
      ],
      answer: 1,
      explanation: "The ID in the detail endpoint identifies one specific student."
    },
    {
      question: "What is the purpose of a path parameter?",
      options: [
        "To identify a resource in the URL path",
        "To change the database password",
        "To start the server",
        "To create a Python package"
      ],
      answer: 0,
      explanation: "Path parameters commonly identify a particular resource."
    },
    {
      question: "Which URL contains a query parameter?",
      options: [
        "/api/students/5/",
        "/api/students/?age=22",
        "/api/students/",
        "/api/"
      ],
      answer: 1,
      explanation: "The question mark begins the query string, and age=22 is a query parameter."
    },
    {
      question: "Which symbol separates multiple query parameters?",
      options: [
        "?",
        "/",
        "&",
        "#"
      ],
      answer: 2,
      explanation: "The ampersand separates multiple query parameters."
    },
    {
      question: "Which HTTP method is commonly used to retrieve a collection?",
      options: [
        "POST",
        "GET",
        "DELETE",
        "PATCH"
      ],
      answer: 1,
      explanation: "GET retrieves information from the server."
    },
    {
      question: "Which HTTP method is commonly used to create a new student?",
      options: [
        "GET",
        "DELETE",
        "POST",
        "HEAD"
      ],
      answer: 2,
      explanation: "POST commonly submits information to create a new resource."
    },
    {
      question: "Which HTTP method is commonly used for a partial update?",
      options: [
        "PATCH",
        "GET",
        "DELETE",
        "OPTIONS"
      ],
      answer: 0,
      explanation: "PATCH applies a partial modification to a resource."
    },
    {
      question: "What does a collection endpoint commonly represent?",
      options: [
        "A group of resources",
        "Only one resource",
        "A database password",
        "A Python function"
      ],
      answer: 0,
      explanation: "A collection endpoint provides access to a group of resources."
    },
    {
      question: "What does a detail endpoint commonly represent?",
      options: [
        "Every database table",
        "One specific resource",
        "All API versions",
        "A group of users only"
      ],
      answer: 1,
      explanation: "A detail endpoint accesses one particular resource, often using its ID."
    },
    {
      question: "What does a DRF DefaultRouter do?",
      options: [
        "Automatically creates URL patterns for registered ViewSets",
        "Creates a database server",
        "Installs Python",
        "Deletes migrations"
      ],
      answer: 0,
      explanation: "DefaultRouter generates common API URL patterns for ViewSets."
    },
    {
      question: "What is the purpose of API versioning?",
      options: [
        "To support changes while maintaining compatibility for clients",
        "To change the database password",
        "To remove every endpoint",
        "To replace HTTP"
      ],
      answer: 0,
      explanation: "Versioning allows an API to evolve while supporting older clients."
    },
    {
      question: "What does HTTP status code 404 mean?",
      options: [
        "Created",
        "Not Found",
        "Successful deletion",
        "Server started"
      ],
      answer: 1,
      explanation: "404 indicates that the requested resource or route could not be found."
    },
    {
      question: "Does knowing an endpoint URL automatically give a user permission to use it?",
      options: [
        "Yes",
        "No, the backend must check access rights",
        "Only on mobile",
        "Only when using GET"
      ],
      answer: 1,
      explanation: "The server must enforce authentication and authorization rules."
    }
  ],

  takeaways: [
    "An API endpoint is a specific URL used to communicate with an API.",
    "A resource represents application data such as a student or patient.",
    "Collection endpoints represent groups of records.",
    "Detail endpoints represent individual records.",
    "Path parameters commonly identify specific resources.",
    "Query parameters commonly support filtering, searching, and pagination.",
    "HTTP methods describe the requested operation.",
    "Resource-based naming makes endpoints easier to understand.",
    "Nested endpoints can represent relationships between resources.",
    "API versioning helps manage changes.",
    "Django URL patterns connect paths to views.",
    "DRF routers automatically generate routes for ViewSets.",
    "Endpoint access must be protected with appropriate backend security checks."
  ],

  teacherNotes: "Teaching plan: Begin by reviewing REST APIs from the previous lesson. Ask students what URL they would use to retrieve all students and what URL they would use to retrieve student number 5. Use these answers to introduce collection and detail endpoints. Draw the URL structure on the board and identify the host, port, path, and resource ID. Explain path parameters and query parameters with simple examples. Then demonstrate how GET, POST, PUT, PATCH, and DELETE work with collection and detail endpoints. In the Django practical section, show how DefaultRouter connects a ModelViewSet to endpoint patterns. Open the browsable API and test the collection and detail endpoints. Finally, use Python requests to send GET requests with path and query parameters. Emphasize that query parameters do not automatically filter records; the backend must implement that behavior. Also explain that a known URL does not grant access: authentication, permissions, and object-level checks must be enforced by the server. Use sample data only when practicing DELETE.",

  teachingTime: "75-95 minutes"
};
