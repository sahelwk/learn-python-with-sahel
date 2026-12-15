
window.lessonData = window.lessonData || {};
window.lessonData[109] = {
  id: 109,
  title: "Users and Login",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "Django includes a built-in authentication system that allows applications to create users, authenticate login information, manage sessions, and control access to protected pages. In this lesson, students learn how to register users, log in, log out, and protect private pages.",

  definition: "User authentication is the process of verifying a user's identity. Login allows a registered user to enter an application using valid credentials, usually a username and password.",

  whyItMatters: "Most real applications need user accounts. In a clinic system, doctors, receptionists, and administrators may need separate accounts. Authentication identifies who is using the system, while permissions determine what each user is allowed to do.",

  objectives: [
    "Explain users, authentication, and login.",
    "Understand Django's built-in authentication system.",
    "Understand the difference between authentication and authorization.",
    "Create users using Django's built-in tools.",
    "Register users using UserCreationForm.",
    "Authenticate users using Django's login system.",
    "Log users out safely.",
    "Protect private pages using login_required.",
    "Understand Django sessions and password hashing.",
    "Understand basic user permissions and groups."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is a User?",
      body: "A user is a person who has an account in an application. A user account allows the application to identify a person and manage access to its features.",
      bullets: [
        "A doctor can have a personal account.",
        "A receptionist can have a separate account.",
        "An administrator can manage the system.",
        "Each user can have different access rights."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Users in a Clinic System",
      body: "Imagine a clinic application used by doctors, receptionists, and administrators. Each person logs in with their own account.",
      bullets: [
        "Doctor: views assigned patients and medical records.",
        "Receptionist: registers patients and appointments.",
        "Administrator: manages users and system settings.",
        "The application identifies the logged-in user."
      ],
      note: "Authentication identifies the user. Permissions control what the user can do."
    },
    {
      kicker: "Authentication",
      title: "What Is Authentication?",
      body: "Authentication means checking whether a person is really the user they claim to be. A common example is entering a username and password.",
      bullets: [
        "The user provides login credentials.",
        "The application checks the credentials.",
        "If they are valid, the user is authenticated.",
        "If they are invalid, access is rejected."
      ]
    },
    {
      kicker: "Authorization",
      title: "Authentication vs Authorization",
      body: "These two concepts are related but different. Authentication checks who the user is. Authorization checks what the user is allowed to access or perform.",
      bullets: [
        "Authentication: Who are you?",
        "Authorization: What are you allowed to do?",
        "A doctor may view medical records.",
        "An administrator may manage user accounts.",
        "A logged-in user does not automatically have every permission."
      ]
    },
    {
      kicker: "Django Authentication",
      title: "Django Has a Built-in User System",
      body: "Django provides authentication features without requiring developers to build password management and login functionality from zero.",
      bullets: [
        "User model for user accounts.",
        "Password hashing and password checking.",
        "Login and logout functionality.",
        "Session management.",
        "Groups and permissions.",
        "Password reset and password change views."
      ]
    },
    {
      kicker: "Django Configuration",
      title: "Authentication Applications",
      body: "A standard Django project created with the default settings already includes the applications required for authentication.",
      code: "# config/settings.py\n\nINSTALLED_APPS = [\n    \"django.contrib.admin\",\n    \"django.contrib.auth\",\n    \"django.contrib.contenttypes\",\n    \"django.contrib.sessions\",\n    \"django.contrib.messages\",\n    \"django.contrib.staticfiles\",\n    \"patients\",\n]\n\nMIDDLEWARE = [\n    \"django.middleware.security.SecurityMiddleware\",\n    \"django.contrib.sessions.middleware.SessionMiddleware\",\n    \"django.middleware.common.CommonMiddleware\",\n    \"django.middleware.csrf.CsrfViewMiddleware\",\n    \"django.contrib.auth.middleware.AuthenticationMiddleware\",\n    \"django.contrib.messages.middleware.MessageMiddleware\",\n]",
      language: "python",
      note: "Keep the default authentication, session, and middleware configuration unless you have a specific reason to change it."
    },
    {
      kicker: "Database",
      title: "Create Authentication Tables",
      body: "Django stores user accounts, permissions, groups, and sessions in database tables. Run migrations to create the required tables.",
      code: "python manage.py migrate",
      language: "bash",
      output: "Operations to perform:\n  Apply all migrations\n\nApplying auth migrations...\nApplying contenttypes migrations...\nApplying sessions migrations...\n\nOK",
      note: "The exact migration output depends on which migrations have already been applied."
    },
    {
      kicker: "User Model",
      title: "What Is Django's User Model?",
      body: "Django provides a built-in User model for storing user account information.",
      bullets: [
        "username: user's login name.",
        "password: securely stored password hash.",
        "email: user's email address.",
        "first_name: user's first name.",
        "last_name: user's last name.",
        "is_active: whether the account is active.",
        "is_staff: whether the user can access the admin site.",
        "is_superuser: whether the user has all permissions."
      ],
      note: "Django does not normally store the original password as plain text."
    },
    {
      kicker: "Create a User",
      title: "Create a User from Django Shell",
      body: "Django's create_user() method creates a user and hashes the password correctly. It is safer than directly assigning a password to the password field.",
      code: "python manage.py shell\n\nfrom django.contrib.auth.models import User\n\nuser = User.objects.create_user(\n    username=\"ahmad\",\n    email=\"ahmad@example.com\",\n    password=\"StrongExample123!\"\n)\n\nprint(user.username)",
      language: "python",
      output: "ahmad",
      note: "Use a strong password for real accounts. This password is only a classroom example."
    },
    {
      kicker: "Password Security",
      title: "Why Does Django Hash Passwords?",
      body: "Django does not normally save a user's original password. It stores a password hash and checks submitted passwords against that hash during authentication.",
      bullets: [
        "Never store passwords as plain text.",
        "Use create_user() or set_password().",
        "Django provides password hashing tools.",
        "A password hash is not the original password.",
        "Do not print or expose passwords in application pages or logs."
      ]
    },
    {
      kicker: "Admin User",
      title: "Create a Superuser",
      body: "A superuser is an account with all permissions. Developers commonly create one to manage the Django admin site.",
      code: "python manage.py createsuperuser",
      language: "bash",
      output: "Username: admin\nEmail address: admin@example.com\nPassword: ********\nPassword (again): ********\nSuperuser created successfully.",
      note: "The displayed prompts and output can vary. A superuser should be kept secure and should not be used as an ordinary account."
    },
    {
      kicker: "Registration",
      title: "What Is User Registration?",
      body: "Registration is the process of creating a new user account. A registration form usually collects a username and password, and may also collect an email address.",
      bullets: [
        "User enters account information.",
        "The application validates the information.",
        "The application checks whether the username is available.",
        "The account is created if the information is valid."
      ]
    },
    {
      kicker: "UserCreationForm",
      title: "Django Provides UserCreationForm",
      body: "Django provides UserCreationForm to create user accounts. It includes username, password, and password confirmation fields with built-in validation.",
      code: "from django.contrib.auth.forms import UserCreationForm\n\n\nclass RegisterForm(UserCreationForm):\n    pass",
      language: "python",
      note: "UserCreationForm already includes useful password validation and confirmation."
    },
    {
      kicker: "Registration Form",
      title: "Create a Registration View",
      body: "The registration view displays an empty form for GET requests and processes submitted information for POST requests.",
      code: "# accounts/views.py\nfrom django.shortcuts import render, redirect\nfrom django.contrib.auth.forms import UserCreationForm\n\n\ndef register(request):\n    if request.method == \"POST\":\n        form = UserCreationForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"login\")\n    else:\n        form = UserCreationForm()\n\n    return render(request, \"accounts/register.html\", {\n        \"form\": form\n    })",
      language: "python",
      note: "This example assumes the project has a URL named login. Registration does not automatically log the user in."
    },
    {
      kicker: "Registration Template",
      title: "Create the Registration Page",
      body: "The template displays the form fields and sends submitted information to the registration view using POST.",
      code: "<!-- accounts/templates/accounts/register.html -->\n<h1>Create an Account</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n\n    {{ form.as_p }}\n\n    <button type=\"submit\">Register</button>\n</form>\n\n<a href=\"{% url 'login' %}\">Already have an account?</a>",
      language: "html",
      note: "The CSRF token protects the form against cross-site request forgery."
    },
    {
      kicker: "Login",
      title: "What Is Login?",
      body: "Login allows an existing user to enter the application. The user submits credentials, and Django checks whether they are correct.",
      bullets: [
        "User enters username and password.",
        "Django checks the credentials.",
        "If they are correct, the user is authenticated.",
        "Django creates or updates the user's session.",
        "The user can access pages that require login."
      ]
    },
    {
      kicker: "Authentication Function",
      title: "What Does authenticate() Do?",
      body: "authenticate() checks the supplied credentials using Django's configured authentication backends. It returns a user object when authentication succeeds, otherwise it returns None.",
      code: "from django.contrib.auth import authenticate\n\nuser = authenticate(\n    username=\"ahmad\",\n    password=\"StrongExample123!\"\n)\n\nif user is not None:\n    print(\"Valid credentials\")\nelse:\n    print(\"Invalid credentials\")",
      language: "python",
      output: "Valid credentials",
      note: "The output assumes that the example user exists and the password matches."
    },
    {
      kicker: "Login Function",
      title: "What Does login() Do?",
      body: "After a user has been authenticated, login() stores the user's identity in the current session. This allows Django to recognize the user on later requests.",
      code: "from django.contrib.auth import authenticate, login\n\nuser = authenticate(\n    request,\n    username=\"ahmad\",\n    password=\"StrongExample123!\"\n)\n\nif user is not None:\n    login(request, user)\n    print(\"User logged in\")",
      language: "python",
      note: "authenticate() checks credentials. login() establishes the authenticated session."
    },
    {
      kicker: "Built-in Login View",
      title: "Use Django LoginView",
      body: "Django provides LoginView so developers do not need to write a login view from zero. It handles the standard login form and authentication process.",
      code: "# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"accounts/\", include(\"django.contrib.auth.urls\")),\n]",
      language: "python",
      note: "Including django.contrib.auth.urls provides named routes such as login, logout, password_change, and password_reset."
    },
    {
      kicker: "Login Template",
      title: "Create the Login Template",
      body: "Django's default LoginView looks for a template at registration/login.html unless you specify another template_name.",
      code: "<!-- templates/registration/login.html -->\n<h1>Login</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n\n    {{ form.as_p }}\n\n    <button type=\"submit\">Login</button>\n</form>\n\n<a href=\"{% url 'password_reset' %}\">\n    Forgot password?\n</a>",
      language: "html",
      note: "The template path is relative to a configured template directory. You can also set a custom template_name on LoginView."
    },
    {
      kicker: "Settings",
      title: "Configure Login Redirects",
      body: "Django allows you to define where users should go after successful login and logout.",
      code: "# config/settings.py\n\nLOGIN_REDIRECT_URL = \"dashboard\"\nLOGOUT_REDIRECT_URL = \"login\"\n\nLOGIN_URL = \"login\"",
      language: "python",
      note: "These values are URL names in this example. The project must define matching URL patterns."
    },
    {
      kicker: "Logout",
      title: "What Is Logout?",
      body: "Logout ends the current authenticated session. After logout, the user should no longer be treated as logged in.",
      bullets: [
        "The user clicks the logout action.",
        "The application ends the current session.",
        "The user is redirected to another page.",
        "Protected pages require authentication again."
      ]
    },
    {
      kicker: "Safe Logout",
      title: "Create a Logout Form",
      body: "Use a POST form for logout so that another website cannot simply cause a user's browser to log them out through an unwanted GET request.",
      code: "<form method=\"POST\" action=\"{% url 'logout' %}\">\n    {% csrf_token %}\n    <button type=\"submit\">Logout</button>\n</form>",
      language: "html",
      note: "Django's built-in LogoutView accepts POST requests. Use the CSRF token."
    },
    {
      kicker: "Sessions",
      title: "What Is a Session?",
      body: "A session allows an application to remember information about a user across multiple HTTP requests. Django uses sessions to maintain login state.",
      bullets: [
        "HTTP requests are normally independent.",
        "A session helps Django recognize a returning user.",
        "The browser stores a session identifier in a cookie.",
        "Django stores session data using the configured session backend.",
        "The session is used to maintain the authenticated login."
      ]
    },
    {
      kicker: "Current User",
      title: "Access the Logged-in User",
      body: "Django makes the current user available through request.user when authentication middleware is configured.",
      code: "# patients/views.py\nfrom django.http import HttpResponse\n\n\ndef dashboard(request):\n    if request.user.is_authenticated:\n        return HttpResponse(\n            f\"Welcome {request.user.username}\"\n        )\n\n    return HttpResponse(\"Please log in\")",
      language: "python",
      note: "For real applications, protect private views using login_required or an appropriate access-control mechanism."
    },
    {
      kicker: "Protect Pages",
      title: "Use login_required",
      body: "The login_required decorator protects a view. If a user is not authenticated, Django redirects them to the configured login page.",
      code: "# patients/views.py\nfrom django.contrib.auth.decorators import login_required\nfrom django.shortcuts import render\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"patients/dashboard.html\")",
      language: "python",
      note: "The default login URL is /accounts/login/ when using the included authentication URL configuration, unless LOGIN_URL is changed."
    },
    {
      kicker: "URL Configuration",
      title: "Create a Dashboard URL",
      body: "A protected view needs a URL pattern so the browser can request it.",
      code: "# patients/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"dashboard/\", views.dashboard, name=\"dashboard\"),\n]",
      language: "python",
      note: "Include patients.urls in the project URL configuration."
    },
    {
      kicker: "Template",
      title: "Display the Current Username",
      body: "In a template, Django provides the current user through the user variable when the standard authentication context processor is enabled.",
      code: "<h1>Dashboard</h1>\n\n<p>Welcome, {{ user.username }}</p>\n\n{% if user.is_authenticated %}\n    <p>You are logged in.</p>\n{% else %}\n    <p>Please log in.</p>\n{% endif %}",
      language: "html",
      note: "The standard Django project template configuration includes the authentication context processor."
    },
    {
      kicker: "Permissions",
      title: "Users and Permissions",
      body: "Authentication identifies the user, while permissions control access to specific actions. Django provides permissions for models and supports custom permissions.",
      bullets: [
        "View permission: can view records.",
        "Add permission: can create records.",
        "Change permission: can update records.",
        "Delete permission: can delete records.",
        "Permissions can be assigned to users or groups."
      ]
    },
    {
      kicker: "Groups",
      title: "What Are User Groups?",
      body: "Groups allow developers to assign a collection of permissions to multiple users. This is useful when many users have the same job responsibilities.",
      bullets: [
        "Create a Doctors group.",
        "Create a Receptionists group.",
        "Assign suitable permissions to each group.",
        "Add users to the appropriate groups.",
        "Users receive permissions assigned to their groups."
      ]
    },
    {
      kicker: "Check Permissions",
      title: "Check a User's Permission",
      body: "Django provides has_perm() to check whether a user has a particular permission.",
      code: "if request.user.has_perm(\"patients.view_patient\"):\n    print(\"User can view patients\")\nelse:\n    print(\"Permission denied\")",
      language: "python",
      note: "The permission must exist and be assigned to the user or one of their groups. Replace patients with your actual application label."
    },
    {
      kicker: "Important Security",
      title: "Authentication Is Not Enough",
      body: "A logged-in user should not automatically have access to every record. Applications must also check permissions and ownership.",
      bullets: [
        "Protect private pages.",
        "Check user permissions before sensitive actions.",
        "Restrict access to records when necessary.",
        "Never expose passwords.",
        "Use HTTPS in production.",
        "Use secure cookie and session settings in production."
      ]
    },
    {
      kicker: "Custom User Model",
      title: "Can We Create Our Own User Model?",
      body: "Django supports custom user models. A project may need extra account fields or a different login identifier. For a new project, decide whether to use a custom user model before running the first migrations.",
      bullets: [
        "Django provides a default User model.",
        "A custom model can add application-specific fields.",
        "Set AUTH_USER_MODEL in settings.py.",
        "Use settings.AUTH_USER_MODEL in model relationships.",
        "Changing user models after migrations can be complicated."
      ],
      note: "For this beginner lesson, use Django's default User model. Learn custom user models in a separate advanced lesson."
    },
    {
      kicker: "Common Mistakes",
      title: "Mistakes to Avoid",
      body: "Authentication mistakes can prevent users from logging in or expose private application data.",
      bullets: [
        "Storing passwords as plain text.",
        "Using create() instead of create_user() for passwords.",
        "Confusing authenticate() with login().",
        "Forgetting to run migrations.",
        "Forgetting the CSRF token in POST forms.",
        "Forgetting to protect private views.",
        "Allowing every logged-in user to access all records.",
        "Using GET links for logout."
      ]
    },
    {
      kicker: "Practical Review",
      title: "Complete Authentication Flow",
      body: "A typical application uses registration, login, sessions, protected pages, and logout.",
      bullets: [
        "1. A user registers an account.",
        "2. Django validates the registration form.",
        "3. Django creates the account securely.",
        "4. The user logs in.",
        "5. Django maintains the authenticated session.",
        "6. The user accesses protected pages.",
        "7. The user logs out."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Django provides a built-in authentication system that helps developers manage users and protect application pages.",
      bullets: [
        "User accounts identify application users.",
        "Authentication checks identity.",
        "Authorization checks permissions.",
        "UserCreationForm helps register users.",
        "authenticate() checks credentials.",
        "login() establishes an authenticated session.",
        "logout() ends the session.",
        "login_required protects views.",
        "Groups and permissions control access."
      ]
    }
  ],

  example: {
    explanation: "Build a simple Django account system using Django's built-in authentication tools. Users can register, log in, view a protected dashboard, and log out. This example uses Django's default User model and built-in authentication URLs.",

    code: "# 1. Create the accounts application\n# python manage.py startapp accounts\n\n# 2. Add accounts to INSTALLED_APPS in config/settings.py\nINSTALLED_APPS = [\n    # Default Django applications...\n    \"accounts\",\n]\n\n# 3. config/settings.py\nLOGIN_URL = \"login\"\nLOGIN_REDIRECT_URL = \"dashboard\"\nLOGOUT_REDIRECT_URL = \"login\"\n\n# 4. accounts/views.py\nfrom django.shortcuts import render, redirect\nfrom django.contrib.auth.forms import UserCreationForm\nfrom django.contrib.auth.decorators import login_required\n\n\ndef register(request):\n    if request.method == \"POST\":\n        form = UserCreationForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"login\")\n    else:\n        form = UserCreationForm()\n\n    return render(request, \"accounts/register.html\", {\n        \"form\": form\n    })\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"accounts/dashboard.html\")\n\n\n# 5. accounts/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"register/\", views.register, name=\"register\"),\n    path(\"dashboard/\", views.dashboard, name=\"dashboard\"),\n]\n\n\n# 6. config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"accounts/\", include(\"django.contrib.auth.urls\")),\n    path(\"\", include(\"accounts.urls\")),\n]\n\n\n# 7. accounts/templates/accounts/register.html\n<h1>Register</h1>\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Create Account</button>\n</form>\n\n<a href=\"{% url 'login' %}\">Login</a>\n\n\n# 8. templates/registration/login.html\n<h1>Login</h1>\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Login</button>\n</form>\n\n<a href=\"{% url 'register' %}\">Create Account</a>\n\n\n# 9. accounts/templates/accounts/dashboard.html\n<h1>Dashboard</h1>\n<p>Welcome, {{ user.username }}!</p>\n\n<form method=\"POST\" action=\"{% url 'logout' %}\">\n    {% csrf_token %}\n    <button type=\"submit\">Logout</button>\n</form>\n\n\n# 10. Run migrations and start the server\n# python manage.py migrate\n# python manage.py runserver",
    language: "python",

    output: "Open http://127.0.0.1:8000/register/ and create an account.\n\nThen open the login page at:\nhttp://127.0.0.1:8000/accounts/login/\n\nAfter successful login, Django redirects to:\nhttp://127.0.0.1:8000/dashboard/\n\nThe dashboard displays the logged-in username.\n\nClick Logout to end the session.\n\nIf a user opens the dashboard without logging in, Django redirects the user to the login page."
  },

  commonMistakes: [
    "Confusing authentication with authorization.",
    "Storing passwords directly as plain text.",
    "Creating users with objects.create() and assigning a raw password.",
    "Forgetting to run migrations for Django authentication tables.",
    "Calling login() without first obtaining an authenticated user.",
    "Thinking authenticate() automatically logs a user in.",
    "Forgetting to include django.contrib.auth.urls or define a login URL.",
    "Putting the login template in the wrong directory.",
    "Forgetting the CSRF token in registration and login POST forms.",
    "Forgetting to protect private views with login_required.",
    "Assuming every logged-in user should access every record.",
    "Using a GET link for logout instead of a POST form.",
    "Changing to a custom user model after the project has already been migrated without planning.",
    "Using a superuser account for ordinary daily work."
  ],

  exercise: {
    question: "Create a basic Django authentication system for a clinic application. Users must be able to register with a username and password, log in, view a protected dashboard, and log out. The dashboard must display the current username. If a user is not logged in, they must not be able to access the dashboard.",
    hint: "Use UserCreationForm for registration, include django.contrib.auth.urls in the project URLs, create a dashboard view with @login_required, and create registration, login, and dashboard templates. Use POST and {% csrf_token %} for forms."
  },

  solution: {
    explanation: "The solution uses Django's built-in authentication system. Registration creates a user through UserCreationForm. Django's built-in LoginView handles login. The dashboard is protected with login_required. The logout form sends a POST request with a CSRF token.",

    code: "# accounts/views.py\nfrom django.shortcuts import render, redirect\nfrom django.contrib.auth.forms import UserCreationForm\nfrom django.contrib.auth.decorators import login_required\n\n\ndef register(request):\n    if request.method == \"POST\":\n        form = UserCreationForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"login\")\n    else:\n        form = UserCreationForm()\n\n    return render(request, \"accounts/register.html\", {\n        \"form\": form\n    })\n\n\n@login_required\ndef dashboard(request):\n    return render(request, \"accounts/dashboard.html\")\n\n\n# accounts/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"register/\", views.register, name=\"register\"),\n    path(\"dashboard/\", views.dashboard, name=\"dashboard\"),\n]\n\n\n# config/urls.py\nfrom django.contrib import admin\nfrom django.urls import path, include\n\nurlpatterns = [\n    path(\"admin/\", admin.site.urls),\n    path(\"accounts/\", include(\"django.contrib.auth.urls\")),\n    path(\"\", include(\"accounts.urls\")),\n]\n\n\n# config/settings.py\nLOGIN_URL = \"login\"\nLOGIN_REDIRECT_URL = \"dashboard\"\nLOGOUT_REDIRECT_URL = \"login\"\n\n\n# accounts/templates/accounts/register.html\n<h1>Register</h1>\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Register</button>\n</form>\n\n\n# templates/registration/login.html\n<h1>Login</h1>\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Login</button>\n</form>\n\n\n# accounts/templates/accounts/dashboard.html\n<h1>Clinic Dashboard</h1>\n<p>Welcome, {{ user.username }}!</p>\n\n<form method=\"POST\" action=\"{% url 'logout' %}\">\n    {% csrf_token %}\n    <button type=\"submit\">Logout</button>\n</form>",
    output: "1. Visit /register/ and create an account.\n2. Visit /accounts/login/ and enter the username and password.\n3. Django redirects to /dashboard/ after successful login.\n4. The dashboard displays the current username.\n5. Click Logout to end the session.\n6. Open /dashboard/ again. Django redirects to the login page because the user is no longer authenticated."
  },

  quiz: [
    {
      question: "What is a user in a web application?",
      options: [
        "A database table only",
        "A person with an account in the application",
        "A Python package",
        "An HTML tag"
      ],
      answer: 1,
      explanation: "A user is a person who has an account and can interact with an application."
    },
    {
      question: "What is authentication?",
      options: [
        "Checking a user's identity",
        "Deleting a user",
        "Changing CSS",
        "Creating a database table"
      ],
      answer: 0,
      explanation: "Authentication checks whether the user is who they claim to be."
    },
    {
      question: "What is authorization?",
      options: [
        "Checking a user's identity only",
        "Checking what an authenticated user is allowed to do",
        "Creating a password",
        "Starting a Django server"
      ],
      answer: 1,
      explanation: "Authorization determines what actions and resources a user is allowed to access."
    },
    {
      question: "Which Django model is used by the default authentication system?",
      options: [
        "Product",
        "User",
        "Request",
        "Template"
      ],
      answer: 1,
      explanation: "Django provides a built-in User model for managing user accounts."
    },
    {
      question: "Which method safely creates a user with a hashed password?",
      options: [
        "objects.create()",
        "objects.create_user()",
        "objects.delete()",
        "objects.filter()"
      ],
      answer: 1,
      explanation: "create_user() handles password hashing when creating a user."
    },
    {
      question: "What does authenticate() do?",
      options: [
        "Checks user credentials",
        "Deletes the user",
        "Creates an HTML page",
        "Logs out every user"
      ],
      answer: 0,
      explanation: "authenticate() checks credentials and returns a user when authentication succeeds."
    },
    {
      question: "What does login(request, user) do?",
      options: [
        "Creates a database table",
        "Establishes an authenticated session",
        "Deletes a password",
        "Creates a template"
      ],
      answer: 1,
      explanation: "login() stores the user's identity in the current session."
    },
    {
      question: "Which Django form helps create new user accounts?",
      options: [
        "UserCreationForm",
        "LoginView",
        "HttpResponse",
        "ModelAdmin"
      ],
      answer: 0,
      explanation: "UserCreationForm provides fields and validation for creating a user account."
    },
    {
      question: "Which decorator protects a view from unauthenticated users?",
      options: [
        "@admin",
        "@login_required",
        "@csrf_exempt",
        "@staticmethod"
      ],
      answer: 1,
      explanation: "login_required redirects unauthenticated users to the login page."
    },
    {
      question: "What does request.user represent?",
      options: [
        "The current user associated with the request",
        "The database password",
        "The current HTML template",
        "The server's IP address"
      ],
      answer: 0,
      explanation: "Django makes the current user available through request.user."
    },
    {
      question: "What is a Django session used for?",
      options: [
        "Remembering information across requests",
        "Styling HTML",
        "Creating Python classes",
        "Deleting database migrations"
      ],
      answer: 0,
      explanation: "Sessions help Django maintain information such as a user's authenticated state across requests."
    },
    {
      question: "What is a superuser?",
      options: [
        "A user with all permissions",
        "A user without a password",
        "A user who cannot log in",
        "A normal HTML form"
      ],
      answer: 0,
      explanation: "A superuser has all permissions and can manage the Django administration site."
    },
    {
      question: "Which method is suitable for ending a login session?",
      options: [
        "logout()",
        "authenticate()",
        "create_user()",
        "is_valid()"
      ],
      answer: 0,
      explanation: "logout() ends the current authenticated session."
    },
    {
      question: "How should a standard Django logout form submit?",
      options: [
        "Using GET without a token",
        "Using POST with a CSRF token",
        "Using a CSS file",
        "Using a database migration"
      ],
      answer: 1,
      explanation: "Use a POST form with the CSRF token for the built-in Django logout view."
    },
    {
      question: "What is the purpose of a user group?",
      options: [
        "To assign common permissions to multiple users",
        "To replace the database",
        "To store HTML pages",
        "To disable authentication"
      ],
      answer: 0,
      explanation: "Groups make it easier to assign the same permissions to users with similar responsibilities."
    }
  ],

  takeaways: [
    "A user is a person with an account in an application.",
    "Authentication checks the user's identity.",
    "Authorization determines what a user is allowed to do.",
    "Django provides a built-in authentication system.",
    "UserCreationForm helps create user accounts.",
    "create_user() safely hashes a new user's password.",
    "authenticate() checks login credentials.",
    "login() establishes an authenticated session.",
    "logout() ends the current session.",
    "login_required protects private views.",
    "Django sessions help maintain login state across requests.",
    "Groups and permissions control access to application features.",
    "A logged-in user does not automatically have permission to access every record."
  ],

  teacherNotes: "Teaching plan: Start by asking students how they log in to websites and why websites need accounts. Use the clinic example with doctors, receptionists, and administrators. Explain authentication and authorization separately because students often confuse them. First show Django's default User model and create a test user with create_user() in the Django shell. Explain why passwords must never be stored as plain text. Then demonstrate UserCreationForm for registration. Introduce Django's built-in authentication URLs and LoginView instead of immediately writing a custom login system. Explain authenticate() versus login() carefully: one checks credentials and the other establishes the session. Demonstrate logout using a POST form and CSRF token. Finally protect a dashboard with login_required and show students that a user who is not logged in cannot open it. Mention groups and permissions as the next step, but do not build a complicated role-based system in this beginner lesson. Use test accounts only and never share real passwords during class.",

  teachingTime: "90-110 minutes"
};
