import { useState } from "react";
import "./ResumeAnalysis.css";

function ResumeAnalysis({
  setResumeText,
  setSelectedRole,
  setSkills,
  setMissingSkills,
  setScore,
}) {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [localScore, setLocalScore] = useState(0);
  const [localSkills, setLocalSkills] = useState([]);
  const [localMissing, setLocalMissing] = useState([]);
  const [role, setRole] = useState("mern");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    if (e.target.files.length > 0) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please upload resume");
      return;
    }

    const formData = new FormData();
    formData.append("resume", file);
    formData.append("role", role);

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Error analyzing resume");
        return;
      }

      console.log("Analyze API Response:", data);

      const returnedScore = data.score || 0;
      const returnedSkills = data.skills || [];
      const returnedMissing = data.missing || [];

      setLocalScore(returnedScore);
      setLocalSkills(returnedSkills);
      setLocalMissing(returnedMissing);

      setResumeText(data.resumeText || "");
      setSelectedRole(role);
      setSkills(returnedSkills);
      setMissingSkills(returnedMissing);
      setScore(returnedScore);
    } catch (error) {
      console.error("Resume analysis error:", error);
      alert("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5 fade-in">
      <div className="mb-4">
        <label className="form-label fw-bold">Select Role</label>

        <select
          className="form-select bg-dark text-white"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="mern">MERN Stack Developer</option>
          <option value="data">Data Scientist</option>
          <option value="devops">DevOps Engineer</option>
          <option value="cloud">Cloud Engineer</option>
          <option value="ai">AI Engineer</option>
        </select>
      </div>

      <div className="glass-card upload-box mb-2">
        <h5>Upload Resume</h5>

        <input
          type="file"
          accept=".pdf"
          className="form-control mt-3"
          onChange={handleFileChange}
        />

        {fileName && <p className="text-info mt-2">{fileName}</p>}

        <button
          className="btn btn-primary mt-3"
          onClick={handleAnalyze}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </div>

      <div className="glass-card mt-5 mb-3">
        <h3>ATS Score: {localScore}%</h3>

        <h5 className="mt-3">Strengths:</h5>
        {localSkills.length > 0 ? (
          localSkills.map((skill, i) => (
            <span key={i} className="badge bg-success m-1">
              {skill}
            </span>
          ))
        ) : (
          <p>No strong skills found</p>
        )}

        <h5 className="mt-3">Missing Skills:</h5>
        {localMissing.length > 0 ? (
          localMissing.map((skill, i) => (
            <span key={i} className="badge bg-danger m-1">
              {skill}
            </span>
          ))
        ) : (
          <p>No missing skills</p>
        )}
      </div>
    </div>
  );
}

export default ResumeAnalysis;




