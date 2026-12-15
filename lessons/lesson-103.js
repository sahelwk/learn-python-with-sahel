window.lessonData = window.lessonData || {};
window.lessonData[103] = {
  id: 103,
  title: "Django Introduction",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "Django is a Python web framework used to build websites and web applications. In this lesson, students learn what Django is, why developers use it, how a Django project is organized, and how to create and run their first Django application.",
  definition: "Django is a high-level Python web framework that provides tools and built-in features for developing secure, maintainable, and database-driven web applications.",
  whyItMatters: "Django helps developers build web applications without writing every feature from scratch. It provides URL routing, views, templates, database tools, authentication, an administration panel, and security protections. Students can use these tools to build practical systems such as school management, clinic management, and online registration applications.",
  objectives: [
    "Explain what Django is and why developers use it.",
    "Understand the difference between a web framework and a programming language.",
    "Identify the main features of Django.",
    "Understand the difference between a Django project and an app.",
    "Create a virtual environment and install Django.",
    "Create a Django project and a Django app.",
    "Understand the purpose of manage.py, settings.py, and urls.py.",
    "Create a simple Django view that returns an HTTP response.",
    "Run the Django development server and open the website in a browser."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "Welcome to Django",
      body: "Until now, we have learned Python, databases, frontend and backend, HTTP, requests, and responses. Now we will use these concepts to build real web applications with Django.",
      bullets: [
        "Django is built with Python.",
        "It is used for web development.",
        "It helps developers build websites and web applications.",
        "We will start with a small website and gradually build larger projects."
      ]
    },
    {
      kicker: "Definition",
      title: "What is Django?",
      body: "Django is a web framework written in Python. A framework provides ready-made tools and a structure that helps developers build applications more easily.",
      bullets: [
        "Django is a Python web framework.",
        "It helps build the backend of web applications.",
        "It can also generate HTML pages using templates.",
        "It provides tools for working with databases.",
        "It includes many features that developers would otherwise need to build themselves."
      ]
    },
    {
      kicker: "Important concept",
      title: "Is Django a Programming Language?",
      body: "No. Python is the programming language, while Django is a framework built with Python. We write Python code to build applications using Django.",
      bullets: [
        "Python: programming language.",
        "Django: web framework.",
        "HTML: describes webpage structure.",
        "CSS: styles webpages.",
        "JavaScript: adds browser-side interaction."
      ],
      code: "print(\"Hello from Python!\")",
      language: "python",
      output: "Hello from Python!"
    },
    {
      kicker: "Comparison",
      title: "Python vs Django",
      body: "Python is a general-purpose programming language. Django is a specialized toolkit for building web applications with Python.",
      bullets: [
        "Python can be used for automation, data analysis, AI, and web development.",
        "Django focuses on building web applications.",
        "Django code is written mainly in Python.",
        "Django does not replace Python; it uses Python."
      ]
    },
    {
      kicker: "Framework concept",
      title: "What is a Framework?",
      body: "A framework provides an organized structure and ready-made tools for developing software. Think of building a house: instead of preparing every material from the beginning, you use a prepared structure and add what you need.",
      bullets: [
        "Provides an organized project structure.",
        "Provides reusable features.",
        "Reduces repeated work.",
        "Encourages consistent development.",
        "Helps developers maintain larger applications."
      ]
    },
    {
      kicker: "Why Django?",
      title: "Why do Developers Use Django?",
      body: "Developers use Django because it provides many common web-development features in one framework.",
      bullets: [
        "Fast development.",
        "Built-in database support.",
        "User authentication.",
        "Admin panel.",
        "URL routing.",
        "HTML templates.",
        "Security features."
      ]
    },
    {
      kicker: "Features",
      title: "Important Django Features",
      body: "Django includes many features that help developers build complete web applications.",
      bullets: [
        "ORM: work with databases using Python objects.",
        "Authentication: manage users and login.",
        "Admin: manage application data through an admin interface.",
        "Templates: generate dynamic HTML pages.",
        "URL routing: connect URLs to application views.",
        "Security protections: help protect common web application risks."
      ]
    },
    {
      kicker: "Real-world examples",
      title: "What Can We Build with Django?",
      body: "Django can be used to build many different types of web applications.",
      bullets: [
        "School management system.",
        "Clinic management system.",
        "Online recruitment system.",
        "Library management system.",
        "Inventory management system.",
        "E-commerce website.",
        "REST API backend."
      ]
    },
    {
      kicker: "Architecture",
      title: "How Does Django Work?",
      body: "A browser sends an HTTP request. Django receives it, finds the matching URL, calls a view, and returns an HTTP response.",
      bullets: [
        "Browser sends a request.",
        "Django receives the request.",
        "URL configuration finds the matching route.",
        "A view processes the request.",
        "The view may communicate with a database.",
        "Django sends a response to the browser."
      ]
    },
    {
      kicker: "Request and response",
      title: "Django and HTTP",
      body: "Django works with the HTTP request-response cycle we studied in the previous lessons.",
      code: "Browser  --->  HTTP Request  --->  Django\nBrowser  <---  HTTP Response <---  Django",
      language: "text",
      output: "The browser sends a request. Django processes it and returns a response."
    },
    {
      kicker: "Architecture",
      title: "What is MVT in Django?",
      body: "Django commonly describes its architecture as Model-View-Template (MVT). These parts help organize application responsibilities.",
      bullets: [
        "Model: describes data and database operations.",
        "View: handles requests and decides what response to return.",
        "Template: controls how HTML content is presented.",
        "URL configuration connects a URL to a view."
      ]
    },
    {
      kicker: "MVT",
      title: "Understand Model",
      body: "A Model describes the structure of data that an application works with. Django uses models to communicate with supported databases through its ORM.",
      bullets: [
        "A Student model can describe student information.",
        "Fields can include name, age, and email.",
        "Django can create database tables through migrations.",
        "Models help organize database operations."
      ],
      code: "from django.db import models\n\nclass Student(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()",
      language: "python",
      output: "This code defines a Django model. Database migrations are needed to create or update its table."
    },
    {
      kicker: "MVT",
      title: "Understand View",
      body: "A View receives an HTTP request, performs the required work, and returns an HTTP response. A view can return text, JSON, or an HTML page.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Welcome to Django!\")",
      language: "python",
      output: "Welcome to Django!"
    },
    {
      kicker: "MVT",
      title: "Understand Template",
      body: "A Template is usually an HTML file that can display dynamic information. Django can send data from a view to a template.",
      code: "<h1>Welcome {{ name }}</h1>",
      language: "html",
      output: "If the view sends name = Ahmad, the rendered page displays: Welcome Ahmad."
    },
    {
      kicker: "Project structure",
      title: "What is a Django Project?",
      body: "A Django project is the complete website or web application configuration. It contains the main settings and URL configuration and can contain multiple apps.",
      bullets: [
        "A project represents the complete application.",
        "It contains settings and main URL configuration.",
        "It can contain one or more apps.",
        "Example: a complete clinic management system."
      ]
    },
    {
      kicker: "Project structure",
      title: "What is a Django App?",
      body: "A Django app is a module responsible for a particular feature or area of a project.",
      bullets: [
        "A patients app manages patients.",
        "An appointments app manages appointments.",
        "A doctors app manages doctors.",
        "A billing app manages bills.",
        "Several apps can work together inside one project."
      ]
    },
    {
      kicker: "Important comparison",
      title: "Project vs App",
      body: "A project is the complete website, while an app handles a specific feature inside that website.",
      bullets: [
        "Project: clinic management system.",
        "App 1: patients.",
        "App 2: doctors.",
        "App 3: appointments.",
        "App 4: billing.",
        "All these apps work together inside the clinic project."
      ]
    },
    {
      kicker: "Installation",
      title: "What do We Need Before Django?",
      body: "Before installing Django, we need Python and a terminal. A code editor such as Visual Studio Code is useful for writing and managing project files.",
      bullets: [
        "Python installed on the computer.",
        "A terminal such as PowerShell or Command Prompt.",
        "Visual Studio Code or another code editor.",
        "Internet access for installing Django.",
        "A virtual environment for project packages."
      ]
    },
    {
      kicker: "Virtual environment",
      title: "Why Create a Virtual Environment?",
      body: "A virtual environment keeps the packages for one Python project separate from packages used by other projects.",
      bullets: [
        "Keeps project dependencies organized.",
        "Prevents many package-version conflicts.",
        "Makes projects easier to reproduce.",
        "Each project can have its own installed Django version."
      ],
      code: "python -m venv .venv",
      language: "bash",
      output: "A virtual environment named .venv is created in the current project folder."
    },
    {
      kicker: "Windows setup",
      title: "Activate the Virtual Environment",
      body: "On Windows PowerShell, activate the virtual environment with the first command. In Command Prompt, use the second command.",
      code: "# PowerShell\n.venv\\Scripts\\Activate.ps1\n\n# Command Prompt\n.venv\\Scripts\\activate.bat",
      language: "bash",
      output: "The terminal prompt normally shows (.venv) when the environment is active.",
      note: "If PowerShell blocks script execution, use Command Prompt or follow your computer's approved PowerShell execution policy."
    },
    {
      kicker: "Installation",
      title: "Install Django",
      body: "After activating the virtual environment, install Django using Python's package installer.",
      code: "python -m pip install django",
      language: "bash",
      output: "Django and its required dependencies are installed in the active virtual environment."
    },
    {
      kicker: "Verify installation",
      title: "Check the Django Version",
      body: "After installation, check whether Django is available in the active Python environment.",
      code: "python -m django --version",
      language: "bash",
      output: "The terminal displays the installed Django version.",
      note: "The version shown depends on the version available when you install Django."
    },
    {
      kicker: "First project",
      title: "Create a Project Folder",
      body: "First, create a folder for the project and open that folder in Visual Studio Code. Run the following commands in the terminal.",
      code: "mkdir django_learning\ncd django_learning\ncode .",
      language: "bash",
      output: "A folder named django_learning is created and opened in VS Code.",
      note: "If the code command is not available, open VS Code manually and select File > Open Folder."
    },
    {
      kicker: "First project",
      title: "Create a Django Project",
      body: "The django-admin command creates the main project structure. The name config is used here for the folder containing project configuration.",
      code: "django-admin startproject config .",
      language: "bash",
      output: "Django creates manage.py and a config folder in the current directory.",
      note: "The final dot means create the project in the current directory rather than creating another outer folder."
    },
    {
      kicker: "Project files",
      title: "Understand manage.py",
      body: "manage.py is a command-line utility used to manage the Django project. We use it for common development tasks.",
      bullets: [
        "Run the development server.",
        "Create database migrations.",
        "Apply migrations.",
        "Create an administrator account.",
        "Open the Django shell.",
        "Run other Django management commands."
      ],
      code: "python manage.py",
      language: "bash",
      output: "Django displays available management commands and usage information."
    },
    {
      kicker: "Project files",
      title: "Understand settings.py",
      body: "settings.py contains the main configuration for the Django project.",
      bullets: [
        "Installed applications.",
        "Database configuration.",
        "Middleware configuration.",
        "Templates configuration.",
        "Language and time zone.",
        "Static files settings.",
        "Security-related settings."
      ]
    },
    {
      kicker: "Project files",
      title: "Understand urls.py",
      body: "urls.py defines URL patterns and connects incoming URLs to views.",
      bullets: [
        "Defines which URL paths the project accepts.",
        "Connects URL patterns to views.",
        "Can include URL configurations from separate apps.",
        "Helps organize website navigation."
      ]
    },
    {
      kicker: "Project files",
      title: "Other Important Files",
      body: "Django creates other files to support the project.",
      bullets: [
        "asgi.py: ASGI application entry point.",
        "wsgi.py: WSGI application entry point.",
        "__init__.py: marks a directory as a Python package.",
        "migrations/: stores database migration files inside an app.",
        "apps.py: contains app configuration."
      ]
    },
    {
      kicker: "Project structure",
      title: "See the Project Structure",
      body: "After creating the project, your folder should look similar to this.",
      code: "django_learning/\n|\n|-- manage.py\n|\n|-- config/\n    |-- __init__.py\n    |-- settings.py\n    |-- urls.py\n    |-- asgi.py\n    |-- wsgi.py",
      language: "text",
      output: "manage.py is in the outer project folder. The config folder contains the main project configuration."
    },
    {
      kicker: "Create an app",
      title: "Create the First Django App",
      body: "A project can contain multiple apps. We will create an app named pages to manage simple website pages.",
      code: "python manage.py startapp pages",
      language: "bash",
      output: "Django creates a pages folder containing files such as models.py, views.py, apps.py, and tests.py."
    },
    {
      kicker: "App files",
      title: "Understand the App Structure",
      body: "Django creates several files inside each app. Each file has a particular responsibility.",
      code: "pages/\n|\n|-- __init__.py\n|-- admin.py\n|-- apps.py\n|-- migrations/\n|-- models.py\n|-- tests.py\n|-- views.py",
      language: "text",
      output: "views.py handles views, models.py defines data models, admin.py configures the admin interface, and migrations stores migration files."
    },
    {
      kicker: "Register app",
      title: "Add the App to settings.py",
      body: "Django needs to know that the pages app is part of the project. Open config/settings.py and add pages to INSTALLED_APPS.",
      code: "INSTALLED_APPS = [\n    \"django.contrib.admin\",\n    \"django.contrib.auth\",\n    \"django.contrib.contenttypes\",\n    \"django.contrib.sessions\",\n    \"django.contrib.messages\",\n    \"django.contrib.staticfiles\",\n    \"pages\",\n]",
      language: "python",
      output: "Django now recognizes pages as an installed application.",
      note: "Keep the existing default applications. Add pages to the list rather than replacing the entire list blindly."
    },
    {
      kicker: "First view",
      title: "Create the First View",
      body: "Open pages/views.py. Create a function named home. It receives the request and returns an HttpResponse.",
      code: "from django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Hello! My first Django website.\")",
      language: "python",
      output: "Hello! My first Django website.",
      note: "The request parameter is provided by Django when the view is called."
    },
    {
      kicker: "App URLs",
      title: "Create pages/urls.py",
      body: "Create a new file named urls.py inside the pages folder. Connect the empty URL path to the home view.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
      language: "python",
      output: "The pages app now has a URL pattern for its home page."
    },
    {
      kicker: "Project URLs",
      title: "Connect App URLs to Project URLs",
      body: "Open config/urls.py. Use include() to connect the URL patterns of the pages app to the main project.",
      code: "from django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"pages.urls\")),\n]",
      language: "python",
      output: "The main project now sends the root URL to pages.urls.",
      note: "Replace or update the default urlpatterns carefully. Keep the admin route."
    },
    {
      kicker: "First website",
      title: "Run the Django Server",
      body: "Run the development server from the folder containing manage.py.",
      code: "python manage.py runserver",
      language: "bash",
      output: "Starting development server at http://127.0.0.1:8000/",
      note: "Keep the terminal open while testing. Press Ctrl+C to stop the development server."
    },
    {
      kicker: "Browser",
      title: "Open the Website",
      body: "Open Chrome or another browser and visit the local address shown by Django.",
      code: "http://127.0.0.1:8000/",
      language: "text",
      output: "Hello! My first Django website.",
      note: "127.0.0.1 is the local computer. Port 8000 is commonly used by Django's development server."
    },
    {
      kicker: "Understand the result",
      title: "What Happened Behind the Scenes?",
      body: "When you opened the local website, several parts of Django worked together.",
      bullets: [
        "Chrome sent an HTTP request.",
        "Django received the request.",
        "The project URL configuration included pages.urls.",
        "The pages URL configuration selected the home view.",
        "The home function returned HttpResponse.",
        "Django sent the response to Chrome.",
        "Chrome displayed the text."
      ]
    },
    {
      kicker: "Development server",
      title: "What is runserver?",
      body: "runserver starts Django's built-in development server so developers can test their applications locally.",
      bullets: [
        "Used during development and learning.",
        "Usually available at 127.0.0.1:8000.",
        "Automatically reloads code after many changes.",
        "It is not intended for production hosting.",
        "A production website needs an appropriate production deployment setup."
      ]
    },
    {
      kicker: "Common issue",
      title: "What if Port 8000 is Already in Use?",
      body: "Another application may already be using port 8000. You can run Django on another available port.",
      code: "python manage.py runserver 8001",
      language: "bash",
      output: "Open http://127.0.0.1:8001/ in your browser.",
      note: "Use the same port in the browser that you selected in the runserver command."
    },
    {
      kicker: "Django commands",
      title: "Important Commands to Remember",
      body: "These commands will be used regularly while developing Django projects.",
      code: "python -m pip install django\npython -m django --version\ndjango-admin startproject config .\npython manage.py startapp pages\npython manage.py check\npython manage.py runserver",
      language: "bash",
      output: "These commands install Django, check its version, create a project, create an app, check the project, and run the development server."
    },
    {
      kicker: "Next steps",
      title: "What Will We Learn Next?",
      body: "Now that we understand Django and have created our first project, we can study each part in more detail.",
      bullets: [
        "Django project setup and configuration.",
        "Apps and project organization.",
        "URL routing.",
        "Views and HTTP responses.",
        "Templates and HTML pages.",
        "Models and database operations.",
        "Forms and CRUD operations.",
        "Authentication and permissions."
      ]
    },
    {
      kicker: "Summary",
      title: "Lesson Summary",
      body: "Django is a Python framework that helps developers build web applications using an organized structure and ready-made features.",
      bullets: [
        "Python is the language; Django is the framework.",
        "A project is the complete application.",
        "An app handles a particular feature.",
        "settings.py stores project configuration.",
        "urls.py connects URL paths to views.",
        "views.py contains view functions or classes.",
        "HttpResponse returns an HTTP response.",
        "runserver starts the local development server."
      ]
    }
  ],
  example: {
    explanation: "This is the first complete Django website example. Create the project, create the pages app, register the app, define a view, connect its URL, and run the development server. Follow the commands in order.",
    code: "# 1. Create and enter the project folder\nmkdir django_learning\ncd django_learning\n\n# 2. Create and activate a virtual environment\npython -m venv .venv\n.venv\\Scripts\\activate\n\n# 3. Install Django\npython -m pip install django\n\n# 4. Create the Django project\ndjango-admin startproject config .\n\n# 5. Create the app\npython manage.py startapp pages\n\n# 6. Add \"pages\" to INSTALLED_APPS in config/settings.py\n\n# 7. Put this code in pages/views.py:\n# from django.http import HttpResponse\n# def home(request):\n#     return HttpResponse(\"Hello! My first Django website.\")\n\n# 8. Create pages/urls.py and add:\n# from django.urls import path\n# from . import views\n# urlpatterns = [path(\"\", views.home, name=\"home\")]\n\n# 9. In config/urls.py, import include and add:\n# path(\"\", include(\"pages.urls\")),\n\n# 10. Run the server\npython manage.py runserver",
    language: "python",
    output: "Open http://127.0.0.1:8000/ in your browser.\n\nHello! My first Django website.",
    note: "The Python code and terminal commands belong in their indicated files or terminal. Do not paste all commands and comments into one Python file."
  },
  commonMistakes: [
    "Thinking Django is a programming language instead of a Python web framework.",
    "Thinking Python and Django are the same thing.",
    "Confusing a Django project with a Django app.",
    "Installing Django globally instead of inside the active virtual environment.",
    "Forgetting to activate the virtual environment before installing packages or running the project.",
    "Running manage.py commands from a folder that does not contain manage.py.",
    "Forgetting to add a new app to INSTALLED_APPS when the app needs Django registration.",
    "Writing a view without importing HttpResponse.",
    "Forgetting to create the app's urls.py file.",
    "Forgetting to include the app URL configuration in the main project urls.py.",
    "Replacing the complete INSTALLED_APPS list and accidentally removing Django's default applications.",
    "Opening the wrong port in the browser.",
    "Closing the terminal while the development server is running.",
    "Using Django's development server as a production server.",
    "Thinking that creating a model automatically creates its database table without migrations."
  ],
  exercise: {
    question: "Create a Django project named school_project and an app named school. Register the school app in settings.py. Create a view named home that returns the message 'Welcome to School Management System'. Create school/urls.py, connect it to the main project urls.py, run the development server, and open the website in your browser. Then create another view named about that returns 'About Our School' and connect it to the /about/ URL.",
    hint: "Use django-admin startproject school_config ., python manage.py startapp school, HttpResponse, path(), and include(). Remember that the project folder containing manage.py is where you should run management commands."
  },
  solution: {
    explanation: "Create the project and app, register the app, define two views, connect the app URL patterns to the project, and run the server. The root URL displays the home message, while /about/ displays the about message.",
    code: "# school/views.py\nfrom django.http import HttpResponse\n\n\ndef home(request):\n    return HttpResponse(\"Welcome to School Management System\")\n\n\ndef about(request):\n    return HttpResponse(\"About Our School\")\n\n\n# school/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n    path(\"about/\", views.about, name=\"about\"),\n]\n\n\n# school_config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"school.urls\")),\n]",
    output: "http://127.0.0.1:8000/\nWelcome to School Management System\n\nhttp://127.0.0.1:8000/about/\nAbout Our School",
    note: "Also add \"school\" to INSTALLED_APPS in school_config/settings.py. The code sections belong in their separate files, not all in one file."
  },
  quiz: [
    {
      question: "What is Django?",
      options: [
        "A Python web framework",
        "A programming language",
        "A database",
        "A web browser"
      ],
      answer: 0,
      explanation: "Django is a web framework written in Python."
    },
    {
      question: "Which programming language is mainly used with Django?",
      options: [
        "Python",
        "C",
        "Java",
        "PHP"
      ],
      answer: 0,
      explanation: "Django is built with Python, and developers write Django application logic using Python."
    },
    {
      question: "What is the main purpose of a framework?",
      options: [
        "Provide structure and reusable tools for development",
        "Replace the computer",
        "Only create images",
        "Only store passwords"
      ],
      answer: 0,
      explanation: "A framework provides structure and ready-made features that make software development easier."
    },
    {
      question: "Which statement about Python and Django is correct?",
      options: [
        "Python is a language and Django is a framework",
        "Both are programming languages",
        "Django replaces Python",
        "Python is a database"
      ],
      answer: 0,
      explanation: "Python is the programming language; Django is a framework built with Python."
    },
    {
      question: "What is a Django project?",
      options: [
        "The complete website or application configuration",
        "Only one HTML page",
        "Only one database table",
        "A CSS file"
      ],
      answer: 0,
      explanation: "A Django project contains the overall configuration and can include multiple apps."
    },
    {
      question: "What is a Django app?",
      options: [
        "A module that handles a particular feature",
        "The entire Python language",
        "A web browser",
        "A database server"
      ],
      answer: 0,
      explanation: "An app is a component of a Django project that handles a particular area of functionality."
    },
    {
      question: "Which file is commonly used to configure a Django project?",
      options: [
        "settings.py",
        "index.jpg",
        "style.css",
        "manage.html"
      ],
      answer: 0,
      explanation: "settings.py contains project configuration such as installed apps and database settings."
    },
    {
      question: "What is the purpose of urls.py?",
      options: [
        "Connect URL paths to views",
        "Store images",
        "Install Python",
        "Create CSS animations"
      ],
      answer: 0,
      explanation: "URL configuration connects incoming URL paths to the appropriate views."
    },
    {
      question: "Which file is commonly used to define Django view functions?",
      options: [
        "views.py",
        "settings.py",
        "requirements.txt",
        "style.css"
      ],
      answer: 0,
      explanation: "Views are commonly defined in an app's views.py file."
    },
    {
      question: "Which command installs Django?",
      options: [
        "python -m pip install django",
        "python install html",
        "django create python",
        "pip run browser"
      ],
      answer: 0,
      explanation: "This command installs Django into the active Python environment."
    },
    {
      question: "Which command creates a Django app named pages?",
      options: [
        "python manage.py startapp pages",
        "python manage.py runserver pages",
        "pip install pages",
        "django-admin delete pages"
      ],
      answer: 0,
      explanation: "startapp creates a new Django application."
    },
    {
      question: "What is the purpose of manage.py?",
      options: [
        "Run Django management commands",
        "Style HTML pages",
        "Store database records",
        "Open Chrome"
      ],
      answer: 0,
      explanation: "manage.py is used to run project management commands."
    },
    {
      question: "Which Django class can return a simple HTTP text response?",
      options: [
        "HttpResponse",
        "Student",
        "Model",
        "URL"
      ],
      answer: 0,
      explanation: "HttpResponse creates an HTTP response that can contain text or other content."
    },
    {
      question: "Which command starts Django's development server?",
      options: [
        "python manage.py runserver",
        "python manage.py startapp",
        "python -m pip install",
        "django-admin stop"
      ],
      answer: 0,
      explanation: "runserver starts Django's built-in development server."
    },
    {
      question: "What does 127.0.0.1 normally refer to?",
      options: [
        "The local computer",
        "A public search engine",
        "A database table",
        "A Python package"
      ],
      answer: 0,
      explanation: "127.0.0.1 is the loopback address used to access services on the same computer."
    },
    {
      question: "Is Django's built-in development server intended for production hosting?",
      options: [
        "No, it is intended for development and testing",
        "Yes, always",
        "Only for mobile phones",
        "Only for databases"
      ],
      answer: 0,
      explanation: "Production deployments require an appropriate production server and deployment configuration."
    }
  ],
  takeaways: [
    "Django is a high-level Python web framework.",
    "Python is the programming language; Django is the framework.",
    "A project is the complete application configuration.",
    "An app handles a particular feature inside a project.",
    "settings.py contains project settings.",
    "urls.py connects URL paths to views.",
    "views.py contains request-handling logic.",
    "HttpResponse returns an HTTP response.",
    "manage.py runs Django management commands.",
    "runserver starts the local development server.",
    "Django can build systems such as school, clinic, and library management applications."
  ],
  teacherNotes: "Suggested teaching time: 90–120 minutes. Begin by reviewing Python, HTTP, client-server communication, requests, and responses. Explain Django as a Python web framework, not a programming language. Use a clinic management system as the main real-world example: the complete clinic system is the project, while patients, doctors, appointments, and billing are separate apps. Explain MVT at a beginner level and clarify that Django's View is not exactly the same thing as a traditional MVC Controller, even though their responsibilities are related. Then demonstrate setup in VS Code on Windows. Create a virtual environment, activate it, install Django, create the project using django-admin startproject config ., create the pages app, register it in INSTALLED_APPS, define the home view, create pages/urls.py, include the app URLs in config/urls.py, and run the server. Ask students to identify which file handles each step. Make students type the commands and code themselves rather than only watching. If port 8000 is busy, use 8001. Keep the server terminal open. Explain that the built-in server is for learning and development, not production. Finish by asking students to create a second URL and view independently.",
  teachingTime: "90-120 minutes"
};