window.lessonData = window.lessonData || {};
window.lessonData[104] = {
  id: 104,
  title: "URLs and Routes",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "In this lesson, students learn how Django receives website URLs and connects them to the correct views. They practice creating URL patterns, using path(), organizing app URLs with include(), capturing URL parameters, naming routes, and generating URLs using reverse() and the {% url %} template tag.",
  definition: "A URL route is a rule that connects a requested URL path to a specific view in a web application. In Django, URL patterns are commonly defined using path() in a urls.py file.",
  whyItMatters: "Every page in a Django website needs a URL. URL routing helps developers organize pages, connect browser requests to the correct views, and build applications with clear and maintainable addresses.",
  objectives: [
    "Explain what a URL and a route are.",
    "Understand the purpose of urls.py.",
    "Create URL patterns using path().",
    "Connect URL patterns to Django views.",
    "Understand the difference between project URLs and app URLs.",
    "Use include() to organize application routes.",
    "Capture values from URLs using parameters.",
    "Use route names to identify URLs.",
    "Generate URLs using reverse() and the Django url template tag.",
    "Understand common URL routing mistakes."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What are URLs and Routes?",
      body: "A website can have many pages. Each page usually has its own address. Django uses URL routing to decide which view should handle a requested address.",
      bullets: [
        "URL: the address used to access a resource.",
        "Route: a rule that connects a URL path to a view.",
        "urls.py: the file where URL patterns are commonly defined.",
        "View: the function or class that handles the request."
      ]
    },
    {
      kicker: "Everyday example",
      title: "Imagine a School Building",
      body: "Think of a school with different rooms. Each room has a number or name. When someone asks for a particular room, the receptionist directs them to the correct place.",
      bullets: [
        "School entrance: homepage.",
        "Room 1: students page.",
        "Room 2: teachers page.",
        "Room 3: courses page.",
        "The receptionist: URL routing.",
        "The person responsible in each room: the view."
      ]
    },
    {
      kicker: "Website example",
      title: "A Website Has Different Addresses",
      body: "Imagine a clinic website. Each section has a different URL path.",
      code: "http://127.0.0.1:8000/\nhttp://127.0.0.1:8000/patients/\nhttp://127.0.0.1:8000/doctors/\nhttp://127.0.0.1:8000/appointments/\nhttp://127.0.0.1:8000/about/",
      language: "text",
      output: "Each path can display a different page."
    },
    {
      kicker: "URL structure",
      title: "Understand a URL",
      body: "A URL can contain a scheme, domain or host, port, path, query parameters, and a fragment. In this lesson, we mainly work with the path.",
      code: "http://127.0.0.1:8000/patients/?page=2#results",
      language: "text",
      output: "http: scheme\n127.0.0.1: host\n8000: port\n/patients/: path\n?page=2: query parameter\n#results: fragment"
    },
    {
      kicker: "Important",
      title: "What is a URL Path?",
      body: "The path identifies which part of a website the client wants to access. Django checks the requested path against the configured URL patterns.",
      bullets: [
        "/ is the homepage path.",
        "/about/ is the about page path.",
        "/students/ is the students page path.",
        "/products/ is the products page path.",
        "The path is matched by Django's URL configuration."
      ]
    },
    {
      kicker: "Routing",
      title: "What Happens When a URL Is Opened?",
      body: "When the browser requests a URL, Django checks the URL patterns and calls the matching view.",
      bullets: [
        "Step 1: Browser requests /patients/.",
        "Step 2: Django receives the request.",
        "Step 3: Django checks urlpatterns.",
        "Step 4: Django finds the matching route.",
        "Step 5: Django calls the connected view.",
        "Step 6: The view returns a response."
      ]
    },
    {
      kicker: "Django files",
      title: "What is urls.py?",
      body: "urls.py is a Python file used to define URL patterns. A Django project normally has a main urls.py file, and each app can have its own urls.py file.",
      bullets: [
        "Project urls.py: main URL configuration.",
        "App urls.py: routes related to one app.",
        "path(): defines a URL pattern.",
        "include(): connects another URL configuration."
      ]
    },
    {
      kicker: "First route",
      title: "Create Your First URL Route",
      body: "A URL pattern connects a path to a view. First, import path and the views module.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home),\n]",
      language: "python",
      output: "When a user opens the app's root URL, Django calls views.home."
    },
    {
      kicker: "path()",
      title: "Understand path()",
      body: "The path() function defines a URL pattern. Its first argument is the route, and its second argument is the view that handles it.",
      code: "path(\"about/\", views.about)",
      language: "python",
      output: "The about/ path is connected to the about view."
    },
    {
      kicker: "path()",
      title: "The Three Main Arguments",
      body: "A basic path() call has a route and a view. It can also have a name that identifies the route.",
      code: "path(\"about/\", views.about, name=\"about\")",
      language: "python",
      output: "route: about/\nview: views.about\nname: about"
    },
    {
      kicker: "First practical",
      title: "Create Two Views",
      body: "Open pages/views.py and create two simple views. Each view returns a different message.",
      code: "from django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to our website\")\n\n\ndef about(request):\n    return HttpResponse(\"About our website\")",
      language: "python",
      output: "The home view returns Welcome to our website.\nThe about view returns About our website."
    },
    {
      kicker: "First practical",
      title: "Connect the Views to URLs",
      body: "Create pages/urls.py and connect the two views to different paths.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n]",
      language: "python",
      output: "/ displays the home view.\n/about/ displays the about view."
    },
    {
      kicker: "Test",
      title: "Open the Routes in Your Browser",
      body: "Run the Django development server and test both addresses.",
      code: "python manage.py runserver",
      language: "bash",
      output: "http://127.0.0.1:8000/\nWelcome to our website\n\nhttp://127.0.0.1:8000/about/\nAbout our website"
    },
    {
      kicker: "Project URLs",
      title: "What are Project-Level URLs?",
      body: "The main project urls.py file is the central place where Django starts checking URL patterns. It can define routes directly or include routes from apps.",
      bullets: [
        "Usually located beside settings.py.",
        "Contains the main urlpatterns list.",
        "Can include app URL configurations.",
        "Can contain routes such as admin/."
      ],
      code: "config/urls.py",
      language: "text",
      output: "This is the main URL configuration for the project."
    },
    {
      kicker: "App URLs",
      title: "What are App-Level URLs?",
      body: "Each app can have its own urls.py file. This keeps routes organized according to the app's responsibility.",
      bullets: [
        "patients/urls.py for patient routes.",
        "doctors/urls.py for doctor routes.",
        "appointments/urls.py for appointment routes.",
        "Each app can manage its own URL patterns."
      ]
    },
    {
      kicker: "include()",
      title: "Why Use include()?",
      body: "When a project has many apps, putting every route into one file becomes difficult. include() connects an app's URL patterns to the main project.",
      code: "from django.urls import path, include\n\nurlpatterns = [\n    path(\"patients/\", include(\"patients.urls\")),\n    path(\"doctors/\", include(\"doctors.urls\")),\n]",
      language: "python",
      output: "/patients/ routes are handled by patients.urls.\n/doctors/ routes are handled by doctors.urls."
    },
    {
      kicker: "include()",
      title: "Understand the Final URL",
      body: "Django combines the path in the project URL configuration with the path inside the app URL configuration.",
      code: "# config/urls.py\npath(\"patients/\", include(\"patients.urls\"))\n\n# patients/urls.py\npath(\"\", views.patient_list, name=\"patient_list\")",
      language: "python",
      output: "Final URL: /patients/"
    },
    {
      kicker: "Practical organization",
      title: "Clinic Project URL Structure",
      body: "A clinic management project can organize each feature into its own app and URL configuration.",
      code: "config/urls.py\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"patients/\", include(\"patients.urls\")),\n    path(\"doctors/\", include(\"doctors.urls\")),\n    path(\"appointments/\", include(\"appointments.urls\")),\n]",
      language: "python",
      output: "/admin/\n/patients/\n/doctors/\n/appointments/"
    },
    {
      kicker: "Dynamic routes",
      title: "What is a Dynamic URL?",
      body: "Sometimes we need a URL that contains a changing value, such as a student's ID. Django can capture that value and pass it to the view.",
      bullets: [
        "/students/1/",
        "/students/2/",
        "/students/25/",
        "One URL pattern can handle many student IDs."
      ]
    },
    {
      kicker: "URL parameters",
      title: "Capture an Integer Parameter",
      body: "Django provides the int path converter to capture an integer from a URL.",
      code: "path(\"students/<int:student_id>/\", views.student_detail)",
      language: "python",
      output: "The URL /students/5/ calls the view with student_id=5."
    },
    {
      kicker: "URL parameters",
      title: "Receive the Parameter in a View",
      body: "Django passes captured URL values as keyword arguments to the view function. The parameter name must match the URL pattern.",
      code: "from django.http import HttpResponse\n\ndef student_detail(request, student_id):\n    return HttpResponse(f\"Student ID: {student_id}\")",
      language: "python",
      output: "URL: /students/5/\nResponse: Student ID: 5"
    },
    {
      kicker: "Path converters",
      title: "Common Django Path Converters",
      body: "Django provides built-in converters for common URL values.",
      bullets: [
        "str: matches a non-empty string excluding a slash.",
        "int: matches a positive integer.",
        "slug: matches letters, numbers, hyphens, and underscores.",
        "uuid: matches a UUID value.",
        "path: matches a non-empty path including slashes."
      ]
    },
    {
      kicker: "Dynamic routes",
      title: "A Practical Product Detail URL",
      body: "An online shop can use a product ID in the URL to display a particular product.",
      code: "path(\"products/<int:product_id>/\", views.product_detail)",
      language: "python",
      output: "/products/10/ calls product_detail with product_id=10."
    },
    {
      kicker: "Multiple parameters",
      title: "Use More Than One URL Parameter",
      body: "A route can capture more than one value. Django passes both values to the view.",
      code: "path(\n    \"departments/<int:department_id>/students/<int:student_id>/\",\n    views.department_student\n)",
      language: "python",
      output: "/departments/2/students/15/\n\nThe view receives department_id=2 and student_id=15."
    },
    {
      kicker: "Multiple parameters",
      title: "Receive Multiple Parameters",
      body: "The view function must accept the same named parameters captured by the route.",
      code: "def department_student(request, department_id, student_id):\n    return HttpResponse(\n        f\"Department: {department_id}, Student: {student_id}\"\n    )",
      language: "python",
      output: "Department: 2, Student: 15"
    },
    {
      kicker: "Route names",
      title: "Why Give Routes a Name?",
      body: "A route name provides a stable way to refer to a URL. If the URL path changes later, code using the route name can continue working after the route configuration is updated.",
      code: "path(\"about/\", views.about, name=\"about\")",
      language: "python",
      output: "The route can be referred to using its name: about."
    },
    {
      kicker: "URL generation",
      title: "What is reverse()?",
      body: "Django's reverse() function generates a URL using the route name instead of requiring us to write the path manually.",
      code: "from django.urls import reverse\n\nurl = reverse(\"about\")\nprint(url)",
      language: "python",
      output: "/about/",
      note: "This example assumes a route named about is registered in the active URL configuration."
    },
    {
      kicker: "URL generation",
      title: "reverse() with Parameters",
      body: "If a route contains parameters, reverse() needs their values to generate the complete URL.",
      code: "path(\"students/<int:student_id>/\", views.student_detail, name=\"student_detail\")\n\nurl = reverse(\"student_detail\", kwargs={\"student_id\": 5})\nprint(url)",
      language: "python",
      output: "/students/5/"
    },
    {
      kicker: "Templates",
      title: "Generate URLs in HTML Templates",
      body: "Django templates provide the url tag to generate a link using a route name.",
      code: "<a href=\"{% url 'home' %}\">Home</a>\n<a href=\"{% url 'about' %}\">About</a>",
      language: "html",
      output: "Django generates the correct URL for each named route."
    },
    {
      kicker: "Templates",
      title: "Generate a Link with a Parameter",
      body: "The url template tag can also pass values to routes that require parameters.",
      code: "<a href=\"{% url 'student_detail' student_id=5 %}\">\n    View Student\n</a>",
      language: "html",
      output: "The generated link points to /students/5/ when the route is configured as shown."
    },
    {
      kicker: "Namespaces",
      title: "What is an App Namespace?",
      body: "When a project has many apps, different apps may use the same route name. Namespaces help avoid naming conflicts.",
      bullets: [
        "Each app can define an app_name.",
        "The project can contain multiple apps.",
        "Namespaces distinguish route names.",
        "A namespaced route can be written as patients:patient_list."
      ],
      code: "# patients/urls.py\napp_name = \"patients\"\n\nurlpatterns = [\n    path(\"\", views.patient_list, name=\"patient_list\"),\n]",
      language: "python",
      output: "The route name can be referenced as patients:patient_list."
    },
    {
      kicker: "Namespaces",
      title: "Use a Namespaced URL",
      body: "When including the app URL configuration, Django can use the app namespace to distinguish its route names.",
      code: "# config/urls.py\npath(\"patients/\", include(\"patients.urls\"))\n\n# In a template\n<a href=\"{% url 'patients:patient_list' %}\">Patients</a>",
      language: "python",
      output: "Django generates the URL associated with the patient_list route in the patients namespace.",
      note: "The app URL configuration should define app_name = \"patients\"."
    },
    {
      kicker: "Trailing slash",
      title: "Why Do Django URLs Often End with /?",
      body: "Django projects commonly use trailing slashes for page URLs. This helps keep URL patterns consistent.",
      bullets: [
        "/about/ is a common Django URL style.",
        "/patients/ is a common Django URL style.",
        "Be consistent in URL definitions and links.",
        "APPEND_SLASH may redirect certain missing-slash URLs when CommonMiddleware is enabled.",
        "Do not rely on redirects to fix every URL design problem."
      ]
    },
    {
      kicker: "Query parameters",
      title: "Route vs Query Parameters",
      body: "A route parameter is captured from the URL path. A query parameter is included after a question mark and can be read using request.GET.",
      code: "/students/5/?page=2",
      language: "text",
      output: "5 is the student ID captured by the route.\n2 is the page query parameter."
    },
    {
      kicker: "Query parameters",
      title: "Read Query Parameters in Django",
      body: "Use request.GET.get() to read a query parameter. It is different from a parameter captured by path().",
      code: "def student_list(request):\n    page = request.GET.get(\"page\", \"1\")\n    return HttpResponse(f\"Page: {page}\")",
      language: "python",
      output: "For /students/?page=2, the response is Page: 2."
    },
    {
      kicker: "404 error",
      title: "What Happens if a Route Does Not Exist?",
      body: "If Django cannot find a matching URL pattern, it normally returns a 404 Not Found response.",
      bullets: [
        "The browser requests /unknown/.",
        "Django checks the URL patterns.",
        "No matching pattern is found.",
        "Django returns a 404 response."
      ]
    },
    {
      kicker: "Common mistakes",
      title: "URL Routing Mistakes",
      body: "These mistakes are common when beginners create URL patterns.",
      bullets: [
        "Forgetting to import path.",
        "Forgetting to import or reference views.",
        "Forgetting to create urlpatterns.",
        "Using the wrong view function name.",
        "Forgetting include() in project URLs.",
        "Using a different parameter name in the view.",
        "Forgetting to register an app when needed.",
        "Using an incorrect route name in reverse() or templates."
      ]
    },
    {
      kicker: "Complete practical",
      title: "Build a Small Student Website",
      body: "Now connect several pages in one app. The website will have a homepage, an about page, a student list, and a student detail page.",
      bullets: [
        "Create home and about views.",
        "Create a student_list view.",
        "Create a student_detail view that accepts student_id.",
        "Define four URL patterns.",
        "Open each URL in the browser.",
        "Check that the correct view responds."
      ]
    },
    {
      kicker: "Summary",
      title: "What Have We Learned?",
      body: "Django URL routing connects requested paths to the views that handle them.",
      bullets: [
        "urls.py stores URL patterns.",
        "path() connects a path to a view.",
        "include() connects app URL configurations.",
        "Dynamic parameters capture values from a URL.",
        "Route names identify URL patterns.",
        "reverse() generates URLs in Python.",
        "The url template tag generates links in HTML.",
        "Namespaces help organize route names."
      ]
    }
  ],
  example: {
    explanation: "Create a pages app with four routes: homepage, about page, student list, and student detail. This example demonstrates ordinary routes and a dynamic integer parameter. Put each code section in the file shown in its heading.",
    code: "# File: pages/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to our website\")\n\n\ndef about(request):\n    return HttpResponse(\"About our website\")\n\n\ndef student_list(request):\n    return HttpResponse(\"Student List\")\n\n\ndef student_detail(request, student_id):\n    return HttpResponse(f\"Student ID: {student_id}\")\n\n\n# File: pages/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n    path(\"students/\", views.student_list, name=\"student_list\"),\n    path(\n        \"students/<int:student_id>/\",\n        views.student_detail,\n        name=\"student_detail\",\n    ),\n]\n\n\n# File: config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
    language: "python",
    output: "http://127.0.0.1:8000/                  -> Welcome to our website\nhttp://127.0.0.1:8000/about/            -> About our website\nhttp://127.0.0.1:8000/students/         -> Student List\nhttp://127.0.0.1:8000/students/5/       -> Student ID: 5",
    note: "This assumes the pages app is created and registered in INSTALLED_APPS. The three file sections must be saved in their separate files."
  },
  commonMistakes: [
    "Confusing a URL with a view.",
    "Thinking path() creates the view function.",
    "Forgetting to import path from django.urls.",
    "Forgetting to import views from the current app.",
    "Forgetting to define urlpatterns.",
    "Defining app routes but forgetting to include them in the project URL configuration.",
    "Using include() without importing it.",
    "Using a captured URL parameter name that does not match the view function argument.",
    "Passing a string to an int converter when the path must contain an integer.",
    "Using a route name that does not exist in reverse() or a template.",
    "Forgetting to supply required parameters when generating a dynamic URL.",
    "Confusing URL path parameters with query parameters.",
    "Assuming that a route name automatically creates a URL without a matching URL pattern.",
    "Using duplicate route names without namespaces in a large project.",
    "Assuming that every URL must end with a slash regardless of project configuration."
  ],
  exercise: {
    question: "Inside your Django project, create an app named school if you do not already have one. Register it in INSTALLED_APPS. Create these views in school/views.py: home, about, student_list, and student_detail. Connect them to these URLs: /, /about/, /students/, and /students/10/. The student_detail view must receive the ID from the URL and display it. Give every route a name. Finally, use reverse() to generate the URL for student_detail with student_id=10.",
    hint: "Use path(\"students/<int:student_id>/\", views.student_detail, name=\"student_detail\"). In the view, accept student_id as an argument. Use reverse(\"student_detail\", kwargs={\"student_id\": 10})."
  },
  solution: {
    explanation: "The views return different messages. The URL configuration connects each path to its view. The student_detail route captures an integer ID and passes it to the view. reverse() generates the URL from the route name and parameter.",
    code: "# File: school/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to School\")\n\n\ndef about(request):\n    return HttpResponse(\"About Our School\")\n\n\ndef student_list(request):\n    return HttpResponse(\"All Students\")\n\n\ndef student_detail(request, student_id):\n    return HttpResponse(f\"Student ID: {student_id}\")\n\n\n# File: school/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n    path(\"students/\", views.student_list, name=\"student_list\"),\n    path(\n        \"students/<int:student_id>/\",\n        views.student_detail,\n        name=\"student_detail\",\n    ),\n]\n\n\n# File: config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"school.urls\")),\n]\n\n\n# Example URL generation in Python code:\nfrom django.urls import reverse\n\nstudent_url = reverse(\"student_detail\", kwargs={\"student_id\": 10})\nprint(student_url)",
    output: "http://127.0.0.1:8000/                  -> Welcome to School\nhttp://127.0.0.1:8000/about/            -> About Our School\nhttp://127.0.0.1:8000/students/         -> All Students\nhttp://127.0.0.1:8000/students/10/      -> Student ID: 10\n\nreverse() returns: /students/10/",
    note: "The reverse() example can be run in Django code where the project's URL configuration is loaded, such as a view or Django shell. Do not paste it into the top of urls.py as a standalone application action."
  },
  quiz: [
    {
      question: "What is the main purpose of Django URL routing?",
      options: [
        "Connect URL paths to views",
        "Create database tables",
        "Style HTML pages",
        "Install Python packages"
      ],
      answer: 0,
      explanation: "URL routing decides which view should handle a requested URL path."
    },
    {
      question: "Which file commonly contains Django URL patterns?",
      options: [
        "urls.py",
        "models.py",
        "admin.py",
        "style.css"
      ],
      answer: 0,
      explanation: "Django URL patterns are commonly defined in urls.py."
    },
    {
      question: "Which function is commonly used to define a Django URL pattern?",
      options: [
        "path()",
        "print()",
        "input()",
        "open()"
      ],
      answer: 0,
      explanation: "path() defines a URL pattern and connects it to a view."
    },
    {
      question: "What is the purpose of include()?",
      options: [
        "Connect another URL configuration",
        "Create a database",
        "Return HTML from a view",
        "Install a Django app"
      ],
      answer: 0,
      explanation: "include() lets the main project URL configuration include URL patterns from an app."
    },
    {
      question: "Which file usually contains the main project URL configuration?",
      options: [
        "config/urls.py",
        "pages/models.py",
        "pages/admin.py",
        "manage.py"
      ],
      answer: 0,
      explanation: "The project-level urls.py is the main URL configuration."
    },
    {
      question: "Which route matches /students/5/ and captures 5 as an integer?",
      options: [
        "students/<int:student_id>/",
        "students/<str:student_id>/",
        "students/5",
        "students/<image:student_id>/"
      ],
      answer: 0,
      explanation: "The int converter captures an integer value from the URL."
    },
    {
      question: "How does Django pass a captured URL parameter to a view?",
      options: [
        "As a keyword argument",
        "As a CSS class",
        "As a database table",
        "As a browser cookie only"
      ],
      answer: 0,
      explanation: "Django passes captured values as keyword arguments to the view."
    },
    {
      question: "What does name=\"about\" do in path()?",
      options: [
        "Gives the route a name",
        "Changes the database name",
        "Creates an HTML heading",
        "Renames the view function"
      ],
      answer: 0,
      explanation: "The route name gives a stable identifier for URL generation."
    },
    {
      question: "Which Django function generates a URL using a route name in Python?",
      options: [
        "reverse()",
        "include()",
        "render()",
        "get_object_or_404()"
      ],
      answer: 0,
      explanation: "reverse() generates a URL from a registered route name."
    },
    {
      question: "Which template tag generates a URL from a route name?",
      options: [
        "{% url %}",
        "{% path %}",
        "{% route %}",
        "{% link %}"
      ],
      answer: 0,
      explanation: "Django's url template tag generates a URL using a route name."
    },
    {
      question: "What is the difference between a route parameter and a query parameter?",
      options: [
        "A route parameter is captured from the path, while a query parameter is sent after ?",
        "They are always identical",
        "A query parameter is a Python function",
        "A route parameter is a database table"
      ],
      answer: 0,
      explanation: "Path converters capture values from the URL path; query parameters are accessed using request.GET."
    },
    {
      question: "What does Django normally return if no URL pattern matches?",
      options: [
        "404 Not Found",
        "200 OK",
        "201 Created",
        "500 every time"
      ],
      answer: 0,
      explanation: "If no URL pattern matches, Django normally returns a 404 response."
    },
    {
      question: "Why are namespaces useful?",
      options: [
        "They help distinguish route names from different apps",
        "They create passwords",
        "They replace views",
        "They automatically create models"
      ],
      answer: 0,
      explanation: "Namespaces prevent route-name conflicts and make URL references clearer."
    },
    {
      question: "Which parameter name must match the captured name in this route: path(\"students/<int:student_id>/\", views.detail)?",
      options: [
        "student_id",
        "request_id",
        "student_name",
        "id_only"
      ],
      answer: 0,
      explanation: "Django passes the captured value using the name student_id."
    },
    {
      question: "What does include(\"patients.urls\") do when used in path(\"patients/\", include(\"patients.urls\"))?",
      options: [
        "Adds the patients app URL patterns under the patients/ prefix",
        "Creates a patients database",
        "Creates the patients model",
        "Runs the patients server"
      ],
      answer: 0,
      explanation: "The project path prefix is combined with the included app URL patterns."
    }
  ],
  takeaways: [
    "A URL is an address used to access a resource.",
    "A route connects a URL path to a view.",
    "Django URL patterns are commonly defined in urls.py.",
    "path() defines URL patterns.",
    "include() connects app URL configurations.",
    "Dynamic URL parameters allow one route to handle different values.",
    "Route names make URL references easier to maintain.",
    "reverse() generates URLs in Python.",
    "The url template tag generates links in Django templates.",
    "Namespaces help organize routes in larger projects."
  ],
  teacherNotes: "Suggested teaching time: 75–90 minutes. Start by reviewing the previous lesson's Django project and pages app. Explain URLs with a school or clinic example. Draw the flow Browser URL → project urls.py → app urls.py → view → response. First create home and about routes and test them in the browser. Then introduce include() and explain why each app should manage its own URLs in larger projects. After that, demonstrate a dynamic student ID using <int:student_id> and show how Django passes it into the view. Clearly distinguish path parameters from query parameters. Finish with route names, reverse(), and the url template tag. Ask students to add an about page and a dynamic student detail page without copying the teacher's code. Remind students that URL patterns are checked in order and that specific patterns should be placed before broad catch-all patterns when relevant.",
  teachingTime: "75-90 minutes"
};