window.lessonData = window.lessonData || {};
window.lessonData[99] = {
  id: 99,
  title: "Frontend and Backend",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "In this lesson, students learn how a web application is divided into frontend and backend. They will understand what users see in a browser, what happens on the server, how the two sides communicate, and how Python and Django are used to build the backend.",
  definition: "Frontend is the part of a web application that users see and interact with in their browser. Backend is the server-side part that handles application logic, processes requests, works with databases, and sends responses to the frontend.",
  whyItMatters: "Understanding frontend and backend helps students understand how complete web applications work. It also helps them see where HTML, CSS, JavaScript, Python, Django, and databases fit into a real project.",
  objectives: [
    "Explain the meaning of frontend and backend.",
    "Identify common frontend and backend technologies.",
    "Understand the roles of the browser, server, and database.",
    "Describe how a browser request reaches a backend and receives a response.",
    "Understand how Django connects URLs, views, models, and templates."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What is web development?",
      body: "Web development is the process of building websites and web applications that people use through a web browser.",
      bullets: [
        "A website may display information.",
        "A web application allows users to perform tasks.",
        "Examples include online shops, school systems, and clinic systems.",
        "Most web applications have frontend and backend parts."
      ]
    },
    {
      kicker: "Main concept",
      title: "Frontend and Backend",
      body: "A web application commonly has two major sides: the frontend and the backend.",
      bullets: [
        "Frontend: what users see and interact with.",
        "Backend: the server-side logic that processes application operations.",
        "Database: stores application data.",
        "These parts work together to provide a complete application."
      ]
    },
    {
      kicker: "Frontend",
      title: "What is Frontend?",
      body: "Frontend is the user-facing part of a website or web application. It runs mainly in the user's browser.",
      bullets: [
        "Displays text, images, forms, menus, and buttons.",
        "Allows users to enter information.",
        "Shows information received from the backend.",
        "Provides the visual design and user interaction."
      ]
    },
    {
      kicker: "Frontend technologies",
      title: "HTML, CSS, and JavaScript",
      body: "These three technologies are fundamental building blocks of traditional browser-based frontend development.",
      bullets: [
        "HTML: defines the structure and content of a page.",
        "CSS: controls appearance, colors, spacing, and layout.",
        "JavaScript: adds browser-side behavior and interactivity.",
        "They work together in the browser."
      ]
    },
    {
      kicker: "HTML",
      title: "HTML builds the structure",
      body: "HTML describes the elements displayed on a web page.",
      code: "<h1>Student Registration</h1>\n<p>Enter your information.</p>\n<input type=\"text\" placeholder=\"Your name\">\n<button>Submit</button>",
      language: "html",
      output: "A heading, paragraph, text input, and button appear on the page."
    },
    {
      kicker: "CSS",
      title: "CSS controls the design",
      body: "CSS changes how HTML elements look.",
      code: "h1 {\n    color: blue;\n    text-align: center;\n}\n\nbutton {\n    background-color: green;\n    color: white;\n    padding: 10px;\n}",
      language: "css",
      output: "The heading becomes blue and centered. The button receives a green background and white text."
    },
    {
      kicker: "JavaScript",
      title: "JavaScript adds interaction",
      body: "JavaScript can respond to user actions in the browser.",
      code: "const button = document.querySelector(\"button\");\n\nbutton.addEventListener(\"click\", function () {\n    alert(\"Hello, student!\");\n});",
      language: "javascript",
      output: "When the user clicks the button, the browser displays an alert."
    },
    {
      kicker: "Frontend frameworks",
      title: "Popular frontend tools",
      body: "Developers can use libraries and frameworks to build larger and more interactive frontend applications.",
      bullets: [
        "React: a JavaScript library for building user interfaces.",
        "Vue: a JavaScript framework for building interfaces.",
        "Angular: a framework for building web applications.",
        "Bootstrap and Tailwind CSS: tools for styling interfaces.",
        "These tools are optional; HTML, CSS, and JavaScript are the foundations."
      ]
    },
    {
      kicker: "Backend",
      title: "What is Backend?",
      body: "Backend is the server-side part of a web application. It handles operations that should not be performed only in the user's browser.",
      bullets: [
        "Processes incoming requests.",
        "Checks and validates submitted data.",
        "Applies application rules and business logic.",
        "Reads and writes database records.",
        "Returns a response to the frontend."
      ]
    },
    {
      kicker: "Backend technologies",
      title: "Popular backend languages and frameworks",
      body: "Different programming languages and frameworks can be used to build a backend.",
      bullets: [
        "Python: Django, Flask, and FastAPI.",
        "JavaScript or TypeScript: Node.js and related frameworks.",
        "PHP: Laravel.",
        "Java: Spring Boot.",
        "C#: ASP.NET Core."
      ]
    },
    {
      kicker: "Python web development",
      title: "Where does Django fit?",
      body: "Django is a Python web framework commonly used to build the backend of web applications. It can also render HTML templates for the browser.",
      bullets: [
        "Django receives HTTP requests.",
        "URL patterns direct requests to views.",
        "Views process application logic.",
        "Models communicate with the database.",
        "Templates can generate HTML pages."
      ]
    },
    {
      kicker: "Database",
      title: "Where does the database fit?",
      body: "The database stores information that the application needs to keep and retrieve.",
      bullets: [
        "User accounts and profiles.",
        "Students and courses.",
        "Patients and appointments.",
        "Products and orders.",
        "The backend communicates with the database."
      ]
    },
    {
      kicker: "Comparison",
      title: "Frontend, Backend, and Database",
      body: "Each part has a different responsibility, but all parts cooperate.",
      bullets: [
        "Frontend: displays information and collects user input.",
        "Backend: processes requests and applies application rules.",
        "Database: stores and retrieves information.",
        "The backend normally controls access to the database."
      ]
    },
    {
      kicker: "Communication",
      title: "How do frontend and backend communicate?",
      body: "The browser sends an HTTP request to a web server. The server processes the request and sends an HTTP response.",
      bullets: [
        "The user performs an action in the browser.",
        "The browser sends a request.",
        "The backend processes the request.",
        "The backend may communicate with the database.",
        "The server sends a response to the browser."
      ]
    },
    {
      kicker: "HTTP",
      title: "What is an HTTP request?",
      body: "HTTP is a communication protocol commonly used by browsers and web servers.",
      bullets: [
        "GET: commonly used to retrieve information.",
        "POST: commonly used to submit information or create a resource.",
        "PUT or PATCH: commonly used to update information.",
        "DELETE: commonly used to delete a resource.",
        "The server responds with a status code and response data."
      ]
    },
    {
      kicker: "HTTP response",
      title: "What does the server return?",
      body: "After processing a request, the server sends a response. The response may contain HTML, JSON, images, or other data.",
      bullets: [
        "200 OK: request succeeded.",
        "201 Created: a resource was created.",
        "400 Bad Request: the request has a problem.",
        "404 Not Found: the requested resource was not found.",
        "500 Internal Server Error: an unexpected server error occurred."
      ]
    },
    {
      kicker: "Practical example",
      title: "Student registration workflow",
      body: "Imagine a student registration form. The frontend collects information and the backend validates and saves it.",
      bullets: [
        "The student enters a name and email.",
        "The browser sends the form data to the server.",
        "Django validates the submitted information.",
        "Django saves valid information to the database.",
        "The server returns a success message or validation errors."
      ]
    },
    {
      kicker: "Django structure",
      title: "How Django handles a request",
      body: "Django uses several components to process a request and generate a response.",
      bullets: [
        "URL configuration: identifies which view should handle the URL.",
        "View: processes the request and prepares a response.",
        "Model: represents and works with database data.",
        "Template: generates HTML when a page needs to be rendered.",
        "Response: is returned to the browser."
      ]
    },
    {
      kicker: "Django flow",
      title: "Request and response flow",
      body: "A simplified Django request follows this path.",
      bullets: [
        "Browser sends a request to a URL.",
        "Django checks the URL patterns.",
        "The matching view runs.",
        "The view may use a model to access the database.",
        "The view returns an HTTP response.",
        "The browser displays the result."
      ]
    },
    {
      kicker: "Django example",
      title: "Create a simple Django view",
      body: "A Django view can return an HTTP response. This is a small example of backend code.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Welcome to my website!\")",
      language: "python",
      output: "When the browser visits the URL connected to this view, it receives: Welcome to my website!"
    },
    {
      kicker: "URL configuration",
      title: "Connect a URL to the view",
      body: "Django URL patterns connect browser URLs to Python view functions.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
      language: "python",
      output: "The root URL of the configured URL pattern calls the home view."
    },
    {
      kicker: "Frontend and Django",
      title: "Django can generate frontend HTML",
      body: "Django templates allow the backend to generate HTML pages and send them to the browser.",
      code: "<h1>Welcome, {{ name }}</h1>\n<p>Welcome to our website.</p>",
      language: "html",
      output: "If the view sends name='Ahmad' to this template, the rendered heading becomes: Welcome, Ahmad."
    },
    {
      kicker: "API",
      title: "What is an API?",
      body: "An API is an interface that allows different software components to communicate. A web frontend can use an API to exchange data with a backend.",
      bullets: [
        "The frontend sends a request to an API endpoint.",
        "The backend processes the request.",
        "The backend often returns JSON data.",
        "The frontend uses that data to update the page.",
        "Django can provide APIs using tools such as Django REST Framework."
      ]
    },
    {
      kicker: "JSON example",
      title: "Backend sends JSON",
      body: "An API response often uses JSON, a common format for exchanging structured data.",
      code: "{\n    \"name\": \"Ahmad\",\n    \"age\": 22,\n    \"city\": \"Kabul\"\n}",
      language: "json",
      output: "The response contains three fields: name, age, and city."
    },
    {
      kicker: "Important distinction",
      title: "Frontend is not always a separate project",
      body: "Frontend and backend are different responsibilities, but they do not always need to be separate applications.",
      bullets: [
        "Django can render HTML templates on the server.",
        "A Django project can contain templates, CSS, and JavaScript files.",
        "A separate React frontend can communicate with a Django API.",
        "The right approach depends on the project requirements."
      ]
    },
    {
      kicker: "Example comparison",
      title: "Two ways to build with Django",
      body: "Django supports more than one common frontend approach.",
      bullets: [
        "Approach 1: Django templates render HTML pages on the server.",
        "Approach 2: React or another frontend application communicates with Django through an API.",
        "Both approaches can use Django models and a database.",
        "Students should first understand the request-response process."
      ]
    },
    {
      kicker: "Security",
      title: "Why should sensitive work happen in the backend?",
      body: "The browser is controlled by the user, so important security checks must be performed on the server.",
      bullets: [
        "Validate submitted data on the backend.",
        "Check user permissions before sensitive operations.",
        "Keep database credentials on the server.",
        "Do not trust prices, roles, or permissions sent by the browser.",
        "Use authentication and authorization where required."
      ]
    },
    {
      kicker: "Complete picture",
      title: "A clinic application example",
      body: "Consider a clinic system where a receptionist registers a patient.",
      bullets: [
        "Frontend: displays the patient registration form.",
        "Backend: checks the submitted patient information.",
        "Database: stores the patient record.",
        "Backend: returns a success message.",
        "Frontend: displays the result to the receptionist."
      ]
    },
    {
      kicker: "Summary",
      title: "What have we learned?",
      body: "A complete web application combines a user interface, server-side processing, and data storage.",
      bullets: [
        "Frontend is the user-facing part.",
        "Backend processes requests and application logic.",
        "The database stores information.",
        "The browser and server communicate through HTTP.",
        "Django is a Python backend framework that can also render HTML templates.",
        "An API allows software components to exchange data."
      ]
    }
  ],
  example: {
    explanation: "This simplified Django example shows how the backend receives a browser request and returns a response. Add the view to views.py and connect it to a URL pattern in urls.py.",
    code: "# views.py\nfrom django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Welcome to my first Django website!\")\n\n\n# urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
    language: "python",
    output: "When a browser visits the configured root URL, Django calls home() and returns: Welcome to my first Django website!"
  },
  commonMistakes: [
    "Thinking frontend means only design. Frontend also handles page structure, user interaction, and browser-side behavior.",
    "Thinking backend means only the database. Backend also handles requests, validation, authentication, permissions, and business logic.",
    "Thinking HTML, CSS, and JavaScript are backend languages when used in ordinary browser frontend development.",
    "Thinking Python code normally runs directly inside the browser. In a Django application, Python backend code runs on the server.",
    "Thinking the frontend should connect directly to a private database. Normally the backend controls database access.",
    "Thinking every Django project requires React or another separate frontend framework. Django templates can generate the frontend pages.",
    "Trusting browser-submitted values without validating them on the backend.",
    "Confusing an API with a database. An API is an interface for communication; a database stores information."
  ],
  exercise: {
    question: "Imagine you are building a clinic management system. Identify which part belongs to the frontend, backend, and database for these tasks: displaying a patient form, checking the patient's information, saving the patient record, and displaying a success message. Then create a simple Django view that returns a welcome message to the browser.",
    hint: "Frontend displays and collects information. Backend processes requests and applies rules. Database stores records. For the Django view, import HttpResponse and create a function that accepts request."
  },
  solution: {
    explanation: "The patient form and success message belong to the frontend. Checking the submitted information belongs to the backend. Saving the patient record involves the backend communicating with the database. The following Django view returns a simple response to the browser.",
    code: "from django.http import HttpResponse\n\ndef clinic_home(request):\n    return HttpResponse(\"Welcome to the Clinic Management System!\")",
    output: "Welcome to the Clinic Management System!"
  },
  quiz: [
    {
      question: "What is frontend?",
      options: [
        "The part users see and interact with",
        "The database server",
        "Only Python code",
        "The operating system"
      ],
      answer: 0,
      explanation: "Frontend is the user-facing part of a web application."
    },
    {
      question: "What is backend?",
      options: [
        "Only the page colors",
        "The server-side part that processes application requests",
        "Only HTML",
        "The user's keyboard"
      ],
      answer: 1,
      explanation: "Backend handles server-side logic, requests, and data operations."
    },
    {
      question: "Which technology defines the structure of a web page?",
      options: [
        "HTML",
        "MySQL",
        "Django ORM",
        "Python virtual environment"
      ],
      answer: 0,
      explanation: "HTML defines the structure and content of a web page."
    },
    {
      question: "Which technology is mainly used to style a web page?",
      options: [
        "SQL",
        "CSS",
        "Django models",
        "SQLite"
      ],
      answer: 1,
      explanation: "CSS controls the appearance and layout of web pages."
    },
    {
      question: "Which technology adds browser-side interactivity?",
      options: [
        "JavaScript",
        "MySQL",
        "HTML only",
        "Python migrations"
      ],
      answer: 0,
      explanation: "JavaScript can respond to user actions and update the browser interface."
    },
    {
      question: "Which of these is a Python backend framework?",
      options: [
        "Django",
        "CSS",
        "HTML",
        "Bootstrap"
      ],
      answer: 0,
      explanation: "Django is a Python web framework commonly used for backend development."
    },
    {
      question: "What is the main role of a database?",
      options: [
        "To store and retrieve application data",
        "To style buttons",
        "To display browser animations",
        "To replace HTML"
      ],
      answer: 0,
      explanation: "A database stores and retrieves application information."
    },
    {
      question: "Which protocol is commonly used for browser-server communication?",
      options: [
        "HTTP",
        "CSS",
        "SQL",
        "PEP 8"
      ],
      answer: 0,
      explanation: "HTTP is the common protocol used for communication between browsers and web servers."
    },
    {
      question: "What does a Django view usually do?",
      options: [
        "Processes a request and returns a response",
        "Styles the browser page",
        "Creates a CSS animation",
        "Replaces the database"
      ],
      answer: 0,
      explanation: "A Django view handles a request and returns an HTTP response."
    },
    {
      question: "What is an API commonly used for?",
      options: [
        "Allowing software components to communicate",
        "Changing the computer's screen brightness",
        "Replacing every database table",
        "Writing CSS automatically"
      ],
      answer: 0,
      explanation: "An API provides an interface through which software components can communicate."
    }
  ],
  takeaways: [
    "Frontend is the part of a web application users see and interact with.",
    "HTML defines structure, CSS controls appearance, and JavaScript adds browser-side interaction.",
    "Backend processes requests and handles application logic.",
    "Python and Django are commonly used for backend development.",
    "The database stores application information.",
    "The browser and server commonly communicate using HTTP.",
    "Django connects URLs, views, models, and templates.",
    "An API allows a frontend and backend to exchange data.",
    "Django can render frontend HTML itself; a separate frontend framework is optional."
  ],
  teacherNotes: "Teaching time: approximately 60–75 minutes. Begin with a familiar example such as a clinic registration page. Ask students what they see on the screen, what happens after clicking Submit, and where the patient information is stored. Draw three boxes on the board: Frontend, Backend, and Database. Explain the request-response flow with arrows. Introduce HTML, CSS, and JavaScript as frontend technologies, then Python and Django as backend technologies. Demonstrate a simple Django HttpResponse view and its URL pattern. Explain that Django templates can render HTML, so a separate React frontend is not required for every project. Finish by asking students to classify each part of a clinic or school system.",
  teachingTime: "60-75 minutes"
};