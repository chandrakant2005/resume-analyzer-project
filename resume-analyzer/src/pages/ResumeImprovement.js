import { useMemo } from "react";
import "./ResumeImprovement.css";

function getRoleLabel(role) {
  const map = {
    mern: "MERN Stack Developer",
    devops: "DevOps Engineer",
    data: "Data Scientist",
    cloud: "Cloud Engineer",
    ai: "AI Engineer",
  };

  return map[role] || role;
}

function getResumeLevel(score) {
  if (score >= 80) {
    return {
      title: "Strong Resume",
      message:
        "Your resume already has a solid base. Now focus on stronger projects, technical depth, and portfolio presentation.",
      badgeClass: "badge-strong",
    };
  }

  if (score >= 60) {
    return {
      title: "Good Resume",
      message:
        "Your resume is decent, but it still needs stronger keyword coverage, better project presentation, and clearer role alignment.",
      badgeClass: "badge-good",
    };
  }

  return {
    title: "Needs Major Improvement",
    message:
      "Your resume needs more role-specific skills, better project quality, and stronger technical presentation to improve shortlisting chances.",
    badgeClass: "badge-needs-work",
  };
}

function detectMissingSections(resumeText) {
  const text = (resumeText || "").toLowerCase();

  const sections = [
    {
      key: "skills",
      label: "Skills Section",
      patterns: ["skills", "technical skills"],
    },
    {
      key: "projects",
      label: "Projects Section",
      patterns: ["projects", "project"],
    },
    {
      key: "education",
      label: "Education Section",
      patterns: ["education", "college", "university", "b.tech", "btech", "degree"],
    },
    {
      key: "experience",
      label: "Experience Section",
      patterns: ["experience", "work experience", "internship", "intern"],
    },
    {
      key: "certifications",
      label: "Certifications Section",
      patterns: ["certification", "certifications", "certificate"],
    },
    {
      key: "github",
      label: "GitHub / Portfolio Links",
      patterns: ["github", "portfolio", "linkedin"],
    },
    {
      key: "summary",
      label: "Professional Summary",
      patterns: ["summary", "objective", "profile"],
    },
  ];

  return sections.filter(
    (section) => !section.patterns.some((pattern) => text.includes(pattern))
  );
}

function getRoleTips(role) {
  const tipsMap = {
    mern: [
      "Show full-stack ownership: frontend, backend, database, and API integration.",
      "Mention authentication, protected routes, validation, and deployment.",
      "Highlight React hooks, REST APIs, MongoDB schema design, and reusable component structure.",
    ],
    devops: [
      "Show deployment automation, containerization, cloud usage, and CI/CD exposure.",
      "Mention Docker, Kubernetes, Jenkins, Linux, YAML pipelines, and monitoring tools.",
      "Highlight reliability, automation, scalability, and release workflow improvements.",
    ],
    data: [
      "Show data cleaning, feature engineering, model building, evaluation, and visualization.",
      "Mention Python, Pandas, NumPy, Scikit-learn, SQL, and model metrics.",
      "Highlight business problem solving, not only algorithms.",
    ],
    cloud: [
      "Show practical usage of AWS, Azure, or GCP services.",
      "Mention deployment, storage, networking, load balancing, and availability.",
      "Highlight cloud architecture thinking and cost/performance understanding.",
    ],
    ai: [
      "Show problem statement, dataset, preprocessing, model choice, training, and evaluation.",
      "Mention TensorFlow, PyTorch, NLP, embeddings, transformers, or deployment if relevant.",
      "Highlight real-world application and technical depth, not only buzzwords.",
    ],
  };

  return tipsMap[role] || [];
}

function getProjectSuggestions(role) {
  const map = {
    mern: [
      "Full-stack MERN application with authentication and role-based access",
      "Real-time chat application using Socket.io",
      "E-commerce platform with cart, orders, and payment integration",
      "Admin dashboard with analytics and CRUD operations",
    ],
    devops: [
      "CI/CD pipeline project using Jenkins or GitHub Actions",
      "Dockerized multi-service application deployment",
      "Kubernetes deployment project with scaling",
      "Infrastructure automation project using Terraform or Ansible",
    ],
    data: [
      "End-to-end data analysis project with dashboard and insights",
      "Machine learning prediction system with evaluation metrics",
      "Recommendation system project",
      "Data cleaning and visualization project using real datasets",
    ],
    cloud: [
      "Cloud deployment project using AWS EC2, S3, and load balancer",
      "Serverless application using cloud functions",
      "Multi-tier cloud architecture project",
      "Cloud monitoring and storage management project",
    ],
    ai: [
      "NLP-based text classification or chatbot project",
      "Computer vision or image classification project",
      "Recommendation or prediction system using ML",
      "AI deployment project with model serving API",
    ],
  };

  return map[role] || [];
}

function getCertificationSuggestions(role) {
  const map = {
    mern: [
      "Full Stack Web Development certification",
      "MongoDB basics or database certification",
      "AWS Cloud Practitioner",
      "JavaScript / React advanced course certification",
    ],
    devops: [
      "AWS Cloud Practitioner",
      "Docker certification or Docker fundamentals course",
      "Kubernetes certification / CKAD fundamentals",
      "Jenkins or CI/CD pipeline certification",
    ],
    data: [
      "Google Data Analytics certificate",
      "Machine Learning specialization",
      "Python for Data Science certificate",
      "SQL or statistics certification",
    ],
    cloud: [
      "AWS Cloud Practitioner",
      "AWS Solutions Architect Associate",
      "Azure Fundamentals",
      "Google Cloud Digital Leader",
    ],
    ai: [
      "Machine Learning specialization",
      "Deep Learning specialization",
      "NLP certification",
      "TensorFlow or AI fundamentals certification",
    ],
  };

  return map[role] || [];
}

function getGithubSuggestions() {
  return [
    "Add a detailed README for every major project",
    "Include screenshots, features, and setup steps in README",
    "Pin your best 3 to 5 projects on GitHub profile",
    "Keep project folder structure clean and professional",
    "Use meaningful commit messages instead of random commits",
    "Add live demo links whenever possible",
    "Make sure repositories are not empty, incomplete, or poorly documented",
  ];
}

function getResumeReview(score, missingSkills, missingSections, skills) {
  const review = [];

  if (score < 60) {
    review.push("ATS alignment is weak, so your resume may be filtered before shortlisting.");
  }

  if (missingSkills.length > 0) {
    review.push("Important role-specific keywords are missing from your resume.");
  }

  if (missingSections.some((item) => item.key === "projects")) {
    review.push("Projects section is missing or not clearly visible.");
  }

  if (missingSections.some((item) => item.key === "github")) {
    review.push("GitHub, portfolio, or professional links are missing.");
  }

  if (missingSections.some((item) => item.key === "certifications")) {
    review.push("Certifications are not present, which can reduce profile strength for fresher roles.");
  }

  if (skills.length < 4) {
    review.push("The resume does not show enough technical breadth for the selected role.");
  }

  review.push("Project points should show technical depth, tools used, and measurable impact.");
  review.push("Resume should be tailored to the selected role instead of staying generic.");

  return review;
}

function getSkillGuidance(skill) {
  const map = {
    react: [
      "Learn component structure, props, state, hooks, and routing.",
      "Build one frontend project using reusable components.",
      "Add a deployed React project to your resume and GitHub.",
    ],
    "node.js": [
      "Learn Express, APIs, middleware, and backend routing.",
      "Build a backend service with CRUD operations.",
      "Show authentication or REST API project experience.",
    ],
    node: [
      "Understand asynchronous programming and the event loop.",
      "Build backend APIs and connect them with a database.",
      "Use Node.js in at least one full-stack project.",
    ],
    express: [
      "Practice REST APIs, middleware, validation, and error handling.",
      "Build routes for authentication and CRUD features.",
      "Show backend architecture in your project descriptions.",
    ],
    mongodb: [
      "Learn document schema design, queries, and indexing basics.",
      "Use MongoDB in a real full-stack project.",
      "Mention models, relationships, and data handling in resume points.",
    ],
    docker: [
      "Learn Docker images, containers, and Dockerfile basics.",
      "Containerize one existing project.",
      "Mention Docker in deployment or dev environment setup.",
    ],
    kubernetes: [
      "Learn pods, deployments, services, and scaling basics.",
      "Try deploying a containerized application on Kubernetes.",
      "Add deployment experience to GitHub and resume.",
    ],
    aws: [
      "Start with EC2, S3, IAM, and deployment basics.",
      "Deploy one project on AWS.",
      "Mention hosting, storage, and cloud exposure in the resume.",
    ],
    jenkins: [
      "Learn basic CI/CD pipeline creation using Jenkins.",
      "Automate build or deployment for a project.",
      "Mention pipeline automation in resume bullets.",
    ],
    linux: [
      "Learn shell commands, file permissions, and process basics.",
      "Use Linux-based development or deployment environment.",
      "Mention practical usage if you used it in servers or DevOps tasks.",
    ],
    terraform: [
      "Learn Infrastructure as Code basics and provisioning concepts.",
      "Create a simple cloud infrastructure project.",
      "Show automation-based infra setup in project descriptions.",
    ],
    ansible: [
      "Learn configuration management and playbook basics.",
      "Automate server setup or deployment tasks.",
      "Mention automation workflows in your resume.",
    ],
    python: [
      "Strengthen Python for scripting, data handling, or ML tasks.",
      "Build a project that solves a real problem using Python.",
      "Show practical usage, not only syntax knowledge.",
    ],
    pandas: [
      "Learn data cleaning, filtering, grouping, and analysis.",
      "Create a real dataset analysis project.",
      "Include results, charts, and insights in GitHub README.",
    ],
    tensorflow: [
      "Learn model building, training, and evaluation basics.",
      "Build a simple ML or deep learning project.",
      "Show technical workflow and metrics in the resume.",
    ],
  };

  return map[skill.toLowerCase()] || [
    "Learn the fundamentals of this skill.",
    "Apply it in at least one practical project.",
    "Add that project experience to your resume and GitHub.",
  ];
}

function getCareerRoadmap(role) {
  const map = {
    mern: [
      "Build 2 to 3 strong full-stack projects",
      "Learn deployment using Docker or cloud platforms",
      "Strengthen GitHub profile with proper READMEs and live demos",
      "Practice DSA and JavaScript interview preparation",
      "Apply for internships and full-stack developer roles",
    ],
    devops: [
      "Strengthen Linux, Docker, CI/CD, and cloud basics",
      "Build automation and deployment-focused projects",
      "Create GitHub repositories for DevOps workflows and scripts",
      "Learn Kubernetes and Infrastructure as Code tools",
      "Apply for DevOps, cloud, and platform engineering internships",
    ],
    data: [
      "Build real data analysis and ML projects",
      "Strengthen Python, SQL, and statistics fundamentals",
      "Create GitHub repositories with notebooks and clear insights",
      "Practice ML interview questions and problem solving",
      "Apply for data analyst and data science roles",
    ],
    cloud: [
      "Deploy projects on AWS, Azure, or GCP",
      "Learn networking, storage, IAM, and load balancing basics",
      "Build cloud architecture-based projects",
      "Earn at least one cloud certification",
      "Apply for cloud support, cloud engineer, and infra roles",
    ],
    ai: [
      "Build ML, NLP, or AI-based real-world projects",
      "Strengthen Python, model evaluation, and deployment knowledge",
      "Use GitHub to show datasets, code, and model results clearly",
      "Learn one major framework like TensorFlow or PyTorch well",
      "Apply for ML, AI, and NLP-focused internships",
    ],
  };

  return map[role] || [];
}

function ResumeImprovement({
  resumeText,
  selectedRole,
  skills,
  missingSkills,
  score,
}) {
  const resumeLevel = useMemo(() => getResumeLevel(score), [score]);
  const missingSections = useMemo(
    () => detectMissingSections(resumeText),
    [resumeText]
  );
  const roleTips = useMemo(() => getRoleTips(selectedRole), [selectedRole]);
  const projects = useMemo(() => getProjectSuggestions(selectedRole), [selectedRole]);
  const certifications = useMemo(
    () => getCertificationSuggestions(selectedRole),
    [selectedRole]
  );
  const githubSuggestions = useMemo(() => getGithubSuggestions(), []);
  const reviewPoints = useMemo(
    () => getResumeReview(score, missingSkills, missingSections, skills),
    [score, missingSkills, missingSections, skills]
  );
  const roadmap = useMemo(() => getCareerRoadmap(selectedRole), [selectedRole]);

  return (
    <div className="resume-improvement-page container mt-5">
      <div className="improvement-wrapper">
        <div className="improvement-header">
          <div>
            <h2 className="improvement-title">Resume Improvement Report</h2>
            <p className="improvement-subtitle">
              A complete improvement guide based on your selected role, ATS score,
              detected skills, missing skills, and resume content.
            </p>
          </div>

          <div className="score-panel">
            <p className="score-label">ATS Score</p>
            <h2 className="score-value">{score}%</h2>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-top">
            <span className={`status-badge ${resumeLevel.badgeClass}`}>
              {resumeLevel.title}
            </span>
            <span className="role-chip">{getRoleLabel(selectedRole)}</span>
          </div>
          <p className="overview-message">{resumeLevel.message}</p>
        </div>

        {!resumeText ? (
          <div className="empty-state">
            <h4>No resume analyzed yet</h4>
            <p>
              Please upload and analyze a resume first to get personalized improvement suggestions.
            </p>
          </div>
        ) : (
          <div className="improvement-grid">
            <div className="improvement-card full-width">
              <h4>Resume Review</h4>
              <ul className="improvement-list">
                {reviewPoints.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="improvement-card">
              <h4>Missing Skills to Add</h4>
              {missingSkills.length > 0 ? (
                <div className="tag-wrap">
                  {missingSkills.map((skill, index) => (
                    <span key={index} className="tag tag-red">
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="empty-text">No major missing skills detected.</p>
              )}
            </div>

            <div className="improvement-card">
              <h4>Detected Skills</h4>
              {skills.length > 0 ? (
                <div className="tag-wrap">
                  {skills.map((skill, index) => (
                    <span key={index} className="tag tag-green">
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="empty-text">No detected skills found.</p>
              )}
            </div>

            <div className="improvement-card full-width">
              <h4>Action Plan For Missing Skills</h4>
              {missingSkills.length > 0 ? (
                <div className="guidance-grid">
                  {missingSkills.map((skill, index) => (
                    <div className="guidance-box" key={index}>
                      <h5>{skill}</h5>
                      <ul className="mini-list">
                        {getSkillGuidance(skill).map((tip, i) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-text">
                  Your resume already matches most role-specific skills.
                </p>
              )}
            </div>

            <div className="improvement-card">
              <h4>Missing Resume Sections</h4>
              {missingSections.length > 0 ? (
                <ul className="improvement-list">
                  {missingSections.map((section, index) => (
                    <li key={index}>
                      Add a clear <strong>{section.label}</strong> section to improve structure and visibility.
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="empty-text">Core resume sections look present.</p>
              )}
            </div>

            <div className="improvement-card">
              <h4>Role-Specific Resume Tips</h4>
              <ul className="improvement-list">
                {roleTips.map((tip, index) => (
                  <li key={index}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="improvement-card full-width">
              <h4>Recommended Projects For {getRoleLabel(selectedRole)}</h4>
              <ul className="improvement-list">
                {projects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            </div>

            <div className="improvement-card">
              <h4>Recommended Certifications</h4>
              <ul className="improvement-list">
                {certifications.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="improvement-card">
              <h4>GitHub Improvement Suggestions</h4>
              <ul className="improvement-list">
                {githubSuggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="improvement-card full-width">
              <h4>Career Roadmap</h4>
              <ul className="improvement-list">
                {roadmap.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ResumeImprovement;

// import { useMemo } from "react";
// import "./ResumeImprovement.css";

// function getRoleLabel(role) {
//   const map = {
//     mern: "MERN Stack Developer",
//     devops: "DevOps Engineer",
//     data: "Data Scientist",
//     cloud: "Cloud Engineer",
//     ai: "AI Engineer",
//   };

//   return map[role] || role;
// }

// function getResumeLevel(score) {
//   if (score >= 80) {
//     return {
//       title: "Strong Resume",
//       message: "Your resume already looks strong, but a few focused improvements can make it more competitive.",
//       badgeClass: "badge-strong",
//     };
//   }

//   if (score >= 60) {
//     return {
//       title: "Good Resume",
//       message: "Your resume has a good base, but it still needs keyword and content improvements for better shortlisting.",
//       badgeClass: "badge-good",
//     };
//   }

//   return {
//     title: "Needs Major Improvement",
//     message: "Your resume needs stronger keywords, better section coverage, and more impact-focused content.",
//     badgeClass: "badge-needs-work",
//   };
// }

// function detectMissingSections(resumeText) {
//   const text = (resumeText || "").toLowerCase();

//   const sections = [
//     { key: "skills", label: "Skills Section", patterns: ["skills", "technical skills"] },
//     { key: "projects", label: "Projects Section", patterns: ["projects", "project"] },
//     { key: "education", label: "Education Section", patterns: ["education", "college", "university", "b.tech", "btech", "degree"] },
//     { key: "experience", label: "Experience Section", patterns: ["experience", "work experience", "internship", "intern"] },
//     { key: "certifications", label: "Certifications Section", patterns: ["certifications", "certification", "certificate"] },
//     { key: "summary", label: "Professional Summary", patterns: ["summary", "profile", "objective"] },
//   ];

//   return sections.filter((section) =>
//     !section.patterns.some((pattern) => text.includes(pattern))
//   );
// }

// function getRoleTips(role) {
//   const tipsMap = {
//     mern: [
//       "Mention React hooks, API integration, authentication, and MongoDB schema design.",
//       "Add deployment tools such as Vercel, Render, Netlify, or cloud hosting if used.",
//       "Highlight full-stack projects with frontend, backend, and database responsibilities.",
//     ],
//     devops: [
//       "Mention CI/CD pipelines, Docker, Kubernetes, Linux, Jenkins, and cloud deployment.",
//       "Highlight automation, infrastructure setup, monitoring, and deployment workflows.",
//       "Include Infrastructure as Code tools such as Terraform or Ansible if you know them.",
//     ],
//     data: [
//       "Mention datasets, preprocessing, model training, evaluation metrics, and visualization tools.",
//       "Show projects using Python, Pandas, NumPy, Scikit-learn, or machine learning workflows.",
//       "Include measurable project outcomes and model performance when possible.",
//     ],
//     cloud: [
//       "Mention AWS, Azure, or GCP services that you have used in projects or deployment.",
//       "Add points about scaling, load balancing, storage, and cloud security fundamentals.",
//       "Show architecture-level thinking in your projects, not just tool names.",
//     ],
//     ai: [
//       "Mention ML models, NLP, deep learning, embeddings, or deployment if relevant.",
//       "Include frameworks such as TensorFlow, PyTorch, or Hugging Face if you used them.",
//       "Show how your model was trained, evaluated, and applied to solve a problem.",
//     ],
//   };

//   return tipsMap[role] || [];
// }

// function getPriorityImprovements(score, missingSkills, missingSections) {
//   const items = [];

//   if (missingSkills.length > 0) {
//     items.push("Add relevant missing keywords and tools that match your target role.");
//   }

//   if (missingSections.some((item) => item.key === "projects")) {
//     items.push("Add a strong Projects section to show practical work and technical ability.");
//   }

//   if (missingSections.some((item) => item.key === "experience")) {
//     items.push("Add work experience or internship details in bullet-point format.");
//   }

//   items.push("Rewrite project bullets using action verbs and measurable impact.");
//   items.push("Keep content concise, readable, and tailored to the selected role.");

//   if (score < 60) {
//     items.unshift("Improve ATS keyword matching by adding role-specific terminology.");
//   }

//   return items;
// }

// function getWritingTips() {
//   return [
//     "Start bullet points with action verbs like Built, Developed, Designed, Implemented, Optimized.",
//     "Add measurable outcomes such as percentages, time savings, users served, or performance improvements.",
//     "Avoid long paragraphs and use short bullet points for better readability.",
//     "Tailor the resume for each target role instead of using one generic resume everywhere.",
//   ];
// }

// function getProjectExamples(role) {
//   const examples = {
//     mern: {
//       before: "Made a resume analyzer project using MERN stack.",
//       after:
//         "Built a MERN-based Resume Analyzer that extracts PDF resume text, calculates ATS score, identifies missing skills, and generates personalized interview questions.",
//     },
//     devops: {
//       before: "Worked on deployment and Docker.",
//       after:
//         "Containerized applications with Docker and improved deployment workflow by automating build and release steps through CI/CD practices.",
//     },
//     data: {
//       before: "Made a machine learning project.",
//       after:
//         "Built a machine learning model for prediction tasks using Python and Pandas, performed data preprocessing, and evaluated model performance using suitable metrics.",
//     },
//     cloud: {
//       before: "Used AWS in project deployment.",
//       after:
//         "Deployed and managed application infrastructure on AWS using cloud services for hosting, storage, and scalable deployment.",
//     },
//     ai: {
//       before: "Worked on an AI project.",
//       after:
//         "Developed an AI-based solution using machine learning techniques, trained the model on relevant data, and improved prediction quality through iterative evaluation.",
//     },
//   };

//   return (
//     examples[role] || {
//       before: "Worked on a technical project.",
//       after:
//         "Built a technical project with clear problem-solving value, defined responsibilities, and measurable outcomes.",
//     }
//   );
// }

// function ResumeImprovement({
//   resumeText,
//   selectedRole,
//   skills,
//   missingSkills,
//   score,
// }) {
//   const resumeLevel = getResumeLevel(score);

//   const missingSections = useMemo(
//     () => detectMissingSections(resumeText),
//     [resumeText]
//   );

//   const roleTips = useMemo(() => getRoleTips(selectedRole), [selectedRole]);

//   const priorityImprovements = useMemo(
//     () => getPriorityImprovements(score, missingSkills, missingSections),
//     [score, missingSkills, missingSections]
//   );

//   const writingTips = useMemo(() => getWritingTips(), []);
//   const projectExample = useMemo(() => getProjectExamples(selectedRole), [selectedRole]);

//   return (
//     <div className="resume-improvement-page container mt-5">
//       <div className="improvement-wrapper">
//         <div className="improvement-header">
//           <div>
//             <h2 className="improvement-title">Resume Improvement Report</h2>
//             <p className="improvement-subtitle">
//               Personalized suggestions based on your ATS score, selected role, detected skills, missing skills, and resume content.
//             </p>
//           </div>

//           <div className="score-panel">
//             <p className="score-label">ATS Score</p>
//             <h2 className="score-value">{score}%</h2>
//           </div>
//         </div>

//         <div className="overview-card">
//           <div className="overview-top">
//             <span className={`status-badge ${resumeLevel.badgeClass}`}>
//               {resumeLevel.title}
//             </span>
//             <span className="role-chip">{getRoleLabel(selectedRole)}</span>
//           </div>
//           <p className="overview-message">{resumeLevel.message}</p>
//         </div>

//         <div className="improvement-grid">
//           <div className="improvement-card">
//             <h4>High Priority Improvements</h4>
//             <ul className="improvement-list">
//               {priorityImprovements.map((item, index) => (
//                 <li key={index}>{item}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="improvement-card">
//             <h4>Missing Skills to Include</h4>
//             {missingSkills.length > 0 ? (
//               <div className="tag-wrap">
//                 {missingSkills.map((skill, index) => (
//                   <span key={index} className="tag tag-red">
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             ) : (
//               <p className="empty-text">
//                 No major missing skills detected for this role.
//               </p>
//             )}
//           </div>

//           <div className="improvement-card">
//             <h4>Detected Skills</h4>
//             {skills.length > 0 ? (
//               <div className="tag-wrap">
//                 {skills.map((skill, index) => (
//                   <span key={index} className="tag tag-green">
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//             ) : (
//               <p className="empty-text">No detected skills found.</p>
//             )}
//           </div>

//           <div className="improvement-card">
//             <h4>Missing Resume Sections</h4>
//             {missingSections.length > 0 ? (
//               <ul className="improvement-list">
//                 {missingSections.map((section, index) => (
//                   <li key={index}>
//                     Add a clear <strong>{section.label}</strong> to improve structure and ATS readability.
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p className="empty-text">
//                 Core sections look present in the resume.
//               </p>
//             )}
//           </div>

//           <div className="improvement-card full-width">
//             <h4>Role-Specific Tips</h4>
//             <ul className="improvement-list">
//               {roleTips.map((tip, index) => (
//                 <li key={index}>{tip}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="improvement-card full-width">
//             <h4>Writing & Content Tips</h4>
//             <ul className="improvement-list">
//               {writingTips.map((tip, index) => (
//                 <li key={index}>{tip}</li>
//               ))}
//             </ul>
//           </div>

//           <div className="improvement-card full-width">
//             <h4>Better Project Bullet Example</h4>

//             <div className="example-grid">
//               <div className="example-box before-box">
//                 <p className="example-label">Before</p>
//                 <p>{projectExample.before}</p>
//               </div>

//               <div className="example-box after-box">
//                 <p className="example-label">After</p>
//                 <p>{projectExample.after}</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {!resumeText && (
//           <div className="empty-state mt-4">
//             <h4>No resume analyzed yet</h4>
//             <p>Please upload and analyze a resume first to get personalized improvement suggestions.</p>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default ResumeImprovement;