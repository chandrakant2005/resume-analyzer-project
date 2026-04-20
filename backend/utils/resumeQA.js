// function getAnswer(question, resumeText) {

//   if (!resumeText || resumeText.trim() === "") {
//     return "No resume data available";
//   }

//   const q = question.toLowerCase();

//   // NAME
//   if (q.includes("name")) {
//     const lines = resumeText.split("\n").filter(l => l.trim() !== "");
//     return lines[0] || "No name found";
//   }

//   // EMAIL
//   if (q.includes("email")) {
//     const match = resumeText.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}/);
//     return match ? match[0] : "No email found";
//   }

//   // PHONE
//   if (q.includes("phone") || q.includes("contact")) {
//     const match = resumeText.match(/\b\d{10}\b/);
//     return match ? match[0] : "No phone found";
//   }

//   // SKILLS
//   if (q.includes("skill")) {
//     return extractSection(resumeText, "skills") || "No skills found";
//   }

//   // PROJECTS
//   if (q.includes("project")) {
//     return extractSection(resumeText, "project") || "No projects found";
//   }

//   // EDUCATION
//   if (q.includes("education")) {
//     return extractSection(resumeText, "education") || "No education found";
//   }

//   // EXPERIENCE
//   if (q.includes("experience")) {
//     return extractSection(resumeText, "experience") || "No experience found";
//   }

//   // GITHUB
//   if (q.includes("github")) {
//     const match = resumeText.match(/github\.com\/[^\s]+/i);
//     return match ? match[0] : "No GitHub found";
//   }

//   // LINKEDIN
//   if (q.includes("linkedin")) {
//     const match = resumeText.match(/linkedin\.com\/[^\s]+/i);
//     return match ? match[0] : "No LinkedIn found";
//   }

//   return "No such data available";
// }


// // HELPER FUNCTION
// function extractSection(text, keyword) {
//   const lines = text.split("\n");
//   let capture = false;
//   let result = [];

//   for (let line of lines) {
//     const lower = line.toLowerCase();

//     if (lower.includes(keyword)) {
//       capture = true;
//       continue;
//     }

//     if (capture && (
//       lower.includes("education") ||
//       lower.includes("project") ||
//       lower.includes("skill") ||
//       lower.includes("experience") ||
//       lower.includes("certification")
//     )) {
//       break;
//     }

//     if (capture) {
//       result.push(line);
//     }
//   }

//   return result.join("\n").trim();
// }

// module.exports = { getAnswer };



function answerResumeQuestion(question, resumeText) {
  const q = question.toLowerCase().trim();
  const text = resumeText || "";
  const lines = text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (!text.trim()) {
    return "Resume text is empty.";
  }

  if (q.includes("name")) {
    return lines[0] || "Name not found.";
  }

  if (q.includes("email")) {
    const match = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return match ? match[0] : "Email not found.";
  }

  if (q.includes("phone") || q.includes("mobile") || q.includes("contact")) {
    const match = text.match(/(\+?\d[\d\s\-()]{8,}\d)/);
    return match ? match[0] : "Phone number not found.";
  }

  if (q.includes("skill")) {
    const skillKeywords = [
      "javascript",
      "java",
      "python",
      "c",
      "c++",
      "react",
      "node",
      "express",
      "mongodb",
      "mysql",
      "sql",
      "html",
      "css",
      "bootstrap",
      "tailwind",
      "docker",
      "kubernetes",
      "aws",
      "azure",
      "gcp",
      "git",
      "github",
      "jenkins",
      "linux",
      "devops",
      "terraform",
      "ansible"
    ];

    const foundSkills = skillKeywords.filter((skill) =>
      text.toLowerCase().includes(skill)
    );

    return foundSkills.length > 0
      ? foundSkills.join(", ")
      : "Skills not found.";
  }

  if (q.includes("education") || q.includes("degree") || q.includes("study")) {
    const educationLines = lines.filter((line) => {
      const lower = line.toLowerCase();
      return (
        lower.includes("b.tech") ||
        lower.includes("btech") ||
        lower.includes("b.e") ||
        lower.includes("be ") ||
        lower.includes("m.tech") ||
        lower.includes("mtech") ||
        lower.includes("mba") ||
        lower.includes("b.sc") ||
        lower.includes("msc") ||
        lower.includes("university") ||
        lower.includes("college") ||
        lower.includes("school") ||
        lower.includes("education")
      );
    });

    return educationLines.length > 0
      ? educationLines.join(" | ")
      : "Education not found.";
  }

  if (q.includes("experience") || q.includes("work")) {
    const experienceLines = lines.filter((line) => {
      const lower = line.toLowerCase();
      return (
        lower.includes("experience") ||
        lower.includes("intern") ||
        lower.includes("developer") ||
        lower.includes("engineer") ||
        lower.includes("worked") ||
        lower.includes("company")
      );
    });

    return experienceLines.length > 0
      ? experienceLines.slice(0, 6).join(" | ")
      : "Experience not found.";
  }

  if (q.includes("project")) {
    const projectLines = lines.filter((line) => {
      const lower = line.toLowerCase();
      return lower.includes("project");
    });

    return projectLines.length > 0
      ? projectLines.join(" | ")
      : "Projects not found.";
  }

  const matchedLines = lines.filter((line) =>
    line.toLowerCase().includes(q)
  );

  if (matchedLines.length > 0) {
    return matchedLines.slice(0, 5).join(" | ");
  }

  return "Sorry, I could not find a clear answer in the resume.";
}

module.exports = answerResumeQuestion;