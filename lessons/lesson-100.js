window.lessonData = window.lessonData || {};
window.lessonData[100] = {
  id: 100,
  title: "Client and Server",
  category: "Web Development with Python",
  contentStatus: "authored",
  introduction: "In this lesson, students learn what a client and a server are, how they communicate, and how a simple website works when someone opens it in a browser. Practical examples such as opening a website, logging in, and registering a student are used to make every concept easy to understand.",
  definition: "A client is a device or application that requests a service or information. A server is a computer or software that receives requests, processes them, and sends responses back to clients.",
  whyItMatters: "Almost every website and web application uses client-server communication. Understanding this concept helps students understand how browsers communicate with Django applications, how users submit forms, and how servers return information.",
  objectives: [
    "Explain the meaning of client and server using everyday examples.",
    "Identify the browser as a common client and Django as server-side software.",
    "Understand the basic request and response process.",
    "Explain the roles of HTTP requests and responses.",
    "Understand how a client communicates with a server through a web application.",
    "Build a very small practical client-server example using Python."
  ],
  slides: [
    {
      kicker: "Introduction",
      title: "What happens when you open a website?",
      body: "Imagine opening Google Chrome and typing www.example.com. The browser asks another computer for the website. That computer sends information back, and the browser displays the page.",
      bullets: [
        "You open a browser.",
        "You enter a website address.",
        "The browser sends a request.",
        "A server receives the request.",
        "The server sends a response.",
        "The browser displays the website."
      ]
    },
    {
      kicker: "Everyday example",
      title: "Imagine ordering food",
      body: "Think about a restaurant. You are the customer, and the restaurant receives your order and prepares your food.",
      bullets: [
        "You are the customer who requests food.",
        "The restaurant receives your request.",
        "The restaurant prepares your order.",
        "The restaurant gives you the food.",
        "In a web application, the client requests information and the server responds."
      ]
    },
    {
      kicker: "Client",
      title: "What is a Client?",
      body: "A client is a device or application that requests information or a service from a server.",
      bullets: [
        "Google Chrome can be a client.",
        "Firefox can be a client.",
        "A mobile application can be a client.",
        "A computer program can also be a client.",
        "The client starts communication by sending a request."
      ]
    },
    {
      kicker: "Simple example",
      title: "Your browser is a client",
      body: "When you open YouTube, your browser requests the website and its content. That makes the browser a client in this communication.",
      bullets: [
        "You open Chrome.",
        "You enter youtube.com.",
        "Chrome sends a request to the website's server.",
        "The server responds with website information.",
        "Chrome displays the page."
      ]
    },
    {
      kicker: "Server",
      title: "What is a Server?",
      body: "A server is a computer or software that waits for requests, processes them, and sends responses.",
      bullets: [
        "It receives client requests.",
        "It processes the requested operation.",
        "It may read or save database information.",
        "It sends a response to the client.",
        "A server can serve many clients."
      ]
    },
    {
      kicker: "Simple example",
      title: "A website server",
      body: "Imagine a school website. Many students open the website from their own phones and computers. The server receives their requests and sends the required pages.",
      bullets: [
        "Student A opens the website.",
        "Student B opens the same website.",
        "Student C opens it from a mobile phone.",
        "The server handles requests from these clients.",
        "Each client receives a response."
      ]
    },
    {
      kicker: "Important distinction",
      title: "Client and Server are roles",
      body: "Client and server describe the roles played during communication. A client is not always a separate physical computer from a server in every development setup.",
      bullets: [
        "Client means the requester.",
        "Server means the provider of the requested service.",
        "A browser usually acts as a client.",
        "A web server application acts as a server.",
        "One computer can run both client and server software."
      ]
    },
    {
      kicker: "Comparison",
      title: "Client versus Server",
      body: "The client asks for something. The server receives the request and provides a response.",
      bullets: [
        "Client: sends a request.",
        "Server: receives the request.",
        "Client: displays the result.",
        "Server: processes the operation.",
        "Client: commonly runs in a browser or mobile app.",
        "Server: commonly runs on a remote or local computer."
      ]
    },
    {
      kicker: "Communication",
      title: "How do they communicate?",
      body: "Clients and web servers commonly communicate using HTTP or HTTPS.",
      bullets: [
        "The client sends an HTTP request.",
        "The server receives the request.",
        "The server processes it.",
        "The server sends an HTTP response.",
        "The client uses the response."
      ]
    },
    {
      kicker: "Request",
      title: "What is a Request?",
      body: "A request is a message sent by a client asking a server to perform an operation or return information.",
      bullets: [
        "Open a homepage.",
        "Search for a product.",
        "Log in to an account.",
        "Register a student.",
        "Request information about a patient."
      ]
    },
    {
      kicker: "Response",
      title: "What is a Response?",
      body: "A response is the message sent back by the server after receiving and processing a request.",
      bullets: [
        "A website page.",
        "A list of products.",
        "A login success or failure message.",
        "A student registration confirmation.",
        "An error message if something goes wrong."
      ]
    },
    {
      kicker: "HTTP methods",
      title: "GET request",
      body: "GET is commonly used when the client wants to retrieve information from a server.",
      code: "GET /students/ HTTP/1.1\nHost: example.com",
      language: "http",
      output: "The client is requesting the students page or resource."
    },
    {
      kicker: "HTTP methods",
      title: "POST request",
      body: "POST is commonly used when the client sends information to the server, such as submitting a registration form.",
      code: "POST /students/ HTTP/1.1\nHost: example.com\nContent-Type: application/json\n\n{\n    \"name\": \"Ahmad\",\n    \"age\": 22\n}",
      language: "http",
      output: "The client sends student information to the server. The server can validate and save it."
    },
    {
      kicker: "Real example",
      title: "Opening a school website",
      body: "Let's follow what happens when a student opens a school website.",
      bullets: [
        "The student opens Chrome.",
        "The student enters the school website address.",
        "Chrome sends a request to the server.",
        "The server finds the requested page.",
        "The server sends the page back.",
        "Chrome displays the school website."
      ]
    },
    {
      kicker: "Real example",
      title: "Logging in to an account",
      body: "When a user enters a username and password and clicks Login, the client sends the submitted information to the server.",
      bullets: [
        "The user enters a username and password.",
        "The browser sends the login request over HTTPS.",
        "The server checks the submitted information.",
        "The server determines whether the login is valid.",
        "The server sends a success or error response.",
        "The browser displays the result."
      ]
    },
    {
      kicker: "Real example",
      title: "Registering a student",
      body: "A student registration form is another practical example of client-server communication.",
      bullets: [
        "The client displays a registration form.",
        "The student enters a name and age.",
        "The client sends the form data to the server.",
        "The server validates the information.",
        "The server saves valid data in the database.",
        "The server returns a confirmation message."
      ]
    },
    {
      kicker: "Database",
      title: "Where does the database fit?",
      body: "The server application communicates with the database when it needs to read or save information. The browser normally does not connect directly to the application's private database.",
      bullets: [
        "Client sends a request.",
        "Backend server receives it.",
        "Backend communicates with the database when needed.",
        "Database returns the requested data or confirms a change.",
        "Backend sends a response to the client."
      ]
    },
    {
      kicker: "Full workflow",
      title: "Client, Server, and Database",
      body: "These three parts cooperate to complete a task in a web application.",
      bullets: [
        "Client: requests a list of students.",
        "Server: receives the request.",
        "Database: provides student records.",
        "Server: prepares the response.",
        "Client: displays the student list."
      ]
    },
    {
      kicker: "Django",
      title: "How Django acts as a server",
      body: "Django is a Python web framework used to build server-side web applications. It receives requests and returns responses.",
      bullets: [
        "The browser sends a request.",
        "Django receives the request.",
        "A URL pattern selects the correct view.",
        "The view processes the request.",
        "The view may use a model to access the database.",
        "Django returns a response."
      ]
    },
    {
      kicker: "Django example",
      title: "Create a simple server response",
      body: "This small Django view receives a request and sends a response back to the client.",
      code: "from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse(\"Hello Client!\")",
      language: "python",
      output: "When a browser visits the URL connected to this view, it receives: Hello Client!"
    },
    {
      kicker: "Django URL",
      title: "Connect the client to the view",
      body: "A URL pattern tells Django which view should handle a request for a particular address.",
      code: "from django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"\", views.home, name=\"home\"),\n]",
      language: "python",
      output: "When the browser requests the root URL, Django calls the home view."
    },
    {
      kicker: "Local development",
      title: "Your computer can be both client and server",
      body: "During development, you can run Django on your own computer and open it using your browser.",
      code: "python manage.py runserver",
      language: "bash",
      output: "Django development server starts, usually at http://127.0.0.1:8000/ ."
    },
    {
      kicker: "Local development",
      title: "Who is the client and who is the server?",
      body: "When you run Django and open its address in Chrome on the same computer, two different programs communicate with each other.",
      bullets: [
        "Django runserver is the development server.",
        "Chrome is the client.",
        "Chrome requests http://127.0.0.1:8000/ .",
        "Django receives the request.",
        "Django sends a response.",
        "Chrome displays the result."
      ]
    },
    {
      kicker: "Practical Python",
      title: "A tiny client-server example",
      body: "Python includes a simple HTTP server for learning. This example starts a local server that sends a response to a browser.",
      code: "# server.py\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\n\nclass MyHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        self.send_response(200)\n        self.send_header(\"Content-type\", \"text/plain; charset=utf-8\")\n        self.end_headers()\n        self.wfile.write(\"Hello from the server!\".encode(\"utf-8\"))\n\nserver = HTTPServer((\"127.0.0.1\", 8000), MyHandler)\nprint(\"Server running at http://127.0.0.1:8000\")\nserver.serve_forever()",
      language: "python",
      output: "Server running at http://127.0.0.1:8000\n\nKeep this program running, then open http://127.0.0.1:8000 in your browser. The browser displays: Hello from the server!",
      note: "Save this code as server.py and run python server.py in the terminal. Open the address in a browser. Stop the server with Ctrl+C. This is a simple learning example, not a production server."
    },
    {
      kicker: "Practical Python",
      title: "What did the example demonstrate?",
      body: "The Python program waits for a browser request and sends back a simple text response.",
      bullets: [
        "HTTPServer starts the server.",
        "127.0.0.1 means this computer.",
        "Port 8000 identifies the local service.",
        "do_GET() handles a GET request.",
        "send_response(200) sends a success status.",
        "wfile.write() sends the response body."
      ]
    },
    {
      kicker: "Network basics",
      title: "What is an IP address?",
      body: "An IP address is a network address used to identify a device or network interface so information can be sent to the correct destination.",
      bullets: [
        "A computer connected to a network can have an IP address.",
        "A server can be reached through a network address.",
        "127.0.0.1 is the IPv4 loopback address.",
        "localhost is a common hostname for the same computer.",
        "An IP address is not the same thing as a website name."
      ]
    },
    {
      kicker: "Network basics",
      title: "What is a Port?",
      body: "A port identifies a particular service or application on a computer. Think of an IP address as the building address and a port as a particular office inside that building.",
      bullets: [
        "127.0.0.1 identifies the local computer.",
        "8000 identifies the port used by the Django development server in our example.",
        "Different services can use different ports.",
        "A complete local address can look like http://127.0.0.1:8000/ ."
      ]
    },
    {
      kicker: "Internet basics",
      title: "What happens when you enter a domain name?",
      body: "A domain name such as example.com is easier for people to remember than an IP address. DNS helps find the network address associated with a domain name.",
      bullets: [
        "The user enters a domain name.",
        "The browser uses DNS to find the relevant IP address.",
        "The browser connects to the server.",
        "The browser sends an HTTP or HTTPS request.",
        "The server sends a response."
      ]
    },
    {
      kicker: "Security",
      title: "Why is HTTPS important?",
      body: "HTTPS protects communication between the client and server using encryption through TLS. This helps prevent other people on the network from easily reading or changing the communication.",
      bullets: [
        "Use HTTPS for real websites.",
        "Protect login and form information during transmission.",
        "Do not send passwords through plain HTTP on public networks.",
        "HTTPS does not automatically make an entire website secure.",
        "The server must still validate data and enforce permissions."
      ]
    },
    {
      kicker: "Common errors",
      title: "What if the server is not running?",
      body: "If the client cannot reach a server, the browser may show a connection error.",
      bullets: [
        "The server program may not be running.",
        "The address or port may be incorrect.",
        "The network connection may be unavailable.",
        "A firewall may block the connection.",
        "Check the server terminal and the requested URL."
      ]
    },
    {
      kicker: "Common errors",
      title: "What if the server returns an error?",
      body: "Sometimes the client reaches the server, but the server cannot complete the request.",
      bullets: [
        "404: the requested resource was not found.",
        "403: access to the resource is forbidden.",
        "500: an internal server error occurred.",
        "The browser displays or reports the response.",
        "Developers inspect server logs to find the cause."
      ]
    },
    {
      kicker: "Summary",
      title: "What have we learned?",
      body: "Client-server communication is the foundation of most web applications.",
      bullets: [
        "Client requests information or a service.",
        "Server receives and processes the request.",
        "Server sends a response to the client.",
        "HTTP and HTTPS are common communication protocols.",
        "A backend may communicate with a database.",
        "Django can act as the web application server.",
        "A browser is a common example of a client."
      ]
    }
  ],
  example: {
    explanation: "This is a complete beginner-friendly client-server example using Python's built-in http.server module. First run the server in a terminal. Then open the displayed local address in a web browser. The browser acts as the client, and the Python program acts as the server.",
    code: "# server.py\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\n\nclass MyHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        message = \"Hello! Your browser is the client.\"\n\n        self.send_response(200)\n        self.send_header(\"Content-type\", \"text/plain; charset=utf-8\")\n        self.end_headers()\n        self.wfile.write(message.encode(\"utf-8\"))\n\nserver = HTTPServer((\"127.0.0.1\", 8000), MyHandler)\nprint(\"Server started at http://127.0.0.1:8000\")\nserver.serve_forever()",
    language: "python",
    output: "Terminal:\nServer started at http://127.0.0.1:8000\n\nBrowser:\nHello! Your browser is the client."
  },
  commonMistakes: [
    "Thinking the client is always a person. A client is usually a device or software application that sends a request.",
    "Thinking a server must always be a large physical computer. A server can be software running on an ordinary computer.",
    "Thinking the browser and server must be on different computers. During local development, both can run on the same computer.",
    "Confusing a client with frontend and a server with backend. These concepts are closely related, but client and server describe communication roles.",
    "Thinking the database is the server itself. The database is a separate component that the backend can communicate with.",
    "Thinking every request must return an HTML page. A server can return JSON, text, images, files, or other responses.",
    "Thinking 127.0.0.1 is a public internet address. It refers to the local computer.",
    "Thinking port 8000 is the IP address. The IP address identifies the computer or network interface, while the port identifies a service.",
    "Thinking HTTPS alone guarantees a secure application. Backend validation, authentication, authorization, and other protections are also necessary.",
    "Forgetting to keep the Python server program running while testing the browser connection."
  ],
  exercise: {
    question: "Create a file named server.py. Write a simple Python HTTP server that sends the message 'Welcome to Python Server!' when a browser opens its address. Run the server, open the address in Chrome, and answer these questions: Which program is the client? Which program is the server? What is the request? What is the response?",
    hint: "Use BaseHTTPRequestHandler, HTTPServer, and do_GET(). Send a 200 response, set Content-Type to text/plain, and write the message using self.wfile.write('Welcome to Python Server!'.encode('utf-8'))."
  },
  solution: {
    explanation: "The Python program is the server because it waits for incoming requests and sends responses. The browser is the client because it sends a request when the address is opened. The browser receives and displays the text returned by the server.",
    code: "# server.py\nfrom http.server import BaseHTTPRequestHandler, HTTPServer\n\nclass MyHandler(BaseHTTPRequestHandler):\n    def do_GET(self):\n        self.send_response(200)\n        self.send_header(\"Content-type\", \"text/plain; charset=utf-8\")\n        self.end_headers()\n        self.wfile.write(\"Welcome to Python Server!\".encode(\"utf-8\"))\n\nserver = HTTPServer((\"127.0.0.1\", 8000), MyHandler)\nprint(\"Open http://127.0.0.1:8000 in your browser\")\nserver.serve_forever()",
    output: "The browser displays:\nWelcome to Python Server!\n\nClient: Chrome browser.\nServer: Python HTTP server.\nRequest: GET /.\nResponse: HTTP 200 with the text message."
  },
  quiz: [
    {
      question: "What is a client?",
      options: [
        "A device or application that requests a service",
        "Only a database",
        "A programming language",
        "A CSS file"
      ],
      answer: 0,
      explanation: "A client sends requests to a server."
    },
    {
      question: "What is a server?",
      options: [
        "A program or computer that receives and processes requests",
        "Only a browser",
        "A web page color",
        "A keyboard"
      ],
      answer: 0,
      explanation: "A server receives requests, processes them, and sends responses."
    },
    {
      question: "Which of these is a common client?",
      options: [
        "Google Chrome",
        "MySQL table",
        "Django model",
        "CSS selector"
      ],
      answer: 0,
      explanation: "A browser such as Chrome can act as a client."
    },
    {
      question: "What does a client send to a server?",
      options: [
        "A request",
        "A database table",
        "A CSS rule",
        "A Python class"
      ],
      answer: 0,
      explanation: "The client sends a request asking for information or an operation."
    },
    {
      question: "What does a server send back?",
      options: [
        "A response",
        "A keyboard",
        "A monitor",
        "A Python interpreter"
      ],
      answer: 0,
      explanation: "The server sends a response after processing the request."
    },
    {
      question: "Which HTTP method is commonly used to retrieve information?",
      options: [
        "GET",
        "DELETE",
        "UPDATE",
        "SAVE"
      ],
      answer: 0,
      explanation: "GET is commonly used to retrieve information."
    },
    {
      question: "Which HTTP method is commonly used to submit form data?",
      options: [
        "POST",
        "GET only",
        "PRINT",
        "SELECT"
      ],
      answer: 0,
      explanation: "POST is commonly used to submit data to a server."
    },
    {
      question: "What does 127.0.0.1 usually refer to?",
      options: [
        "The local computer",
        "A database table",
        "A public domain name",
        "A CSS file"
      ],
      answer: 0,
      explanation: "127.0.0.1 is the IPv4 loopback address for the local computer."
    },
    {
      question: "What is the purpose of a port such as 8000?",
      options: [
        "To identify a service on a computer",
        "To name a database column",
        "To change a password",
        "To style a web page"
      ],
      answer: 0,
      explanation: "A port identifies a particular service or application on a computer."
    },
    {
      question: "Can a browser and server run on the same computer during development?",
      options: [
        "Yes",
        "No, never",
        "Only with MySQL",
        "Only on mobile phones"
      ],
      answer: 0,
      explanation: "A developer can run a local server and connect to it using a browser on the same computer."
    },
    {
      question: "What is the role of a database in a typical web application?",
      options: [
        "To store and retrieve application data",
        "To replace the browser",
        "To send keyboard input",
        "To create CSS colors"
      ],
      answer: 0,
      explanation: "The backend communicates with the database to store and retrieve data."
    },
    {
      question: "What does HTTP status code 404 mean?",
      options: [
        "The requested resource was not found",
        "The request succeeded",
        "The server was created",
        "The database was installed"
      ],
      answer: 0,
      explanation: "404 means the requested resource could not be found."
    }
  ],
  takeaways: [
    "A client requests information or a service.",
    "A server receives, processes, and responds to requests.",
    "A browser is a common example of a client.",
    "Django can act as a web application server.",
    "HTTP and HTTPS are common ways clients and servers communicate.",
    "A backend can communicate with a database.",
    "127.0.0.1 refers to the local computer.",
    "A port identifies a service running on a computer.",
    "One computer can run both client and server software."
  ],
  teacherNotes: "Teaching time: approximately 60–75 minutes. Begin with the restaurant ordering example: the customer is the requester and the restaurant provides the service. Then connect the analogy to a browser and a web server. Draw the flow Client → Request → Server → Response → Client on the board. Use a school registration example to show how the backend communicates with a database. For the practical activity, create server.py and run it in the terminal. Ask students to open http://127.0.0.1:8000 in Chrome. Explain that Chrome is the client and the Python program is the server. Show how Ctrl+C stops the server. Keep the lesson focused on the basic request-response idea; detailed networking concepts can be taught later.",
  teachingTime: "60-75 minutes"
};