
window.lessonData = window.lessonData || {};
window.lessonData[110] = {
  id: 110,
  title: "Authentication",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "Authentication is the process of verifying the identity of a user or client. Django provides an authentication framework that checks credentials, identifies the current user, maintains authenticated sessions, and supports different authentication backends. This lesson explains how authentication works internally and how to use it correctly in Django applications.",

  definition: "Authentication is the process of verifying that a user is who they claim to be. In Django, authentication commonly uses a username and password, but it can also support other authentication methods through configurable authentication backends.",

  whyItMatters: "Authentication protects private information and helps applications identify who is making a request. In a clinic system, the application must know whether a request comes from a registered doctor, receptionist, or administrator before showing private information.",

  objectives: [
    "Define authentication and explain why it is necessary.",
    "Understand the authentication process in a web application.",
    "Explain the difference between authentication and authorization.",
    "Understand Django's authentication framework.",
    "Explain the purpose of authenticate(), login(), and logout().",
    "Understand authentication backends.",
    "Understand password hashing and password verification.",
    "Understand Django sessions and request.user.",
    "Check whether a user is authenticated.",
    "Protect views using login_required.",
    "Understand basic API authentication methods.",
    "Identify common authentication security mistakes."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is Authentication?",
      body: "Authentication is the process of checking a user's identity. Before allowing someone to use a private account, an application needs to verify that the person is really the account owner.",
      bullets: [
        "A user provides identification information.",
        "The application checks that information.",
        "If it is valid, the user is authenticated.",
        "If it is invalid, authentication fails."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Authentication in a Clinic",
      body: "Imagine a clinic application where doctors and receptionists have personal accounts. Before showing private patient information, the application must identify the person using it.",
      bullets: [
        "Ahmad enters his username and password.",
        "Django checks his credentials.",
        "If they are correct, Ahmad becomes authenticated.",
        "The application can identify Ahmad during later requests.",
        "His permissions determine which records he can access."
      ]
    },
    {
      kicker: "Important Difference",
      title: "Authentication vs Authorization",
      body: "Authentication and authorization are two different security concepts. Authentication identifies a user. Authorization determines what that user is allowed to do.",
      bullets: [
        "Authentication: Who are you?",
        "Authorization: What are you allowed to do?",
        "A doctor can be authenticated successfully.",
        "The doctor may still be forbidden from managing administrator accounts."
      ],
      note: "A successful login does not automatically grant permission to access every feature."
    },
    {
      kicker: "Why It Matters",
      title: "Why Do Applications Need Authentication?",
      body: "Authentication helps applications protect private accounts and information. It also allows the application to associate actions with the correct user.",
      bullets: [
        "Protect private dashboards.",
        "Identify the person using the application.",
        "Keep user accounts separate.",
        "Associate activities with users.",
        "Support personalized application experiences."
      ]
    },
    {
      kicker: "Authentication Flow",
      title: "How Does Authentication Work?",
      body: "A typical username-and-password authentication process begins when a user submits credentials to the server.",
      bullets: [
        "1. User enters username and password.",
        "2. Browser sends the information to Django over HTTPS.",
        "3. Django checks the credentials.",
        "4. If valid, Django establishes an authenticated session.",
        "5. The browser sends the session cookie with later requests.",
        "6. Django identifies the user on those requests."
      ]
    },
    {
      kicker: "Django",
      title: "Django Authentication Framework",
      body: "Django provides a built-in authentication framework. It includes user management, password hashing, authentication backends, sessions, permissions, and useful views and forms.",
      bullets: [
        "User accounts.",
        "Password hashing and verification.",
        "Authentication functions.",
        "Session management.",
        "Groups and permissions.",
        "Password change and reset tools."
      ]
    },
    {
      kicker: "Core Functions",
      title: "Three Important Authentication Functions",
      body: "Django provides three important functions that beginners should understand. Each function has a different responsibility.",
      bullets: [
        "authenticate(): checks the supplied credentials.",
        "login(): establishes an authenticated session.",
        "logout(): ends the current authenticated session."
      ],
      note: "These functions are related, but they are not interchangeable."
    },
    {
      kicker: "Function 1",
      title: "authenticate()",
      body: "The authenticate() function checks the supplied credentials using the configured authentication backends. If authentication succeeds, it returns a User object. Otherwise, it returns None.",
      code: "from django.contrib.auth import authenticate\n\nuser = authenticate(\n    username=\"ahmad\",\n    password=\"StrongExample123!\"\n)\n\nif user is not None:\n    print(\"Authentication successful\")\nelse:\n    print(\"Invalid username or password\")",
      language: "python",
      output: "Authentication successful",
      note: "This output assumes the user exists, has an active account, and the password is correct."
    },
    {
      kicker: "Function 2",
      title: "login()",
      body: "After authentication succeeds, login() stores the user's identity in the current session. Django can then recognize the user during later requests.",
      code: "from django.contrib.auth import authenticate, login\n\n\ndef user_login(request):\n    user = authenticate(\n        request,\n        username=\"ahmad\",\n        password=\"StrongExample123!\"\n    )\n\n    if user is not None:\n        login(request, user)\n        print(\"User is now logged in\")",
      language: "python",
      note: "login() needs an HttpRequest and an authenticated user. It does not replace the credential-checking step."
    },
    {
      kicker: "Function 3",
      title: "logout()",
      body: "The logout() function ends the current authenticated session. After logout, Django treats the request as belonging to an anonymous user.",
      code: "from django.contrib.auth import logout\nfrom django.shortcuts import redirect\n\n\ndef user_logout(request):\n    logout(request)\n    return redirect(\"login\")",
      language: "python",
      note: "For browser applications, call logout through a POST form with a CSRF token rather than an ordinary GET link."
    },
    {
      kicker: "Comparison",
      title: "Understand the Three Functions",
      body: "Remember the different responsibilities of the authentication functions.",
      bullets: [
        "authenticate(): checks credentials.",
        "login(): remembers the authenticated user in a session.",
        "logout(): ends the authenticated session.",
        "A typical login process uses authenticate() first and login() after success."
      ]
    },
    {
      kicker: "Passwords",
      title: "How Does Django Protect Passwords?",
      body: "Django does not normally store the original password as readable text. It stores a password hash produced by a password-hashing algorithm.",
      bullets: [
        "A user chooses a password.",
        "Django hashes the password.",
        "The hash is stored in the database.",
        "During login, Django checks the submitted password against the stored hash.",
        "The original password is not normally recovered from the hash."
      ]
    },
    {
      kicker: "Password Hashing",
      title: "Hashing Is Not Encryption",
      body: "Password hashing and encryption are different. Encryption is designed to be reversible with the correct key. Password hashing is designed for verification without storing the original password.",
      bullets: [
        "Encryption can be reversed with the correct key.",
        "Password hashing is not intended to be reversed.",
        "Django uses password hashers and secure verification.",
        "Never store raw passwords in your own database fields."
      ]
    },
    {
      kicker: "Password Creation",
      title: "Create Passwords Correctly",
      body: "Use Django's user creation and password-setting methods. These methods apply the configured password hashing system.",
      code: "from django.contrib.auth.models import User\n\nuser = User.objects.create_user(\n    username=\"sara\",\n    password=\"StrongExample123!\"\n)\n\n# For an existing user:\nuser.set_password(\"AnotherStrong123!\")\nuser.save()",
      language: "python",
      note: "Do not use User.objects.create(password='...') to create a normal account with a raw password."
    },
    {
      kicker: "Password Verification",
      title: "Check a Password",
      body: "Django provides check_password() to verify a submitted password against the stored password hash.",
      code: "from django.contrib.auth.models import User\n\nuser = User.objects.get(username=\"sara\")\n\nif user.check_password(\"StrongExample123!\"):\n    print(\"Password is correct\")\nelse:\n    print(\"Password is incorrect\")",
      language: "python",
      output: "Password is correct",
      note: "This example assumes that the user exists and the password matches."
    },
    {
      kicker: "Authentication Backends",
      title: "What Is an Authentication Backend?",
      body: "An authentication backend is a component that tells Django how to verify a user's identity. Django can use different backends to support different authentication methods.",
      bullets: [
        "The default backend checks Django user credentials.",
        "A custom backend can check another identity source.",
        "A project can configure more than one backend.",
        "Backends are configured in AUTHENTICATION_BACKENDS."
      ]
    },
    {
      kicker: "Configuration",
      title: "Default Authentication Backend",
      body: "Django normally uses ModelBackend, which authenticates users against the configured Django user model.",
      code: "# config/settings.py\n\nAUTHENTICATION_BACKENDS = [\n    \"django.contrib.auth.backends.ModelBackend\",\n]",
      language: "python",
      note: "A standard Django project uses ModelBackend by default even if this setting is not explicitly written."
    },
    {
      kicker: "Custom Authentication",
      title: "Can We Use Other Login Methods?",
      body: "Yes. Django supports custom authentication backends. A developer can create a backend to authenticate users using another identity source.",
      bullets: [
        "Email address instead of username.",
        "An external identity service.",
        "An organization-specific account system.",
        "A custom authentication rule."
      ],
      note: "Custom authentication should be implemented carefully and tested for security."
    },
    {
      kicker: "Sessions",
      title: "What Is a Session?",
      body: "HTTP requests are independent by default. A session helps a web application remember information about a user between requests.",
      bullets: [
        "The user logs in.",
        "Django establishes a session.",
        "The browser stores a session identifier in a cookie.",
        "The browser sends the cookie with later requests.",
        "Django uses the session to identify the authenticated user."
      ]
    },
    {
      kicker: "Cookies",
      title: "What Is a Session Cookie?",
      body: "A cookie is a small piece of information stored by the browser and sent to the server with matching requests. Django normally uses a session cookie to connect browser requests with server-side session data.",
      bullets: [
        "The browser stores the session identifier.",
        "The session identifier is not the user's password.",
        "Django uses it to find the session.",
        "Secure cookie settings help protect sessions."
      ],
      note: "Do not confuse a session cookie with the actual password or with all session data."
    },
    {
      kicker: "Current User",
      title: "What Is request.user?",
      body: "Django makes the current user available through request.user when the authentication middleware is configured. This allows views to identify the user associated with a request.",
      code: "def dashboard(request):\n    print(request.user)\n    print(request.user.username)\n    print(request.user.is_authenticated)",
      language: "python",
      output: "ahmad\nahmad\nTrue",
      note: "The output assumes an authenticated user named ahmad."
    },
    {
      kicker: "Anonymous User",
      title: "What If Nobody Is Logged In?",
      body: "When a request does not belong to an authenticated user, Django provides an AnonymousUser object through request.user.",
      code: "def home(request):\n    if request.user.is_authenticated:\n        return HttpResponse(\n            f\"Welcome {request.user.username}\"\n        )\n\n    return HttpResponse(\"Welcome Guest\")",
      language: "python",
      note: "AnonymousUser is not a saved User account. It represents a visitor who is not authenticated."
    },
    {
      kicker: "Authentication Check",
      title: "is_authenticated",
      body: "The is_authenticated property tells us whether the current user is authenticated. It is useful when displaying different information to visitors and logged-in users.",
      code: "if request.user.is_authenticated:\n    print(\"User is logged in\")\nelse:\n    print(\"User is not logged in\")",
      language: "python",
      output: "User is logged in",
      note: "is_authenticated is a property, not a method. Do not write is_authenticated()."
    },
    {
      kicker: "Protecting Views",
      title: "Use login_required",
      body: "The login_required decorator protects a Django view. If a visitor is not authenticated, Django redirects them to the configured login page.",
      code: "from django.contrib.auth.decorators import login_required\nfrom django.shortcuts import render\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"dashboard.html\")",
      language: "python",
      note: "This is a convenient way to protect a function-based view."
    },
    {
      kicker: "Manual Protection",
      title: "Check Authentication Manually",
      body: "You can also check is_authenticated inside a view. This is useful when a page has different behavior for guests and authenticated users.",
      code: "from django.shortcuts import redirect, render\n\n\ndef patient_records(request):\n    if not request.user.is_authenticated:\n        return redirect(\"login\")\n\n    return render(request, \"patients/records.html\")",
      language: "python",
      note: "For a simple protected page, login_required is usually cleaner. Authentication alone does not check whether the user is allowed to view a particular patient's record."
    },
    {
      kicker: "User Status",
      title: "Active, Staff, and Superuser",
      body: "Django's default User model includes several important account status fields. These fields have different meanings.",
      bullets: [
        "is_active: indicates whether the account is active.",
        "is_staff: indicates whether the user can access the Django admin site.",
        "is_superuser: indicates that the user has all permissions.",
        "These fields are not interchangeable."
      ]
    },
    {
      kicker: "Authorization",
      title: "Authentication Does Not Give Every Permission",
      body: "A successfully authenticated user may still be restricted from performing certain actions. Use Django permissions and groups to control access.",
      bullets: [
        "Authentication identifies the user.",
        "Permissions control allowed actions.",
        "Groups collect permissions for multiple users.",
        "Object ownership may need additional checks."
      ]
    },
    {
      kicker: "API Authentication",
      title: "Authentication in APIs",
      body: "An API also needs a way to identify the client or user sending a request. Browser session authentication is one option, but APIs can use other methods.",
      bullets: [
        "Session authentication.",
        "Token authentication.",
        "Bearer tokens.",
        "OAuth-based identity systems.",
        "The correct method depends on the application."
      ],
      note: "Django REST Framework is a separate package that provides additional API authentication options."
    },
    {
      kicker: "Session vs Token",
      title: "Session Authentication vs Token Authentication",
      body: "Session authentication commonly uses a browser cookie and server-managed session. Token authentication uses a token that the client sends with requests.",
      bullets: [
        "Session: browser sends a session cookie.",
        "Token: client sends a token, commonly in an Authorization header.",
        "Both methods require secure transport with HTTPS.",
        "Tokens need suitable expiration, storage, and revocation strategies."
      ]
    },
    {
      kicker: "Bearer Token",
      title: "What Is a Bearer Token?",
      body: "A bearer token is a credential that gives its holder access according to the token's permissions and validity. APIs commonly receive it in the Authorization header.",
      code: "Authorization: Bearer YOUR_ACCESS_TOKEN",
      language: "text",
      note: "Never put real access tokens in public code, screenshots, or source control."
    },
    {
      kicker: "Security",
      title: "Protect Authentication",
      body: "Authentication must be implemented with security in mind. Incorrect handling of passwords, sessions, and credentials can expose user accounts.",
      bullets: [
        "Use HTTPS in production.",
        "Use Django's password hashing.",
        "Never store raw passwords.",
        "Use CSRF protection for session-based browser forms.",
        "Protect session cookies.",
        "Avoid exposing login credentials in logs.",
        "Apply rate limiting and other protections against repeated login attempts."
      ]
    },
    {
      kicker: "Common Mistakes",
      title: "Authentication Mistakes",
      body: "Beginners sometimes confuse authentication functions or assume that a successful login protects every part of an application.",
      bullets: [
        "Thinking authenticate() automatically logs in a user.",
        "Calling login() without an authenticated user.",
        "Storing passwords as plain text.",
        "Confusing authentication with permissions.",
        "Forgetting session middleware or authentication middleware.",
        "Assuming is_authenticated is a method.",
        "Using insecure logout links.",
        "Exposing session identifiers or access tokens."
      ]
    },
    {
      kicker: "Practical Flow",
      title: "Complete Authentication Process",
      body: "Review how the main Django authentication components work together.",
      bullets: [
        "1. User submits login credentials.",
        "2. authenticate() checks the credentials.",
        "3. login() establishes the session.",
        "4. The browser sends its session cookie.",
        "5. Django identifies the current user.",
        "6. The view checks authentication and permissions.",
        "7. logout() ends the session."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Authentication verifies identity and helps Django recognize the current user. It is an important part of application security.",
      bullets: [
        "Authentication verifies identity.",
        "authenticate() checks credentials.",
        "login() establishes an authenticated session.",
        "logout() ends the session.",
        "Passwords should be hashed.",
        "Sessions help Django recognize users.",
        "request.user represents the current user.",
        "login_required protects views.",
        "Permissions control what users can do."
      ]
    }
  ],

  example: {
    explanation: "Create a simple Django login view that authenticates a username and password, logs the user in if the credentials are correct, and redirects the user to a protected dashboard. This example demonstrates the difference between authenticate() and login().",

    code: "# accounts/views.py\n\nfrom django.contrib.auth import authenticate, login, logout\nfrom django.contrib.auth.decorators import login_required\nfrom django.shortcuts import render, redirect\n\n\ndef user_login(request):\n    if request.method == \"POST\":\n        username = request.POST.get(\"username\")\n        password = request.POST.get(\"password\")\n\n        user = authenticate(\n            request,\n            username=username,\n            password=password\n        )\n\n        if user is not None:\n            login(request, user)\n            return redirect(\"dashboard\")\n\n        return render(request, \"accounts/login.html\", {\n            \"error\": \"Invalid username or password\"\n        })\n\n    return render(request, \"accounts/login.html\")\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"accounts/dashboard.html\")\n\n\ndef user_logout(request):\n    if request.method == \"POST\":\n        logout(request)\n        return redirect(\"login\")\n\n    return redirect(\"dashboard\")\n\n\n# accounts/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"login/\", views.user_login, name=\"login\"),\n    path(\"dashboard/\", views.dashboard, name=\"dashboard\"),\n    path(\"logout/\", views.user_logout, name=\"logout\"),\n]\n\n\n# accounts/templates/accounts/login.html\n<h1>Login</h1>\n\n{% if error %}\n    <p>{{ error }}</p>\n{% endif %}\n\n<form method=\"POST\">\n    {% csrf_token %}\n\n    <label>Username</label>\n    <input type=\"text\" name=\"username\" required>\n\n    <label>Password</label>\n    <input type=\"password\" name=\"password\" required>\n\n    <button type=\"submit\">Login</button>\n</form>\n\n\n# accounts/templates/accounts/dashboard.html\n<h1>Dashboard</h1>\n\n<p>Welcome, {{ request.user.username }}</p>\n\n<form method=\"POST\" action=\"{% url 'logout' %}\">\n    {% csrf_token %}\n    <button type=\"submit\">Logout</button>\n</form>\n\n\n# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"\", include(\"accounts.urls\")),\n]\n\n\n# config/settings.py\nLOGIN_URL = \"login\"\nLOGIN_REDIRECT_URL = \"dashboard\"\nLOGOUT_REDIRECT_URL = \"login\"\n\n# Run the project:\n# python manage.py migrate\n# python manage.py runserver",

    language: "python",

    output: "1. Open http://127.0.0.1:8000/login/.\n2. Enter a username and password for an existing Django user.\n3. Django calls authenticate() to check the credentials.\n4. If credentials are valid, login() establishes the session.\n5. Django redirects the user to /dashboard/.\n6. The dashboard displays the current username.\n7. Click Logout to end the session.\n8. Try opening /dashboard/ after logout. The user must log in again."
  },

  commonMistakes: [
    "Thinking authentication and authorization mean the same thing.",
    "Thinking authenticate() automatically creates a login session.",
    "Calling login() with an unauthenticated or invalid user.",
    "Using raw passwords instead of Django's password hashing methods.",
    "Thinking password hashing is the same as reversible encryption.",
    "Forgetting that request.user can be an AnonymousUser.",
    "Calling is_authenticated() instead of using is_authenticated.",
    "Thinking login_required checks user permissions.",
    "Forgetting to configure session and authentication middleware.",
    "Assuming that every authenticated user can access every database record.",
    "Using GET requests to log users out.",
    "Sharing session cookies or API access tokens.",
    "Using HTTP instead of HTTPS for real production login pages."
  ],

  exercise: {
    question: "In your Django clinic project, create a login view using authenticate() and login(). If the username and password are correct, redirect the user to a dashboard. If they are incorrect, display an error message. Protect the dashboard with login_required. Add a logout form that uses POST and a CSRF token.",
    hint: "Import authenticate, login, logout, and login_required from django.contrib.auth. Use request.POST.get() to read the submitted credentials. Call login(request, user) only if authenticate() returns a user."
  },

  solution: {
    explanation: "The solution checks the credentials with authenticate(). If the returned user is not None, login() establishes the authenticated session. The dashboard uses login_required. Logout uses a POST request and CSRF token.",

    code: "# accounts/views.py\nfrom django.contrib.auth import authenticate, login, logout\nfrom django.contrib.auth.decorators import login_required\nfrom django.shortcuts import render, redirect\n\n\ndef user_login(request):\n    if request.method == \"POST\":\n        username = request.POST.get(\"username\")\n        password = request.POST.get(\"password\")\n\n        user = authenticate(\n            request,\n            username=username,\n            password=password\n        )\n\n        if user is not None:\n            login(request, user)\n            return redirect(\"dashboard\")\n\n        return render(request, \"accounts/login.html\", {\n            \"error\": \"Invalid username or password\"\n        })\n\n    return render(request, \"accounts/login.html\")\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"accounts/dashboard.html\")\n\n\ndef user_logout(request):\n    if request.method == \"POST\":\n        logout(request)\n        return redirect(\"login\")\n\n    return redirect(\"dashboard\")\n\n\n# accounts/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"login/\", views.user_login, name=\"login\"),\n    path(\"dashboard/\", views.dashboard, name=\"dashboard\"),\n    path(\"logout/\", views.user_logout, name=\"logout\"),\n]\n\n\n# accounts/templates/accounts/login.html\n<h1>Login</h1>\n\n{% if error %}\n    <p>{{ error }}</p>\n{% endif %}\n\n<form method=\"POST\">\n    {% csrf_token %}\n    <input type=\"text\" name=\"username\" placeholder=\"Username\" required>\n    <input type=\"password\" name=\"password\" placeholder=\"Password\" required>\n    <button type=\"submit\">Login</button>\n</form>\n\n\n# accounts/templates/accounts/dashboard.html\n<h1>Clinic Dashboard</h1>\n<p>Welcome, {{ request.user.username }}</p>\n\n<form method=\"POST\" action=\"{% url 'logout' %}\">\n    {% csrf_token %}\n    <button type=\"submit\">Logout</button>\n</form>",

    output: "Correct credentials: Django authenticates the user and creates a login session.\n\nIncorrect credentials: The login page displays an error.\n\nUnauthenticated visitor: The dashboard redirects the visitor to the login page.\n\nAfter logout: The session ends and the user must log in again."
  },

  quiz: [
    {
      question: "What is authentication?",
      options: [
        "Checking a user's identity",
        "Designing a web page",
        "Creating a database table",
        "Deleting a user"
      ],
      answer: 0,
      explanation: "Authentication verifies that a user is who they claim to be."
    },
    {
      question: "What is authorization?",
      options: [
        "Checking a user's identity",
        "Checking what a user is allowed to do",
        "Hashing a password",
        "Creating a session cookie"
      ],
      answer: 1,
      explanation: "Authorization determines which actions and resources a user can access."
    },
    {
      question: "Which Django function checks login credentials?",
      options: [
        "login()",
        "logout()",
        "authenticate()",
        "redirect()"
      ],
      answer: 2,
      explanation: "authenticate() checks the credentials using configured authentication backends."
    },
    {
      question: "What does login(request, user) do?",
      options: [
        "Creates a new database",
        "Establishes an authenticated session",
        "Deletes the user",
        "Checks the HTML form"
      ],
      answer: 1,
      explanation: "login() stores the user's identity in the current session."
    },
    {
      question: "What does logout(request) do?",
      options: [
        "Ends the current authenticated session",
        "Creates a new user",
        "Changes the password",
        "Checks permissions"
      ],
      answer: 0,
      explanation: "logout() ends the current session and removes the authenticated user from the request."
    },
    {
      question: "What does authenticate() return when authentication succeeds?",
      options: [
        "An HTML page",
        "A User object",
        "A database table",
        "A CSS file"
      ],
      answer: 1,
      explanation: "It returns an authenticated user object, or None if authentication fails."
    },
    {
      question: "What does authenticate() return when credentials are invalid?",
      options: [
        "None",
        "True",
        "A new user",
        "A session cookie"
      ],
      answer: 0,
      explanation: "When no backend authenticates the supplied credentials, authenticate() returns None."
    },
    {
      question: "How does Django normally store user passwords?",
      options: [
        "As plain text",
        "As password hashes",
        "Inside HTML files",
        "Inside CSS files"
      ],
      answer: 1,
      explanation: "Django uses password hashing instead of storing the original password as plain text."
    },
    {
      question: "What is request.user?",
      options: [
        "The current user associated with the request",
        "The database password",
        "The current URL",
        "The server name"
      ],
      answer: 0,
      explanation: "request.user represents the authenticated user or an AnonymousUser."
    },
    {
      question: "What does is_authenticated tell us?",
      options: [
        "Whether the current user is authenticated",
        "Whether the database exists",
        "Whether a template is valid",
        "Whether a password is long"
      ],
      answer: 0,
      explanation: "It indicates whether the current user is authenticated."
    },
    {
      question: "What does login_required do?",
      options: [
        "Creates a user account",
        "Protects a view from unauthenticated visitors",
        "Deletes a session",
        "Changes the user's password"
      ],
      answer: 1,
      explanation: "login_required redirects unauthenticated visitors to the login page."
    },
    {
      question: "What is a session used for?",
      options: [
        "Remembering information across requests",
        "Changing HTML colors",
        "Creating Python classes",
        "Deleting users"
      ],
      answer: 0,
      explanation: "Sessions help a web application remember information about a visitor across requests."
    },
    {
      question: "What is an authentication backend?",
      options: [
        "A component that checks a user's identity",
        "An HTML template",
        "A database table only",
        "A CSS framework"
      ],
      answer: 0,
      explanation: "Authentication backends define how Django verifies user credentials."
    },
    {
      question: "Which is an example of an API authentication method?",
      options: [
        "Token authentication",
        "CSS authentication",
        "HTML authentication",
        "Template authentication"
      ],
      answer: 0,
      explanation: "Token authentication is commonly used to identify clients making API requests."
    },
    {
      question: "Does a successful login automatically give a user permission to access every record?",
      options: [
        "Yes, always",
        "No, permissions and access rules must also be checked",
        "Only if the user has an email",
        "Only if the user uses Chrome"
      ],
      answer: 1,
      explanation: "Authentication identifies the user. Authorization and object-level access rules determine what they can access."
    }
  ],

  takeaways: [
    "Authentication verifies a user's identity.",
    "Authorization determines what a user is allowed to do.",
    "Django provides a built-in authentication framework.",
    "authenticate() checks credentials.",
    "login() establishes an authenticated session.",
    "logout() ends the current authenticated session.",
    "Django stores password hashes rather than plain-text passwords.",
    "Authentication backends define how credentials are checked.",
    "Sessions help Django recognize users across requests.",
    "request.user represents the current user.",
    "AnonymousUser represents an unauthenticated visitor.",
    "is_authenticated checks whether the current user is authenticated.",
    "login_required protects views from unauthenticated visitors.",
    "API applications can use session or token-based authentication.",
    "Authentication alone does not grant every permission."
  ],

  teacherNotes: "Teaching plan: Begin by asking students how a website knows that someone is the owner of an account. Explain authentication using the clinic example. Clearly distinguish authentication from authorization. Review the previous Users and Login lesson briefly, then focus on what happens behind the login process. Demonstrate authenticate(), login(), and logout() separately. Use a simple diagram: browser submits credentials, Django checks them, Django creates a session, browser sends a session cookie, and Django identifies the user on later requests. Explain password hashing in simple language and emphasize that passwords must never be stored as plain text. Demonstrate request.user and is_authenticated, then protect a dashboard with login_required. Introduce authentication backends and API tokens conceptually; do not build custom backends or token systems in this beginner lesson. Important classroom distinction: login_required checks authentication, not whether a user owns a particular patient record or has permission to perform every action. Use only test accounts and example passwords during class.",

  teachingTime: "90-110 minutes"
};
