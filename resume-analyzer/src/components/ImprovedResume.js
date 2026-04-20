import "../App.css";

export default function ImprovedResume({ improvedData }) {
  if (!improvedData) {
    return (
      <div className="resume-wrapper">
        <div className="empty-state">
          <h2>No Improved Resume Available</h2>
          <p>Please analyze and improve the resume first.</p>
        </div>
      </div>
    );
  }

  const resumeContent = `
IMPROVED RESUME

PROFESSIONAL SUMMARY:
${improvedData.summary}

TARGET ROLE:
${improvedData.targetRole}

SKILLS:
${improvedData.skills.join(", ")}

MISSING SKILLS TO LEARN:
${improvedData.missingSkills.join(", ")}

PROJECT IMPROVEMENTS:
${improvedData.projects
  .map(
    (project, index) =>
      `${index + 1}. ${project.title}
Old: ${project.oldDescription}
Improved: ${project.improvedDescription}`
  )
  .join("\n\n")}

RECOMMENDED PROJECTS:
${improvedData.recommendedProjects
  .map((project, index) => `${index + 1}. ${project}`)
  .join("\n")}

CERTIFICATION SUGGESTIONS:
${improvedData.certifications
  .map((cert, index) => `${index + 1}. ${cert}`)
  .join("\n")}

GITHUB SUGGESTIONS:
${improvedData.githubSuggestions
  .map((item, index) => `${index + 1}. ${item}`)
  .join("\n")}

OVERALL SUGGESTIONS:
${improvedData.suggestions
  .map((item, index) => `${index + 1}. ${item}`)
  .join("\n")}
  `;

  const handleDownload = () => {
    const blob = new Blob([resumeContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Improved_Resume.txt";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resumeContent);
      alert("Improved resume copied successfully.");
    } catch (error) {
      alert("Copy failed.");
    }
  };

  return (
    <div className="resume-wrapper">
      <div className="resume-header">
        <div>
          <h1>Improved Resume</h1>
          <p className="subtitle">
            Final enhanced output based on resume analysis and suggestions
          </p>
        </div>

        <div className="header-buttons">
          <button className="primary-btn" onClick={handleDownload}>
            Download
          </button>
          <button className="secondary-btn" onClick={handleCopy}>
            Copy
          </button>
        </div>
      </div>

      <div className="score-box">
        <h3>ATS Score Improvement</h3>
        <p>
          <span className="old-score">{improvedData.oldScore}</span>
          <span className="arrow"> → </span>
          <span className="new-score">{improvedData.newScore}</span>
        </p>
      </div>

      <div className="resume-card">
        <h2>Professional Summary</h2>
        <p>{improvedData.summary}</p>
      </div>

      <div className="resume-card">
        <h2>Target Role</h2>
        <p>{improvedData.targetRole}</p>
      </div>

      <div className="grid-two">
        <div className="resume-card">
          <h2>Improved Skills</h2>
          <div className="tag-container">
            {improvedData.skills.map((skill, index) => (
              <span className="tag" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="resume-card">
          <h2>Missing Skills to Add</h2>
          <div className="tag-container">
            {improvedData.missingSkills.map((skill, index) => (
              <span className="tag missing-tag" key={index}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="resume-card">
        <h2>Project Improvements</h2>
        {improvedData.projects.map((project, index) => (
          <div className="project-box" key={index}>
            <h3>{project.title}</h3>
            <div className="project-section">
              <p className="label">Before</p>
              <p>{project.oldDescription}</p>
            </div>
            <div className="project-section improved">
              <p className="label">After</p>
              <p>{project.improvedDescription}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-two">
        <div className="resume-card">
          <h2>Recommended Projects</h2>
          <ul>
            {improvedData.recommendedProjects.map((project, index) => (
              <li key={index}>{project}</li>
            ))}
          </ul>
        </div>

        <div className="resume-card">
          <h2>Certification Suggestions</h2>
          <ul>
            {improvedData.certifications.map((cert, index) => (
              <li key={index}>{cert}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="resume-card">
        <h2>GitHub Suggestions</h2>
        <ul>
          {improvedData.githubSuggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="resume-card">
        <h2>Overall Suggestions Applied</h2>
        <ul>
          {improvedData.suggestions.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}