
window.lessonData = window.lessonData || {};
window.lessonData[62] = {
  "id": 62,
  "title": "requirements.txt",
  "category": "Professional Python",
  "contentStatus": "authored",
  "introduction": "This lesson explains how Python projects record their required packages in a requirements.txt file and how developers use that file to install dependencies on another computer.",
  "definition": "requirements.txt is a text file that lists the Python packages a project needs, often including their versions.",
  "whyItMatters": "It helps developers share project dependencies, set up projects on new computers, and reduce problems caused by missing or different package versions.",
  "objectives": [
    "Understand what requirements.txt is and why projects use it.",
    "Identify package names and version numbers in the file.",
    "Create requirements.txt using pip freeze.",
    "Install packages from requirements.txt using pip install -r.",
    "Update the file when project dependencies change.",
    "Understand why requirements.txt should be shared while .venv is normally excluded from Git."
  ],
  "slides": [
    {
      "kicker": "Professional Python",
      "title": "requirements.txt",
      "body": "A simple file that records the packages a Python project needs.",
      "bullets": [
        "Lists project dependencies.",
        "Can record exact package versions.",
        "Helps other developers set up the same project."
      ]
    },
    {
      "kicker": "Review",
      "title": "What Is a Python Package?",
      "body": "A package is reusable code that provides features we can use in our projects.",
      "code": "python -m pip install requests",
      "language": "bash",
      "output": "The requests package is installed in the active Python environment."
    },
    {
      "kicker": "The Problem",
      "title": "What If We Share a Project?",
      "body": "Imagine sending your Python project to another developer.",
      "bullets": [
        "Your code may depend on several packages.",
        "The other developer may not have those packages installed.",
        "They need to know which packages and versions are required."
      ]
    },
    {
      "kicker": "The Solution",
      "title": "What Is requirements.txt?",
      "body": "It is a text file that records the dependencies needed by a Python project.",
      "bullets": [
        "It contains package names.",
        "It can contain package versions.",
        "It makes project setup easier on another computer."
      ]
    },
    {
      "kicker": "File Example",
      "title": "Inside requirements.txt",
      "body": "Each line usually describes a package requirement.",
      "code": "requests==2.32.3\npython-dotenv==1.0.1",
      "language": "text",
      "output": "This example lists two packages with specific versions."
    },
    {
      "kicker": "Version Numbers",
      "title": "What Does == Mean?",
      "body": "The double equal sign specifies an exact package version.",
      "code": "requests==2.32.3",
      "language": "text",
      "output": "This requirement asks for requests version 2.32.3."
    },
    {
      "kicker": "Version Examples",
      "title": "Different Version Requirements",
      "body": "Python requirements can use different version operators.",
      "code": "requests==2.32.3\nrequests>=2.30.0\nrequests<3.0",
      "language": "text",
      "output": "== exact version; >= minimum version; < below a version."
    },
    {
      "kicker": "File Location",
      "title": "Where Do We Create the File?",
      "body": "The requirements.txt file is usually placed in the main project folder.",
      "code": "my_project/\n    .venv/\n    main.py\n    requirements.txt",
      "language": "text",
      "output": "requirements.txt is beside the main project files."
    },
    {
      "kicker": "Step 1",
      "title": "Create a Virtual Environment",
      "body": "Start with a separate environment for your project.",
      "code": "python -m venv .venv",
      "language": "bash",
      "output": "A .venv folder is created."
    },
    {
      "kicker": "Step 2",
      "title": "Activate the Environment",
      "body": "Activate the environment before installing project packages.",
      "code": ".venv\\Scripts\\Activate.ps1",
      "language": "powershell",
      "output": "The terminal prompt usually displays (.venv)."
    },
    {
      "kicker": "Step 3",
      "title": "Install Project Packages",
      "body": "Install the packages your project needs.",
      "code": "python -m pip install requests\npython -m pip install python-dotenv",
      "language": "bash",
      "output": "Both packages are installed in the active environment."
    },
    {
      "kicker": "Step 4",
      "title": "What Does pip freeze Do?",
      "body": "pip freeze displays installed packages and their versions.",
      "code": "python -m pip freeze",
      "language": "bash",
      "output": "Example:\nrequests==2.32.3\npython-dotenv==1.0.1"
    },
    {
      "kicker": "Step 5",
      "title": "Create requirements.txt",
      "body": "Use the output redirection symbol to save the package list in a file.",
      "code": "python -m pip freeze > requirements.txt",
      "language": "bash",
      "output": "requirements.txt is created or overwritten in the current folder."
    },
    {
      "kicker": "Understand the Command",
      "title": "Breaking Down the Command",
      "body": "Each part has a specific purpose.",
      "bullets": [
        "python -m pip runs pip through Python.",
        "freeze lists installed packages and versions.",
        "> sends the output into a file.",
        "requirements.txt is the destination file."
      ]
    },
    {
      "kicker": "Important Difference",
      "title": "pip list vs pip freeze",
      "body": "Both show installed packages, but their output is used differently.",
      "bullets": [
        "pip list displays a readable package table.",
        "pip freeze displays package requirements in a format suitable for a requirements file.",
        "pip freeze is commonly used with > requirements.txt."
      ],
      "code": "python -m pip list\npython -m pip freeze",
      "language": "bash",
      "output": "The commands display installed package information in different formats."
    },
    {
      "kicker": "Step 6",
      "title": "Install from requirements.txt",
      "body": "Use the -r option to tell pip to read package requirements from a file.",
      "code": "python -m pip install -r requirements.txt",
      "language": "bash",
      "output": "pip reads the file and installs its listed requirements."
    },
    {
      "kicker": "Understand -r",
      "title": "What Does -r Mean?",
      "body": "The -r option tells pip to read requirements from the specified file.",
      "bullets": [
        "-r means read requirements from a file.",
        "requirements.txt is the file name.",
        "pip processes the package requirements written inside it."
      ]
    },
    {
      "kicker": "Real-World Workflow",
      "title": "Share a Project with Another Developer",
      "body": "The developer receives the project source code and requirements.txt.",
      "bullets": [
        "Download or clone the project.",
        "Create a new virtual environment.",
        "Activate the environment.",
        "Install dependencies from requirements.txt."
      ]
    },
    {
      "kicker": "Practical Example",
      "title": "Set Up a Downloaded Project",
      "body": "Run these commands from the project folder on Windows PowerShell.",
      "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install -r requirements.txt",
      "language": "powershell",
      "output": "A new environment is created and the listed dependencies are installed."
    },
    {
      "kicker": "Updating Dependencies",
      "title": "What If We Install Another Package?",
      "body": "When a project starts using a new package, update requirements.txt.",
      "code": "python -m pip install flask\npython -m pip freeze > requirements.txt",
      "language": "bash",
      "output": "The updated package list is saved in requirements.txt."
    },
    {
      "kicker": "Important",
      "title": "Do Not Forget to Update the File",
      "body": "A package installed in your environment is not automatically added to requirements.txt.",
      "bullets": [
        "Install the new package.",
        "Update requirements.txt.",
        "Save and share the updated file with the project."
      ]
    },
    {
      "kicker": "GitHub",
      "title": "Which Files Should We Share?",
      "body": "Share the project source code and its dependency file.",
      "bullets": [
        "Upload main.py and other project files.",
        "Upload requirements.txt.",
        "Normally exclude .venv from Git.",
        "Other developers can create their own environment."
      ]
    },
    {
      "kicker": "Git",
      "title": "Use .gitignore",
      "body": "Add the virtual environment folder to .gitignore.",
      "code": ".venv/\n__pycache__/",
      "language": "text",
      "output": "Git ignores these folders and files."
    },
    {
      "kicker": "Important Detail",
      "title": "Does requirements.txt Copy Our Code?",
      "body": "No. It records package requirements, not the source code of your project.",
      "bullets": [
        "It does not contain main.py.",
        "It does not contain your functions or classes.",
        "It helps install the external packages your project needs."
      ]
    },
    {
      "kicker": "Common Mistake",
      "title": "Installing in the Wrong Environment",
      "body": "If you forget to activate your project's environment, packages may be installed in another Python environment.",
      "bullets": [
        "Check for the (.venv) prompt.",
        "Use python -m pip.",
        "Run pip freeze from the intended environment."
      ]
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Create a Requirements File",
      "body": "Create a project named student_app and prepare its dependencies.",
      "bullets": [
        "Create and activate a virtual environment.",
        "Install requests and python-dotenv.",
        "Create requirements.txt.",
        "Open the file and check its contents.",
        "Explain how another developer can install the packages."
      ]
    },
    {
      "kicker": "Solution",
      "title": "Exercise Solution",
      "body": "Run these commands in order from the student_app project folder on Windows PowerShell.",
      "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests python-dotenv\npython -m pip freeze > requirements.txt",
      "language": "powershell",
      "output": "The requirements.txt file contains the installed packages and their versions."
    },
    {
      "kicker": "Review",
      "title": "What Did We Learn?",
      "body": "requirements.txt helps us record and share project dependencies.",
      "bullets": [
        "It lists required packages.",
        "pip freeze can generate the file.",
        "pip install -r installs its requirements.",
        "Update the file when dependencies change.",
        "Share it with the project, not the .venv folder."
      ]
    }
  ],
  "example": {
    "explanation": "Install two packages inside an active virtual environment and save their installed versions in requirements.txt.",
    "code": "python -m pip install requests python-dotenv\npython -m pip freeze > requirements.txt",
    "language": "bash",
    "output": "A requirements.txt file is created with the installed packages and their versions."
  },
  "commonMistakes": [
    "Creating requirements.txt outside the project folder by mistake.",
    "Running pip freeze before activating the correct virtual environment.",
    "Thinking that installing a new package automatically updates requirements.txt.",
    "Forgetting to share requirements.txt with the project.",
    "Uploading the entire .venv folder instead of sharing the dependency file.",
    "Using pip install requirements.txt instead of pip install -r requirements.txt.",
    "Assuming requirements.txt contains the project's Python source code."
  ],
  "exercise": {
    "question": "Create a project named student_app. Create and activate a virtual environment, install requests and python-dotenv, and save the installed package versions into requirements.txt. Then explain how another developer can install those dependencies.",
    "hint": "Use python -m pip freeze > requirements.txt to create the file, and python -m pip install -r requirements.txt to install from it.",
    "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests python-dotenv\npython -m pip freeze > requirements.txt"
  },
  "solution": {
    "explanation": "The first command creates the virtual environment. The second activates it in PowerShell. The third installs both packages. The fourth saves the installed package versions in requirements.txt. Another developer can create and activate a new environment, then install the dependencies using pip install -r requirements.txt.",
    "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests python-dotenv\npython -m pip freeze > requirements.txt",
    "output": "requirements.txt contains the installed package requirements and their versions."
  },
  "quiz": [
    {
      "question": "What is requirements.txt used for?",
      "options": [
        "To store Python functions",
        "To record project dependencies",
        "To create a virtual environment",
        "To run Python files"
      ],
      "answer": 1
    },
    {
      "question": "Which command can create requirements.txt from installed packages?",
      "options": [
        "python -m pip freeze > requirements.txt",
        "python -m venv requirements.txt",
        "python requirements.txt",
        "python -m pip delete requirements.txt"
      ],
      "answer": 0
    },
    {
      "question": "What does requests==2.32.3 mean?",
      "options": [
        "Install any requests version",
        "Install requests version 2.32.3",
        "Delete requests",
        "Update Python to version 2.32.3"
      ],
      "answer": 1
    },
    {
      "question": "Which command installs dependencies from requirements.txt?",
      "options": [
        "python requirements.txt",
        "python -m pip install requirements.txt",
        "python -m pip install -r requirements.txt",
        "python -m venv -r requirements.txt"
      ],
      "answer": 2
    },
    {
      "question": "What does the -r option mean in pip install -r?",
      "options": [
        "Remove a package",
        "Read requirements from a file",
        "Run Python",
        "Reset the environment"
      ],
      "answer": 1
    },
    {
      "question": "If you install a new package, what should you do?",
      "options": [
        "Delete the project",
        "Update requirements.txt",
        "Delete Python",
        "Rename the package"
      ],
      "answer": 1
    },
    {
      "question": "Which file should normally be shared with the project on GitHub?",
      "options": [
        ".venv",
        "requirements.txt",
        "The entire Python installation",
        "Only the terminal history"
      ],
      "answer": 1
    },
    {
      "question": "Does requirements.txt contain the project's source code?",
      "options": [
        "Yes, all Python code",
        "No, it records package requirements",
        "Yes, only functions",
        "Yes, only classes"
      ],
      "answer": 1
    }
  ],
  "takeaways": [
    "requirements.txt records the dependencies needed by a Python project.",
    "Package versions can be recorded using version operators such as == and >=.",
    "pip freeze can generate a requirements file.",
    "pip install -r requirements.txt installs the listed dependencies.",
    "Update requirements.txt when project dependencies change.",
    "Share requirements.txt with the project and normally exclude .venv from Git."
  ],
  "teacherNotes": "Begin by connecting this lesson to the previous Virtual Environments lesson. Explain that requirements.txt is a dependency list, not a Python source file. Demonstrate the complete workflow in a real project: activate .venv, install two packages, run pip freeze, and open the generated file. Explain the meaning of == and briefly introduce >= and < without going deeply into version constraints. Then demonstrate pip install -r requirements.txt. Emphasize that installing a package does not automatically update the file; the developer must regenerate or edit it. Show why requirements.txt belongs in Git while .venv is normally ignored. Ask students to explain how a teammate can set up the project on another computer.",
  "teachingTime": "30-40 minutes"
};
