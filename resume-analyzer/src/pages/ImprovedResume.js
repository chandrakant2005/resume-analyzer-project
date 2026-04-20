
function ImprovedResume({
  resumeText,
  selectedRole,
  skills,
  missingSkills,
  score,
}) {
  const projectSuggestions = [
    {
      title: "Resume Analyzer Project",
      before: "Worked on resume analysis and improvement project.",
      after:
        "Built a MERN-based Resume Analyzer that evaluates resumes, detects missing skills, provides ATS-based feedback, and suggests tailored improvements based on the selected job role.",
    },
    {
      title: "Portfolio / Frontend Project",
      before: "Made a frontend website using React.",
      after:
        "Developed a responsive React-based frontend application with reusable components, state management, clean UI structure, and improved user experience across multiple screen sizes.",
    },
  ];

  const recommendedProjects = [
    "Build a full-stack MERN dashboard project",
    "Create an e-commerce web app with authentication",
    "Build a portfolio with animations and dark mode",
    "Create a job portal UI with filters and search",
  ];

  const certifications = [
    "React Developer Certification",
    "JavaScript Certification",
    "Frontend Web Development Certification",
    "Git and GitHub Certification",
  ];

  const githubSuggestions = [
    "Upload your best projects with clean README",
    "Add screenshots and project descriptions",
    "Pin top 4 to 6 repositories on your profile",
    "Write better commit messages",
    "Keep project folder structure clean",
  ];

  const overallSuggestions = [
    "Add more technical project descriptions",
    "Include missing role-based skills in resume",
    "Use stronger action verbs in project bullets",
    "Improve GitHub profile presentation",
    "Add certifications relevant to your target role",
  ];

  const finalContent = `
IMPROVED RESUME

Selected Role:
${selectedRole}

ATS Score:
${score}/100

Resume Length:
${resumeText ? resumeText.length : 0} characters

Skills:
${skills.length > 0 ? skills.join(", ") : "No skills detected"}

Missing Skills:
${missingSkills.length > 0 ? missingSkills.join(", ") : "No missing skills found"}

Recommended Projects:
${recommendedProjects.map((item, index) => `${index + 1}. ${item}`).join("\n")}

Certifications:
${certifications.map((item, index) => `${index + 1}. ${item}`).join("\n")}

GitHub Suggestions:
${githubSuggestions.map((item, index) => `${index + 1}. ${item}`).join("\n")}

Overall Suggestions:
${overallSuggestions.map((item, index) => `${index + 1}. ${item}`).join("\n")}
`;

  const handleDownload = () => {
    const blob = new Blob([finalContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Improved_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(finalContent);
      alert("Improved resume copied successfully.");
    } catch (error) {
      alert("Copy failed.");
    }
  };

  if (!resumeText) {
    return (
      <div className="empty-message">
        <h2>No resume data available</h2>
        <p>Please complete Resume Analysis first, then open Improved Resume.</p>
      </div>
    );
  }

  return (
    <div className="page-card">
      <h2 className="section-title">Improved Resume</h2>
      <p className="section-subtitle">
        Final enhanced resume output based on your analysis and improvement
        phase
      </p>

      <div className="action-buttons">
        <button className="action-btn primary" onClick={handleDownload}>
          Download Resume
        </button>
        <button className="action-btn secondary" onClick={handleCopy}>
          Copy Content
        </button>
      </div>

      <div className="score-box">
        <h3>ATS Resume Score</h3>
        <div className="score-number">{score}/100</div>
      </div>

      <div className="grid-two">
        <div className="info-box">
          <h3>Selected Role</h3>
          <p>{selectedRole}</p>
        </div>

        <div className="info-box">
          <h3>Resume Length</h3>
          <p>{resumeText.length} characters</p>
        </div>
      </div>

      <div className="info-box">
        <h3>Detected Skills</h3>
        <div className="tag-list">
          {skills.length > 0 ? (
            skills.map((skill, index) => (
              <span className="tag" key={index}>
                {skill}
              </span>
            ))
          ) : (
            <p>No skills detected</p>
          )}
        </div>
      </div>

      <div className="info-box">
        <h3>Missing Skills</h3>
        <div className="tag-list">
          {missingSkills.length > 0 ? (
            missingSkills.map((skill, index) => (
              <span className="tag tag-missing" key={index}>
                {skill}
              </span>
            ))
          ) : (
            <p>No missing skills found</p>
          )}
        </div>
      </div>

      <div className="info-box">
        <h3>Project Improvements</h3>

        {projectSuggestions.map((project, index) => (
          <div className="project-card" key={index}>
            <h4>{project.title}</h4>

            <div className="before-box">
              <strong>Before:</strong>
              <p>{project.before}</p>
            </div>

            <div className="after-box">
              <strong>After:</strong>
              <p>{project.after}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-two">
        <div className="info-box">
          <h3>Recommended Projects</h3>
          <ul>
            {recommendedProjects.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="info-box">
          <h3>Certification Suggestions</h3>
          <ul>
            {certifications.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="info-box">
        <h3>GitHub Suggestions</h3>
        <ul>
          {githubSuggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="info-box">
        <h3>Overall Resume Improvement Suggestions</h3>
        <ul>
          {overallSuggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default ImprovedResume;



