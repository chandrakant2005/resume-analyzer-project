import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import NavigationTabs from "./components/NavigationTabs";

import ImprovedResume from "./pages/ImprovedResume";
import InterviewQuestions from "./pages/InterviewQuestions";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import ResumeImprovement from "./pages/ResumeImprovement";
import ResumeQA from "./pages/ResumeQA";

function App() {
  const [activeTab, setActiveTab] = useState("analysis");
  const [resumeText, setResumeText] = useState("");
  const [selectedRole, setSelectedRole] = useState("mern");
  const [skills, setSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [score, setScore] = useState(0);

  const renderPage = () => {
    switch (activeTab) {
      case "analysis":
        return (
          <ResumeAnalysis
            setResumeText={setResumeText}
            setSelectedRole={setSelectedRole}
            setSkills={setSkills}
            setMissingSkills={setMissingSkills}
            setScore={setScore}
          />
        );

      case "qa":
        return <ResumeQA resumeText={resumeText} />;

      case "interview":
        return (
          <InterviewQuestions
            selectedRole={selectedRole}
            skills={skills}
            missingSkills={missingSkills}
          />
        );

      case "improvement":
        return (
          <ResumeImprovement
            resumeText={resumeText}
            selectedRole={selectedRole}
            skills={skills}
            missingSkills={missingSkills}
            score={score}
          />
        );

      case "improved":
        return (
          <ImprovedResume
            resumeText={resumeText}
            selectedRole={selectedRole}
            skills={skills}
            missingSkills={missingSkills}
            score={score}
          />
        );

      default:
        return (
          <ResumeAnalysis
            setResumeText={setResumeText}
            setSelectedRole={setSelectedRole}
            setSkills={setSkills}
            setMissingSkills={setMissingSkills}
            setScore={setScore}
          />
        );
    }
  };

  return (
    <div className="app-shell">
      <Header />

      <NavigationTabs
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="main-container">{renderPage()}</div>
    </div>
  );
}

export default App;



