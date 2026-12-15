
window.lessonData = window.lessonData || {};
window.lessonData[107] = {
  id: 107,
  title: "Forms",
  category: "Web Development with Python",
  contentStatus: "authored",

  introduction: "Forms are used to collect information from users. In Django, forms help developers receive, validate, clean, and process user input. Django provides forms.Form for custom forms and forms.ModelForm for forms connected to database models.",

  definition: "A Django Form is a Python class that defines input fields, validates submitted data, and helps process user input safely.",

  whyItMatters: "Forms are essential in real applications. A clinic needs forms to register patients, a school needs forms to register students, and an employment portal needs forms to collect applications. Django Forms reduce repeated code and provide built-in validation and error handling.",

  objectives: [
    "Explain why HTML forms are used in websites.",
    "Understand the GET and POST methods in HTML forms.",
    "Read submitted form data in a Django View.",
    "Understand the purpose of Django forms.Form.",
    "Create form fields using Django Forms.",
    "Validate submitted information using is_valid().",
    "Display validation errors in a Template.",
    "Understand the difference between forms.Form and forms.ModelForm.",
    "Create and save database records using ModelForm.",
    "Use CSRF protection and follow basic form security practices."
  ],

  slides: [
    {
      kicker: "Introduction",
      title: "What Is a Form?",
      body: "A Form is a part of a website that allows users to enter and submit information. For example, users can register, log in, search, or contact an organization using forms.",
      bullets: [
        "Forms collect information from users.",
        "Users enter information into input fields.",
        "The browser sends submitted information to the server.",
        "Django receives and processes the information."
      ]
    },
    {
      kicker: "Real-Life Example",
      title: "Imagine a Clinic Registration Form",
      body: "A clinic needs information about every new patient. Instead of writing patient information directly into the database, the receptionist fills out a registration form.",
      bullets: [
        "Patient name",
        "Patient age",
        "Phone number",
        "Gender",
        "Submit button"
      ],
      note: "The form collects the information. Django validates it and, when appropriate, saves it."
    },
    {
      kicker: "HTML Basics",
      title: "What Is an HTML Form?",
      body: "HTML provides the form element and different input elements. These elements create the fields users interact with in their browsers.",
      code: "<form>\n    <label>Name:</label>\n    <input type=\"text\" name=\"name\">\n\n    <label>Age:</label>\n    <input type=\"number\" name=\"age\">\n\n    <button type=\"submit\">Submit</button>\n</form>",
      language: "html"
    },
    {
      kicker: "Input Fields",
      title: "Common HTML Input Types",
      body: "HTML supports different input types depending on the information we want to collect.",
      bullets: [
        "text: ordinary text.",
        "number: numeric input.",
        "email: email address.",
        "password: password input.",
        "date: date selection.",
        "tel: telephone input.",
        "checkbox: one or more selections.",
        "radio: one selection from a group.",
        "file: file selection."
      ]
    },
    {
      kicker: "Form Submission",
      title: "How Does a Form Send Information?",
      body: "When a user clicks Submit, the browser sends the form data to the server. The form method determines how the data is submitted.",
      bullets: [
        "GET: sends data in the URL query string.",
        "POST: sends data in the HTTP request body.",
        "The action attribute specifies where to send the form.",
        "The name attribute identifies each submitted field."
      ]
    },
    {
      kicker: "GET Method",
      title: "Understand GET",
      body: "GET is commonly used when a form retrieves information, such as searching for a patient. Submitted values usually appear in the URL.",
      code: "<form method=\"GET\" action=\"/search/\">\n    <input type=\"text\" name=\"name\">\n    <button type=\"submit\">Search</button>\n</form>",
      language: "html",
      output: "If the user enters Ahmad:\n/search/?name=Ahmad",
      note: "GET is suitable for searches and filters. Do not use it to submit passwords or perform actions that change server data."
    },
    {
      kicker: "POST Method",
      title: "Understand POST",
      body: "POST is commonly used when users submit information that creates or changes data, such as registering a patient.",
      code: "<form method=\"POST\">\n    <input type=\"text\" name=\"name\">\n    <button type=\"submit\">Register</button>\n</form>",
      language: "html",
      note: "POST sends data in the request body, not in the URL query string. POST alone does not encrypt data; HTTPS is still required."
    },
    {
      kicker: "Important Attribute",
      title: "Why Is the name Attribute Important?",
      body: "The name attribute identifies a field when the browser submits a form. Django uses this name to access the submitted value.",
      code: "<input type=\"text\" name=\"patient_name\">",
      language: "html",
      note: "The id and name attributes have different purposes. The name is used as the submitted field key."
    },
    {
      kicker: "Django View",
      title: "Receive Form Data in a View",
      body: "Django provides request.POST to read data submitted using POST. We can use the get() method to retrieve a field value.",
      code: "# views.py\nfrom django.http import HttpResponse\n\n\ndef register_patient(request):\n    if request.method == \"POST\":\n        name = request.POST.get(\"name\", \"\")\n        return HttpResponse(f\"Patient name: {name}\")\n\n    return HttpResponse(\"Please submit the form\")",
      language: "python"
    },
    {
      kicker: "Connect Form",
      title: "Create a Simple Registration Page",
      body: "The HTML form sends its information to the register_patient View. The View handles the POST request.",
      code: "<!-- patient_form.html -->\n<form method=\"POST\">\n    {% csrf_token %}\n\n    <label>Name:</label>\n    <input type=\"text\" name=\"name\">\n\n    <button type=\"submit\">Register</button>\n</form>",
      language: "html"
    },
    {
      kicker: "CSRF Protection",
      title: "What Is csrf_token?",
      body: "Django uses Cross-Site Request Forgery protection to help prevent unauthorized websites from submitting requests on behalf of a user's browser.",
      bullets: [
        "Include {% csrf_token %} inside internal POST forms.",
        "Keep Django's CSRF middleware enabled.",
        "Do not disable CSRF protection just to make a form work.",
        "CSRF protection is different from input validation."
      ]
    },
    {
      kicker: "Limitations",
      title: "Why Is Manual Form Handling Not Enough?",
      body: "We can read form data directly using request.POST, but real forms need more work. We must check required fields, validate email addresses, verify numbers, and display useful errors.",
      bullets: [
        "A user may submit an empty name.",
        "A user may enter letters instead of an age.",
        "An email address may have an invalid format.",
        "We need to display errors clearly.",
        "We should avoid repeating validation code."
      ]
    },
    {
      kicker: "Django Forms",
      title: "What Are Django Forms?",
      body: "Django Forms provide a structured way to define fields, receive submitted data, validate values, and display errors.",
      bullets: [
        "Fields define the information we need.",
        "Validation checks submitted values.",
        "Cleaned data contains validated values.",
        "Errors explain what needs to be corrected.",
        "Django can generate HTML form fields."
      ]
    },
    {
      kicker: "Create a Form",
      title: "Where Do We Write Django Forms?",
      body: "A common Django convention is to create a forms.py file inside the application. Form classes are usually written in this file.",
      code: "patients/\n    models.py\n    views.py\n    urls.py\n    forms.py\n    templates/\n        patients/",
      language: "text"
    },
    {
      kicker: "forms.Form",
      title: "Create Your First Django Form",
      body: "forms.Form allows us to define a custom form independently of a database Model.",
      code: "# patients/forms.py\nfrom django import forms\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(max_length=100)\n    age = forms.IntegerField(min_value=0, max_value=120)",
      language: "python"
    },
    {
      kicker: "Form Fields",
      title: "Understand Form Field Types",
      body: "Django provides different field types for different kinds of information.",
      bullets: [
        "CharField: text.",
        "IntegerField: whole numbers.",
        "EmailField: email addresses.",
        "DateField: dates.",
        "BooleanField: true or false.",
        "ChoiceField: one choice from a list.",
        "MultipleChoiceField: multiple selected choices.",
        "DecimalField: decimal numbers."
      ]
    },
    {
      kicker: "Field Options",
      title: "Customize Form Fields",
      body: "Fields support options that control validation and presentation.",
      code: "from django import forms\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(\n        max_length=100,\n        required=True,\n        label=\"Patient Name\",\n        help_text=\"Enter the full name\"\n    )\n\n    age = forms.IntegerField(\n        min_value=0,\n        max_value=120,\n        required=True\n    )",
      language: "python"
    },
    {
      kicker: "Required Fields",
      title: "What Does required Mean?",
      body: "The required option determines whether a field must receive a value.",
      bullets: [
        "required=True means a value is required.",
        "required=False allows an empty value.",
        "max_length limits text length.",
        "min_value and max_value limit numeric values."
      ],
      code: "phone = forms.CharField(required=False)\nage = forms.IntegerField(min_value=0, max_value=120)",
      language: "python"
    },
    {
      kicker: "Render Form",
      title: "Display a Django Form in a Template",
      body: "A View can create a form object and send it to a Template. Django provides several ways to render its fields.",
      code: "<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Save</button>\n</form>",
      language: "html",
      note: "as_p renders fields inside paragraph elements. It does not create the outer form element or the submit button."
    },
    {
      kicker: "Render Options",
      title: "Other Ways to Display Form Fields",
      body: "Django provides different rendering options. We can also display fields individually for more control over the page design.",
      bullets: [
        "{{ form.as_p }}: renders fields inside paragraphs.",
        "{{ form.as_ul }}: renders fields inside list items.",
        "{{ form.as_div }}: renders fields inside div elements.",
        "{{ form.name }}: renders one field.",
        "{{ form.name.label_tag }}: renders its label.",
        "{{ form.name.errors }}: displays its errors."
      ],
      note: "The exact HTML structure depends on the Django version and configured form renderer."
    },
    {
      kicker: "View Integration",
      title: "Connect a Django Form to a View",
      body: "The View creates an empty form for GET requests and a bound form containing submitted data for POST requests.",
      code: "# patients/views.py\nfrom django.shortcuts import render\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python"
    },
    {
      kicker: "Bound Form",
      title: "What Is a Bound Form?",
      body: "A bound form is connected to submitted data. An unbound form has not received submitted data.",
      bullets: [
        "PatientForm(): creates an unbound form.",
        "PatientForm(request.POST): creates a bound form.",
        "A bound form can be validated.",
        "Submitted values can be redisplayed after validation errors."
      ]
    },
    {
      kicker: "Validation",
      title: "What Is Form Validation?",
      body: "Validation checks whether submitted information follows the rules defined by the form fields.",
      bullets: [
        "Check required fields.",
        "Check maximum text length.",
        "Check numeric values.",
        "Check email format.",
        "Reject invalid information before processing it."
      ]
    },
    {
      kicker: "is_valid",
      title: "Validate Submitted Data",
      body: "Call is_valid() to validate a bound Django Form. It returns True if the submitted data is valid and False if validation errors exist.",
      code: "form = PatientForm(request.POST)\n\nif form.is_valid():\n    print(\"Form is valid\")\nelse:\n    print(\"Please correct the errors\")",
      language: "python"
    },
    {
      kicker: "cleaned_data",
      title: "What Is cleaned_data?",
      body: "After successful validation, Django provides validated and converted field values through cleaned_data.",
      code: "if form.is_valid():\n    name = form.cleaned_data[\"name\"]\n    age = form.cleaned_data[\"age\"]\n\n    print(name)\n    print(age)",
      language: "python",
      output: "Ahmad\n25",
      note: "Access cleaned_data only after is_valid() returns True."
    },
    {
      kicker: "Errors",
      title: "Display Form Errors",
      body: "When validation fails, Django stores errors in the form. The Template can display these errors so users know what to correct.",
      code: "<form method=\"POST\">\n    {% csrf_token %}\n\n    {{ form.non_field_errors }}\n    {{ form.as_p }}\n\n    <button type=\"submit\">Submit</button>\n</form>",
      language: "html",
      note: "Field-specific errors are displayed when using Django's standard form rendering."
    },
    {
      kicker: "Complete Validation",
      title: "Handle Valid and Invalid Forms",
      body: "A complete View validates submitted information. If the data is valid, it processes the information. If not, it sends the form back with errors.",
      code: "from django.shortcuts import render, redirect\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n\n        if form.is_valid():\n            name = form.cleaned_data[\"name\"]\n            age = form.cleaned_data[\"age\"]\n            # Process validated information here\n            return redirect(\"patient_success\")\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python",
      note: "The example assumes a URL named patient_success exists."
    },
    {
      kicker: "Custom Validation",
      title: "Create Your Own Validation Rule",
      body: "Sometimes built-in field validation is not enough. Django allows us to write custom clean methods.",
      code: "from django import forms\n\n\nclass PatientForm(forms.Form):\n    name = forms.CharField(max_length=100)\n\n    def clean_name(self):\n        name = self.cleaned_data[\"name\"]\n\n        if len(name.strip()) < 3:\n            raise forms.ValidationError(\n                \"Name must contain at least 3 characters.\"\n            )\n\n        return name.strip()",
      language: "python",
      note: "A field-specific method named clean_fieldname validates that field."
    },
    {
      kicker: "Form-Wide Validation",
      title: "Validate Multiple Fields Together",
      body: "The clean() method is useful when validation depends on more than one field.",
      code: "from django import forms\n\n\nclass AppointmentForm(forms.Form):\n    start_age = forms.IntegerField()\n    end_age = forms.IntegerField()\n\n    def clean(self):\n        cleaned_data = super().clean()\n        start = cleaned_data.get(\"start_age\")\n        end = cleaned_data.get(\"end_age\")\n\n        if start is not None and end is not None and start > end:\n            raise forms.ValidationError(\n                \"Start value cannot be greater than end value.\"\n            )\n\n        return cleaned_data",
      language: "python"
    },
    {
      kicker: "Model Forms",
      title: "What Is ModelForm?",
      body: "ModelForm is a special Django Form connected to a database Model. It can generate form fields from Model fields and save validated data to the database.",
      bullets: [
        "It is based on an existing Model.",
        "It can generate fields automatically.",
        "It validates data using Model field rules and form validation.",
        "It can create or update database records."
      ]
    },
    {
      kicker: "Compare",
      title: "Form vs ModelForm",
      body: "Both are Django forms, but they serve different purposes.",
      bullets: [
        "forms.Form: define fields manually.",
        "forms.ModelForm: generate fields from a Model.",
        "forms.Form: you decide how to process and save data.",
        "forms.ModelForm: provides a convenient save() method."
      ]
    },
    {
      kicker: "Model Example",
      title: "Assume a Patient Model",
      body: "Before creating a ModelForm, we need a Django Model. In this example, Patient already exists in models.py.",
      code: "# patients/models.py\nfrom django.db import models\n\n\nclass Patient(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n    phone = models.CharField(max_length=20)\n\n    def __str__(self):\n        return self.name",
      language: "python",
      note: "If the Model is new, create and apply migrations before using its database table."
    },
    {
      kicker: "Create ModelForm",
      title: "Build PatientForm from a Model",
      body: "ModelForm uses an inner Meta class to identify the Model and the fields that should appear in the form.",
      code: "# patients/forms.py\nfrom django import forms\nfrom .models import Patient\n\n\nclass PatientForm(forms.ModelForm):\n    class Meta:\n        model = Patient\n        fields = [\"name\", \"age\", \"phone\"]",
      language: "python"
    },
    {
      kicker: "Fields Selection",
      title: "Choose Which Model Fields to Show",
      body: "Use fields to select which Model fields users can submit. This is safer and clearer than exposing every Model field automatically.",
      bullets: [
        "fields = [\"name\", \"age\"] includes selected fields.",
        "fields = \"__all__\" includes all Model fields.",
        "Avoid exposing sensitive or internal fields.",
        "Do not let users set fields such as is_staff or account permissions through an ordinary form."
      ]
    },
    {
      kicker: "ModelForm View",
      title: "Create a Patient Record",
      body: "The View receives the submitted data, validates it, and saves a new Patient record using form.save().",
      code: "# patients/views.py\nfrom django.shortcuts import render, redirect\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"patient_list\")\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python"
    },
    {
      kicker: "Save Method",
      title: "What Does form.save() Do?",
      body: "For a valid ModelForm, save() creates a database record when the form is not linked to an existing object. If the form is linked to an existing object, save() updates that object.",
      bullets: [
        "Call form.is_valid() first.",
        "form.save() creates or updates the Model instance.",
        "The default commit=True saves it to the database.",
        "The returned value is the saved Model instance."
      ]
    },
    {
      kicker: "Delayed Save",
      title: "Understand commit=False",
      body: "Sometimes we want to create a Model instance without saving it immediately. Use commit=False to prepare the object first.",
      code: "if form.is_valid():\n    patient = form.save(commit=False)\n    patient.name = patient.name.strip()\n    patient.save()",
      language: "python",
      note: "If the ModelForm includes many-to-many fields, call form.save_m2m() after saving the instance."
    },
    {
      kicker: "Update",
      title: "Update an Existing Patient",
      body: "To update a record, pass the existing Model object using the instance argument. The submitted values will be validated and applied to that object.",
      code: "from django.shortcuts import get_object_or_404, render, redirect\nfrom .models import Patient\nfrom .forms import PatientForm\n\n\ndef patient_update(request, patient_id):\n    patient = get_object_or_404(Patient, id=patient_id)\n\n    if request.method == \"POST\":\n        form = PatientForm(request.POST, instance=patient)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"patient_list\")\n    else:\n        form = PatientForm(instance=patient)\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })",
      language: "python"
    },
    {
      kicker: "Form Template",
      title: "Create a Reusable Form Template",
      body: "The same template can display both a blank form for creating a patient and a populated form for updating a patient.",
      code: "<!-- patients/templates/patients/patient_form.html -->\n<h1>Patient Form</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n\n    <button type=\"submit\">Save Patient</button>\n</form>",
      language: "html"
    },
    {
      kicker: "URL Configuration",
      title: "Connect the Form Views",
      body: "Create URL patterns for the patient creation and update pages.",
      code: "# patients/urls.py\nfrom django.urls import path\nfrom . import views\n\nurlpatterns = [\n    path(\"create/\", views.patient_create, name=\"patient_create\"),\n    path(\"<int:patient_id>/edit/\", views.patient_update, name=\"patient_update\"),\n]",
      language: "python",
      note: "Include patients.urls in the project URL configuration."
    },
    {
      kicker: "Success Flow",
      title: "Why Redirect After Saving?",
      body: "After successfully processing a POST request, redirecting the user to another page helps prevent accidental repeated form submissions when the browser refreshes.",
      bullets: [
        "User submits a form.",
        "Django validates the data.",
        "Django saves the record.",
        "Django redirects to the patient list.",
        "The browser loads the new page with a GET request."
      ],
      note: "This is commonly called the Post/Redirect/Get pattern."
    },
    {
      kicker: "Choice Fields",
      title: "Create a Dropdown List",
      body: "ChoiceField allows users to select one value from a predefined list.",
      code: "from django import forms\n\n\nclass PatientForm(forms.Form):\n    gender = forms.ChoiceField(\n        choices=[\n            (\"male\", \"Male\"),\n            (\"female\", \"Female\"),\n        ]\n    )",
      language: "python"
    },
    {
      kicker: "Widgets",
      title: "What Are Form Widgets?",
      body: "Widgets control how form fields are displayed in HTML. For example, a text input, password input, dropdown, and checkbox are different widgets.",
      code: "from django import forms\n\n\nclass LoginForm(forms.Form):\n    username = forms.CharField(\n        widget=forms.TextInput(attrs={\n            \"class\": \"form-control\",\n            \"placeholder\": \"Enter username\"\n        })\n    )\n\n    password = forms.CharField(\n        widget=forms.PasswordInput()\n    )",
      language: "python"
    },
    {
      kicker: "File Uploads",
      title: "Understand File Upload Forms",
      body: "Django can receive uploaded files through forms. File upload forms need multipart encoding and the uploaded files must be accessed through request.FILES.",
      code: "<form method=\"POST\" enctype=\"multipart/form-data\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Upload</button>\n</form>",
      language: "html",
      note: "For a ModelForm, pass request.FILES as the files argument. File uploads also require appropriate storage and security checks."
    },
    {
      kicker: "Security",
      title: "Important Form Security Rules",
      body: "Forms receive information from users, so never assume submitted information is safe or correct.",
      bullets: [
        "Use Django's CSRF protection for protected POST forms.",
        "Validate all submitted information.",
        "Use ModelForm fields explicitly.",
        "Check permissions before changing records.",
        "Do not expose passwords or private information.",
        "Use HTTPS in production.",
        "Validate uploaded files and restrict file size and type."
      ]
    },
    {
      kicker: "Common Mistakes",
      title: "Mistakes to Avoid",
      body: "These mistakes are common when beginners create Django forms.",
      bullets: [
        "Forgetting the CSRF token.",
        "Using request.GET for a POST form.",
        "Forgetting to call is_valid().",
        "Accessing cleaned_data before validation.",
        "Forgetting to display the form again when invalid.",
        "Forgetting to save a valid ModelForm.",
        "Using incorrect Model field names.",
        "Forgetting enctype for file uploads.",
        "Exposing sensitive fields in a ModelForm."
      ]
    },
    {
      kicker: "Good Practices",
      title: "Write Better Django Forms",
      body: "Use Django's built-in form features to keep form handling consistent and secure.",
      bullets: [
        "Use forms.Form for custom forms.",
        "Use forms.ModelForm for Model-based forms.",
        "Keep validation rules close to the Form.",
        "Display helpful field errors.",
        "Use redirect after successful POST processing.",
        "Select ModelForm fields explicitly.",
        "Check user permissions before saving or updating records."
      ]
    },
    {
      kicker: "Review",
      title: "What Have We Learned?",
      body: "Django Forms help us collect, validate, and process user information. ModelForm makes it easier to connect forms to database Models.",
      bullets: [
        "HTML forms collect information.",
        "GET is commonly used for searches.",
        "POST is commonly used for submissions.",
        "Django Forms define and validate fields.",
        "is_valid() checks submitted information.",
        "cleaned_data contains validated values.",
        "ModelForm connects forms to Models.",
        "save() creates or updates records.",
        "CSRF protection helps secure POST forms."
      ]
    }
  ],

  example: {
    explanation: "Create a patient registration form using Django ModelForm. The user enters a name, age, and phone number. Django validates the information and saves a new Patient record when the form is valid. This example assumes the Patient Model already exists and the app is configured.",
    code: "# patients/models.py\nfrom django.db import models\n\n\nclass Patient(models.Model):\n    name = models.CharField(max_length=100)\n    age = models.PositiveIntegerField()\n    phone = models.CharField(max_length=20)\n\n    def __str__(self):\n        return self.name\n\n\n# patients/forms.py\nfrom django import forms\nfrom .models import Patient\n\n\nclass PatientForm(forms.ModelForm):\n    class Meta:\n        model = Patient\n        fields = [\"name\", \"age\", \"phone\"]\n\n\n# patients/views.py\nfrom django.shortcuts import render, redirect\nfrom .forms import PatientForm\n\n\ndef patient_create(request):\n    if request.method == \"POST\":\n        form = PatientForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"patient_list\")\n    else:\n        form = PatientForm()\n\n    return render(request, \"patients/patient_form.html\", {\n        \"form\": form\n    })\n\n\n# patients/templates/patients/patient_form.html\n<h1>Register Patient</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Save Patient</button>\n</form>",
    language: "python",
    output: "Example submitted data:\nName: Ahmad\nAge: 25\nPhone: 0700000000\n\nIf validation succeeds:\nPatient record is saved in the database.\nThe browser is redirected to the patient list page."
  },

  commonMistakes: [
    "Thinking that an HTML form automatically saves information in the database.",
    "Forgetting the name attribute on HTML inputs when handling data manually.",
    "Using request.GET to read POST form data.",
    "Forgetting {% csrf_token %} in protected POST forms.",
    "Assuming that browser-side validation is enough.",
    "Forgetting to call form.is_valid() before accessing cleaned_data.",
    "Trying to access cleaned_data when the form is invalid.",
    "Not passing the invalid form back to the Template.",
    "Forgetting form.save() when using ModelForm.",
    "Using fields = \"__all__\" without checking whether sensitive fields are exposed.",
    "Forgetting request.FILES and multipart encoding for uploaded files.",
    "Not checking whether the current user has permission to create or update a record."
  ],

  exercise: {
    question: "Create a student registration form using Django ModelForm. Assume a Student Model has name, age, and email fields. Create StudentForm in forms.py, create a student_create View, validate submitted information, save valid records, and display the form in an HTML Template. After successful registration, redirect the user to a URL named student_list.",
    hint: "Import Student from models.py. Create a ModelForm with Meta, set model = Student and fields = [\"name\", \"age\", \"email\"]. In the View, handle POST and GET separately. Call is_valid(), then save(), then redirect."
  },

  solution: {
    explanation: "The solution creates a ModelForm connected to the Student Model. The View handles GET and POST requests. When the submitted data is valid, the form saves the student and redirects to the student list. If the data is invalid, the same Template displays the form with errors.",
    code: "# students/forms.py\nfrom django import forms\nfrom .models import Student\n\n\nclass StudentForm(forms.ModelForm):\n    class Meta:\n        model = Student\n        fields = [\"name\", \"age\", \"email\"]\n\n\n# students/views.py\nfrom django.shortcuts import render, redirect\nfrom .forms import StudentForm\n\n\ndef student_create(request):\n    if request.method == \"POST\":\n        form = StudentForm(request.POST)\n\n        if form.is_valid():\n            form.save()\n            return redirect(\"student_list\")\n    else:\n        form = StudentForm()\n\n    return render(request, \"students/student_form.html\", {\n        \"form\": form\n    })\n\n\n# students/templates/students/student_form.html\n<h1>Student Registration</h1>\n\n<form method=\"POST\">\n    {% csrf_token %}\n    {{ form.as_p }}\n    <button type=\"submit\">Register Student</button>\n</form>",
    output: "Valid data:\nName: Sara\nAge: 20\nEmail: sara@example.com\n\nResult:\nStudent saved successfully.\nRedirect to student_list."
  },

  quiz: [
    {
      question: "What is the main purpose of a web form?",
      options: [
        "To design database tables",
        "To collect information from users",
        "To start a Django server",
        "To create CSS files"
      ],
      answer: 1,
      explanation: "Forms allow users to enter and submit information."
    },
    {
      question: "Which HTML method is commonly used to submit registration data?",
      options: [
        "GET",
        "POST",
        "LINK",
        "STYLE"
      ],
      answer: 1,
      explanation: "POST is commonly used for submissions that create or change data."
    },
    {
      question: "Where does Django provide submitted POST form values?",
      options: [
        "request.GET",
        "request.POST",
        "request.URL",
        "request.MODEL"
      ],
      answer: 1,
      explanation: "Django provides POST form values through request.POST."
    },
    {
      question: "What is the purpose of the HTML name attribute?",
      options: [
        "To identify the submitted field",
        "To change the page color",
        "To connect to MySQL",
        "To start a View"
      ],
      answer: 0,
      explanation: "The name attribute identifies the key used when the browser submits form data."
    },
    {
      question: "Why do Django POST forms usually include csrf_token?",
      options: [
        "To add JavaScript",
        "To help protect against CSRF attacks",
        "To create a Model",
        "To display a database table"
      ],
      answer: 1,
      explanation: "The CSRF token helps Django verify protected form submissions."
    },
    {
      question: "Where are Django Form classes commonly written?",
      options: [
        "forms.py",
        "settings.py",
        "manage.py",
        "admin.html"
      ],
      answer: 0,
      explanation: "A forms.py file inside an application is a common place for Form classes."
    },
    {
      question: "What is forms.Form used for?",
      options: [
        "Creating custom forms with manually defined fields",
        "Creating only database tables",
        "Starting the server",
        "Writing CSS"
      ],
      answer: 0,
      explanation: "forms.Form allows developers to define custom fields and validation."
    },
    {
      question: "What is forms.ModelForm connected to?",
      options: [
        "A CSS file",
        "A Django Model",
        "A browser window",
        "A URL string"
      ],
      answer: 1,
      explanation: "ModelForm uses a Django Model to generate fields and support saving records."
    },
    {
      question: "What does is_valid() do?",
      options: [
        "Starts the server",
        "Checks submitted form data",
        "Deletes invalid records",
        "Creates a URL"
      ],
      answer: 1,
      explanation: "is_valid() runs form validation and returns True or False."
    },
    {
      question: "Where are validated form values stored?",
      options: [
        "request.URL",
        "form.cleaned_data",
        "settings.py",
        "models.py"
      ],
      answer: 1,
      explanation: "After successful validation, cleaned_data contains the validated field values."
    },
    {
      question: "When should we access cleaned_data?",
      options: [
        "Before creating the form",
        "Only after is_valid() returns True",
        "Before receiving a request",
        "Only inside HTML"
      ],
      answer: 1,
      explanation: "cleaned_data should be accessed after successful form validation."
    },
    {
      question: "What does form.save() do in a normal valid ModelForm?",
      options: [
        "Creates or updates a database record",
        "Starts the browser",
        "Creates a CSS file",
        "Deletes the Model"
      ],
      answer: 0,
      explanation: "ModelForm.save() saves the associated Model instance."
    },
    {
      question: "What is the purpose of fields in ModelForm Meta?",
      options: [
        "To choose which Model fields appear in the form",
        "To choose the database server",
        "To define URL routes",
        "To create HTML templates"
      ],
      answer: 0,
      explanation: "The fields option controls which Model fields are included."
    },
    {
      question: "Why do we redirect after a successful POST?",
      options: [
        "To help prevent accidental repeated submissions on refresh",
        "To delete the form",
        "To disable validation",
        "To remove CSRF protection"
      ],
      answer: 0,
      explanation: "Post/Redirect/Get sends the browser to a new GET page after processing a successful POST."
    },
    {
      question: "Which argument contains uploaded files in a Django request?",
      options: [
        "request.GET",
        "request.FILES",
        "request.URL",
        "request.COOKIES"
      ],
      answer: 1,
      explanation: "Uploaded files are available through request.FILES when the form is configured correctly."
    }
  ],

  takeaways: [
    "HTML forms collect information from website users.",
    "GET is commonly used for searching and retrieving information.",
    "POST is commonly used for submitting information.",
    "Django provides request.POST for submitted POST data.",
    "forms.Form is used for custom forms.",
    "forms.ModelForm connects forms to database Models.",
    "is_valid() checks submitted information.",
    "cleaned_data contains validated values.",
    "form.save() saves a valid ModelForm.",
    "CSRF protection should remain enabled for protected POST forms.",
    "Redirect after successful POST processing to help prevent repeated submissions."
  ],

  teacherNotes: "Teaching plan: Start with an ordinary HTML registration form and explain input, name, method, and submit. Demonstrate GET using a simple search and POST using patient registration. Next, show how a View reads request.POST. Explain why manual handling becomes difficult when validation rules increase. Introduce forms.py and forms.Form, then demonstrate fields, required, is_valid(), cleaned_data, and error display. After students understand custom Forms, introduce ModelForm using the Patient Model. Complete the lesson with a patient registration example that validates and saves records. Make sure students understand that an HTML form alone does not save data. Also explain that CSRF protection, validation, authentication, and authorization solve different security problems. For the practical session, use a test database and sample patient data. Teach file uploads only as an additional topic after the main form workflow is understood. Before running the examples, verify the Model fields, app registration, URL names, templates, and migrations.",

  teachingTime: "100-120 minutes"
};
