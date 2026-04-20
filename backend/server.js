// const express = require("express");
// const cors = require("cors");
// const multer = require("multer");
// const fs = require("fs");
// const path = require("path");
// const pdfParse = require("pdf-parse");

// const analyzeResume = require("./utils/analyzer");
// const answerResumeQuestion = require("./utils/resumeQA");

// const app = express();
// const PORT = 5000;

// app.use(cors());
// app.use(express.json());

// const uploadPath = path.join(__dirname, "uploads");

// if (!fs.existsSync(uploadPath)) {
//   fs.mkdirSync(uploadPath);
// }

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, uploadPath);
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + "-" + file.originalname);
//   },
// });

// const upload = multer({ storage });

// app.get("/", (req, res) => {
//   res.send("Resume Analyzer Backend Running");
// });

// app.post("/analyze", upload.single("resume"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({
//         error: "No resume file uploaded",
//       });
//     }

//     const filePath = req.file.path;
//     const role = req.body.role || "mern";

//     const fileBuffer = fs.readFileSync(filePath);
//     const pdfData = await pdfParse(fileBuffer);

//     const resumeText = pdfData.text || "";
//     const result = analyzeResume(resumeText, role);

//     res.json({
//       score: result.score || 0,
//       skills: result.skills || [],
//       missing: result.missing || [],
//       resumeText: resumeText,
//     });
//   } catch (error) {
//     console.error("Analyze Error:", error);
//     res.status(500).json({
//       error: "Error analyzing resume",
//     });
//   }
// });

// app.post("/ask", (req, res) => {
//   try {
//     const { question, resumeText } = req.body;

//     if (!resumeText || !resumeText.trim()) {
//       return res.status(400).json({
//         answer: "Resume text is missing.",
//       });
//     }

//     if (!question || !question.trim()) {
//       return res.status(400).json({
//         answer: "Question is required.",
//       });
//     }

//     const answer = answerResumeQuestion(question, resumeText);

//     res.json({
//       answer: answer || "No answer found.",
//     });
//   } catch (error) {
//     console.error("Ask Error:", error);
//     res.status(500).json({
//       answer: "Error answering question.",
//     });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");

const analyzeResume = require("./utils/analyzer");
const answerResumeQuestion = require("./utils/resumeQA");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const uploadPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

app.get("/", (req, res) => {
  res.send("Resume Analyzer Backend Running");
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No resume file uploaded",
      });
    }

    const filePath = req.file.path;
    const role = req.body.role || "mern";

    const fileBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(fileBuffer);

    const resumeText = pdfData.text || "";
    const result = analyzeResume(resumeText, role);

    // Optional cleanup of uploaded file after processing
    fs.unlink(filePath, (err) => {
      if (err) {
        console.error("File delete error:", err.message);
      }
    });

    res.json({
      score: result.score || 0,
      skills: result.skills || [],
      missing: result.missing || [],
      resumeText: resumeText,
    });
  } catch (error) {
    console.error("Analyze Error:", error);
    res.status(500).json({
      error: "Error analyzing resume",
    });
  }
});

app.post("/ask", (req, res) => {
  try {
    const { question, resumeText } = req.body;

    if (!resumeText || !resumeText.trim()) {
      return res.status(400).json({
        answer: "Resume text is missing.",
      });
    }

    if (!question || !question.trim()) {
      return res.status(400).json({
        answer: "Question is required.",
      });
    }

    const answer = answerResumeQuestion(question, resumeText);

    res.json({
      answer: answer || "No answer found.",
    });
  } catch (error) {
    console.error("Ask Error:", error);
    res.status(500).json({
      answer: "Error answering question.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});