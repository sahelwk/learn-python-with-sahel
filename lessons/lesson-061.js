
window.lessonData = window.lessonData || {};
window.lessonData[61] = {
  "id": 61,
  "title": "Virtual Environments",
  "category": "Professional Python",
  "contentStatus": "authored",
  "introduction": "A virtual environment is an isolated Python environment created for a specific project. It allows each project to manage its own installed packages and dependencies.",
  "definition": "A virtual environment is an isolated Python environment that keeps a project's packages and dependencies separate from other projects and the system Python environment.",
  "whyItMatters": "Virtual environments prevent package conflicts between projects, make project setup more reliable, and help developers work with different package versions.",
  "objectives": [
    "Understand what a virtual environment is.",
    "Explain why projects need separate environments.",
    "Create a virtual environment using the built-in venv module.",
    "Activate and deactivate a virtual environment.",
    "Install packages inside an active environment using pip.",
    "Check installed packages and save dependencies in requirements.txt.",
    "Install project dependencies from requirements.txt."
  ],
  "slides": [
    {
      "kicker": "Professional Python",
      "title": "Virtual Environments",
      "body": "A virtual environment gives a Python project its own isolated place to install packages.",
      "bullets": [
        "Each project can have its own dependencies.",
        "Packages can be managed separately.",
        "Projects are less likely to conflict with each other."
      ]
    },
    {
      "kicker": "Review",
      "title": "What Is a Python Package?",
      "body": "A package is reusable Python code that adds features to a project.",
      "code": "pip install requests",
      "language": "bash",
      "output": "The requests package is installed in the active Python environment."
    },
    {
      "kicker": "The Problem",
      "title": "Why Can Packages Cause Problems?",
      "body": "Different projects may need different versions of the same package.",
      "bullets": [
        "Project A may need version 2.",
        "Project B may need version 3.",
        "Installing one version globally can affect another project."
      ]
    },
    {
      "kicker": "Introduction",
      "title": "What Is a Virtual Environment?",
      "body": "A virtual environment is an isolated Python environment for a project.",
      "bullets": [
        "It keeps project packages separate.",
        "It helps avoid dependency conflicts.",
        "It is commonly created with Python's built-in venv module."
      ]
    },
    {
      "kicker": "Real-Life Example",
      "title": "Think of Separate Rooms",
      "body": "Imagine two projects living in separate rooms. Each room can keep its own tools and equipment.",
      "bullets": [
        "Project A has its own packages.",
        "Project B has its own packages.",
        "Changes in one environment usually do not affect the other."
      ]
    },
    {
      "kicker": "Without Isolation",
      "title": "Packages in One Shared Environment",
      "body": "When projects share one Python environment, their package requirements can conflict.",
      "bullets": [
        "One project may require an older package version.",
        "Another project may require a newer version.",
        "Updating a package may break an existing project."
      ]
    },
    {
      "kicker": "With Isolation",
      "title": "Separate Environments",
      "body": "Each project can install and manage the versions it needs.",
      "bullets": [
        "Project A uses its own environment.",
        "Project B uses a different environment.",
        "Both projects can use different package versions."
      ]
    },
    {
      "kicker": "Built-in Tool",
      "title": "What Is venv?",
      "body": "venv is a Python module used to create virtual environments.",
      "bullets": [
        "It is included with standard Python installations.",
        "It does not normally require a separate pip installation.",
        "It creates an environment inside a project folder."
      ]
    },
    {
      "kicker": "Step 1",
      "title": "Open Your Project Folder",
      "body": "Open the terminal in the folder where your Python project is located.",
      "code": "cd my_project",
      "language": "bash",
      "output": "The terminal is now inside the project folder."
    },
    {
      "kicker": "Step 2",
      "title": "Create a Virtual Environment",
      "body": "Use the venv module to create an environment named .venv.",
      "code": "python -m venv .venv",
      "language": "bash",
      "output": "A .venv folder is created inside the project."
    },
    {
      "kicker": "Understand the Command",
      "title": "Breaking Down venv",
      "body": "The command asks Python to run its built-in venv module.",
      "bullets": [
        "python runs the Python interpreter.",
        "-m runs a Python module.",
        "venv creates the virtual environment.",
        ".venv is the environment folder name."
      ]
    },
    {
      "kicker": "Step 3",
      "title": "Activate on Windows PowerShell",
      "body": "Run the activation script from the project folder.",
      "code": ".venv\\Scripts\\Activate.ps1",
      "language": "powershell",
      "output": "The terminal prompt usually displays (.venv)."
    },
    {
      "kicker": "Windows CMD",
      "title": "Activate in Command Prompt",
      "body": "If you are using Windows Command Prompt, use the activate.bat script.",
      "code": ".venv\\Scripts\\activate.bat",
      "language": "bat",
      "output": "The terminal prompt usually displays (.venv)."
    },
    {
      "kicker": "Linux and macOS",
      "title": "Activate on Linux or macOS",
      "body": "Use the source command to activate the environment.",
      "code": "source .venv/bin/activate",
      "language": "bash",
      "output": "The terminal prompt usually displays (.venv)."
    },
    {
      "kicker": "Important",
      "title": "How Do We Know It Is Active?",
      "body": "An active environment is usually shown at the beginning of the terminal prompt.",
      "code": "(.venv) C:\\Projects\\my_project>",
      "language": "text",
      "output": "The .venv environment is active."
    },
    {
      "kicker": "Step 4",
      "title": "Install a Package",
      "body": "After activation, install packages using pip.",
      "code": "python -m pip install requests",
      "language": "bash",
      "output": "requests and its required dependencies are installed in the active environment."
    },
    {
      "kicker": "Understand pip",
      "title": "What Does pip Do?",
      "body": "pip is Python's commonly used package installer.",
      "bullets": [
        "It installs Python packages.",
        "It can upgrade packages.",
        "It can uninstall packages.",
        "It can show installed package information."
      ]
    },
    {
      "kicker": "Step 5",
      "title": "Check Installed Packages",
      "body": "Use pip list to see packages installed in the active environment.",
      "code": "python -m pip list",
      "language": "bash",
      "output": "Package names and installed versions are displayed."
    },
    {
      "kicker": "Step 6",
      "title": "Save Project Dependencies",
      "body": "Use pip freeze to list installed packages and their exact versions.",
      "code": "python -m pip freeze",
      "language": "bash",
      "output": "Example:\nrequests==2.32.3"
    },
    {
      "kicker": "Important File",
      "title": "What Is requirements.txt?",
      "body": "requirements.txt is a common text file used to record a project's Python dependencies.",
      "bullets": [
        "It lists required packages.",
        "It can record package versions.",
        "It helps other developers set up the project."
      ]
    },
    {
      "kicker": "Step 7",
      "title": "Create requirements.txt",
      "body": "Save the installed package list into a file.",
      "code": "python -m pip freeze > requirements.txt",
      "language": "bash",
      "output": "A requirements.txt file is created in the current folder."
    },
    {
      "kicker": "Example File",
      "title": "Inside requirements.txt",
      "body": "The file contains package names and their versions.",
      "code": "requests==2.32.3\ncertifi==2024.8.30",
      "language": "text",
      "output": "Example only: actual versions depend on the installed packages."
    },
    {
      "kicker": "Step 8",
      "title": "Install Dependencies from a File",
      "body": "Another developer can install the listed dependencies using one command.",
      "code": "python -m pip install -r requirements.txt",
      "language": "bash",
      "output": "The packages listed in requirements.txt are installed."
    },
    {
      "kicker": "Project Structure",
      "title": "Where Should .venv Be Located?",
      "body": "The virtual environment is usually created inside the project folder.",
      "code": "my_project/\n    .venv/\n    main.py\n    requirements.txt",
      "language": "text",
      "output": "The project contains its environment, source file, and dependency list."
    },
    {
      "kicker": "Git",
      "title": "Should We Upload .venv to GitHub?",
      "body": "Usually, the virtual environment folder should not be committed to Git.",
      "bullets": [
        ".venv can contain many files.",
        "It may be specific to one computer or operating system.",
        "Share requirements.txt instead.",
        "Create the environment again on another computer."
      ]
    },
    {
      "kicker": "Git",
      "title": "Add .venv to .gitignore",
      "body": "Use .gitignore to prevent Git from tracking the virtual environment folder.",
      "code": ".venv/\n__pycache__/",
      "language": "text",
      "output": "Git ignores these folders and files."
    },
    {
      "kicker": "Step 9",
      "title": "Deactivate the Environment",
      "body": "When you finish working, you can leave the active environment.",
      "code": "deactivate",
      "language": "bash",
      "output": "The (.venv) label disappears from the terminal prompt."
    },
    {
      "kicker": "Important",
      "title": "Does Deactivate Delete the Environment?",
      "body": "No. Deactivate only exits the active environment.",
      "bullets": [
        "Installed packages remain in .venv.",
        "The environment folder is not deleted.",
        "You can activate it again later."
      ]
    },
    {
      "kicker": "Troubleshooting",
      "title": "PowerShell Activation Is Blocked",
      "body": "Some Windows systems restrict running PowerShell scripts.",
      "bullets": [
        "Read the PowerShell error message.",
        "You can use Command Prompt and activate.bat instead.",
        "Do not change security settings without understanding the effect."
      ]
    },
    {
      "kicker": "Troubleshooting",
      "title": "Python or venv Is Not Found",
      "body": "Check whether Python is installed and available in the terminal.",
      "code": "python --version\npy --version",
      "language": "bash",
      "output": "The installed Python version is displayed if the command is available."
    },
    {
      "kicker": "Practice",
      "title": "Exercise: Create a Project Environment",
      "body": "Create a virtual environment for a project named shop_app.",
      "bullets": [
        "Open the shop_app folder.",
        "Create an environment named .venv.",
        "Activate the environment.",
        "Install the requests package.",
        "Save the packages in requirements.txt.",
        "Deactivate the environment."
      ]
    },
    {
      "kicker": "Solution",
      "title": "Exercise Solution",
      "body": "Run these commands in order from the shop_app project folder on Windows PowerShell.",
      "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests\npython -m pip freeze > requirements.txt\ndeactivate",
      "language": "powershell",
      "output": "The project environment is created, the package is installed, dependencies are saved, and the environment is deactivated."
    },
    {
      "kicker": "Summary",
      "title": "What Did We Learn?",
      "body": "Virtual environments help Python projects manage their dependencies separately.",
      "bullets": [
        "venv creates a virtual environment.",
        "Activate it before installing project packages.",
        "pip installs and manages packages.",
        "requirements.txt records dependencies.",
        "Do not normally commit .venv to Git.",
        "Use deactivate to exit the environment."
      ]
    }
  ],
  "example": {
    "explanation": "This example creates a virtual environment, activates it, installs requests, saves the installed dependencies, and then exits the environment. Run each command in the terminal from the project folder. The activation command shown is for Windows PowerShell.",
    "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests\npython -m pip freeze > requirements.txt\ndeactivate",
    "language": "powershell",
    "output": "A .venv folder and requirements.txt file are created. The requests package is installed inside the virtual environment."
  },
  "commonMistakes": [
    "Installing packages before activating the intended virtual environment.",
    "Using the PowerShell activation command in Command Prompt.",
    "Thinking that deactivate deletes the environment.",
    "Uploading the entire .venv folder to GitHub.",
    "Forgetting to create or update requirements.txt.",
    "Using pip from a different Python installation instead of the active environment.",
    "Assuming that creating a virtual environment automatically installs every project dependency."
  ],
  "exercise": {
    "question": "Create a project folder named shop_app. Inside it, create a virtual environment named .venv, activate it, install requests, save the installed packages into requirements.txt, and then deactivate the environment.",
    "hint": "Use python -m venv .venv to create the environment. On Windows PowerShell, activate it with .venv\\Scripts\\Activate.ps1.",
    "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests\npython -m pip freeze > requirements.txt\ndeactivate"
  },
  "solution": {
    "explanation": "The first command creates the environment. The second activates it in PowerShell. The third installs requests into the active environment. The fourth saves the installed package versions to requirements.txt. The last command exits the environment without deleting it.",
    "code": "python -m venv .venv\n.venv\\Scripts\\Activate.ps1\npython -m pip install requests\npython -m pip freeze > requirements.txt\ndeactivate",
    "output": "The .venv folder and requirements.txt file exist in the project. The environment is no longer active in the terminal."
  },
  "quiz": [
    {
      "question": "What is the main purpose of a virtual environment?",
      "options": [
        "To make Python code run without errors",
        "To keep project dependencies isolated",
        "To replace Python",
        "To create a website"
      ],
      "answer": 1
    },
    {
      "question": "Which Python module is commonly used to create virtual environments?",
      "options": [
        "pip",
        "os",
        "venv",
        "math"
      ],
      "answer": 2
    },
    {
      "question": "Which command creates a virtual environment named .venv?",
      "options": [
        "python install .venv",
        "python -m venv .venv",
        "pip create .venv",
        "python run .venv"
      ],
      "answer": 1
    },
    {
      "question": "What usually appears in the terminal prompt after activation?",
      "options": [
        "(.venv)",
        "(Python deleted)",
        "(GitHub)",
        "(requirements)"
      ],
      "answer": 0
    },
    {
      "question": "What does *pip install requests* do when the virtual environment is active?",
      "options": [
        "Deletes Python",
        "Installs requests in the active environment",
        "Creates a GitHub repository",
        "Deactivates the environment"
      ],
      "answer": 1
    },
    {
      "question": "What is the purpose of requirements.txt?",
      "options": [
        "To store Python source code",
        "To record project dependencies",
        "To activate Python",
        "To delete packages"
      ],
      "answer": 1
    },
    {
      "question": "Which command installs dependencies listed in requirements.txt?",
      "options": [
        "python -m pip install -r requirements.txt",
        "python requirements.txt",
        "python -m venv requirements.txt",
        "deactivate requirements.txt"
      ],
      "answer": 0
    },
    {
      "question": "Should the .venv folder normally be committed to Git?",
      "options": [
        "Yes, always",
        "No, normally it should be ignored",
        "Only when using Windows",
        "Only when using Linux"
      ],
      "answer": 1
    },
    {
      "question": "What does the deactivate command do?",
      "options": [
        "Deletes the environment",
        "Uninstalls all packages",
        "Exits the active environment",
        "Deletes requirements.txt"
      ],
      "answer": 2
    }
  ],
  "takeaways": [
    "A virtual environment isolates project dependencies.",
    "Python's built-in venv module creates virtual environments.",
    "Activate the environment before installing project packages.",
    "Use pip to install and manage packages.",
    "Use requirements.txt to record and share dependencies.",
    "Normally, do not commit the .venv folder to Git.",
    "Use deactivate to exit an active environment."
  ],
  "teacherNotes": "Start by asking students what happens when two projects need different versions of the same package. Explain virtual environments using the idea of separate rooms for separate projects. Demonstrate the commands from a real project folder. Since the class uses Windows, teach PowerShell activation first and show the CMD command as an alternative. Mention the Linux/macOS command briefly. Make sure students see the (.venv) prompt before installing a package. Use python -m pip to reduce confusion when multiple Python installations exist. Explain that requirements.txt is shared with the project, while .venv is normally excluded from Git. Do not confuse deactivate with deleting the environment. Have students complete the shop_app exercise themselves.",
  "teachingTime": "45-60 minutes"
};
