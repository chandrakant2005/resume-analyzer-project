// function InterviewQuestions() {

//   return (

//     <div className="container mt-5">

//       <div
//         className="p-4 rounded"
//         style={{ backgroundColor:"#1e293b" }}
//       >

//         <h4 className="mb-4">
//           Common Interview Questions
//         </h4>

//         <ul>

//           <li>Explain REST APIs.</li>
//           <li>Difference between SQL and NoSQL.</li>
//           <li>What is Docker?</li>
//           <li>Explain event loop in Node.js.</li>
//           <li>What is CI/CD?</li>

//         </ul>

//       </div>

//     </div>

//   );

// }

// export default InterviewQuestions;

import { useMemo, useState } from "react";
import "./InterviewQuestions.css";

const questionBank = {
  mern: {
    easy: [
      {
        question: "What is React?",
        answer:
          "React is a JavaScript library used to build user interfaces using reusable components.",
        source: "role",
      },
      {
        question: "What is Express.js?",
        answer:
          "Express.js is a lightweight Node.js web framework used to build APIs and backend applications.",
        source: "role",
      },
      {
        question: "What is MongoDB?",
        answer:
          "MongoDB is a NoSQL database that stores data in JSON-like documents.",
        source: "role",
      },
    ],
    medium: [
      {
        question: "What is the difference between state and props in React?",
        answer:
          "Props are passed from parent to child and are read-only. State is managed inside a component and can change over time.",
        source: "role",
      },
      {
        question: "What is middleware in Express?",
        answer:
          "Middleware functions run between request and response. They can modify req/res objects or stop/request next processing.",
        source: "role",
      },
      {
        question: "How does CRUD work in a MERN app?",
        answer:
          "Frontend sends API requests, backend handles logic, and MongoDB stores and updates the data for create, read, update, and delete operations.",
        source: "role",
      },
    ],
    hard: [
      {
        question: "Explain authentication flow in a MERN application.",
        answer:
          "A user logs in, backend verifies credentials, generates a token such as JWT, and frontend stores and sends it for protected API access.",
        source: "role",
      },
      {
        question: "How would you optimize performance in a React application?",
        answer:
          "Use memoization, code splitting, lazy loading, avoiding unnecessary re-renders, and efficient state management.",
        source: "role",
      },
      {
        question: "How do you design scalable REST APIs in Node.js?",
        answer:
          "Use modular routes, controllers, middleware, validation, error handling, authentication, and proper database indexing.",
        source: "role",
      },
    ],
  },

  devops: {
    easy: [
      {
        question: "What is Docker?",
        answer:
          "Docker is a platform used to package applications and their dependencies into containers.",
        source: "role",
      },
      {
        question: "What is CI/CD?",
        answer:
          "CI/CD stands for Continuous Integration and Continuous Deployment/Delivery, which automates code testing and release processes.",
        source: "role",
      },
      {
        question: "What is Kubernetes?",
        answer:
          "Kubernetes is a container orchestration platform used to manage and scale containerized applications.",
        source: "role",
      },
    ],
    medium: [
      {
        question: "What is the difference between Docker and Kubernetes?",
        answer:
          "Docker creates and runs containers, while Kubernetes manages container deployment, scaling, networking, and availability.",
        source: "role",
      },
      {
        question: "What is Jenkins used for?",
        answer:
          "Jenkins is an automation server commonly used to build CI/CD pipelines for testing and deployment.",
        source: "role",
      },
      {
        question: "What is Infrastructure as Code?",
        answer:
          "Infrastructure as Code means managing infrastructure using code files instead of manual configuration.",
        source: "role",
      },
    ],
    hard: [
      {
        question: "How would you design a production-ready CI/CD pipeline?",
        answer:
          "A production-ready pipeline includes code build, testing, artifact creation, containerization, security checks, deployment strategy, monitoring, and rollback support.",
        source: "role",
      },
      {
        question: "How do you handle zero-downtime deployment?",
        answer:
          "Use rolling updates, blue-green deployment, canary releases, health checks, and load balancer-based traffic shifting.",
        source: "role",
      },
      {
        question: "How do you secure a cloud-native DevOps workflow?",
        answer:
          "Use IAM, secrets management, least privilege, network policies, image scanning, audit logs, and secure CI/CD pipelines.",
        source: "role",
      },
    ],
  },

  data: {
    easy: [
      {
        question: "What is Pandas?",
        answer:
          "Pandas is a Python library used for data manipulation and analysis.",
        source: "role",
      },
      {
        question: "What is supervised learning?",
        answer:
          "Supervised learning is a type of machine learning where a model learns from labeled training data.",
        source: "role",
      },
      {
        question: "What is data cleaning?",
        answer:
          "Data cleaning means fixing missing, duplicate, incorrect, or inconsistent data before analysis.",
        source: "role",
      },
    ],
    medium: [
      {
        question: "What is the difference between classification and regression?",
        answer:
          "Classification predicts categories, while regression predicts continuous numeric values.",
        source: "role",
      },
      {
        question: "What is overfitting?",
        answer:
          "Overfitting happens when a model learns training data too well and performs poorly on new unseen data.",
        source: "role",
      },
      {
        question: "Why is feature engineering important?",
        answer:
          "Feature engineering improves model performance by creating meaningful input variables from raw data.",
        source: "role",
      },
    ],
    hard: [
      {
        question: "How do you evaluate a machine learning model?",
        answer:
          "Use suitable metrics such as accuracy, precision, recall, F1-score, ROC-AUC, RMSE, and validate with train-test split or cross-validation.",
        source: "role",
      },
      {
        question: "How do you handle imbalanced datasets?",
        answer:
          "Use resampling techniques, class weights, suitable metrics, and algorithms robust to imbalance.",
        source: "role",
      },
      {
        question: "How do you choose between different ML algorithms?",
        answer:
          "Choose based on data size, interpretability, performance, training speed, and the business problem.",
        source: "role",
      },
    ],
  },

  cloud: {
    easy: [
      {
        question: "What is cloud computing?",
        answer:
          "Cloud computing provides computing services such as servers, storage, and databases over the internet.",
        source: "role",
      },
      {
        question: "What is AWS EC2?",
        answer:
          "EC2 is a virtual server service in AWS used to run applications in the cloud.",
        source: "role",
      },
      {
        question: "What is S3?",
        answer:
          "S3 is a cloud object storage service used to store files and data.",
        source: "role",
      },
    ],
    medium: [
      {
        question: "What is the difference between IaaS, PaaS, and SaaS?",
        answer:
          "IaaS provides infrastructure, PaaS provides a platform to build apps, and SaaS provides ready-to-use software over the internet.",
        source: "role",
      },
      {
        question: "What is auto scaling?",
        answer:
          "Auto scaling automatically increases or decreases computing resources based on traffic or usage.",
        source: "role",
      },
      {
        question: "What is a load balancer?",
        answer:
          "A load balancer distributes incoming traffic across multiple servers to improve performance and availability.",
        source: "role",
      },
    ],
    hard: [
      {
        question: "How do you design a highly available cloud architecture?",
        answer:
          "Use multiple availability zones, load balancers, auto scaling, backups, failover mechanisms, and monitoring.",
        source: "role",
      },
      {
        question: "How do you secure cloud resources?",
        answer:
          "Use IAM, encryption, security groups, VPC controls, audit logs, and least privilege access.",
        source: "role",
      },
      {
        question: "What is the difference between containers and virtual machines in cloud deployment?",
        answer:
          "Containers are lightweight and share the host OS, while virtual machines run separate operating systems and are heavier.",
        source: "role",
      },
    ],
  },

  ai: {
    easy: [
      {
        question: "What is machine learning?",
        answer:
          "Machine learning is a method where systems learn patterns from data and make predictions or decisions.",
        source: "role",
      },
      {
        question: "What is deep learning?",
        answer:
          "Deep learning is a subset of machine learning that uses neural networks with many layers.",
        source: "role",
      },
      {
        question: "What is NLP?",
        answer:
          "NLP stands for Natural Language Processing and deals with understanding and processing human language.",
        source: "role",
      },
    ],
    medium: [
      {
        question: "What is the difference between AI, ML, and deep learning?",
        answer:
          "AI is the broad field, ML is a subset where machines learn from data, and deep learning is a subset of ML using deep neural networks.",
        source: "role",
      },
      {
        question: "What are embeddings?",
        answer:
          "Embeddings are dense vector representations of words, sentences, or data used to capture semantic meaning.",
        source: "role",
      },
      {
        question: "What is model training?",
        answer:
          "Model training is the process of teaching a model using data so it can learn patterns and make predictions.",
        source: "role",
      },
    ],
    hard: [
      {
        question: "How do you evaluate an NLP model?",
        answer:
          "Use metrics such as accuracy, F1-score, BLEU, ROUGE, perplexity, or task-specific metrics depending on the problem.",
        source: "role",
      },
      {
        question: "What challenges occur while deploying AI models?",
        answer:
          "Common challenges include scalability, latency, monitoring drift, versioning, retraining, and infrastructure costs.",
        source: "role",
      },
      {
        question: "How do transformers differ from RNNs?",
        answer:
          "Transformers process input in parallel using attention mechanisms, while RNNs process sequences step by step.",
        source: "role",
      },
    ],
  },
};

const skillQuestionBank = {
  react: [
    {
      level: "easy",
      question: "What is JSX in React?",
      answer:
        "JSX is a syntax extension that allows writing HTML-like code inside JavaScript.",
      source: "skill",
    },
    {
      level: "medium",
      question: "What is useEffect used for in React?",
      answer:
        "useEffect is used for side effects such as API calls, subscriptions, and DOM updates.",
      source: "skill",
    },
    {
      level: "hard",
      question: "How does React reconciliation work?",
      answer:
        "React compares the new virtual DOM with the previous one and updates only the changed parts efficiently.",
      source: "skill",
    },
  ],

  "node.js": [
    {
      level: "easy",
      question: "What is Node.js?",
      answer:
        "Node.js is a JavaScript runtime that allows running JavaScript on the server side.",
      source: "skill",
    },
  ],

  node: [
    {
      level: "medium",
      question: "What is the event loop in Node.js?",
      answer:
        "The event loop allows Node.js to handle asynchronous operations without blocking the main thread.",
      source: "skill",
    },
  ],

  express: [
    {
      level: "medium",
      question: "What is routing in Express.js?",
      answer:
        "Routing defines how an application responds to client requests for specific endpoints.",
      source: "skill",
    },
  ],

  mongodb: [
    {
      level: "easy",
      question: "Why is MongoDB called a NoSQL database?",
      answer:
        "MongoDB stores flexible document-based data instead of using traditional relational tables.",
      source: "skill",
    },
  ],

  docker: [
    {
      level: "easy",
      question: "What is the difference between Docker image and container?",
      answer:
        "An image is a blueprint, while a container is a running instance of that image.",
      source: "skill",
    },
    {
      level: "medium",
      question: "Why do we use Docker in deployment?",
      answer:
        "Docker ensures consistent environments and makes application packaging and deployment easier.",
      source: "skill",
    },
  ],

  kubernetes: [
    {
      level: "medium",
      question: "What is a pod in Kubernetes?",
      answer:
        "A pod is the smallest deployable unit in Kubernetes and can contain one or more containers.",
      source: "skill",
    },
  ],

  aws: [
    {
      level: "easy",
      question: "What is AWS?",
      answer:
        "AWS is a cloud platform that provides services like compute, storage, networking, and databases.",
      source: "skill",
    },
    {
      level: "medium",
      question: "What is the difference between EC2 and S3?",
      answer:
        "EC2 provides virtual servers, while S3 provides object storage.",
      source: "skill",
    },
  ],

  jenkins: [
    {
      level: "medium",
      question: "How does Jenkins support CI/CD?",
      answer:
        "Jenkins automates build, test, and deployment stages in the software delivery pipeline.",
      source: "skill",
    },
  ],

  linux: [
    {
      level: "easy",
      question: "What is the purpose of chmod in Linux?",
      answer:
        "chmod is used to change file and directory permissions in Linux.",
      source: "skill",
    },
  ],

  python: [
    {
      level: "easy",
      question: "Why is Python popular in data science?",
      answer:
        "Python has simple syntax and strong libraries such as NumPy, Pandas, Matplotlib, and Scikit-learn.",
      source: "skill",
    },
  ],

  pandas: [
    {
      level: "medium",
      question: "What is a DataFrame in Pandas?",
      answer:
        "A DataFrame is a 2D labeled data structure used for storing and analyzing tabular data.",
      source: "skill",
    },
  ],

  tensorflow: [
    {
      level: "medium",
      question: "What is TensorFlow used for?",
      answer:
        "TensorFlow is used for building and training machine learning and deep learning models.",
      source: "skill",
    },
  ],

  terraform: [
    {
      level: "medium",
      question: "What is Terraform?",
      answer:
        "Terraform is an Infrastructure as Code tool used to provision and manage cloud resources.",
      source: "skill",
    },
  ],

  ansible: [
    {
      level: "medium",
      question: "What is Ansible used for?",
      answer:
        "Ansible is used for configuration management, automation, and application deployment.",
      source: "skill",
    },
  ],
};

function capitalizeRole(role) {
  const roleMap = {
    mern: "MERN Stack Developer",
    devops: "DevOps Engineer",
    data: "Data Scientist",
    cloud: "Cloud Engineer",
    ai: "AI Engineer",
  };

  return roleMap[role] || role;
}

function QuestionCard({ item, index }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="question-card">
      <div className="question-top">
        <span className="question-number">Q{index + 1}</span>
        <span className={`level-badge level-${item.level}`}>
          {item.level.toUpperCase()}
        </span>
      </div>

      <h5 className="question-text">{item.question}</h5>

      <p className="question-source">
        Based on: {item.source === "role" ? "Selected Role" : item.source === "skill" ? "Resume Skill" : "Missing Skill"}
      </p>

      <button
        className="btn btn-outline-info btn-sm mt-2"
        onClick={() => setShowAnswer(!showAnswer)}
      >
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>

      {showAnswer && (
        <div className="answer-box">
          <strong>Answer:</strong>
          <p className="mb-0 mt-2">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

function InterviewQuestions({ selectedRole, skills, missingSkills }) {
  const [difficulty, setDifficulty] = useState("all");

  const questions = useMemo(() => {
    let combinedQuestions = [];

    const roleQuestions = questionBank[selectedRole];
    if (roleQuestions) {
      ["easy", "medium", "hard"].forEach((level) => {
        roleQuestions[level].forEach((q) => {
          combinedQuestions.push({ ...q, level });
        });
      });
    }

    skills.forEach((skill) => {
      const lowerSkill = skill.toLowerCase();
      if (skillQuestionBank[lowerSkill]) {
        combinedQuestions.push(...skillQuestionBank[lowerSkill]);
      }
    });

    missingSkills.forEach((skill) => {
      const lowerSkill = skill.toLowerCase();
      if (skillQuestionBank[lowerSkill]) {
        const missingMapped = skillQuestionBank[lowerSkill].map((item) => ({
          ...item,
          source: "missing",
        }));
        combinedQuestions.push(...missingMapped);
      }
    });

    const uniqueQuestions = combinedQuestions.filter(
      (item, index, self) =>
        index === self.findIndex((q) => q.question === item.question)
    );

    if (difficulty === "all") {
      return uniqueQuestions;
    }

    return uniqueQuestions.filter((item) => item.level === difficulty);
  }, [selectedRole, skills, missingSkills, difficulty]);

  return (
    <div className="interview-page container mt-5">
      <div className="interview-wrapper">
        <div className="interview-header">
          <div>
            <h2 className="interview-title">Personalized Interview Questions</h2>
            <p className="interview-subtitle">
              Questions are generated using your selected role, detected resume skills, and missing skills.
            </p>
          </div>

          <div className="difficulty-box">
            <label className="form-label fw-bold mb-2">Difficulty Level</label>
            <select
              className="form-select bg-dark text-white"
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
            >
              <option value="all">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>

        <div className="summary-grid">
          <div className="summary-card">
            <p className="summary-label">Selected Role</p>
            <h4>{capitalizeRole(selectedRole)}</h4>
          </div>

          <div className="summary-card">
            <p className="summary-label">Detected Skills</p>
            <div className="tag-wrap">
              {skills.length > 0 ? (
                skills.map((skill, index) => (
                  <span key={index} className="tag tag-green">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="empty-text">No skills found</span>
              )}
            </div>
          </div>

          <div className="summary-card">
            <p className="summary-label">Missing Skills</p>
            <div className="tag-wrap">
              {missingSkills.length > 0 ? (
                missingSkills.map((skill, index) => (
                  <span key={index} className="tag tag-red">
                    {skill}
                  </span>
                ))
              ) : (
                <span className="empty-text">No missing skills</span>
              )}
            </div>
          </div>
        </div>

        <div className="question-list">
          {questions.length > 0 ? (
            questions.map((item, index) => (
              <QuestionCard key={index} item={item} index={index} />
            ))
          ) : (
            <div className="empty-state">
              <h4>No questions available</h4>
              <p>
                Please upload and analyze a resume first, or choose another difficulty level.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InterviewQuestions;
