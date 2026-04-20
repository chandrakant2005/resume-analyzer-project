// import { useState } from "react";

// function ResumeQA() {

//   const [resumeText, setResumeText] = useState("");
//   const [question, setQuestion] = useState("");
//   const [answer, setAnswer] = useState("");

//   const handleAsk = async () => {

//     if (!resumeText) {
//       setAnswer("⚠ Paste resume first");
//       return;
//     }

//     if (!question) {
//       setAnswer("⚠ Enter question");
//       return;
//     }

//     try {

//       const response = await fetch("http://localhost:5000/ask", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           question,
//           resumeText,
//         }),
//       });

//       const data = await response.json();

//       setAnswer(data.answer);

//     } catch (error) {
//       setAnswer("❌ Backend not connected");
//     }
//   };

//   return (

//     <div className="container mt-5">

//       <div
//         className="p-4 rounded"
//         style={{ backgroundColor:"#1e293b" }}
//       >

//         <h4 className="mb-4">Resume Q&A</h4>

//         <textarea
//           className="form-control mb-3"
//           rows="8"
//           placeholder="Paste resume text..."
//           value={resumeText}
//           onChange={(e) => setResumeText(e.target.value)}
//         />

//         <div className="d-flex">
//           <input
//             type="text"
//             className="form-control"
//             placeholder="Ask question..."
//             value={question}
//             onChange={(e) => setQuestion(e.target.value)}
//           />

//           <button
//             className="btn btn-primary ms-2"
//             onClick={handleAsk}
//           >
//             Ask
//           </button>
//         </div>

//         <div className="mt-4">
//           <h5>Answer:</h5>
//           <p style={{ color:"#38bdf8" }}>{answer}</p>
//         </div>

//       </div>

//     </div>
//   );
// }

// export default ResumeQA;



import { useState } from "react";

function ResumeQA({ resumeText }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!resumeText || !resumeText.trim()) {
      setAnswer("⚠ Please upload and analyze a resume first in Resume Analysis.");
      return;
    }

    if (!question.trim()) {
      setAnswer("⚠ Enter question");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
          resumeText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setAnswer(data.answer || data.error || "Backend error.");
        return;
      }

      setAnswer(data.answer || "No answer found.");
    } catch (error) {
      console.error("ResumeQA Fetch Error:", error);
      setAnswer("❌ Backend not connected");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div
        className="p-4 rounded"
        style={{ backgroundColor: "#1e293b" }}
      >
        <h4 className="mb-4">Resume Q&A</h4>

        <p style={{ color: "#93c5fd" }}>
          Resume text is loaded automatically from the uploaded resume.
        </p>

        <input
          type="text"
          className="form-control"
          placeholder="Ask question like: skills, education, experience, name"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button
          className="btn btn-primary mt-3"
          onClick={handleAsk}
          disabled={loading}
        >
          {loading ? "Asking..." : "Ask"}
        </button>

        <div className="mt-4">
          <h5>Answer:</h5>
          <p style={{ color: "#38bdf8" }}>{answer}</p>
        </div>
      </div>
    </div>
  );
}

export default ResumeQA;