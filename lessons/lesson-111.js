
window.lessonData = window.lessonData || {};
window.lessonData[111] = {
  id: 111,
  title: "Authorization",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "Authorization is the process of deciding what an authenticated user is allowed to access or do in an application. Django provides a permissions and groups system that allows developers to control access to application features and data.",

  definition: "Authorization is the process of checking whether a user has permission to perform a specific action or access a particular resource.",

  whyItMatters: "Not every user should have the same access. In a clinic system, a receptionist may register patients, a doctor may view medical records, and an administrator may manage users. Authorization protects sensitive information and prevents users from performing actions outside their responsibilities.",

  objectives: [
    "Define authorization and explain why it is necessary.",
    "Understand the difference between authentication and authorization.",
    "Understand Django's built-in permission system.",
    "Explain add, view, change, and delete permissions.",
    "Check permissions using has_perm().",
    "Protect views using permission_required.",
    "Understand user groups and their advantages.",
    "Assign permissions to users and groups.",
    "Create custom model permissions.",
    "Understand the difference between staff users and superusers.",
    "Handle unauthorized access using PermissionDenied.",
    "Understand the limitations of Django's built-in object-level permissions."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is Authorization?",
      body: "Authorization determines what an authenticated user is allowed to do in an application. It checks whether the user has permission to perform a particular action.",
      bullets: [
        "Can the user view patient records?",
        "Can the user create a new patient?",
        "Can the user update patient information?",
        "Can the user delete a patient record?",
        "Can the user manage other accounts?"
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Authorization in a Clinic",
      body: "Imagine a clinic application with doctors, receptionists, and administrators. All three can log in, but they should not have the same permissions.",
      bullets: [
        "Receptionist: register patients and appointments.",
        "Doctor: view and update authorized medical records.",
        "Administrator: manage users and system settings.",
        "Each user receives permissions based on their responsibilities."
      ]
    },
    {
      kicker: "Important Difference",
      title: "Authentication vs Authorization",
      body: "Authentication and authorization are different security processes. Authentication identifies the user, while authorization checks the user's access rights.",
      bullets: [
        "Authentication: Who are you?",
        "Authorization: What are you allowed to do?",
        "Login is part of authentication.",
        "Permissions are part of authorization."
      ],
      note: "A user can be authenticated successfully but still be denied access to a particular page."
    },
    {
      kicker: "Why It Matters",
      title: "Why Do Applications Need Authorization?",
      body: "Without authorization, every logged-in user might be able to access information or perform actions that should be restricted.",
      bullets: [
        "Protect private information.",
        "Prevent unauthorized changes.",
        "Separate employee responsibilities.",
        "Control access to sensitive operations.",
        "Reduce accidental or intentional misuse."
      ]
    },
    {
      kicker: "Django",
      title: "Django Permission System",
      body: "Django provides a built-in permission system. Developers can assign permissions directly to users or organize permissions into groups.",
      bullets: [
        "Permissions define allowed actions.",
        "Users can receive permissions directly.",
        "Groups collect permissions for multiple users.",
        "Django provides tools to check permissions.",
        "Custom permissions can be added to models."
      ]
    },
    {
      kicker: "Default Permissions",
      title: "Four Default Model Permissions",
      body: "Django normally creates four standard permissions for each model when migrations are applied.",
      bullets: [
        "add: permission to add a new record.",
        "view: permission to view records.",
        "change: permission to update records.",
        "delete: permission to delete records."
      ],
      note: "The default permission names include the application label and model name."
    },
    {
      kicker: "Permission Example",
      title: "Patient Permissions",
      body: "Suppose our Django application contains a Patient model. Django normally creates these permissions for it.",
      bullets: [
        "patients.add_patient",
        "patients.view_patient",
        "patients.change_patient",
        "patients.delete_patient"
      ],
      note: "Here, patients is the application label and patient is the model name."
    },
    {
      kicker: "Permission Names",
      title: "Understand Permission Names",
      body: "A Django permission is commonly written using three parts: application label, action, and model name.",
      code: "patients.view_patient\n\npatients.add_patient\n\npatients.change_patient\n\npatients.delete_patient",
      language: "text",
      note: "The format is app_label.codename. The codename usually contains the action and model name."
    },
    {
      kicker: "Check Permissions",
      title: "Use has_perm()",
      body: "Django provides has_perm() to check whether the current user has a particular permission.",
      code: "if request.user.has_perm(\"patients.view_patient\"):\n    print(\"Access allowed\")\nelse:\n    print(\"Access denied\")",
      language: "python",
      output: "Access allowed",
      note: "This output assumes the permission has been assigned to the user or one of their groups, or the user is a superuser."
    },
    {
      kicker: "Check Permissions",
      title: "Check Multiple Permissions",
      body: "A user may need more than one permission to perform an operation. You can check each permission separately.",
      code: "can_view = request.user.has_perm(\n    \"patients.view_patient\"\n)\n\ncan_change = request.user.has_perm(\n    \"patients.change_patient\"\n)\n\nif can_view and can_change:\n    print(\"User can view and update patients\")",
      language: "python",
      output: "User can view and update patients",
      note: "Both permissions must be granted for this condition to be true."
    },
    {
      kicker: "Protect Views",
      title: "Use permission_required",
      body: "Django provides permission_required to protect a view. A user must have the specified permission before accessing the view.",
      code: "from django.contrib.auth.decorators import permission_required\nfrom django.shortcuts import render\n\n\n@permission_required(\"patients.view_patient\")\ndef patient_list(request):\n    return render(request, \"patients/patient_list.html\")",
      language: "python",
      note: "By default, users without the permission are redirected to the login page if they are not authenticated. Authenticated users without permission receive a 403 response."
    },
    {
      kicker: "Permission Required",
      title: "Require More Than One Permission",
      body: "You can provide multiple permission names to permission_required. By default, the user must have all the listed permissions.",
      code: "from django.contrib.auth.decorators import permission_required\n\n\n@permission_required([\n    \"patients.view_patient\",\n    \"patients.change_patient\"\n])\ndef patient_edit(request, patient_id):\n    pass",
      language: "python",
      note: "This example checks both permissions. The view still needs to retrieve and process the patient record."
    },
    {
      kicker: "Permission Required",
      title: "Return a 403 Instead of Redirecting",
      body: "Sometimes an application should show an access-denied response instead of redirecting the user. Set raise_exception=True to raise PermissionDenied.",
      code: "@permission_required(\n    \"patients.delete_patient\",\n    raise_exception=True\n)\ndef patient_delete(request, patient_id):\n    pass",
      language: "python",
      note: "Django handles PermissionDenied as an HTTP 403 Forbidden response."
    },
    {
      kicker: "HTTP Status",
      title: "What Does 403 Forbidden Mean?",
      body: "HTTP 403 means the server understood the request but refuses to allow access. It is commonly used when a user is authenticated but lacks the required permission.",
      bullets: [
        "200: request succeeded.",
        "302: redirect to another page.",
        "401: authentication is required or failed, depending on the authentication scheme.",
        "403: access is forbidden.",
        "404: requested resource was not found."
      ],
      note: "A 403 response is different from a 404 response. A 404 means the requested resource could not be found."
    },
    {
      kicker: "Groups",
      title: "What Is a User Group?",
      body: "A group is a collection of users that share common permissions. Instead of assigning the same permissions to every user individually, developers can assign permissions to a group.",
      bullets: [
        "Create a Doctors group.",
        "Create a Receptionists group.",
        "Assign permissions to each group.",
        "Add users to the appropriate groups.",
        "Group members receive the group's permissions."
      ]
    },
    {
      kicker: "Why Groups?",
      title: "Why Should We Use Groups?",
      body: "Groups make permission management easier when an application has many users with similar responsibilities.",
      bullets: [
        "Avoid repeating the same permission assignments.",
        "Manage several users together.",
        "Change group permissions in one place.",
        "Organize users by their responsibilities.",
        "Make application access easier to maintain."
      ]
    },
    {
      kicker: "Create Group",
      title: "Create a Group Using Django Shell",
      body: "You can create groups using Django's built-in Group model.",
      code: "python manage.py shell\n\nfrom django.contrib.auth.models import Group\n\ndoctors = Group.objects.create(name=\"Doctors\")\n\nprint(doctors.name)",
      language: "python",
      output: "Doctors",
      note: "Group names should be unique for your application. In real projects, get_or_create() can avoid duplicate creation."
    },
    {
      kicker: "Assign Permissions",
      title: "Assign Permissions to a Group",
      body: "Django provides the Permission model. You can find a permission and assign it to a group.",
      code: "from django.contrib.auth.models import Group, Permission\n\n\ndoctors, created = Group.objects.get_or_create(\n    name=\"Doctors\"\n)\n\npermission = Permission.objects.get(\n    content_type__app_label=\"patients\",\n    codename=\"view_patient\"\n)\n\ndoctors.permissions.add(permission)",
      language: "python",
      note: "The patients application must be installed, the Patient model must exist, and its migrations must have been applied."
    },
    {
      kicker: "Add Users",
      title: "Add a User to a Group",
      body: "After creating a group and assigning permissions, you can add users to that group.",
      code: "from django.contrib.auth.models import User, Group\n\nuser = User.objects.get(username=\"ahmad\")\ndoctors = Group.objects.get(name=\"Doctors\")\n\nuser.groups.add(doctors)",
      language: "python",
      output: "Ahmad is now a member of the Doctors group.",
      note: "The user receives the permissions assigned to the group."
    },
    {
      kicker: "User Permissions",
      title: "Assign a Permission Directly to a User",
      body: "Django also allows permissions to be assigned directly to an individual user.",
      code: "from django.contrib.auth.models import User, Permission\n\nuser = User.objects.get(username=\"ahmad\")\n\npermission = Permission.objects.get(\n    content_type__app_label=\"patients\",\n    codename=\"view_patient\"\n)\n\nuser.user_permissions.add(permission)",
      language: "python",
      note: "Direct assignment is useful for special cases. Groups are often easier to manage when many users share the same responsibilities."
    },
    {
      kicker: "Effective Permissions",
      title: "Where Does a User Get Permissions?",
      body: "A user's effective permissions can come from direct assignments and group membership. Django checks these permissions through its permission system.",
      bullets: [
        "Permissions assigned directly to the user.",
        "Permissions assigned to the user's groups.",
        "Superusers are treated as having all permissions.",
        "Inactive users are not treated as ordinary active users by the default ModelBackend."
      ]
    },
    {
      kicker: "Superuser",
      title: "What Is a Superuser?",
      body: "A superuser is an account that has all permissions in Django's standard permission system.",
      bullets: [
        "Can pass standard model permission checks.",
        "Can access the Django admin when the account is active and staff-enabled.",
        "Is intended for trusted administrators.",
        "Should not be used as an ordinary employee account."
      ]
    },
    {
      kicker: "Staff User",
      title: "What Is is_staff?",
      body: "The is_staff field determines whether a user can access the Django admin site, subject to the other required conditions and permissions.",
      bullets: [
        "is_staff=True: allows access to the admin site.",
        "is_superuser=True: grants all permissions in the standard permission system.",
        "A staff user is not automatically a superuser.",
        "A staff user may still have limited admin permissions."
      ]
    },
    {
      kicker: "Custom Permissions",
      title: "Create Custom Model Permissions",
      body: "Sometimes the default add, view, change, and delete permissions are not enough. Django allows developers to define additional model permissions.",
      code: "class Patient(models.Model):\n    name = models.CharField(max_length=100)\n\n    class Meta:\n        permissions = [\n            (\"view_sensitive_records\", \"Can view sensitive records\"),\n            (\"approve_patient\", \"Can approve patients\"),\n        ]",
      language: "python",
      note: "These permissions are created when the relevant migrations are applied."
    },
    {
      kicker: "Custom Permission",
      title: "Check a Custom Permission",
      body: "Custom permissions can be checked using the same has_perm() method as standard permissions.",
      code: "if request.user.has_perm(\n    \"patients.approve_patient\"\n):\n    print(\"User can approve patients\")\nelse:\n    print(\"Approval not allowed\")",
      language: "python",
      note: "The permission must exist and be assigned to the user or one of their groups."
    },
    {
      kicker: "Access Control",
      title: "Authentication Is Not Enough",
      body: "Checking whether a user is logged in does not tell us whether they can access a specific action or record. A secure application needs both authentication and authorization.",
      bullets: [
        "First identify the user.",
        "Then check the required permission.",
        "Check whether the user can access the specific record.",
        "Reject requests that are not allowed.",
        "Apply access checks in the backend, not only in the interface."
      ]
    },
    {
      kicker: "Object Access",
      title: "What Is Object-Level Authorization?",
      body: "Sometimes a user may have permission to view patient records in general but should only view records assigned to them. This requires checking access to a specific object.",
      bullets: [
        "A doctor may view their assigned patients.",
        "Another doctor may not view those same records.",
        "The application checks the record's ownership or assignment.",
        "A general model permission alone may not be enough."
      ],
      note: "Django's built-in ModelBackend does not provide a complete object-level permission system. Developers must implement object access checks or use a suitable additional package."
    },
    {
      kicker: "Object Access",
      title: "Check Record Ownership",
      body: "A simple ownership check can prevent a user from viewing another user's records. The application should retrieve the record and verify that the current user is allowed to access it.",
      code: "from django.shortcuts import get_object_or_404\nfrom django.core.exceptions import PermissionDenied\n\n\npatient = get_object_or_404(Patient, pk=patient_id)\n\nif patient.doctor_id != request.user.id:\n    raise PermissionDenied\n\n# Continue with the authorized patient record",
      language: "python",
      note: "This example assumes Patient has a doctor ForeignKey that points to the user model. Your actual model may use a different relationship."
    },
    {
      kicker: "Admin Interface",
      title: "Authorization in Django Admin",
      body: "Django admin uses staff status and model permissions to control what staff users can do in the administration interface.",
      bullets: [
        "A staff user can enter the admin site.",
        "Model permissions determine available operations.",
        "A user with view permission can view records.",
        "A user with change permission can update records.",
        "Admin access should be assigned carefully."
      ]
    },
    {
      kicker: "Templates",
      title: "Show Features Based on Permissions",
      body: "Templates can display different links or buttons based on a user's permissions. However, hiding a button is not a replacement for backend authorization.",
      code: "{% if perms.patients.add_patient %}\n    <a href=\"{% url 'patient_create' %}\">\n        Add Patient\n    </a>\n{% endif %}\n\n{% if perms.patients.view_patient %}\n    <a href=\"{% url 'patient_list' %}\">\n        View Patients\n    </a>\n{% endif %}",
      language: "html",
      note: "Always protect the corresponding view as well. A user could manually enter a URL."
    },
    {
      kicker: "Security",
      title: "Authorization Security Rules",
      body: "Authorization must be checked on the server for every protected operation. The frontend cannot be trusted to enforce access rules.",
      bullets: [
        "Check permissions inside backend views or services.",
        "Check record ownership where necessary.",
        "Do not rely only on hidden buttons.",
        "Give users only the permissions they need.",
        "Do not make every employee a superuser.",
        "Test both allowed and denied access."
      ]
    },
    {
      kicker: "Common Mistakes",
      title: "Authorization Mistakes",
      body: "Authorization errors can expose private data or allow users to perform actions they should not be able to perform.",
      bullets: [
        "Confusing authentication with authorization.",
        "Thinking login_required checks permissions.",
        "Thinking is_staff means superuser.",
        "Giving every user all permissions.",
        "Checking permissions only in templates.",
        "Forgetting object ownership checks.",
        "Assuming Django's default backend handles all object-level permissions.",
        "Forgetting to run migrations after adding custom permissions."
      ]
    },
    {
      kicker: "Practical Review",
      title: "Complete Authorization Process",
      body: "A secure clinic application checks identity and permissions before allowing sensitive operations.",
      bullets: [
        "1. User logs in.",
        "2. Django identifies the user.",
        "3. The user requests a protected action.",
        "4. The application checks the required permission.",
        "5. The application checks access to the specific record if needed.",
        "6. The action is allowed or rejected."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Authorization controls access to application features and data. Django provides permissions, groups, and decorators to help implement it.",
      bullets: [
        "Authentication identifies the user.",
        "Authorization checks access rights.",
        "Django creates four default model permissions.",
        "has_perm() checks a permission.",
        "permission_required protects views.",
        "Groups organize permissions.",
        "Custom permissions support special actions.",
        "Object-level access requires additional checks.",
        "Backend authorization is essential."
      ]
    }
  ],

  example: {
    explanation: "Create a simple authorization system for a clinic application. A receptionist group can add and view patients. A doctor group can view and change patient records. The dashboard checks permissions before showing protected information. This example demonstrates groups, permissions, and permission_required.",

    code: "# 1. Example Patient model\n# patients/models.py\n\nfrom django.db import models\n\n\nclass Patient(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name\n\n\n# 2. Run migrations\n# python manage.py makemigrations\n# python manage.py migrate\n\n\n# 3. Create groups and assign permissions\n# python manage.py shell\n\nfrom django.contrib.auth.models import Group, Permission\nfrom django.contrib.contenttypes.models import ContentType\nfrom patients.models import Patient\n\ncontent_type = ContentType.objects.get_for_model(Patient)\n\nreceptionists, created = Group.objects.get_or_create(\n    name=\"Receptionists\"\n)\n\ndoctors, created = Group.objects.get_or_create(\n    name=\"Doctors\"\n)\n\nadd_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"add_patient\"\n)\n\nview_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"view_patient\"\n)\n\nchange_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"change_patient\"\n)\n\nreceptionists.permissions.add(\n    add_patient,\n    view_patient\n)\n\ndoctors.permissions.add(\n    view_patient,\n    change_patient\n)\n\n\n# 4. Add users to groups\nfrom django.contrib.auth.models import User\n\nahmad = User.objects.get(username=\"ahmad\")\nsara = User.objects.get(username=\"sara\")\n\nahmad.groups.add(doctors)\nsara.groups.add(receptionists)\n\n\n# 5. Check permissions\nprint(ahmad.has_perm(\"patients.view_patient\"))\nprint(ahmad.has_perm(\"patients.change_patient\"))\nprint(sara.has_perm(\"patients.add_patient\"))\nprint(sara.has_perm(\"patients.delete_patient\"))\n\n\n# 6. Protect views\n# patients/views.py\n\nfrom django.contrib.auth.decorators import permission_required\nfrom django.shortcuts import render\nfrom .models import Patient\n\n\n@permission_required(\"patients.view_patient\")\ndef patient_list(request):\n    patients = Patient.objects.all()\n    return render(request, \"patients/patient_list.html\", {\n        \"patients\": patients\n    })\n\n\n@permission_required(\"patients.add_patient\")\ndef patient_create(request):\n    pass\n\n\n@permission_required(\"patients.change_patient\")\ndef patient_update(request, patient_id):\n    pass\n\n\n@permission_required(\"patients.delete_patient\")\ndef patient_delete(request, patient_id):\n    pass\n\n\n# 7. Example template\n# patients/templates/patients/patient_list.html\n\n<h1>Patients</h1>\n\n{% if perms.patients.add_patient %}\n    <a href=\"{% url 'patient_create' %}\">Add Patient</a>\n{% endif %}\n\n<ul>\n    {% for patient in patients %}\n        <li>{{ patient.name }} - {{ patient.age }}</li>\n    {% empty %}\n        <li>No patients found.</li>\n    {% endfor %}\n</ul>",
    language: "python",

    output: "Expected permission results, assuming Ahmad belongs to Doctors and Sara belongs to Receptionists:\n\nAhmad has patients.view_patient: True\nAhmad has patients.change_patient: True\nSara has patients.add_patient: True\nSara has patients.delete_patient: False\n\nThe receptionist can add and view patients but cannot delete them. The doctor can view and update patients but does not automatically receive permission to add or delete them.\n\nNote: If you run the permission checks in the same shell immediately after changing permissions, reload the user objects before checking again because Django may cache permissions on a user instance."
  },

  commonMistakes: [
    "Confusing authentication with authorization.",
    "Thinking a successful login grants access to every feature.",
    "Thinking login_required checks model permissions.",
    "Using incorrect permission names.",
    "Forgetting the application label in permission names.",
    "Forgetting to apply migrations before retrieving default permissions.",
    "Assuming staff users are automatically superusers.",
    "Assigning every permission directly to every user.",
    "Forgetting to add users to their groups.",
    "Hiding buttons in templates without protecting backend views.",
    "Assuming Django's default ModelBackend provides full object-level permissions.",
    "Forgetting to check whether the current user owns or is assigned to a record.",
    "Adding custom model permissions but forgetting to run migrations.",
    "Using superuser accounts for ordinary daily work."
  ],

  exercise: {
    question: "Create an authorization system for a clinic application with two groups: Doctors and Receptionists. Doctors should be able to view and update patients. Receptionists should be able to add and view patients. Neither group should automatically receive delete permission. Create both groups, assign the correct permissions, add test users to the groups, and protect the patient views using permission_required. Test the permissions of both users.",

    hint: "Use Group.objects.get_or_create(), Permission.objects.get(), group.permissions.add(), and user.groups.add(). Use has_perm() to test permissions. Protect the patient list with patients.view_patient, the create view with patients.add_patient, and the update view with patients.change_patient."
  },

  solution: {
    explanation: "The solution creates two groups and assigns the required permissions. Ahmad belongs to Doctors and Sara belongs to Receptionists. The permission checks demonstrate that each user receives the permissions assigned to their group, without automatically receiving delete permission.",

    code: "from django.contrib.auth.models import Group, Permission, User\nfrom django.contrib.contenttypes.models import ContentType\nfrom patients.models import Patient\n\n\ncontent_type = ContentType.objects.get_for_model(Patient)\n\n# Create groups\ndoctors, _ = Group.objects.get_or_create(name=\"Doctors\")\nreceptionists, _ = Group.objects.get_or_create(name=\"Receptionists\")\n\n# Get permissions\nview_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"view_patient\"\n)\n\nadd_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"add_patient\"\n)\n\nchange_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"change_patient\"\n)\n\n# Assign permissions\ndoctors.permissions.add(view_patient, change_patient)\nreceptionists.permissions.add(view_patient, add_patient)\n\n# Add users to groups\nahmad = User.objects.get(username=\"ahmad\")\nsara = User.objects.get(username=\"sara\")\n\nahmad.groups.add(doctors)\nsara.groups.add(receptionists)\n\n# Reload users before checking permissions\nahmad = User.objects.get(pk=ahmad.pk)\nsara = User.objects.get(pk=sara.pk)\n\n# Test permissions\nprint(\"Ahmad can view:\", ahmad.has_perm(\"patients.view_patient\"))\nprint(\"Ahmad can update:\", ahmad.has_perm(\"patients.change_patient\"))\nprint(\"Ahmad can delete:\", ahmad.has_perm(\"patients.delete_patient\"))\n\nprint(\"Sara can view:\", sara.has_perm(\"patients.view_patient\"))\nprint(\"Sara can add:\", sara.has_perm(\"patients.add_patient\"))\nprint(\"Sara can delete:\", sara.has_perm(\"patients.delete_patient\"))",
    output: "Ahmad can view: True\nAhmad can update: True\nAhmad can delete: False\n\nSara can view: True\nSara can add: True\nSara can delete: False"
  },

  quiz: [
    {
      question: "What is authorization?",
      options: [
        "Checking a user's identity",
        "Checking what a user is allowed to do",
        "Creating a password",
        "Starting a server"
      ],
      answer: 1,
      explanation: "Authorization determines which actions and resources a user can access."
    },
    {
      question: "What is the main difference between authentication and authorization?",
      options: [
        "They mean exactly the same thing",
        "Authentication identifies the user; authorization checks access rights",
        "Authorization creates users",
        "Authentication deletes permissions"
      ],
      answer: 1,
      explanation: "Authentication verifies identity, while authorization controls access."
    },
    {
      question: "How many standard model permissions does Django normally create?",
      options: [
        "Two",
        "Three",
        "Four",
        "Six"
      ],
      answer: 2,
      explanation: "Django normally creates add, view, change, and delete permissions for each model."
    },
    {
      question: "Which permission allows viewing patient records?",
      options: [
        "patients.add_patient",
        "patients.view_patient",
        "patients.delete_patient",
        "patients.change_patient"
      ],
      answer: 1,
      explanation: "view_patient is the standard permission for viewing Patient records."
    },
    {
      question: "What does has_perm() do?",
      options: [
        "Creates a user",
        "Checks whether a user has a permission",
        "Deletes a group",
        "Starts a session"
      ],
      answer: 1,
      explanation: "has_perm() checks whether a user has a specified permission."
    },
    {
      question: "Which decorator can protect a view using a permission?",
      options: [
        "@login_required",
        "@permission_required",
        "@staticmethod",
        "@property"
      ],
      answer: 1,
      explanation: "permission_required checks whether the user has the specified permission."
    },
    {
      question: "What is a Django group?",
      options: [
        "A collection of users that can share permissions",
        "A database password",
        "An HTML form",
        "A Python function"
      ],
      answer: 0,
      explanation: "Groups make it easier to assign common permissions to multiple users."
    },
    {
      question: "Can a user receive permissions through group membership?",
      options: [
        "No",
        "Yes",
        "Only superusers can",
        "Only anonymous users can"
      ],
      answer: 1,
      explanation: "Users receive permissions assigned to their groups."
    },
    {
      question: "What does is_staff normally control?",
      options: [
        "Access to the Django admin site",
        "Whether the user is a superuser",
        "Whether the password is correct",
        "Whether the user can delete all records"
      ],
      answer: 0,
      explanation: "is_staff allows access to the Django admin site when the account is active and other required conditions are met."
    },
    {
      question: "What is a superuser?",
      options: [
        "A user with all standard Django permissions",
        "A user without a username",
        "A user who cannot log in",
        "A user with view permission only"
      ],
      answer: 0,
      explanation: "A superuser is treated as having all permissions by Django's standard permission system."
    },
    {
      question: "What does HTTP 403 mean?",
      options: [
        "Request succeeded",
        "Access is forbidden",
        "Page was not found",
        "Server started"
      ],
      answer: 1,
      explanation: "403 Forbidden means the server refuses to allow access."
    },
    {
      question: "What is a custom permission?",
      options: [
        "A permission created for a special application action",
        "A normal password",
        "An HTML button",
        "A database connection"
      ],
      answer: 0,
      explanation: "Custom permissions allow developers to define actions beyond the standard model permissions."
    },
    {
      question: "Does Django's default ModelBackend provide complete object-level permissions?",
      options: [
        "Yes, for every model automatically",
        "No, additional checks or a suitable package may be needed",
        "Only for superusers",
        "Only in templates"
      ],
      answer: 1,
      explanation: "The default ModelBackend does not provide a complete object-level permission system."
    },
    {
      question: "Is hiding an HTML button enough to protect an operation?",
      options: [
        "Yes, always",
        "No, the backend must also check permission",
        "Only on mobile",
        "Only for administrators"
      ],
      answer: 1,
      explanation: "Users can manually request a URL, so backend authorization is essential."
    },
    {
      question: "Should every employee be a superuser?",
      options: [
        "Yes",
        "No, users should receive only the permissions they need",
        "Only receptionists",
        "Only doctors"
      ],
      answer: 1,
      explanation: "Following the principle of least privilege reduces unnecessary access and security risks."
    }
  ],

  takeaways: [
    "Authorization determines what a user is allowed to do.",
    "Authentication identifies the user; authorization controls access.",
    "Django normally creates add, view, change, and delete permissions for each model.",
    "has_perm() checks whether a user has a permission.",
    "permission_required protects views using permissions.",
    "Groups allow multiple users to share permissions.",
    "Permissions can be assigned directly to users or through groups.",
    "Custom model permissions support special application actions.",
    "is_staff controls access to the Django admin site.",
    "A superuser has all permissions in Django's standard permission system.",
    "Object-level access may require additional ownership checks or a suitable package.",
    "Template conditions do not replace backend authorization.",
    "Give users only the permissions required for their responsibilities."
  ],

  teacherNotes: "Teaching plan: Start with the clinic example. Ask students whether a receptionist should be allowed to delete every patient record. Explain that authentication identifies a person, while authorization controls the person's actions. Review Django's four default model permissions using the Patient model. Demonstrate has_perm() and permission_required. Then introduce Groups using Doctors and Receptionists. Create the groups in Django shell, assign permissions, add test users, and check the results. Explain is_staff and is_superuser carefully because students often confuse them. Finally introduce custom permissions and object-level authorization. Emphasize that Django's default ModelBackend does not automatically decide which individual patient records a doctor owns. Backend views must check permissions and ownership. Hiding buttons in HTML is not security. For a beginner class, focus on model permissions and groups; treat object-level permissions as an introduction to more advanced access control. Use test accounts and test records only.",

  teachingTime: "90-110 minutes"
};
