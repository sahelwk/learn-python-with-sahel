
window.lessonData = window.lessonData || {};
window.lessonData[105] = {
  id: 105,
  title: "Views",
  category: "Web Development with Python",
  contentStatus: "authored",

  introduction: "In Django, a View is the part of an application that receives an HTTP request, performs the required processing, and returns an HTTP response. Views connect URL routes to application logic and determine what the user receives.",

  definition: "A Django View is a Python function or class that receives an HTTP request and returns an HTTP response.",

  whyItMatters: "Views are one of the most important parts of Django. They control what happens when users open pages, submit forms, search for information, or request data from an application. Without views, Django would not know how to respond to user requests.",

  objectives: [
    "Explain what a Django View is and why it is used.",
    "Understand the relationship between URLs, Views, Models, and Templates.",
    "Create and connect a simple function-based View.",
    "Understand the request parameter and HTTP responses.",
    "Use HttpResponse, render, redirect, and JsonResponse.",
    "Read GET and POST data inside a View.",
    "Create practical Views for a clinic application."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is a View?",
      body: "A View is a Python function or class that handles a user's request and returns a response. It decides what information should be displayed or what action should be performed.",
      bullets: [
        "A View is written in Python.",
        "It receives an HTTP request.",
        "It can process information and communicate with a database.",
        "It returns an HTTP response."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Imagine a Clinic Website",
      body: "A patient opens the Patients page on a clinic website. Django receives the request and sends it to the correct View. The View gets the patient information and returns the page.",
      bullets: [
        "The user opens the Patients page.",
        "The URL configuration finds the correct View.",
        "The View processes the request.",
        "The View returns the patient list."
      ],
      note: "Think of a View as the worker who receives a request and prepares the correct answer."
    },
    {
      kicker: "Django Architecture",
      title: "Where Does a View Work?",
      body: "A View works between URL configuration, Models, and Templates. It receives the request, communicates with other parts when necessary, and prepares the response.",
      bullets: [
        "URL: identifies which View should handle a request.",
        "View: contains the application logic.",
        "Model: communicates with the database.",
        "Template: creates the HTML page."
      ]
    },
    {
      kicker: "Request Flow",
      title: "How Does a Django View Work?",
      body: "When a user visits a page, Django follows a request-response process. The URL configuration selects the View, and the View returns a response.",
      bullets: [
        "1. Browser sends an HTTP request.",
        "2. Django checks the URL patterns.",
        "3. The matching View receives the request.",
        "4. The View performs the required work.",
        "5. Django sends the response to the browser."
      ]
    },
    {
      kicker: "First View",
      title: "Create Your First View",
      body: "A simple Django View can return a text response. We use HttpResponse from django.http.",
      code: "from django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to my website!\")",
      language: "python",
      output: "Welcome to my website!"
    },
    {
      kicker: "Understanding Code",
      title: "What Does Each Line Mean?",
      body: "Let's understand the previous example one line at a time.",
      bullets: [
        "from django.http import HttpResponse: imports the response class.",
        "def home(request): defines a View function.",
        "request: contains information about the user's request.",
        "return: sends the response back to Django."
      ]
    },
    {
      kicker: "Important Rule",
      title: "Why Does a View Receive request?",
      body: "Django automatically passes an HttpRequest object to a View when the matching URL is requested. We usually name this parameter request.",
      code: "def about(request):\n    return HttpResponse(\"About Us\")",
      language: "python",
      output: "About Us",
      note: "The parameter name can technically be different, but request is the standard and recommended name."
    },
    {
      kicker: "File Structure",
      title: "Where Do We Write Views?",
      body: "Django applications usually have a views.py file. We write our application's View functions or classes inside this file.",
      bullets: [
        "config/ is the project configuration package.",
        "pages/ is an application.",
        "pages/views.py contains the application's Views.",
        "pages/urls.py connects URLs to Views."
      ],
      code: "project/\n    manage.py\n    config/\n        settings.py\n        urls.py\n    pages/\n        views.py\n        urls.py",
      language: "text"
    },
    {
      kicker: "Connect URL",
      title: "A View Needs a URL",
      body: "Creating a View is not enough. We must connect it to a URL so Django knows when to execute it.",
      code: "# pages/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome Home!\")\n\n\n# pages/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
      language: "python",
      note: "The URL configuration must also be included in the project's main config/urls.py file."
    },
    {
      kicker: "Project Configuration",
      title: "Include App URLs",
      body: "The main project URL configuration connects the application's URL configuration to the project.",
      code: "# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
      language: "python",
      note: "Make sure the pages app exists and is registered in INSTALLED_APPS."
    },
    {
      kicker: "Response Types",
      title: "What Can a View Return?",
      body: "A View must return an HTTP response. Django provides different response functions and classes for different situations.",
      bullets: [
        "HttpResponse: returns text or other simple content.",
        "render(): returns an HTML page using a template.",
        "redirect(): sends the user to another URL.",
        "JsonResponse: returns data in JSON format."
      ]
    },
    {
      kicker: "HttpResponse",
      title: "Return Simple Text",
      body: "Use HttpResponse when you want to return a simple text or HTML response directly.",
      code: "from django.http import HttpResponse\n\n\ndef contact(request):\n    return HttpResponse(\"Contact our clinic\")",
      language: "python",
      output: "Contact our clinic"
    },
    {
      kicker: "Templates",
      title: "What Is render()?",
      body: "In real websites, we usually want to display complete HTML pages instead of writing all HTML inside Python. The render() function loads a template and returns it as an HTTP response.",
      bullets: [
        "render() receives the request.",
        "It receives the template file path.",
        "It can receive a context dictionary.",
        "It returns an HTTP response containing the rendered page."
      ],
      code: "from django.shortcuts import render\n\n\ndef home(request):\n    return render(request, \"home.html\")",
      language: "python"
    },
    {
      kicker: "Templates",
      title: "Create an HTML Template",
      body: "Create a templates folder inside the pages application, then create home.html inside it.",
      code: "<!-- pages/templates/home.html -->\n<!DOCTYPE html>\n<html>\n<head>\n    <title>Home</title>\n</head>\n<body>\n    <h1>Welcome to Our Clinic</h1>\n    <p>Patient Management System</p>\n</body>\n</html>",
      language: "html",
      output: "Welcome to Our Clinic\nPatient Management System"
    },
    {
      kicker: "Important",
      title: "How Does Django Find Templates?",
      body: "Django searches for templates using its template configuration. The standard app template structure is templates/app_name/template.html.",
      bullets: [
        "Create pages/templates/pages/ for namespaced templates.",
        "For example: pages/templates/pages/home.html.",
        "Use render(request, \"pages/home.html\").",
        "The default APP_DIRS setting should be True for app template discovery."
      ],
      note: "Using an app name folder inside templates helps prevent template name conflicts between applications."
    },
    {
      kicker: "Context",
      title: "Send Data to a Template",
      body: "A View can send Python data to an HTML template using a context dictionary. The template can then display that information.",
      code: "# views.py\nfrom django.shortcuts import render\n\n\ndef welcome(request):\n    context = {\n        \"name\": \"Ahmad\",\n        \"age\": 22\n    }\n    return render(request, \"pages/welcome.html\", context)",
      language: "python"
    },
    {
      kicker: "Template Variables",
      title: "Display Context Data",
      body: "Inside a Django template, use double curly braces to display a variable sent by the View.",
      code: "<!-- pages/templates/pages/welcome.html -->\n<h1>Hello {{ name }}</h1>\n<p>Your age is {{ age }}</p>",
      language: "html",
      output: "Hello Ahmad\nYour age is 22"
    },
    {
      kicker: "GET Request",
      title: "Read GET Parameters",
      body: "GET parameters are values sent in the URL. Django provides them through request.GET.",
      code: "# URL example: /search/?name=Ahmad\n\ndef search(request):\n    name = request.GET.get(\"name\", \"Guest\")\n    return HttpResponse(f\"Hello {name}\")",
      language: "python",
      output: "Hello Ahmad",
      note: "GET parameters are useful for searches, filters, and pagination."
    },
    {
      kicker: "POST Request",
      title: "Read POST Data",
      body: "POST requests are commonly used when users submit forms. Django provides submitted form values through request.POST.",
      code: "def register(request):\n    if request.method == \"POST\":\n        name = request.POST.get(\"name\")\n        return HttpResponse(f\"Registered: {name}\")\n\n    return HttpResponse(\"Please submit the registration form\")",
      language: "python",
      note: "A POST request should be handled separately from a GET request when processing forms."
    },
    {
      kicker: "HTML Form",
      title: "Send POST Data from a Form",
      body: "An HTML form can send information to a Django View using the POST method. Django forms that use POST should include the CSRF token.",
      code: "<form method=\"POST\">\n    {% csrf_token %}\n    <label>Patient Name:</label>\n    <input type=\"text\" name=\"name\">\n    <button type=\"submit\">Register</button>\n</form>",
      language: "html",
      note: "The form submits to the current URL because no action attribute is specified."
    },
    {
      kicker: "Security",
      title: "What Is CSRF Protection?",
      body: "Django uses CSRF protection to help prevent unauthorized websites from submitting requests on behalf of an authenticated user. Include the CSRF token in internal POST forms.",
      bullets: [
        "Use {% csrf_token %} inside Django POST forms.",
        "Keep Django's CSRF middleware enabled.",
        "Do not disable CSRF protection just to make a form work.",
        "Validate submitted data before saving it."
      ]
    },
    {
      kicker: "Redirect",
      title: "What Does redirect() Do?",
      body: "The redirect() function sends the user to another URL. It is commonly used after successfully submitting a form.",
      code: "from django.shortcuts import redirect\n\n\ndef home(request):\n    return redirect(\"about\")",
      language: "python",
      note: "The name about must match a registered URL pattern name."
    },
    {
      kicker: "JSON Response",
      title: "What Is JsonResponse?",
      body: "JsonResponse returns Python data as JSON. It is useful when a frontend or another application needs structured data instead of an HTML page.",
      code: "from django.http import JsonResponse\n\n\ndef student_data(request):\n    data = {\n        \"name\": \"Sara\",\n        \"age\": 20,\n        \"active\": True\n    }\n    return JsonResponse(data)",
      language: "python",
      output: "{\"name\": \"Sara\", \"age\": 20, \"active\": true}"
    },
    {
      kicker: "Database",
      title: "Views Can Communicate with Models",
      body: "A View can use a Django Model to retrieve information from the database. The Model handles database operations, while the View decides what to do with the results.",
      code: "from django.shortcuts import render\nfrom .models import Patient\n\n\ndef patient_list(request):\n    patients = Patient.objects.all()\n    return render(\n        request,\n        \"patients/patient_list.html\",\n        {\"patients\": patients}\n    )",
      language: "python",
      note: "This example assumes a Patient model and a matching template already exist."
    },
    {
      kicker: "Clinic Example",
      title: "Display Patients in a Template",
      body: "The View sends the patient QuerySet to the template. The template uses a for loop to display every patient.",
      code: "<h1>Patients</h1>\n\n<ul>\n    {% for patient in patients %}\n        <li>{{ patient.name }}</li>\n    {% empty %}\n        <li>No patients found.</li>\n    {% endfor %}\n</ul>",
      language: "html",
      output: "Patients\n- Ahmad\n- Sara\n- Mina"
    },
    {
      kicker: "Dynamic Data",
      title: "Display One Patient",
      body: "Sometimes we need to display one specific patient. We can receive an ID from the URL and use it to find the patient.",
      code: "# urls.py\npath(\"patients/<int:patient_id>/\", views.patient_detail, name=\"patient_detail\")\n\n# views.py\nfrom django.shortcuts import render, get_object_or_404\nfrom .models import Patient\n\n\ndef patient_detail(request, patient_id):\n    patient = get_object_or_404(Patient, id=patient_id)\n    return render(request, \"patients/patient_detail.html\", {\n        \"patient\": patient\n    })",
      language: "python",
      note: "get_object_or_404 returns the object if found; otherwise, it raises an HTTP 404 response."
    },
    {
      kicker: "Not Found",
      title: "What Is a 404 Response?",
      body: "A 404 response means the requested resource was not found. Django's get_object_or_404() shortcut is useful when an object may not exist.",
      code: "from django.shortcuts import get_object_or_404\n\npatient = get_object_or_404(Patient, id=100)",
      language: "python",
      output: "If patient 100 does not exist: HTTP 404 Not Found"
    },
    {
      kicker: "Function-Based Views",
      title: "FBV: Function-Based View",
      body: "A Function-Based View (FBV) is a normal Python function that handles a request and returns a response.",
      bullets: [
        "Easy for beginners to understand.",
        "Written using def.",
        "Useful for learning request and response handling.",
        "Good for small and custom operations."
      ],
      code: "def about(request):\n    return HttpResponse(\"About Our Clinic\")",
      language: "python"
    },
    {
      kicker: "Class-Based Views",
      title: "CBV: Class-Based View",
      body: "A Class-Based View (CBV) handles requests using a Python class. Django provides built-in generic views for common tasks such as listing and creating records.",
      code: "from django.views import View\nfrom django.http import HttpResponse\n\n\nclass HomeView(View):\n    def get(self, request):\n        return HttpResponse(\"Welcome Home\")",
      language: "python",
      note: "A class-based View is connected to a URL using HomeView.as_view()."
    },
    {
      kicker: "Compare",
      title: "FBV vs CBV",
      body: "Both approaches can handle web requests. The best choice depends on the complexity and structure of the application.",
      bullets: [
        "FBV: uses a function and is often easier for beginners.",
        "CBV: uses a class and supports inheritance and reusable behavior.",
        "Django generic CBVs reduce repeated code for common operations.",
        "Learn function-based Views first, then study class-based Views."
      ]
    },
    {
      kicker: "Practical Project",
      title: "Build a Simple Pages Application",
      body: "Now we will create a small application with three pages: Home, About, and Contact. Each page will have its own View.",
      bullets: [
        "Create an app named pages.",
        "Write three Views in views.py.",
        "Connect them in urls.py.",
        "Run the server and test the pages."
      ],
      code: "python manage.py startapp pages",
      language: "bash",
      note: "If the app already exists, do not create it again."
    },
    {
      kicker: "Step 1",
      title: "Create Three Views",
      body: "Open pages/views.py and write these three simple functions.",
      code: "from django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to Home Page\")\n\n\ndef about(request):\n    return HttpResponse(\"This is About Page\")\n\n\ndef contact(request):\n    return HttpResponse(\"Contact Us\")",
      language: "python"
    },
    {
      kicker: "Step 2",
      title: "Connect the Views to URLs",
      body: "Create pages/urls.py and connect each URL to its corresponding View.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n    path(\"contact/\", views.contact, name=\"contact\"),\n]",
      language: "python"
    },
    {
      kicker: "Step 3",
      title: "Connect App URLs to Project URLs",
      body: "Open config/urls.py and include the pages application's URL configuration.",
      code: "from django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
      language: "python"
    },
    {
      kicker: "Step 4",
      title: "Run and Test",
      body: "Start the Django development server and open each URL in your browser.",
      code: "python manage.py runserver",
      language: "bash",
      output: "Starting development server at http://127.0.0.1:8000/",
      bullets: [
        "http://127.0.0.1:8000/ → Home",
        "http://127.0.0.1:8000/about/ → About",
        "http://127.0.0.1:8000/contact/ → Contact"
      ]
    },
    {
      kicker: "Important Concept",
      title: "A View Must Return a Response",
      body: "Every normal Django View must return an HTTP response. If a View finishes without returning a response, Django cannot send the expected result to the browser.",
      code: "from django.http import HttpResponse\n\n\ndef home(request):\n    message = \"Hello Django\"\n    return HttpResponse(message)",
      language: "python",
      note: "Returning None from a View is not a valid normal HTTP response."
    },
    {
      kicker: "Common Mistakes",
      title: "Mistakes to Avoid",
      body: "These mistakes are common when beginners start writing Django Views.",
      bullets: [
        "Forgetting to import HttpResponse or render.",
        "Forgetting the request parameter.",
        "Connecting the wrong View in urls.py.",
        "Forgetting to include app URLs in project URLs.",
        "Using the wrong template path.",
        "Returning a Python string instead of an HttpResponse.",
        "Using request.GET when the form sends POST data.",
        "Forgetting {% csrf_token %} in a POST form."
      ]
    },
    {
      kicker: "Good Practices",
      title: "Write Better Views",
      body: "Keep Views organized and easy to understand. Separate database structure, application logic, and page design.",
      bullets: [
        "Use meaningful View function names.",
        "Keep HTML inside templates when practical.",
        "Use Models for database operations.",
        "Validate user input.",
        "Check permissions before showing private information.",
        "Use get_object_or_404 when an object may not exist."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "A View is responsible for handling requests and returning responses. It connects URL routing to the application's work.",
      bullets: [
        "Views are written as Python functions or classes.",
        "The request object contains request information.",
        "HttpResponse returns simple content.",
        "render() returns a rendered template.",
        "redirect() sends users to another URL.",
        "JsonResponse returns JSON data.",
        "Views can retrieve and process Model data."
      ]
    }
  ],

  example: {
    explanation: "Create a simple Django application with Home, About, and Contact pages. Each page has a separate function-based View. The URL configuration connects browser addresses to the correct functions.",
    code: "# pages/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to Home Page\")\n\n\ndef about(request):\n    return HttpResponse(\"This is About Page\")\n\n\ndef contact(request):\n    return HttpResponse(\"Contact Us\")\n\n\n# pages/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n    path(\"contact/\", views.contact, name=\"contact\"),\n]\n\n\n# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
    language: "python",
    output: "GET /          -> Welcome to Home Page\nGET /about/    -> This is About Page\nGET /contact/  -> Contact Us"
  },

  commonMistakes: [
    "Thinking that a View is an HTML page. A View is Python code that returns a response.",
    "Forgetting the request parameter in a function-based View.",
    "Forgetting to return an HTTP response.",
    "Creating a View but not connecting it to a URL.",
    "Importing render or HttpResponse from the wrong module.",
    "Using the wrong template directory or template name.",
    "Confusing request.GET with request.POST.",
    "Forgetting the CSRF token in a Django POST form.",
    "Assuming that creating a Model automatically displays its records.",
    "Returning a plain Python dictionary instead of using JsonResponse when a JSON response is required."
  ],

  exercise: {
    question: "Create a Django application named pages. Write three Views: home(), students(), and contact(). The home page should return 'Welcome to School'. The students page should return 'Student List'. The contact page should return 'Contact Us'. Connect all three Views to different URLs and test them in the browser.",
    hint: "First write the three functions in pages/views.py. Then create pages/urls.py and connect each URL using path(). Finally, include pages.urls in config/urls.py."
  },

  solution: {
    explanation: "The solution uses three function-based Views. Each URL is connected to one function. The browser requests a URL, Django executes its matching View, and the View returns an HttpResponse.",
    code: "# pages/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to School\")\n\n\ndef students(request):\n    return HttpResponse(\"Student List\")\n\n\ndef contact(request):\n    return HttpResponse(\"Contact Us\")\n\n\n# pages/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"students/\", views.students, name=\"students\"),\n    path(\"contact/\", views.contact, name=\"contact\"),\n]\n\n\n# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
    output: "/          -> Welcome to School\n/students/ -> Student List\n/contact/  -> Contact Us"
  },

  quiz: [
    {
      question: "What is a Django View?",
      options: [
        "A database table",
        "A Python function or class that handles a request and returns a response",
        "An HTML file only",
        "A CSS file"
      ],
      answer: 1,
      explanation: "A Django View handles an HTTP request and returns an HTTP response."
    },
    {
      question: "Where are function-based Views commonly written?",
      options: [
        "models.py",
        "settings.py",
        "views.py",
        "admin.py"
      ],
      answer: 2,
      explanation: "Django applications commonly store View functions in views.py."
    },
    {
      question: "What does the request parameter contain?",
      options: [
        "Only database records",
        "Information about the HTTP request",
        "Only HTML code",
        "Only CSS styles"
      ],
      answer: 1,
      explanation: "Django passes an HttpRequest object containing information about the incoming request."
    },
    {
      question: "Which class returns a simple HTTP response?",
      options: [
        "HttpResponse",
        "HttpRequest",
        "Model",
        "Template"
      ],
      answer: 0,
      explanation: "HttpResponse creates an HTTP response containing the supplied content."
    },
    {
      question: "What does render() do?",
      options: [
        "Deletes a database table",
        "Starts the server",
        "Renders a template and returns an HTTP response",
        "Creates a URL automatically"
      ],
      answer: 2,
      explanation: "render() loads a template, optionally provides context data, and returns an HTTP response."
    },
    {
      question: "How do we send data from a View to a template?",
      options: [
        "Using a context dictionary",
        "Using CSS",
        "Using a URL name only",
        "Using print()"
      ],
      answer: 0,
      explanation: "A context dictionary provides variables that the template can display."
    },
    {
      question: "Which object is used to read GET parameters?",
      options: [
        "request.POST",
        "request.GET",
        "request.MODEL",
        "request.HTML"
      ],
      answer: 1,
      explanation: "Django provides URL query parameters through request.GET."
    },
    {
      question: "Which object is commonly used to read submitted POST form data?",
      options: [
        "request.GET",
        "request.POST",
        "request.URL",
        "request.TEMPLATE"
      ],
      answer: 1,
      explanation: "Submitted form values are available through request.POST."
    },
    {
      question: "What does redirect() do?",
      options: [
        "Creates a database",
        "Sends the user to another URL",
        "Deletes a template",
        "Returns a CSS file"
      ],
      answer: 1,
      explanation: "redirect() returns a redirect response to another URL or named route."
    },
    {
      question: "Which response is suitable for returning JSON data?",
      options: [
        "HttpRequest",
        "JsonResponse",
        "redirect",
        "path"
      ],
      answer: 1,
      explanation: "JsonResponse converts suitable Python data into a JSON HTTP response."
    },
    {
      question: "What does get_object_or_404() do?",
      options: [
        "Always creates an object",
        "Returns an object or raises a 404 response if it is not found",
        "Deletes an object",
        "Starts the Django server"
      ],
      answer: 1,
      explanation: "It retrieves an object and produces an HTTP 404 response if the object does not exist."
    },
    {
      question: "What is a Function-Based View?",
      options: [
        "A View written using a Python function",
        "A View written only in HTML",
        "A database relationship",
        "A CSS component"
      ],
      answer: 0,
      explanation: "A Function-Based View is a Python function that receives a request and returns a response."
    },
    {
      question: "What must a normal Django View return?",
      options: [
        "A CSS class",
        "An HTTP response",
        "A database password",
        "A URL string only"
      ],
      answer: 1,
      explanation: "A normal Django View must return an HTTP response."
    },
    {
      question: "Why do we use {% csrf_token %} in Django POST forms?",
      options: [
        "To add CSS",
        "To help protect forms against CSRF attacks",
        "To create a database",
        "To change the URL"
      ],
      answer: 1,
      explanation: "The CSRF token helps Django verify that a protected form submission is legitimate."
    },
    {
      question: "Which part normally connects a URL to a View?",
      options: [
        "urls.py",
        "models.py",
        "requirements.txt",
        "static.css"
      ],
      answer: 0,
      explanation: "URL patterns in urls.py connect requested paths to the appropriate Views."
    }
  ],

  takeaways: [
    "A Django View is a Python function or class that handles an HTTP request.",
    "A View receives an HttpRequest object and returns an HTTP response.",
    "URL patterns connect browser addresses to Views.",
    "HttpResponse returns simple content.",
    "render() displays an HTML template and can send context data.",
    "redirect() sends the user to another URL.",
    "JsonResponse returns structured JSON data.",
    "request.GET reads query parameters and request.POST reads submitted form data.",
    "Views can communicate with Models to retrieve or change database records.",
    "Function-Based Views are a good starting point for learning Django."
  ],

  teacherNotes: "Teaching plan: Start by explaining the role of a View using a clinic reception example. Explain that a patient requests a page, Django finds the URL, and the View prepares the answer. Then write a small HttpResponse example and run it in the browser. Next, introduce render() and show how a View sends a name to an HTML template. After students understand the basic flow, explain GET and POST using a simple form. Finish by creating the pages application with Home, About, and Contact Views. Keep the first practical session focused on function-based Views. Do not introduce complex class-based Views until students understand request, response, URLs, and templates. Before the practical work, ensure the pages app is registered in INSTALLED_APPS, its URL configuration is included in config/urls.py, and the development server is running. Explain that the three URLs in the practical example are separate routes, each connected to a different function.",

  teachingTime: "75-90 minutes"
};
