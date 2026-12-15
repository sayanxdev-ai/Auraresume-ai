# AuraResume AI – AI-Powered Resume Analyser

AuraResume AI is a modern resume analysis platform designed to help users improve their resumes and prepare for job opportunities. It provides resume upload, ATS-style scoring, skill matching, professional resume templates, and career-related tools through an interactive and responsive interface.

**GitHub Repository:** https://github.com/sayanxdev-ai/Resumer_Analyser

**Live Website:** https://sayanxdev-ai.github.io/Resumer_Analyser/

## About the Project

**AuraResume AI** is a web-based resume analysis and career assistance application developed using React. The platform aims to simplify the resume improvement process by providing an organized interface where users can upload their resumes, explore analysis results, compare skills with job requirements, and access professional resume-building resources.

The application also includes dedicated sections for resume templates, cover letter creation, pricing information, career-related blogs, and organizational solutions. Its main objective is to make resume preparation more accessible and help users create professional, job-ready resumes.

## Technologies Used

| Technology | Application in the Project |
|---|---|
| React.js | Builds reusable components and application pages. |
| JavaScript (ES6+) | Handles application logic and interactions. |
| HTML5 | Provides the application structure. |
| Tailwind CSS | Manages responsive styling and layouts. |
| Framer Motion | Adds animations and transitions. |
| React Router DOM | Handles navigation between pages. |
| Lucide React | Provides interface icons. |
| React Dropzone | Supports resume file-upload interactions. |
| Vite | Provides development server and build tools. |
| Git & GitHub | Version control and repository hosting. |

## Problem Statement

Many students and job seekers struggle to create resumes that properly present their skills, education, projects, and experience. They may also find it difficult to understand ATS requirements, identify missing skills, and choose suitable resume formats.

AuraResume AI addresses these challenges through a centralized interface for resume-related tools, resume templates, skill matching, and improvement suggestions.

## Key Features

**Resume Analysis:** Provides a resume upload interface and displays ATS-style analysis results, including scoring, skill matching, and improvement suggestions.

**Resume Templates:** Offers professional resume design options to help users explore different formats and layouts.

**Cover Letter:** Includes a dedicated cover letter creation interface to help users prepare job application documents.

**Responsive Dashboard:** Provides a modern interface with organized sections, navigation, and interactive components.

**Career Resources:** Includes blog content and organizational information to support users exploring career and recruitment resources.

**Authentication Interface:** Provides login and signup pages for the application's user interface.

## Project Architecture

AuraResume AI follows a component-based React architecture. The `App.jsx` file manages application routing, while `main.jsx` acts as the React entry point. Reusable components are maintained separately from individual page components, making the application easier to organize, understand, and extend.

The current repository primarily contains the frontend implementation. The ATS analysis experience uses mock analysis functionality; a production AI analysis service, backend authentication, and database integration would require additional implementation.

## Project Structure

```text
Resumer_Analyser/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ResumeAnalysisResult.jsx
│   │   │   └── FAQSection.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── ResumeTemplates.jsx
│   │   │   ├── CoverLetter.jsx
│   │   │   ├── Pricing.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── Organizations.jsx
│   │   │   └── Auth.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── FILE_STRUCTURE.md
├── PROJECT_OVERVIEW.md
├── SETUP_GUIDE.md
├── QUICK_REFERENCE.md
├── START_HERE.md
├── README.md
└── README_MASTER.md
```

## Installation and Setup

Make sure Node.js, npm, and Visual Studio Code are installed on your computer.

Clone the repository using:

```bash
git clone https://github.com/sayanxdev-ai/Resumer_Analyser.git
```

Open the project directory and navigate to the frontend folder:

```bash
cd Resumer_Analyser/frontend
```

Install the required dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser at:

```text
http://localhost:5173
```

To create a production build, run:

```bash
npm run build
```

## Learning Outcomes

Developing AuraResume AI provides practical experience in React component development, frontend architecture, routing, responsive web design, reusable UI components, file-upload interfaces, JavaScript interactions, animations, and modern frontend development tools.

## Future Enhancements

Future improvements may include a real AI-powered resume analysis engine, backend and database integration, secure user authentication, resume history, advanced ATS evaluation, job-description-based matching, downloadable analysis reports, and additional resume customization features.

## Developer Information

**Project Name:** AuraResume AI  
**Project Type:** Web Application  
**Development:** Individual Project  
**Frontend:** React.js, JavaScript, Tailwind CSS  
**Build Tool:** Vite  
**Repository:** https://github.com/sayanxdev-ai/Resumer_Analyser

**GitHub Profile:** https://github.com/sayanxdev-ai

## License

Refer to the repository for the applicable license information.

---

**AuraResume AI — Build Better Resumes. Prepare for Better Opportunities.**

Developed by **Sayan Sanatan Karmakar**.
