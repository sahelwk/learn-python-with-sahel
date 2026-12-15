
window.lessonData = window.lessonData || {};
window.lessonData[106] = {
  id: 106,
  title: "Templates",
  category: "Web Development with Python",
  contentStatus: "authored",

  introduction: "Django Templates allow developers to create dynamic HTML pages. They separate the presentation of information from Python application logic. A View can send data to a Template, and the Template displays that data using variables, tags, filters, and HTML.",

  definition: "A Django Template is an HTML file that can display dynamic data using Django Template Language (DTL), including variables, tags, and filters.",

  whyItMatters: "Templates make websites easier to design, maintain, and update. Instead of writing HTML inside Python Views, developers create separate HTML files and send data from Views to those files. This is essential for building real websites such as clinic systems, school portals, and management applications.",

  objectives: [
    "Explain what Django Templates are and why they are used.",
    "Understand how a View sends data to a Template.",
    "Create and organize HTML template files correctly.",
    "Display dynamic values using template variables.",
    "Use Django template tags such as if, for, url, and csrf_token.",
    "Use template filters to format displayed data.",
    "Understand template inheritance using extends and block.",
    "Load CSS, JavaScript, and images using Django static files."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is a Template?",
      body: "A Template is an HTML file used to display information to users. In Django, a Template can show fixed HTML content and dynamic information received from a View.",
      bullets: [
        "Templates are usually written in HTML.",
        "They can display dynamic data.",
        "They use Django Template Language.",
        "They help separate design from Python logic."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Imagine a Clinic Website",
      body: "A clinic website has a patient list. The View gets patient records from the database, and the Template displays those records as an HTML table.",
      bullets: [
        "View gets patient information.",
        "View sends information to the Template.",
        "Template displays the patient names and ages.",
        "The browser shows the final HTML page."
      ],
      note: "The View prepares the data. The Template decides how that data looks on the page."
    },
    {
      kicker: "Why Templates?",
      title: "Why Do We Need Templates?",
      body: "Imagine writing all HTML inside Python functions. As a website grows, the code becomes difficult to manage. Templates solve this problem by keeping HTML in separate files.",
      bullets: [
        "Keep HTML separate from Python code.",
        "Make page design easier to update.",
        "Reuse common page layouts.",
        "Display information from the database.",
        "Make projects easier to maintain."
      ]
    },
    {
      kicker: "Django Architecture",
      title: "How Do Views and Templates Work Together?",
      body: "A View receives the request, prepares information, and sends it to a Template. The Template uses that information to generate HTML.",
      bullets: [
        "URL selects the correct View.",
        "View processes the request.",
        "View sends data through a context dictionary.",
        "Template creates the HTML response.",
        "Browser displays the page."
      ]
    },
    {
      kicker: "Template Language",
      title: "What Is Django Template Language?",
      body: "Django Template Language (DTL) is the syntax used inside Django templates to display variables, use conditions, repeat content, and perform simple presentation tasks.",
      bullets: [
        "Variables: {{ name }}",
        "Tags: {% if user %}",
        "Filters: {{ name|upper }}",
        "Comments: {# This is a comment #}"
      ]
    },
    {
      kicker: "File Structure",
      title: "Where Do We Create Templates?",
      body: "A common Django practice is to create a templates folder inside each application. Inside it, create another folder using the app name to avoid conflicts between templates.",
      code: "project/\n    manage.py\n    config/\n    pages/\n        views.py\n        urls.py\n        templates/\n            pages/\n                home.html\n                about.html",
      language: "text"
    },
    {
      kicker: "Template Settings",
      title: "How Does Django Find Templates?",
      body: "Django uses the TEMPLATES setting in settings.py to find template files. The default configuration normally supports templates folders inside installed applications.",
      bullets: [
        "DIRS can specify additional template directories.",
        "APP_DIRS=True allows Django to search app template folders.",
        "The application must be registered in INSTALLED_APPS.",
        "The template path is relative to a configured template directory."
      ],
      code: "TEMPLATES = [\n    {\n        \"BACKEND\": \"django.template.backends.django.DjangoTemplates\",\n        \"DIRS\": [],\n        \"APP_DIRS\": True,\n        \"OPTIONS\": {\n            \"context_processors\": [\n                # Default context processors\n            ],\n        },\n    },\n]",
      language: "python",
      note: "Do not replace the complete default TEMPLATES setting just to change one option. Check the existing configuration first."
    },
    {
      kicker: "First Template",
      title: "Create Your First HTML Page",
      body: "Create home.html inside the pages application's template directory. This file contains ordinary HTML.",
      code: "<!-- pages/templates/pages/home.html -->\n<!DOCTYPE html>\n<html>\n<head>\n    <title>Home Page</title>\n</head>\n<body>\n    <h1>Welcome to Django</h1>\n    <p>This is my first template.</p>\n</body>\n</html>",
      language: "html",
      output: "Welcome to Django\nThis is my first template."
    },
    {
      kicker: "Connect to View",
      title: "Display a Template Using render()",
      body: "The render() function loads an HTML template and returns it as an HTTP response. The first argument is the request, and the second is the template path.",
      code: "# pages/views.py\nfrom django.shortcuts import render\n\n\ndef home(request):\n    return render(request, \"pages/home.html\")",
      language: "python"
    },
    {
      kicker: "URL Connection",
      title: "Connect the View to a URL",
      body: "After creating the View, connect it to a URL so users can open the page in their browser.",
      code: "# pages/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
      language: "python",
      note: "Make sure pages.urls is included in the project's config/urls.py."
    },
    {
      kicker: "Dynamic Content",
      title: "What Is a Template Variable?",
      body: "A Template variable displays information sent from a View. Variables are written inside double curly braces.",
      code: "<h1>Hello {{ name }}</h1>\n<p>Your age is {{ age }}</p>",
      language: "html",
      output: "Hello Ahmad\nYour age is 25"
    },
    {
      kicker: "Send Data",
      title: "Send Variables from View to Template",
      body: "A View can send information to a Template using a dictionary called context.",
      code: "# pages/views.py\nfrom django.shortcuts import render\n\n\ndef profile(request):\n    context = {\n        \"name\": \"Ahmad\",\n        \"age\": 25,\n        \"city\": \"Kabul\"\n    }\n\n    return render(request, \"pages/profile.html\", context)",
      language: "python"
    },
    {
      kicker: "Display Data",
      title: "Use Variables in HTML",
      body: "The Template receives the context dictionary. Its keys become available as template variables.",
      code: "<!-- pages/templates/pages/profile.html -->\n<h1>Patient Profile</h1>\n<p>Name: {{ name }}</p>\n<p>Age: {{ age }}</p>\n<p>City: {{ city }}</p>",
      language: "html",
      output: "Patient Profile\nName: Ahmad\nAge: 25\nCity: Kabul"
    },
    {
      kicker: "Important",
      title: "How Do Variable Names Match?",
      body: "The dictionary key sent from the View becomes the variable name used in the Template.",
      bullets: [
        "View sends: {\"name\": \"Ahmad\"}.",
        "Template reads: {{ name }}.",
        "The variable name must match the dictionary key.",
        "A missing variable usually displays as an empty string with default settings."
      ]
    },
    {
      kicker: "Template Tags",
      title: "What Are Template Tags?",
      body: "Template tags are instructions that control how a template works. They are written between {% and %}.",
      bullets: [
        "{% if %}: checks a condition.",
        "{% for %}: repeats content.",
        "{% url %}: creates a URL using its name.",
        "{% extends %}: inherits another template.",
        "{% block %}: defines a section that child templates can replace.",
        "{% include %}: includes another template."
      ]
    },
    {
      kicker: "Conditions",
      title: "Use if in a Template",
      body: "The if tag displays different content depending on a condition.",
      code: "{% if age >= 18 %}\n    <p>You are an adult.</p>\n{% else %}\n    <p>You are under 18.</p>\n{% endif %}",
      language: "html",
      output: "You are an adult."
    },
    {
      kicker: "Multiple Conditions",
      title: "Use elif and else",
      body: "Django templates support multiple conditions using elif and else.",
      code: "{% if score >= 90 %}\n    <p>Grade: A</p>\n{% elif score >= 70 %}\n    <p>Grade: B</p>\n{% elif score >= 50 %}\n    <p>Grade: C</p>\n{% else %}\n    <p>Failed</p>\n{% endif %}",
      language: "html",
      output: "Grade: B",
      note: "The example assumes score is 75."
    },
    {
      kicker: "Loops",
      title: "Use for to Display a List",
      body: "The for tag repeats HTML for every item in a list or other iterable data sent to the Template.",
      code: "{% for name in students %}\n    <p>{{ name }}</p>\n{% endfor %}",
      language: "html",
      output: "Ahmad\nSara\nMina"
    },
    {
      kicker: "Loops in View",
      title: "Send a List from Python",
      body: "The View sends a Python list to the Template. The Template uses a for loop to display every name.",
      code: "# views.py\nfrom django.shortcuts import render\n\n\ndef students(request):\n    student_names = [\"Ahmad\", \"Sara\", \"Mina\"]\n    return render(request, \"pages/students.html\", {\n        \"students\": student_names\n    })",
      language: "python"
    },
    {
      kicker: "Loops in HTML",
      title: "Display the Student List",
      body: "The Template loops through the students variable and creates one list item for each student.",
      code: "<h1>Students</h1>\n<ul>\n    {% for student in students %}\n        <li>{{ student }}</li>\n    {% endfor %}\n</ul>",
      language: "html",
      output: "Students\n- Ahmad\n- Sara\n- Mina"
    },
    {
      kicker: "Empty Lists",
      title: "Use the empty Tag",
      body: "The empty tag displays a message when a list has no items.",
      code: "<ul>\n    {% for student in students %}\n        <li>{{ student }}</li>\n    {% empty %}\n        <li>No students found.</li>\n    {% endfor %}\n</ul>",
      language: "html",
      output: "No students found."
    },
    {
      kicker: "Loop Information",
      title: "The forloop Variable",
      body: "Django provides a special forloop variable inside loops. It gives information about the current iteration.",
      bullets: [
        "forloop.counter starts at 1.",
        "forloop.counter0 starts at 0.",
        "forloop.first is True for the first item.",
        "forloop.last is True for the last item."
      ],
      code: "{% for student in students %}\n    <p>{{ forloop.counter }}. {{ student }}</p>\n{% endfor %}",
      language: "html",
      output: "1. Ahmad\n2. Sara\n3. Mina"
    },
    {
      kicker: "Filters",
      title: "What Are Template Filters?",
      body: "Filters change how a value is displayed. They are written after a variable using the pipe character |.",
      bullets: [
        "{{ name|upper }} converts text to uppercase.",
        "{{ name|lower }} converts text to lowercase.",
        "{{ name|title }} displays title-style capitalization.",
        "{{ name|length }} returns the number of items or characters.",
        "{{ price|default:\"Not available\" }} provides a fallback value."
      ]
    },
    {
      kicker: "Filter Example",
      title: "Format Text with Filters",
      body: "Filters can format information without changing the original Python variable.",
      code: "<p>{{ name|upper }}</p>\n<p>{{ city|lower }}</p>\n<p>{{ message|title }}</p>",
      language: "html",
      output: "AHMAD\nkabul\nWelcome To Our Clinic"
    },
    {
      kicker: "More Filters",
      title: "Useful Filters for Websites",
      body: "Django includes filters for common presentation tasks such as dates, numbers, text, and lists.",
      bullets: [
        "{{ name|length }}: number of characters or items.",
        "{{ description|truncatewords:5 }}: displays the first five words.",
        "{{ birthday|date:\"Y-m-d\" }}: formats a date.",
        "{{ price|floatformat:2 }}: displays two decimal places.",
        "{{ value|default:\"Unknown\" }}: displays a fallback for an empty or missing value."
      ],
      note: "The date filter expects a date or datetime value. The floatformat filter is for numeric values."
    },
    {
      kicker: "Template Comments",
      title: "Write Comments in Templates",
      body: "Template comments are ignored during template rendering and are not included in the final HTML response.",
      code: "{# This is a Django template comment #}\n\n<h1>Welcome</h1>",
      language: "html",
      output: "Welcome"
    },
    {
      kicker: "Template Inheritance",
      title: "Why Do We Need Template Inheritance?",
      body: "Most websites have common sections such as a header, navigation menu, and footer. Instead of repeating them on every page, Django allows templates to inherit a shared layout.",
      bullets: [
        "Create one base template.",
        "Put common HTML in the base template.",
        "Create child templates for individual pages.",
        "Use blocks to replace page-specific sections."
      ]
    },
    {
      kicker: "Base Template",
      title: "Create base.html",
      body: "The base template contains the common structure used by multiple pages.",
      code: "<!-- pages/templates/pages/base.html -->\n<!DOCTYPE html>\n<html>\n<head>\n    <title>{% block title %}My Website{% endblock %}</title>\n</head>\n<body>\n    <header>\n        <h1>My Clinic</h1>\n    </header>\n\n    <nav>\n        <a href=\"/\">Home</a>\n        <a href=\"/about/\">About</a>\n    </nav>\n\n    <main>\n        {% block content %}\n        {% endblock %}\n    </main>\n\n    <footer>\n        <p>Clinic Management System</p>\n    </footer>\n</body>\n</html>",
      language: "html"
    },
    {
      kicker: "Child Template",
      title: "Extend the Base Template",
      body: "A child template uses extends to inherit the base template. It can replace the blocks defined by the parent template.",
      code: "<!-- pages/templates/pages/home.html -->\n{% extends \"pages/base.html\" %}\n\n{% block title %}Home - My Clinic{% endblock %}\n\n{% block content %}\n    <h2>Welcome to Our Clinic</h2>\n    <p>Manage your patients easily.</p>\n{% endblock %}",
      language: "html"
    },
    {
      kicker: "Inheritance Rules",
      title: "Important Rules for extends",
      body: "Template inheritance follows a few important rules.",
      bullets: [
        "The extends tag should normally be the first template tag in the child template.",
        "The parent template defines blocks.",
        "The child template fills or replaces those blocks.",
        "The child can override one or more blocks.",
        "Common layout code stays in the base template."
      ]
    },
    {
      kicker: "Include",
      title: "Reuse Small Template Parts",
      body: "The include tag inserts another template into the current template. It is useful for shared components such as navigation bars and footer sections.",
      code: "{% include \"pages/navbar.html\" %}\n\n<h1>Patient Dashboard</h1>\n\n{% include \"pages/footer.html\" %}",
      language: "html"
    },
    {
      kicker: "URL Tag",
      title: "Create Links with the url Tag",
      body: "The url tag generates a URL using the name of a URL pattern. It is safer than writing the same URL manually in many templates.",
      code: "<a href=\"{% url 'home' %}\">Home</a>\n<a href=\"{% url 'about' %}\">About</a>",
      language: "html",
      note: "The names home and about must exist in the URL configuration."
    },
    {
      kicker: "Dynamic URL",
      title: "Pass Parameters to the url Tag",
      body: "If a URL pattern requires an ID, pass that value to the url tag.",
      code: "# urls.py\npath(\"patients/<int:patient_id>/\", views.patient_detail, name=\"patient_detail\")\n\n<!-- template -->\n<a href=\"{% url 'patient_detail' patient.id %}\">\n    View Patient\n</a>",
      language: "html",
      note: "The example assumes patient is available in the template context."
    },
    {
      kicker: "Static Files",
      title: "What Are Static Files?",
      body: "Static files are files such as CSS, JavaScript, and images that are served separately from dynamic template data.",
      bullets: [
        "CSS controls page design.",
        "JavaScript adds browser interactions.",
        "Images display visual content.",
        "Django provides a static files system."
      ]
    },
    {
      kicker: "Static Configuration",
      title: "Configure Static Files",
      body: "Django projects normally use the STATIC_URL setting. Application static files can be placed inside an app's static directory.",
      code: "# settings.py\nSTATIC_URL = \"static/\"\n\n# Example structure:\npages/\n    static/\n        pages/\n            css/\n                style.css\n            js/\n                app.js\n            images/\n                logo.png",
      language: "python",
      note: "For local development, Django's development server can serve static files when the standard development settings are enabled."
    },
    {
      kicker: "Load CSS",
      title: "Connect CSS to a Template",
      body: "Load the static template tag library and use the static tag to generate the correct URL for a CSS file.",
      code: "{% load static %}\n\n<!DOCTYPE html>\n<html>\n<head>\n    <title>Clinic</title>\n    <link rel=\"stylesheet\" href=\"{% static 'pages/css/style.css' %}\">\n</head>\n<body>\n    <h1>Welcome to Clinic</h1>\n</body>\n</html>",
      language: "html"
    },
    {
      kicker: "CSS File",
      title: "Write Simple CSS",
      body: "Create style.css in the static folder. The browser loads this file and applies its styles to the HTML page.",
      code: "/* pages/static/pages/css/style.css */\nbody {\n    font-family: Arial, sans-serif;\n    background-color: #f4f4f4;\n    margin: 30px;\n}\n\nh1 {\n    color: darkblue;\n}",
      language: "css"
    },
    {
      kicker: "Security",
      title: "Automatic HTML Escaping",
      body: "Django templates automatically escape many potentially dangerous HTML characters when displaying variables. This helps reduce the risk of cross-site scripting (XSS).",
      bullets: [
        "Use normal {{ variable }} output for user-provided text.",
        "Do not use safe on untrusted user input.",
        "Do not disable autoescaping without a clear reason.",
        "Validate and handle user input carefully."
      ],
      code: "{{ user_comment }}",
      language: "html",
      note: "The safe filter disables normal escaping for that value. Only use it with trusted and properly sanitized HTML."
    },
    {
      kicker: "Practical Project",
      title: "Build a Patient List Page",
      body: "Now we will combine Views, Models, and Templates to display patients from a database.",
      bullets: [
        "Create or use a Patient Model.",
        "Retrieve patients in the View.",
        "Send patients to a Template.",
        "Use a for loop to display patient records."
      ]
    },
    {
      kicker: "Step 1",
      title: "Create a Patient View",
      body: "Assume the Patient Model already exists. Retrieve all patient records and send them to the Template.",
      code: "# patients/views.py\nfrom django.shortcuts import render\nfrom .models import Patient\n\n\ndef patient_list(request):\n    patients = Patient.objects.all()\n\n    return render(\n        request,\n        \"patients/patient_list.html\",\n        {\"patients\": patients}\n    )",
      language: "python"
    },
    {
      kicker: "Step 2",
      title: "Create the Patient Template",
      body: "Create patient_list.html inside the patients application's template folder.",
      code: "<!-- patients/templates/patients/patient_list.html -->\n{% extends \"patients/base.html\" %}\n\n{% block title %}Patients{% endblock %}\n\n{% block content %}\n<h1>Patient List</h1>\n\n<table border=\"1\">\n    <tr>\n        <th>ID</th>\n        <th>Name</th>\n        <th>Age</th>\n    </tr>\n\n    {% for patient in patients %}\n    <tr>\n        <td>{{ patient.id }}</td>\n        <td>{{ patient.name }}</td>\n        <td>{{ patient.age }}</td>\n    </tr>\n    {% empty %}\n    <tr>\n        <td colspan=\"3\">No patients found.</td>\n    </tr>\n    {% endfor %}\n</table>\n{% endblock %}",
      language: "html",
      note: "This example assumes Patient has id, name, and age fields and that patients/base.html exists."
    },
    {
      kicker: "Step 3",
      title: "Connect the Patient URL",
      body: "Connect the View to a URL so users can open the patient list page.",
      code: "# patients/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.patient_list, name=\"patient_list\"),\n]\n\n# config/urls.py\npath(\"patients/\", include(\"patients.urls\")),",
      language: "python",
      note: "Import include in config/urls.py and add the app URL pattern to the existing urlpatterns list."
    },
    {
      kicker: "Step 4",
      title: "Test the Patient Page",
      body: "Start the development server and open the patient list URL in your browser.",
      code: "python manage.py runserver",
      language: "bash",
      output: "http://127.0.0.1:8000/patients/",
      note: "The page displays database records if patients exist. Otherwise, it displays the empty message."
    },
    {
      kicker: "Common Mistakes",
      title: "Mistakes to Avoid",
      body: "Beginners often make small mistakes when creating Django Templates.",
      bullets: [
        "Writing the wrong template file path.",
        "Forgetting to register the application in INSTALLED_APPS.",
        "Using {{ variable } when the correct syntax is {{ variable }}.",
        "Using a context key that does not match the template variable.",
        "Forgetting {% endif %} or {% endfor %}.",
        "Using extends without a correct parent template path.",
        "Forgetting {% load static %} before using static.",
        "Using a URL name that does not exist.",
        "Putting Python code directly inside a template."
      ]
    },
    {
      kicker: "Good Practices",
      title: "Write Better Templates",
      body: "Templates should focus on presentation, not complicated application logic.",
      bullets: [
        "Keep business logic inside Python Views or other application services.",
        "Keep HTML inside template files.",
        "Use template inheritance for shared layouts.",
        "Use meaningful template folder names.",
        "Use url tags instead of hardcoded internal links.",
        "Use static files for CSS, JavaScript, and images.",
        "Never mark untrusted user content as safe."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Django Templates help us create dynamic HTML pages and keep website design separate from Python logic.",
      bullets: [
        "Templates are usually HTML files.",
        "Views send data using context dictionaries.",
        "Variables display dynamic information.",
        "Tags control conditions and loops.",
        "Filters format displayed values.",
        "Inheritance allows templates to reuse layouts.",
        "Static files provide CSS, JavaScript, and images.",
        "Automatic escaping helps protect displayed user input."
      ]
    }
  ],

  example: {
    explanation: "Create a simple Django page that displays a list of students. The View sends a Python list to the Template, and the Template displays every student using a for loop.",
    code: "# pages/views.py\nfrom django.shortcuts import render\n\n\ndef students(request):\n    student_names = [\"Ahmad\", \"Sara\", \"Mina\"]\n\n    return render(\n        request,\n        \"pages/students.html\",\n        {\"students\": student_names}\n    )\n\n\n# pages/templates/pages/students.html\n<h1>Student List</h1>\n\n<ul>\n    {% for student in students %}\n        <li>{{ forloop.counter }}. {{ student }}</li>\n    {% empty %}\n        <li>No students found.</li>\n    {% endfor %}\n</ul>",
    language: "python",
    output: "Student List\n1. Ahmad\n2. Sara\n3. Mina"
  },

  commonMistakes: [
    "Thinking that a Template is a Python file. Django Templates are usually HTML files.",
    "Creating a template but using the wrong path in render().",
    "Forgetting to register the application in INSTALLED_APPS.",
    "Sending a dictionary key named students but trying to display {{ student }} outside a loop.",
    "Using Python syntax instead of Django Template Language.",
    "Forgetting to close if and for blocks.",
    "Forgetting that template inheritance requires the correct parent path.",
    "Using {% url %} with a URL name that does not exist.",
    "Using static files without loading the static tag library.",
    "Writing complex business logic inside HTML templates.",
    "Using the safe filter with untrusted user input.",
    "Assuming a template automatically retrieves database records without a View."
  ],

  exercise: {
    question: "Create a Django Template for a school website. Your View must send a school name, city, and a list of three students. The Template should display the school name as an h1, show the city in a paragraph, and display all students in an HTML unordered list. If there are no students, display 'No students found'.",
    hint: "Create a dictionary in your View with school_name, city, and students. Use render() to send it to school.html. In the Template, use {{ school_name }}, {{ city }}, and a for loop with an empty section."
  },

  solution: {
    explanation: "The View prepares the school information and sends it to the Template through a context dictionary. The Template displays the school name, city, and student list.",
    code: "# pages/views.py\nfrom django.shortcuts import render\n\n\ndef school(request):\n    context = {\n        \"school_name\": \"Future School\",\n        \"city\": \"Kabul\",\n        \"students\": [\"Ahmad\", \"Sara\", \"Mina\"]\n    }\n\n    return render(request, \"pages/school.html\", context)\n\n\n# pages/templates/pages/school.html\n<h1>{{ school_name }}</h1>\n<p>City: {{ city }}</p>\n\n<h2>Students</h2>\n<ul>\n    {% for student in students %}\n        <li>{{ student }}</li>\n    {% empty %}\n        <li>No students found</li>\n    {% endfor %}\n</ul>",
    output: "Future School\nCity: Kabul\nStudents\n- Ahmad\n- Sara\n- Mina"
  },

  quiz: [
    {
      question: "What is a Django Template?",
      options: [
        "A database table",
        "An HTML file that can display dynamic data",
        "A Python package installer",
        "A URL configuration file"
      ],
      answer: 1,
      explanation: "Django Templates are commonly HTML files that display dynamic data using Django Template Language."
    },
    {
      question: "Which function is commonly used to render a Template from a View?",
      options: [
        "print()",
        "render()",
        "input()",
        "connect()"
      ],
      answer: 1,
      explanation: "render() loads a template, supplies context data if provided, and returns an HTTP response."
    },
    {
      question: "How do we display a variable in a Django Template?",
      options: [
        "{% name %}",
        "{{ name }}",
        "<name>",
        "(name)"
      ],
      answer: 1,
      explanation: "Django Template variables use double curly braces."
    },
    {
      question: "How does a View normally send data to a Template?",
      options: [
        "Using a context dictionary",
        "Using CSS",
        "Using a database password",
        "Using print()"
      ],
      answer: 0,
      explanation: "The View sends values through a context dictionary."
    },
    {
      question: "Which syntax is used for Django template tags?",
      options: [
        "{{ }}",
        "{% %}",
        "[[ ]]",
        "(% %)"
      ],
      answer: 1,
      explanation: "Template tags use {% and %}."
    },
    {
      question: "Which tag is used for conditions?",
      options: [
        "for",
        "if",
        "include",
        "load"
      ],
      answer: 1,
      explanation: "The if tag checks a condition and can display different content."
    },
    {
      question: "Which tag is used to repeat HTML for every item in a list?",
      options: [
        "if",
        "extends",
        "for",
        "block"
      ],
      answer: 2,
      explanation: "The for tag loops through an iterable value."
    },
    {
      question: "What does the empty tag do inside a for loop?",
      options: [
        "Deletes the list",
        "Displays content when the iterable has no items",
        "Creates a database",
        "Stops the server"
      ],
      answer: 1,
      explanation: "The empty section is displayed when the loop has no items."
    },
    {
      question: "What does the upper filter do?",
      options: [
        "Converts text to uppercase",
        "Deletes text",
        "Converts text to lowercase",
        "Counts database records"
      ],
      answer: 0,
      explanation: "The upper filter displays text using uppercase letters."
    },
    {
      question: "Which tag is used for template inheritance?",
      options: [
        "include",
        "extends",
        "for",
        "csrf_token"
      ],
      answer: 1,
      explanation: "The extends tag allows a child template to inherit a parent template."
    },
    {
      question: "What is the purpose of a block?",
      options: [
        "To define a section that a child template can override",
        "To create a database table",
        "To start a server",
        "To import Python modules"
      ],
      answer: 0,
      explanation: "Blocks define replaceable sections in a parent template."
    },
    {
      question: "What does the include tag do?",
      options: [
        "Deletes a template",
        "Inserts another template into the current template",
        "Creates a model",
        "Changes the database"
      ],
      answer: 1,
      explanation: "include allows a template to reuse another template fragment."
    },
    {
      question: "What is the purpose of the url template tag?",
      options: [
        "To generate a URL using a URL pattern name",
        "To create CSS",
        "To connect to MySQL",
        "To display a Python error"
      ],
      answer: 0,
      explanation: "The url tag generates a URL from a named URL pattern."
    },
    {
      question: "What are static files?",
      options: [
        "Only database records",
        "CSS, JavaScript, and image files",
        "Only Python Views",
        "Only URL patterns"
      ],
      answer: 1,
      explanation: "Static files include resources such as CSS, JavaScript, and images."
    },
    {
      question: "Why does Django automatically escape many template variables?",
      options: [
        "To make the page slower",
        "To help protect against cross-site scripting",
        "To delete HTML",
        "To create database records"
      ],
      answer: 1,
      explanation: "Automatic escaping helps prevent untrusted text from being interpreted as executable HTML or JavaScript."
    }
  ],

  takeaways: [
    "A Django Template is usually an HTML file used to display information.",
    "Views send information to Templates using context dictionaries.",
    "Variables use double curly braces.",
    "Template tags use curly braces with percent signs.",
    "The if tag handles conditions and the for tag repeats content.",
    "Filters format values for display.",
    "Template inheritance avoids repeating common HTML.",
    "The url tag generates links using named URL patterns.",
    "Static files include CSS, JavaScript, and images.",
    "Django automatic escaping helps protect user-provided content."
  ],

  teacherNotes: "Teaching plan: Begin by explaining the difference between a View and a Template. A View handles the request and prepares information; a Template displays that information. First create a simple HTML page and return it using render(). Then send a name and age from the View using a context dictionary. Make sure students understand that dictionary keys become template variables. Next teach if and for using simple student lists before introducing database QuerySets. After that, demonstrate template inheritance with base.html and home.html. Explain extends, block, and include using a common website header and footer. Finish with static files and a practical patient list page. For the practical exercise, ensure the app is registered in INSTALLED_APPS and the URL configuration is connected. Keep the first session focused on HTML, variables, conditions, loops, and render(). Teach inheritance and static files after students understand the basics. Do not teach students to put database queries or complicated business logic inside templates. Explain that Django Templates are server-rendered HTML and are different from React or other frontend frameworks.",

  teachingTime: "90-110 minutes"
};
