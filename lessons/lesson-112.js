
window.lessonData = window.lessonData || {};
window.lessonData[112] = {
  id: 112,
  title: "Roles and Permissions",
  category: "Authentication and APIs",
  contentStatus: "authored",

  introduction: "Roles and permissions are used to organize user access in an application. A role represents a user's responsibility, such as Doctor, Receptionist, Accountant, or Manager. Permissions define the specific actions that the user is allowed to perform. Django commonly uses Groups to implement roles and Permissions to control access.",

  definition: "A role is a collection of responsibilities assigned to a user, while permissions define the specific actions that the user is allowed to perform. In Django, Groups are commonly used to represent roles, and Permissions define their access rights.",

  whyItMatters: "Real applications have different types of users. A clinic administrator, doctor, receptionist, and accountant should not have identical access. Roles make access management organized, reusable, and easier to maintain. Permissions help protect sensitive data and prevent unauthorized operations.",

  objectives: [
    "Explain the meaning of roles and permissions.",
    "Understand the difference between a role and a permission.",
    "Understand how Django Groups can represent roles.",
    "Create roles such as Doctor, Receptionist, Accountant, and Manager.",
    "Assign permissions to roles.",
    "Assign users to roles using Django Groups.",
    "Understand that one user can belong to multiple groups.",
    "Check permissions using has_perm().",
    "Protect Django views using permission_required.",
    "Create custom permissions for business operations.",
    "Understand the principle of least privilege.",
    "Design a simple role and permission structure for a real application."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Are Roles and Permissions?",
      body: "Roles and permissions organize what different users can do in an application. A role describes a user's responsibility, while permissions define the actions the user is allowed to perform.",
      bullets: [
        "Role: Doctor.",
        "Permission: View patient records.",
        "Role: Receptionist.",
        "Permission: Register new patients.",
        "Role: Accountant.",
        "Permission: View and manage payments."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Roles in a Clinic System",
      body: "Imagine a clinic application with different employees. Each employee has a role based on their job.",
      bullets: [
        "Manager: manages employees and system settings.",
        "Doctor: views and updates authorized medical records.",
        "Receptionist: registers patients and appointments.",
        "Accountant: manages bills and payments.",
        "Each role has different permissions."
      ]
    },
    {
      kicker: "Basic Concept",
      title: "What Is a Role?",
      body: "A role represents a user's responsibility in an organization or application. It groups related responsibilities under one name.",
      bullets: [
        "Doctor is a role.",
        "Receptionist is a role.",
        "Accountant is a role.",
        "Manager is a role.",
        "A role helps organize users by their responsibilities."
      ]
    },
    {
      kicker: "Basic Concept",
      title: "What Is a Permission?",
      body: "A permission defines one specific action that a user is allowed to perform.",
      bullets: [
        "View patients.",
        "Add patients.",
        "Update patients.",
        "Delete patients.",
        "Manage payments.",
        "Approve appointments."
      ]
    },
    {
      kicker: "Important Difference",
      title: "Role vs Permission",
      body: "A role describes a responsibility, while a permission describes an allowed action. One role usually contains several permissions.",
      bullets: [
        "Role: Doctor.",
        "Permissions: View patient records and update medical information.",
        "Role: Receptionist.",
        "Permissions: Register patients and manage appointments.",
        "Role: Accountant.",
        "Permissions: View bills and record payments."
      ]
    },
    {
      kicker: "Relationship",
      title: "How Roles and Permissions Work Together",
      body: "A user receives a role. That role provides a set of permissions. The application checks those permissions before allowing protected operations.",
      bullets: [
        "User joins a role.",
        "Role contains permissions.",
        "User receives the role's permissions.",
        "Application checks permission before an operation.",
        "Access is allowed or denied."
      ]
    },
    {
      kicker: "Django",
      title: "How Does Django Handle Roles?",
      body: "Django does not provide a separate built-in Role model in its standard authentication system. Developers commonly use the built-in Group model to represent roles.",
      bullets: [
        "Group can represent Doctor.",
        "Group can represent Receptionist.",
        "Group can represent Accountant.",
        "Permissions are assigned to Groups.",
        "Users are added to Groups."
      ],
      note: "Using Group as a role is a common design approach, not a special Django Role class."
    },
    {
      kicker: "Django Structure",
      title: "User, Group, and Permission",
      body: "Django connects users, groups, and permissions. This structure allows many users to share the same access rights.",
      bullets: [
        "User: an individual account.",
        "Group: a collection of users, often representing a role.",
        "Permission: an allowed action.",
        "A group can have many permissions.",
        "A user can belong to multiple groups."
      ]
    },
    {
      kicker: "Example",
      title: "Clinic Role and Permission Table",
      body: "The following table shows one possible permission design for a clinic. Actual access rules should follow the clinic's business requirements.",
      bullets: [
        "Doctor: view patients, view medical records, change medical records.",
        "Receptionist: add patients, view patients, manage appointments.",
        "Accountant: view bills, add payments, view payments.",
        "Manager: manage users and access administrative operations.",
        "No role automatically needs every permission."
      ]
    },
    {
      kicker: "Design",
      title: "Plan Roles Before Coding",
      body: "Before creating groups, identify the responsibilities of each type of employee and list the actions they need.",
      bullets: [
        "List the types of users.",
        "Identify each user's responsibilities.",
        "List the required actions.",
        "Create roles based on responsibilities.",
        "Assign only necessary permissions.",
        "Test allowed and denied operations."
      ]
    },
    {
      kicker: "Create Roles",
      title: "Create Groups as Roles",
      body: "Use Django's Group model to create roles. In this example, we create four groups for our clinic application.",
      code: "from django.contrib.auth.models import Group\n\n\nmanager, _ = Group.objects.get_or_create(\n    name=\"Manager\"\n)\n\ndoctor, _ = Group.objects.get_or_create(\n    name=\"Doctor\"\n)\n\nreceptionist, _ = Group.objects.get_or_create(\n    name=\"Receptionist\"\n)\n\naccountant, _ = Group.objects.get_or_create(\n    name=\"Accountant\"\n)",
      language: "python",
      note: "Run this code in Django shell after the authentication migrations have been applied."
    },
    {
      kicker: "Assign Permissions",
      title: "Assign Permissions to a Role",
      body: "After creating a role, retrieve the required permissions and assign them to its Group.",
      code: "from django.contrib.auth.models import Permission\n\n\nview_patient = Permission.objects.get(\n    content_type__app_label=\"patients\",\n    codename=\"view_patient\"\n)\n\nchange_patient = Permission.objects.get(\n    content_type__app_label=\"patients\",\n    codename=\"change_patient\"\n)\n\ndoctor.permissions.add(\n    view_patient,\n    change_patient\n)",
      language: "python",
      note: "The Patient model and its migrations must exist before retrieving its default permissions."
    },
    {
      kicker: "Add Users",
      title: "Assign a User to a Role",
      body: "A user becomes a member of a role by joining its Django Group.",
      code: "from django.contrib.auth.models import User, Group\n\nuser = User.objects.get(username=\"ahmad\")\ndoctor = Group.objects.get(name=\"Doctor\")\n\nuser.groups.add(doctor)",
      language: "python",
      output: "Ahmad is now a member of the Doctor group.",
      note: "The user receives permissions assigned to the group, subject to Django's permission system."
    },
    {
      kicker: "Multiple Roles",
      title: "Can a User Have Multiple Roles?",
      body: "Yes. Django allows a user to belong to multiple groups. This is useful when an employee has more than one responsibility.",
      code: "user.groups.add(doctor)\nuser.groups.add(accountant)",
      language: "python",
      note: "The user receives permissions from both groups. Assign multiple roles only when the person's responsibilities genuinely require them."
    },
    {
      kicker: "Check Permissions",
      title: "Check a User's Permission",
      body: "Use has_perm() to check whether the current user has a specific permission.",
      code: "if request.user.has_perm(\"patients.view_patient\"):\n    print(\"User can view patients\")\nelse:\n    print(\"Access denied\")",
      language: "python",
      output: "User can view patients",
      note: "The output assumes the permission has been assigned to the user or one of their groups, or the user is a superuser."
    },
    {
      kicker: "Protect Views",
      title: "Protect a View Using a Permission",
      body: "Use permission_required to protect a Django view. The user must have the required permission before the view can be accessed.",
      code: "from django.contrib.auth.decorators import permission_required\n\n\n@permission_required(\"patients.view_patient\")\ndef patient_list(request):\n    pass",
      language: "python",
      note: "Replace pass with the actual patient listing logic. This checks a permission, not a particular patient's ownership."
    },
    {
      kicker: "Protect Operations",
      title: "Different Permissions for Different Actions",
      body: "Each operation should require the permission that matches its responsibility.",
      code: "@permission_required(\"patients.add_patient\")\ndef patient_create(request):\n    pass\n\n\n@permission_required(\"patients.change_patient\")\ndef patient_update(request, patient_id):\n    pass\n\n\n@permission_required(\"patients.delete_patient\")\ndef patient_delete(request, patient_id):\n    pass",
      language: "python",
      note: "The permission checks do not replace form validation, HTTP method checks, or object ownership checks."
    },
    {
      kicker: "Custom Permissions",
      title: "Create Business-Specific Permissions",
      body: "Default permissions are useful, but real applications often need permissions for special business operations.",
      code: "class Appointment(models.Model):\n    patient_name = models.CharField(max_length=100)\n\n    class Meta:\n        permissions = [\n            (\"approve_appointment\", \"Can approve appointment\"),\n            (\"cancel_appointment\", \"Can cancel appointment\"),\n        ]",
      language: "python",
      note: "These custom permissions are created through Django migrations."
    },
    {
      kicker: "Custom Permissions",
      title: "Use a Custom Permission",
      body: "After creating and assigning a custom permission, you can check it just like a default permission.",
      code: "if request.user.has_perm(\n    \"appointments.approve_appointment\"\n):\n    print(\"Appointment approval allowed\")\nelse:\n    print(\"Approval not allowed\")",
      language: "python",
      note: "The application label and permission codename must match the actual model and permission."
    },
    {
      kicker: "Best Practice",
      title: "Principle of Least Privilege",
      body: "Give each user only the permissions necessary to perform their job. Avoid granting unnecessary access.",
      bullets: [
        "Receptionists do not need to manage system users.",
        "Doctors do not automatically need payment management.",
        "Accountants do not automatically need medical record editing.",
        "Only trusted administrators should manage sensitive settings.",
        "Review permissions when responsibilities change."
      ]
    },
    {
      kicker: "Security",
      title: "Never Trust Only the Frontend",
      body: "Hiding a button or menu item does not protect the operation. Users can manually send requests to backend URLs.",
      bullets: [
        "Check permissions in backend views or services.",
        "Check ownership or assignment for individual records.",
        "Validate submitted data.",
        "Use appropriate HTTP methods.",
        "Test unauthorized requests.",
        "Do not rely only on template conditions."
      ]
    },
    {
      kicker: "Role Management",
      title: "What Happens When a Role Changes?",
      body: "When a user's responsibilities change, update their group membership or the permissions assigned to their groups.",
      bullets: [
        "Remove the user from the old group if necessary.",
        "Add the user to the new group.",
        "Review any direct permissions.",
        "Test the new access rights.",
        "Keep a record of important access changes when required."
      ]
    },
    {
      kicker: "Important Difference",
      title: "Roles Are Not the Same as User Types",
      body: "A role is an access-control concept. A user profile or employee category may contain additional information that does not automatically grant permissions.",
      bullets: [
        "A doctor's name and specialty are profile information.",
        "Doctor is a role in the access-control design.",
        "view_patient is a permission.",
        "Do not assume that storing role text in a database automatically protects views.",
        "Always enforce access rules in the backend."
      ]
    },
    {
      kicker: "Review",
      title: "Complete Role-Based Access Process",
      body: "Role-based access control organizes permissions around responsibilities.",
      bullets: [
        "1. Identify application roles.",
        "2. Define required permissions.",
        "3. Create Django Groups for roles.",
        "4. Assign permissions to groups.",
        "5. Add users to groups.",
        "6. Protect backend operations.",
        "7. Test access for every role."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Roles organize responsibilities, while permissions define allowed actions. Django Groups and Permissions provide the foundation for implementing this design.",
      bullets: [
        "A role represents a responsibility.",
        "A permission represents an allowed action.",
        "Django Groups can represent roles.",
        "Permissions can be assigned to groups.",
        "Users can belong to multiple groups.",
        "has_perm() checks permissions.",
        "permission_required protects views.",
        "Custom permissions support business operations.",
        "Least privilege improves security."
      ]
    }
  ],

  example: {
    explanation: "Build a simple role-based access system for a clinic. Create Doctor, Receptionist, and Accountant roles. Give each role the permissions required for its work, add users to groups, and test their access. This example uses Django's built-in Group and Permission models.",

    code: "# Step 1: Create the Patient model\n# patients/models.py\n\nfrom django.db import models\n\n\nclass Patient(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n\n    def __str__(self):\n        return self.name\n\n\n# Step 2: Apply migrations\n# python manage.py makemigrations\n# python manage.py migrate\n\n\n# Step 3: Open Django shell\n# python manage.py shell\n\nfrom django.contrib.auth.models import Group, Permission, User\nfrom django.contrib.contenttypes.models import ContentType\nfrom patients.models import Patient\n\n\n# Step 4: Create roles using Groups\ndoctor, _ = Group.objects.get_or_create(name=\"Doctor\")\nreceptionist, _ = Group.objects.get_or_create(name=\"Receptionist\")\naccountant, _ = Group.objects.get_or_create(name=\"Accountant\")\n\n\n# Step 5: Get Patient model permissions\ncontent_type = ContentType.objects.get_for_model(Patient)\n\nview_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"view_patient\"\n)\n\nadd_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"add_patient\"\n)\n\nchange_patient = Permission.objects.get(\n    content_type=content_type,\n    codename=\"change_patient\"\n)\n\n\n# Step 6: Assign permissions to roles\ndoctor.permissions.add(\n    view_patient,\n    change_patient\n)\n\nreceptionist.permissions.add(\n    view_patient,\n    add_patient\n)\n\n# Accountant receives no Patient permission in this example.\n\n\n# Step 7: Create test users\nahmad, _ = User.objects.get_or_create(username=\"ahmad\")\nsara, _ = User.objects.get_or_create(username=\"sara\")\nkarim, _ = User.objects.get_or_create(username=\"karim\")\n\n\n# Step 8: Assign roles to users\nahmad.groups.add(doctor)\nsara.groups.add(receptionist)\nkarim.groups.add(accountant)\n\n\n# Step 9: Reload users before testing permissions\nahmad = User.objects.get(username=\"ahmad\")\nsara = User.objects.get(username=\"sara\")\nkarim = User.objects.get(username=\"karim\")\n\n\n# Step 10: Check permissions\nprint(\"Ahmad can view:\", ahmad.has_perm(\"patients.view_patient\"))\nprint(\"Ahmad can update:\", ahmad.has_perm(\"patients.change_patient\"))\nprint(\"Ahmad can add:\", ahmad.has_perm(\"patients.add_patient\"))\n\nprint(\"Sara can view:\", sara.has_perm(\"patients.view_patient\"))\nprint(\"Sara can add:\", sara.has_perm(\"patients.add_patient\"))\nprint(\"Sara can update:\", sara.has_perm(\"patients.change_patient\"))\n\nprint(\"Karim can view:\", karim.has_perm(\"patients.view_patient\"))\nprint(\"Karim can add:\", karim.has_perm(\"patients.add_patient\"))",
    language: "python",

    output: "Ahmad can view: True\nAhmad can update: True\nAhmad can add: False\n\nSara can view: True\nSara can add: True\nSara can update: False\n\nKarim can view: False\nKarim can add: False\n\nExplanation:\nAhmad belongs to Doctor and can view and update patients.\nSara belongs to Receptionist and can view and add patients.\nKarim belongs to Accountant and has no Patient permissions in this example.\n\nNote: This example assumes the three users are not superusers and have no additional direct permissions. It creates test accounts without passwords; set passwords separately before using them for login. The example only demonstrates role membership and permissions, not a complete login system."
  },

  commonMistakes: [
    "Thinking Django has a separate built-in Role model.",
    "Confusing roles with permissions.",
    "Creating a group without assigning permissions.",
    "Assigning permissions to a group but forgetting to add users.",
    "Assuming all users can belong to only one group.",
    "Giving every role every permission.",
    "Using a role name stored in a text field without enforcing backend access checks.",
    "Hiding buttons without protecting their backend views.",
    "Forgetting object-level ownership checks.",
    "Giving ordinary employees superuser access.",
    "Forgetting migrations after adding custom permissions.",
    "Assuming a user's role automatically changes their profile information.",
    "Forgetting to test users with different permission combinations."
  ],

  exercise: {
    question: "Create a role-based access system for a clinic with three roles: Doctor, Receptionist, and Accountant. Doctor should view and update patients. Receptionist should add and view patients. Accountant should not have Patient permissions. Create one test user for each role, assign the groups, and test their permissions using has_perm(). Then protect the patient list, create, and update views with permission_required.",

    hint: "Use Group.objects.get_or_create() to create the roles. Retrieve permissions using Permission.objects.get() and the Patient model's ContentType. Assign permissions with group.permissions.add(), add users with user.groups.add(), and test with has_perm()."
  },

  solution: {
    explanation: "The solution creates three groups and assigns only the required Patient permissions. Each test user joins one group. The permission checks demonstrate that each role has a different level of access.",

    code: "from django.contrib.auth.models import Group, Permission, User\nfrom django.contrib.contenttypes.models import ContentType\nfrom patients.models import Patient\n\n\n# Create roles\ndoctor, _ = Group.objects.get_or_create(name=\"Doctor\")\nreceptionist, _ = Group.objects.get_or_create(name=\"Receptionist\")\naccountant, _ = Group.objects.get_or_create(name=\"Accountant\")\n\n\n# Find Patient permissions\ncontent_type = ContentType.objects.get_for_model(Patient)\n\nview_permission = Permission.objects.get(\n    content_type=content_type,\n    codename=\"view_patient\"\n)\n\nadd_permission = Permission.objects.get(\n    content_type=content_type,\n    codename=\"add_patient\"\n)\n\nchange_permission = Permission.objects.get(\n    content_type=content_type,\n    codename=\"change_patient\"\n)\n\n\n# Assign permissions\ndoctor.permissions.add(view_permission, change_permission)\nreceptionist.permissions.add(view_permission, add_permission)\n\n\n# Create test users\nahmad, _ = User.objects.get_or_create(username=\"ahmad\")\nsara, _ = User.objects.get_or_create(username=\"sara\")\nkarim, _ = User.objects.get_or_create(username=\"karim\")\n\n\n# Assign roles\nahmad.groups.add(doctor)\nsara.groups.add(receptionist)\nkarim.groups.add(accountant)\n\n\n# Reload users before checking permissions\nahmad = User.objects.get(username=\"ahmad\")\nsara = User.objects.get(username=\"sara\")\nkarim = User.objects.get(username=\"karim\")\n\n\n# Check permissions\nusers = [ahmad, sara, karim]\n\nfor user in users:\n    print(\"User:\", user.username)\n    print(\"Can view:\", user.has_perm(\"patients.view_patient\"))\n    print(\"Can add:\", user.has_perm(\"patients.add_patient\"))\n    print(\"Can update:\", user.has_perm(\"patients.change_patient\"))\n    print(\"--------------------\")",
    output: "User: ahmad\nCan view: True\nCan add: False\nCan update: True\n--------------------\nUser: sara\nCan view: True\nCan add: True\nCan update: False\n--------------------\nUser: karim\nCan view: False\nCan add: False\nCan update: False\n--------------------"
  },

  quiz: [
    {
      question: "What does a role represent?",
      options: [
        "A user's responsibility in an application",
        "A database table",
        "A password",
        "A URL"
      ],
      answer: 0,
      explanation: "A role represents a responsibility such as Doctor or Accountant."
    },
    {
      question: "What does a permission define?",
      options: [
        "A user's full name",
        "An action the user is allowed to perform",
        "A user's email address",
        "A database password"
      ],
      answer: 1,
      explanation: "A permission defines a specific allowed action."
    },
    {
      question: "How can developers commonly represent roles in Django?",
      options: [
        "Using the built-in Group model",
        "Using an HTML button",
        "Using a Python list only",
        "Using the URL model"
      ],
      answer: 0,
      explanation: "Django Groups are commonly used to represent roles."
    },
    {
      question: "Does Django provide a separate built-in Role model in its standard authentication system?",
      options: [
        "Yes",
        "No",
        "Only for doctors",
        "Only for superusers"
      ],
      answer: 1,
      explanation: "Django provides Groups and Permissions. Developers commonly use Groups as roles."
    },
    {
      question: "Which is an example of a role?",
      options: [
        "view_patient",
        "Doctor",
        "delete_patient",
        "add_patient"
      ],
      answer: 1,
      explanation: "Doctor is a role. The other examples are permissions."
    },
    {
      question: "Which is an example of a permission?",
      options: [
        "Receptionist",
        "Accountant",
        "view_patient",
        "Manager"
      ],
      answer: 2,
      explanation: "view_patient represents permission to view patient records."
    },
    {
      question: "Can a Django Group have multiple permissions?",
      options: [
        "No",
        "Yes",
        "Only one",
        "Only for superusers"
      ],
      answer: 1,
      explanation: "A group can have many permissions."
    },
    {
      question: "Can a user belong to multiple Django Groups?",
      options: [
        "No",
        "Yes",
        "Only if they are staff",
        "Only if they are superusers"
      ],
      answer: 1,
      explanation: "Django allows a user to belong to multiple groups."
    },
    {
      question: "Which method adds a user to a group?",
      options: [
        "user.groups.add(group)",
        "user.permission.add(group)",
        "user.login(group)",
        "user.save_group(group)"
      ],
      answer: 0,
      explanation: "The groups many-to-many relationship supports adding users to groups."
    },
    {
      question: "Which method checks whether a user has a permission?",
      options: [
        "check_group()",
        "has_perm()",
        "is_staff()",
        "add_permission()"
      ],
      answer: 1,
      explanation: "has_perm() checks a specific permission."
    },
    {
      question: "What is the principle of least privilege?",
      options: [
        "Give everyone all permissions",
        "Give users only the permissions they need",
        "Never create groups",
        "Allow everyone to delete records"
      ],
      answer: 1,
      explanation: "Users should receive only the access required for their responsibilities."
    },
    {
      question: "Is hiding a button enough to protect a backend operation?",
      options: [
        "Yes",
        "No, backend permission checks are required",
        "Only on desktop",
        "Only for staff"
      ],
      answer: 1,
      explanation: "Users can manually send requests to backend URLs."
    },
    {
      question: "What is a custom permission used for?",
      options: [
        "A special business action such as approving an appointment",
        "Changing a user's browser",
        "Creating an HTML heading",
        "Starting the database server"
      ],
      answer: 0,
      explanation: "Custom permissions control business actions beyond the standard model permissions."
    },
    {
      question: "What should happen when an employee changes responsibilities?",
      options: [
        "Keep every old permission forever",
        "Review and update their group membership and permissions",
        "Make them a superuser automatically",
        "Delete the database"
      ],
      answer: 1,
      explanation: "Access should reflect the employee's current responsibilities."
    },
    {
      question: "What is the main relationship between roles and permissions?",
      options: [
        "Roles contain or group permissions",
        "Permissions create passwords",
        "Roles replace authentication",
        "They have no relationship"
      ],
      answer: 0,
      explanation: "A role groups the permissions required for a responsibility."
    }
  ],

  takeaways: [
    "A role represents a user's responsibility.",
    "A permission defines a specific allowed action.",
    "Django Groups are commonly used to represent roles.",
    "Django does not provide a separate built-in Role model in its standard authentication system.",
    "Permissions can be assigned to groups.",
    "Users receive group permissions through membership.",
    "One user can belong to multiple groups.",
    "has_perm() checks whether a user has a permission.",
    "permission_required protects backend views.",
    "Custom permissions support special business operations.",
    "Use the principle of least privilege.",
    "Always enforce authorization in the backend.",
    "Check record ownership when access depends on a specific object."
  ],

  teacherNotes: "Teaching plan: Begin by reviewing the previous lesson on Authorization. Explain that a permission is one allowed action, while a role is a collection of responsibilities. Use the clinic example: Doctor, Receptionist, Accountant, and Manager. Ask students what each employee needs to do. Write a permission table on the board before showing Django code. Explain that Django uses Group as a practical way to implement roles; it does not provide a separate built-in Role model in its standard authentication system. Demonstrate creating Groups, assigning permissions, adding users, and checking has_perm(). Emphasize that one user can belong to multiple groups. Explain least privilege and why employees should not receive unnecessary permissions. Finish with the exercise and ask students to test both allowed and denied operations. Do not confuse role membership with authentication, profile information, or object ownership. Backend checks are essential. Use test users and test data only.",

  teachingTime: "75-95 minutes"
};
