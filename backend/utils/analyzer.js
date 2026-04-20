function analyzeResume(text, role = "mern") {

  text = text.toLowerCase();

  // ------------------ ROLE SKILLS ------------------
  const roleSkills = {
    mern: ["react", "node", "mongodb", "express", "javascript", "html", "css", "redux", "api", "git"],
    data: ["python", "pandas", "numpy", "machine learning", "statistics", "sql", "data analysis"],
    devops: ["docker", "kubernetes", "aws", "ci/cd", "linux", "jenkins"],
    cloud: ["aws", "azure", "gcp", "docker", "kubernetes"],
    ai: ["python", "deep learning", "nlp", "tensorflow", "pytorch"]
  };

  const skillsDB = roleSkills[role] || roleSkills["mern"];

  // ------------------ 1. SKILLS (50%) ------------------
  const foundSkills = skillsDB.filter(skill => text.includes(skill));
  const missingSkills = skillsDB.filter(skill => !foundSkills.includes(skill));

  const skillScore = (foundSkills.length / skillsDB.length) * 50;

  // ------------------ 2. EXPERIENCE (10%) ------------------
  let experienceScore = 0;
  const expMatch = text.match(/(\d+)\s*(year|years)/);

  if (expMatch) {
    const years = parseInt(expMatch[1]);
    if (years >= 3) experienceScore = 10;
    else if (years === 2) experienceScore = 8;
    else if (years === 1) experienceScore = 5;
  }

  // ------------------ 3. PROJECTS (8%) ------------------
  let projectScore = 0;
  const projectMatches = text.match(/project/g);

  if (projectMatches) {
    const count = projectMatches.length;
    if (count >= 3) projectScore = 8;
    else if (count === 2) projectScore = 6;
    else if (count === 1) projectScore = 4;
  }

  // ------------------ 4. EDUCATION (7%) ------------------
  let educationScore = 0;
  if (
    text.includes("bachelor") ||
    text.includes("b.tech") ||
    text.includes("degree") ||
    text.includes("university")
  ) {
    educationScore = 7;
  }

  // ------------------ 5. CERTIFICATIONS (7%) ------------------
  let certScore = 0;
  const certMatches = text.match(/certification|certified/g);

  if (certMatches) {
    if (certMatches.length >= 2) certScore = 7;
    else certScore = 4;
  }

  // ------------------ 6. SECTIONS (6%) ------------------
  const sections = ["skills", "projects", "education", "experience"];
  const foundSections = sections.filter(sec => text.includes(sec));

  const sectionScore = (foundSections.length / sections.length) * 6;

  // ------------------ 7. ACTION WORDS (5%) ------------------
  const actionWordsList = ["developed", "built", "designed", "implemented", "created"];
  const foundActions = actionWordsList.filter(word => text.includes(word));

  let actionScore = 0;
  if (foundActions.length >= 4) actionScore = 5;
  else if (foundActions.length >= 2) actionScore = 3;
  else if (foundActions.length === 1) actionScore = 1;

  // ------------------ 8. ACHIEVEMENTS (4%) ------------------
  let achievementScore = 0;
  const achievementMatches = text.match(/achievement|award|winner|rank|hackathon|medal/g);

  if (achievementMatches) {
    if (achievementMatches.length >= 2) achievementScore = 4;
    else achievementScore = 2;
  }

  // ------------------ 9. PROFILES (3%) ------------------
  let profileScore = 0;

  const hasGithub = text.includes("github.com");
  const hasLinkedin = text.includes("linkedin.com");

  if (hasGithub && hasLinkedin) profileScore = 3;
  else if (hasGithub || hasLinkedin) profileScore = 2;

  // ------------------ FINAL SCORE ------------------
  const totalScore = Math.min(
    100,
    Math.floor(
      skillScore +
      experienceScore +
      projectScore +
      educationScore +
      certScore +
      sectionScore +
      actionScore +
      achievementScore +
      profileScore
    )
  );

  return {
    score: totalScore,
    skills: foundSkills,
    missing: missingSkills,
    experienceScore,
    projectScore,
    educationScore,
    certScore,
    sectionScore,
    actionScore,
    achievementScore,
    profileScore
  };
}

module.exports = analyzeResume;




