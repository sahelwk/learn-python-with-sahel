
window.lessonData = window.lessonData || {};
window.lessonData[108] = {
  id: 108,
  title: "Validation",
  category: "Web Development with Python",
  contentStatus: "authored",

  introduction: "Validation is the process of checking user input to make sure it follows the required rules before an application accepts or processes it. In Django, forms provide built-in validation features and allow developers to define custom validation rules.",

  definition: "Validation is the process of checking whether submitted data is correct, complete, and acceptable according to an application's rules.",

  whyItMatters: "Users can enter incomplete, incorrect, or unexpected information into forms. Validation helps prevent invalid data from being saved, improves user experience, and protects application data. In a clinic system, for example, validation can prevent a patient from being registered with an empty name or a negative age.",

  objectives: [
    "Explain what validation is and why it is important.",
    "Understand the difference between client-side and server-side validation.",
    "Use Django Form fields and built-in validators.",
    "Validate submitted data using is_valid().",
    "Understand cleaned_data and form.errors.",
    "Create custom validation using clean_fieldname() and clean().",
    "Display validation errors in Django templates.",
    "Understand the basic use of ModelForm validation."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is Validation?",
      body: "Validation means checking information before accepting or saving it. An application checks whether the information follows the rules defined by the developer.",
      bullets: [
        "Check whether required information is provided.",
        "Check whether values have the correct type.",
        "Check whether values are within acceptable limits.",
        "Reject invalid information and explain the problem."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Validation in a Clinic System",
      body: "Imagine a receptionist registering a new patient. The system should not accept an empty name, a negative age, or an invalid email address.",
      bullets: [
        "Patient name must not be empty.",
        "Age must be a positive number.",
        "Email must have a valid format when provided.",
        "Phone number must follow the clinic's required format."
      ],
      note: "Validation checks information before the application accepts it."
    },
    {
      kicker: "Why Validation?",
      title: "Why Do We Need Validation?",
      body: "Without validation, users may submit incorrect information. This can create database problems, incorrect reports, and unexpected application behavior.",
      bullets: [
        "Improve data quality.",
        "Prevent incomplete records.",
        "Reduce application errors.",
        "Give users helpful error messages.",
        "Protect business rules."
      ]
    },
    {
      kicker: "Validation Types",
      title: "Client-Side and Server-Side Validation",
      body: "Validation can happen in the browser or on the server. Both can improve the application, but server-side validation is essential because browser checks can be bypassed.",
      bullets: [
        "Client-side: checks data in the browser, often using HTML or JavaScript.",
        "Server-side: checks data on the server using Python and Django.",
        "Client-side validation gives faster feedback.",
        "Server-side validation must decide whether data is accepted."
      ]
    },
    {
      kicker: "Client-Side Example",
      title: "HTML Required Attribute",
      body: "HTML provides simple browser-side validation. The required attribute prevents a form from being submitted normally when the field is empty.",
      code: "<form>\n    <label>Name:</label>\n    <input type=\"text\" name=\"name\" required>\n\n    <button type=\"submit\">Submit</button>\n</form>",
      language: "html",
      note: "This browser check is helpful, but it is not a replacement for server-side validation."
    },
    {
      kicker: "Server-Side Validation",
      title: "Why Must the Server Validate Data?",
      body: "A user can disable JavaScript, change HTML, or send a request without using the browser form. The server must check submitted data independently.",
      bullets: [
        "Browser validation can be bypassed.",
        "Requests can be sent directly to server endpoints.",
        "Django must validate submitted data before processing it.",
        "Never trust user input automatically."
      ]
    },
    {
      kicker: "Django Forms",
      title: "Django Forms Provide Validation",
      body: "Django Forms make it easier to receive, convert, and validate submitted information. Django provides common field types and validation rules.",
      bullets: [
        "CharField validates text input.",
        "IntegerField validates integer values.",
        "EmailField checks email format.",
        "required controls whether a value must be provided.",
        "min_value and max_value restrict numeric values."
      ]
    },
    {
      kicker: "Create a Form",
      title: "Create Your First Django Form",
      body: "Create forms.py inside your Django application. Define a form class and add the fields that users must complete.",
      code: "# patients/forms.py\nfrom django import forms\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(max_length=100)\n    age = forms.IntegerField(min_value=1, max_value=120)\n    email = forms.EmailField(required=False)",
      language: "python",
      note: "This example uses a regular Form. It does not automatically create or save a database record."
    },
    {
      kicker: "Field Rules",
      title: "Understand the Form Fields",
      body: "Each field has its own validation behavior. Django checks the submitted value according to the field type and its options.",
      bullets: [
        "CharField: accepts text.",
        "max_length=100: limits text length.",
        "IntegerField: converts input to an integer.",
        "min_value=1: rejects numbers below 1.",
        "max_value=120: rejects numbers above 120.",
        "required=False: makes email optional."
      ]
    },
    {
      kicker: "Form Processing",
      title: "How Does Django Validate a Form?",
      body: "Django validates a submitted form when is_valid() is called. It checks the fields and runs any custom validation methods.",
      bullets: [
        "1. Receive submitted data.",
        "2. Create a Form instance with that data.",
        "3. Call is_valid().",
        "4. If valid, use cleaned_data.",
        "5. If invalid, display form.errors."
      ]
    },
    {
      kicker: "GET and POST",
      title: "Create a View for the Form",
      body: "A View can display an empty form for a GET request and validate submitted information for a POST request.",
      code: "# patients/views.py\nfrom django.shortcuts import render\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n\n        if form.is_valid():\n            name = form.cleaned_data[\"name\"]\n            age = form.cleaned_data[\"age\"]\n            email = form.cleaned_data[\"email\"]\n            return render(request, \"patients/success.html\", {\n                \"name\": name\n            })\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python",
      note: "This example validates and displays the submitted name. It does not save a patient in the database."
    },
    {
      kicker: "Important Method",
      title: "What Does is_valid() Do?",
      body: "is_valid() checks whether the form data follows all field rules and custom validation rules. It returns True when the form is valid and False when validation fails.",
      code: "form = PatientForm({\n    \"name\": \"Ahmad\",\n    \"age\": 25,\n    \"email\": \"ahmad@example.com\"\n})\n\nif form.is_valid():\n    print(\"Valid data\")\nelse:\n    print(form.errors)",
      language: "python",
      output: "Valid data"
    },
    {
      kicker: "Cleaned Data",
      title: "What Is cleaned_data?",
      body: "After successful validation, cleaned_data contains the validated and converted values. Use it to access form values after is_valid() returns True.",
      code: "if form.is_valid():\n    name = form.cleaned_data[\"name\"]\n    age = form.cleaned_data[\"age\"]\n    print(name)\n    print(age)",
      language: "python",
      output: "Ahmad\n25",
      note: "Do not rely on cleaned_data before successful validation."
    },
    {
      kicker: "Errors",
      title: "What Is form.errors?",
      body: "When validation fails, Django stores validation errors in form.errors. These errors explain which fields contain invalid information.",
      code: "form = PatientForm({\n    \"name\": \"\",\n    \"age\": -5,\n    \"email\": \"wrong-email\"\n})\n\nif not form.is_valid():\n    print(form.errors)",
      language: "python",
      note: "The exact error text may depend on Django's version and language settings."
    },
    {
      kicker: "Required Fields",
      title: "What Does required Mean?",
      body: "A required field must receive an acceptable value. Django Form fields are required by default unless required=False is specified.",
      code: "class PatientForm(forms.Form):\n    name = forms.CharField(required=True)\n    phone = forms.CharField(required=True)\n    email = forms.EmailField(required=False)",
      language: "python",
      note: "required=True is the default for Django form fields."
    },
    {
      kicker: "Length Validation",
      title: "Check Minimum and Maximum Length",
      body: "CharField supports minimum and maximum length rules. These rules are useful for names, usernames, and other text fields.",
      code: "class RegistrationForm(forms.Form):\n    username = forms.CharField(\n        min_length=3,\n        max_length=20\n    )",
      language: "python",
      note: "Django checks the text length after processing the submitted value."
    },
    {
      kicker: "Number Validation",
      title: "Validate Numeric Values",
      body: "Numeric form fields can restrict acceptable values using minimum and maximum limits.",
      code: "class PatientForm(forms.Form):\n    age = forms.IntegerField(\n        min_value=1,\n        max_value=120\n    )\n\n    salary = forms.DecimalField(\n        min_value=0,\n        max_digits=10,\n        decimal_places=2\n    )",
      language: "python",
      note: "DecimalField is appropriate for decimal values such as money. Avoid using floating-point values for financial amounts when exact decimal arithmetic is required."
    },
    {
      kicker: "Email Validation",
      title: "Validate Email Addresses",
      body: "EmailField checks whether a submitted value has a valid email-like format. It does not prove that the email address belongs to the user or can receive messages.",
      code: "class ContactForm(forms.Form):\n    email = forms.EmailField()\n\n    message = forms.CharField(\n        max_length=500\n    )",
      language: "python"
    },
    {
      kicker: "Built-in Validators",
      title: "What Are Validators?",
      body: "Validators are reusable functions that check whether a value follows a particular rule. Django provides validators for common requirements.",
      bullets: [
        "MinValueValidator: checks a minimum numeric value.",
        "MaxValueValidator: checks a maximum numeric value.",
        "MinLengthValidator: checks minimum text length.",
        "MaxLengthValidator: checks maximum text length.",
        "RegexValidator: checks a pattern."
      ]
    },
    {
      kicker: "Use Validators",
      title: "Apply Built-in Validators",
      body: "You can attach one or more validators to a Django form field using the validators argument.",
      code: "from django import forms\nfrom django.core.validators import MinLengthValidator\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(\n        validators=[MinLengthValidator(3)]\n    )",
      language: "python",
      note: "Django runs the validators during form validation."
    },
    {
      kicker: "Custom Validation",
      title: "Create Your Own Validation Rule",
      body: "Sometimes the built-in rules are not enough. Django allows a developer to create custom validation using a method named clean_fieldname().",
      bullets: [
        "Create a method inside the Form class.",
        "Use the name clean_ followed by the field name.",
        "Read the validated value from cleaned_data.",
        "Raise ValidationError if the value is not acceptable.",
        "Return the cleaned value."
      ]
    },
    {
      kicker: "Custom Field Validation",
      title: "Use clean_name()",
      body: "This example checks that a patient name contains at least one alphabetic character. It rejects names containing only spaces or digits.",
      code: "from django import forms\nfrom django.core.exceptions import ValidationError\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(max_length=100)\n\n    def clean_name(self):\n        name = self.cleaned_data[\"name\"]\n\n        if not any(char.isalpha() for char in name):\n            raise ValidationError(\n                \"Name must contain letters.\"\n            )\n\n        return name",
      language: "python"
    },
    {
      kicker: "Form-Level Validation",
      title: "Validate Multiple Fields Together",
      body: "Sometimes a rule depends on more than one field. Use the clean() method to validate the form as a whole.",
      code: "from django import forms\nfrom django.core.exceptions import ValidationError\n\n\nclass AppointmentForm(forms.Form):\n    start_age = forms.IntegerField(min_value=1)\n    end_age = forms.IntegerField(min_value=1)\n\n    def clean(self):\n        cleaned_data = super().clean()\n        start = cleaned_data.get(\"start_age\")\n        end = cleaned_data.get(\"end_age\")\n\n        if start is not None and end is not None:\n            if end < start:\n                raise ValidationError(\n                    \"End age must be greater than or equal to start age.\"\n                )\n\n        return cleaned_data",
      language: "python",
      note: "This is a teaching example of cross-field validation. In a real appointment form, use field names that represent the actual business rule."
    },
    {
      kicker: "ValidationError",
      title: "What Is ValidationError?",
      body: "ValidationError tells Django that submitted information does not satisfy a validation rule. Django catches it and adds the error to the form.",
      code: "from django.core.exceptions import ValidationError\n\nraise ValidationError(\"This value is not allowed.\")",
      language: "python",
      note: "Raise ValidationError instead of returning an ordinary string when a validation rule fails."
    },
    {
      kicker: "Display Errors",
      title: "Show Form Errors in HTML",
      body: "A Template can display validation errors so users understand what they need to correct.",
      code: "<form method=\"POST\">\n    {% csrf_token %}\n\n    {{ form.as_p }}\n\n    <button type=\"submit\">Save</button>\n</form>",
      language: "html",
      note: "Django's default form rendering includes field errors and labels. You can also render fields and errors individually for more control."
    },
    {
      kicker: "Manual Error Display",
      title: "Display Errors for Each Field",
      body: "You can display each field separately when you want more control over the page design.",
      code: "<form method=\"POST\">\n    {% csrf_token %}\n\n    <label for=\"id_name\">Name:</label>\n    {{ form.name }}\n    {{ form.name.errors }}\n\n    <label for=\"id_age\">Age:</label>\n    {{ form.age }}\n    {{ form.age.errors }}\n\n    <button type=\"submit\">Save</button>\n</form>",
      language: "html"
    },
    {
      kicker: "Security",
      title: "Validation Is Not the Same as Security",
      body: "Validation checks whether input follows expected rules, but an application also needs authentication, authorization, CSRF protection, and safe database operations.",
      bullets: [
        "Validate every untrusted input on the server.",
        "Check whether the user is allowed to perform the action.",
        "Use CSRF protection for protected POST forms.",
        "Use Django ORM or parameterized queries.",
        "Never trust a hidden field or browser-only validation."
      ]
    },
    {
      kicker: "ModelForm",
      title: "What Is ModelForm?",
      body: "ModelForm is a Django form class that is connected to a database Model. It can create form fields from model fields and validate submitted information according to model and form rules.",
      bullets: [
        "Form: define fields manually.",
        "ModelForm: builds fields from a Model.",
        "Both support validation.",
        "ModelForm can save model instances."
      ],
      note: "ModelForm is useful when a form is directly related to creating or updating a database record."
    },
    {
      kicker: "ModelForm Example",
      title: "Create a Patient ModelForm",
      body: "Assume a Patient model already exists. Create a ModelForm to generate a form from selected model fields.",
      code: "# patients/forms.py\nfrom django import forms\nfrom .models import Patient\n\n\nclass PatientModelForm(forms.ModelForm):\n    class Meta:\n        model = Patient\n        fields = [\"name\", \"age\", \"phone\"]",
      language: "python",
      note: "The model must contain the listed fields. Always explicitly choose the fields you want to expose."
    },
    {
      kicker: "Save Data",
      title: "Validate and Save a ModelForm",
      body: "After a ModelForm passes validation, save() can create a database record. This example demonstrates a basic create operation.",
      code: "# patients/views.py\nfrom django.shortcuts import render, redirect\nfrom .forms import PatientModelForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientModelForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"patient_list\")\n    else:\n        form = PatientModelForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python",
      note: "This example assumes patient_list is an existing URL name and the Patient model is ready."
    },
    {
      kicker: "Form vs ModelForm",
      title: "What Is the Difference?",
      body: "Both Form and ModelForm validate information. The main difference is their relationship with database models.",
      bullets: [
        "Form: fields are defined manually.",
        "Form: saving to a database must be implemented separately.",
        "ModelForm: fields can be generated from a Model.",
        "ModelForm: save() can save a model instance.",
        "Both can define custom validation."
      ]
    },
    {
      kicker: "Complete Workflow",
      title: "The Form Validation Process",
      body: "A typical Django form follows a simple process from displaying an empty form to accepting valid information.",
      bullets: [
        "GET request: display an empty form.",
        "POST request: bind submitted data to the form.",
        "Call is_valid().",
        "Valid: use cleaned_data or save a ModelForm.",
        "Invalid: return the form with its errors."
      ]
    },
    {
      kicker: "Common Mistakes",
      title: "Mistakes to Avoid",
      body: "Beginners often make these mistakes when working with Django validation.",
      bullets: [
        "Saving data before calling is_valid().",
        "Reading cleaned_data when validation failed.",
        "Forgetting to return a value from clean_fieldname().",
        "Raising ValueError instead of ValidationError.",
        "Using a custom validation method with the wrong name.",
        "Checking browser validation only.",
        "Forgetting CSRF tokens in POST forms.",
        "Exposing every model field in a ModelForm without considering security."
      ]
    },
    {
      kicker: "Good Practices",
      title: "Write Better Validation",
      body: "Good validation rules should be clear, consistent, and appropriate for the application's real requirements.",
      bullets: [
        "Validate data on the server.",
        "Use built-in field types and validators when possible.",
        "Use custom validation only when necessary.",
        "Show understandable error messages.",
        "Keep business rules consistent across the application.",
        "Do not treat validation as a replacement for authorization or security checks."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Validation ensures that submitted information follows the rules of an application before it is accepted or saved.",
      bullets: [
        "Client-side validation improves user experience.",
        "Server-side validation is essential.",
        "Django Forms provide built-in validation.",
        "is_valid() checks submitted information.",
        "cleaned_data contains validated values.",
        "form.errors contains validation errors.",
        "clean_fieldname() validates one field.",
        "clean() validates relationships between fields.",
        "ModelForm connects form validation to a database Model."
      ]
    }
  ],

  example: {
    explanation: "Create a simple patient registration Form. Validate the patient's name, age, and optional email. If the data is valid, display the validated name. Otherwise, show the form again with errors.",
    code: "# patients/forms.py\nfrom django import forms\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(\n        max_length=100,\n        min_length=2\n    )\n    age = forms.IntegerField(\n        min_value=1,\n        max_value=120\n    )\n    email = forms.EmailField(required=False)\n\n\n# patients/views.py\nfrom django.shortcuts import render\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n\n        if form.is_valid():\n            name = form.cleaned_data[\"name\"]\n            return render(request, \"patients/success.html\", {\n                \"name\": name\n            })\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })\n\n\n# patients/templates/patients/patient_form.html\n<h1>Register Patient</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Register</button>\n</form>\n\n\n# patients/templates/patients/success.html\n<h1>Registration Successful</h1>\n<p>Patient name: {{ name }}</p>",
    language: "python",
    output: "Valid input:\nName: Ahmad\nAge: 25\nEmail: ahmad@example.com\n\nResult:\nRegistration Successful\nPatient name: Ahmad\n\nInvalid input:\nAge: -5\n\nResult:\nThe form is displayed again with an age validation error."
  },

  commonMistakes: [
    "Thinking that HTML required validation is enough. Server-side validation is still necessary.",
    "Calling form.save() before checking form.is_valid().",
    "Accessing cleaned_data before successful validation.",
    "Forgetting to return the cleaned value from clean_fieldname().",
    "Using a custom validation method with a name that does not match the field.",
    "Raising the wrong exception instead of ValidationError.",
    "Forgetting to display form.errors in the Template.",
    "Assuming EmailField proves that an email address exists.",
    "Assuming validation automatically saves a Form to the database.",
    "Exposing sensitive or unnecessary model fields in a ModelForm.",
    "Confusing validation with authentication and authorization.",
    "Forgetting the CSRF token in protected POST forms."
  ],

  exercise: {
    question: "Create a Django Form for registering students. It must have a name, age, and email field. The name must contain at least 3 characters, age must be between 5 and 100, and email must have a valid email format. Create a View that displays the form, validates submitted information, and displays 'Student registered successfully' when the data is valid. Display errors when the data is invalid.",
    hint: "Create StudentForm in forms.py. Use CharField with min_length, IntegerField with min_value and max_value, and EmailField. In the View, use request.method, form.is_valid(), and form.cleaned_data. Use render() to display the form."
  },

  solution: {
    explanation: "The solution defines three form fields with validation rules. The View displays an empty form on GET requests and validates submitted information on POST requests. If the form is valid, it displays a success page. Otherwise, it displays the same form with errors.",
    code: "# students/forms.py\nfrom django import forms\n\n\nclass StudentForm(forms.Form):\n    name = forms.CharField(\n        min_length=3,\n        max_length=100\n    )\n    age = forms.IntegerField(\n        min_value=5,\n        max_value=100\n    )\n    email = forms.EmailField()\n\n\n# students/views.py\nfrom django.shortcuts import render\nfrom .forms import StudentForm\n\n\ndef student_create(request):\n    if request.method == \"POST\":\n        form = StudentForm(request.POST)\n\n        if form.is_valid():\n            name = form.cleaned_data[\"name\"]\n            return render(request, \"students/success.html\", {\n                \"name\": name\n            })\n    else:\n        form = StudentForm()\n\n    return render(request, \"students/student_form.html\", {\n        \"form\": form\n    })\n\n\n# students/templates/students/student_form.html\n<h1>Student Registration</h1>\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Register</button>\n</form>\n\n\n# students/templates/students/success.html\n<h1>Student registered successfully</h1>\n<p>Name: {{ name }}</p>",
    output: "Valid data:\nName: Sara\nAge: 20\nEmail: sara@example.com\n\nStudent registered successfully\nName: Sara\n\nInvalid data:\nName: Sa\nAge: 150\nEmail: invalid\n\nThe form is displayed again with validation errors."
  },

  quiz: [
    {
      question: "What is validation?",
      options: [
        "Deleting information",
        "Checking whether submitted information follows required rules",
        "Creating an HTML page",
        "Connecting a database"
      ],
      answer: 1,
      explanation: "Validation checks whether data is acceptable before the application processes or saves it."
    },
    {
      question: "Why is server-side validation important?",
      options: [
        "Because browser validation can be bypassed",
        "Because HTML cannot display text",
        "Because Django does not support forms",
        "Because databases cannot store numbers"
      ],
      answer: 0,
      explanation: "Users can bypass browser checks, so the server must independently validate submitted information."
    },
    {
      question: "Which method checks whether a Django Form is valid?",
      options: [
        "save()",
        "is_valid()",
        "cleaned()",
        "check()"
      ],
      answer: 1,
      explanation: "is_valid() runs the form's validation process and returns True or False."
    },
    {
      question: "Where can we access validated form values?",
      options: [
        "request.URL",
        "form.cleaned_data",
        "form.templates",
        "form.models"
      ],
      answer: 1,
      explanation: "cleaned_data contains validated and converted form values after successful validation."
    },
    {
      question: "Where are validation errors stored?",
      options: [
        "form.errors",
        "form.success",
        "form.database",
        "form.urls"
      ],
      answer: 0,
      explanation: "Django stores form validation errors in form.errors."
    },
    {
      question: "Which field is suitable for integer values?",
      options: [
        "EmailField",
        "CharField",
        "IntegerField",
        "ImageField"
      ],
      answer: 2,
      explanation: "IntegerField validates and converts submitted values to integers."
    },
    {
      question: "What does required=False mean?",
      options: [
        "The field must contain a value",
        "The field is optional",
        "The field is deleted",
        "The field accepts only numbers"
      ],
      answer: 1,
      explanation: "required=False means the user is not required to provide a value for that field."
    },
    {
      question: "Which option limits a numeric field to values of at least 1?",
      options: [
        "max_length=1",
        "min_value=1",
        "required=False",
        "max_digits=1"
      ],
      answer: 1,
      explanation: "min_value=1 rejects numeric values below 1."
    },
    {
      question: "Which method validates one specific field?",
      options: [
        "clean_fieldname()",
        "validate_all()",
        "save_field()",
        "check_field()"
      ],
      answer: 0,
      explanation: "Django uses clean_fieldname() for custom validation of an individual field."
    },
    {
      question: "Which method can validate multiple fields together?",
      options: [
        "save()",
        "clean()",
        "render()",
        "redirect()"
      ],
      answer: 1,
      explanation: "clean() is used for form-level validation that may depend on multiple fields."
    },
    {
      question: "Which exception is normally raised when custom validation fails?",
      options: [
        "FileNotFoundError",
        "ValidationError",
        "ImportError",
        "SyntaxError"
      ],
      answer: 1,
      explanation: "ValidationError tells Django that a value or form does not satisfy a validation rule."
    },
    {
      question: "What is ModelForm?",
      options: [
        "A CSS file",
        "A Django form connected to a database Model",
        "A URL pattern",
        "A JavaScript function"
      ],
      answer: 1,
      explanation: "ModelForm creates form fields from a Model and can save a validated model instance."
    },
    {
      question: "What should happen before saving a ModelForm?",
      options: [
        "Call is_valid() and check the result",
        "Delete the database",
        "Disable CSRF",
        "Ignore submitted data"
      ],
      answer: 0,
      explanation: "Always validate the form before saving its model instance."
    },
    {
      question: "Does EmailField prove that an email address exists?",
      options: [
        "Yes, always",
        "No, it checks the email format",
        "Only when the server restarts",
        "Only in HTML"
      ],
      answer: 1,
      explanation: "EmailField validates the format, not ownership or deliverability."
    },
    {
      question: "Is client-side validation a replacement for server-side validation?",
      options: [
        "Yes",
        "No",
        "Only for clinic systems",
        "Only for small websites"
      ],
      answer: 1,
      explanation: "Client-side validation improves user experience, but server-side validation is essential."
    }
  ],

  takeaways: [
    "Validation checks whether submitted information follows application rules.",
    "Client-side validation improves user experience, but server-side validation is essential.",
    "Django Forms provide built-in field validation.",
    "is_valid() checks submitted form data.",
    "cleaned_data contains validated values.",
    "form.errors contains validation errors.",
    "clean_fieldname() validates an individual field.",
    "clean() validates rules involving multiple fields.",
    "ValidationError reports invalid information.",
    "ModelForm connects form validation to a database Model.",
    "Always validate untrusted information before processing or saving it."
  ],

  teacherNotes: "Teaching plan: Begin with a practical clinic registration example. Ask students what could go wrong if a user enters an empty name or a negative age. Explain validation before introducing Django code. First demonstrate HTML required as a browser-side check, then explain why the server must validate data independently. Create a simple Django Form with name, age, and email fields. Explain is_valid(), cleaned_data, and errors carefully. Give students valid and invalid examples so they can see the difference. Next introduce built-in validators and clean_fieldname(). Teach clean() only after students understand field-level validation. Finally introduce ModelForm and explain that it can save a validated model instance. Keep the first practical example focused on validation and displaying results; do not mix database migrations or complex business rules into the first exercise. Remind students that email format validation does not prove ownership, and validation is not a replacement for authorization or security checks.",

  teachingTime: "90-110 minutes"
};
