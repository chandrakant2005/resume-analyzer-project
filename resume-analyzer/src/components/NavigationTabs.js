function NavigationTabs({ activeTab, setActiveTab }) {

  const tabStyle = {
    cursor: "pointer",
    padding: "10px 20px",
    borderRadius: "8px",
    margin: "6px",
    minWidth: "160px",
    textAlign: "center",
    transition: "0.2s"
  };

  const tabs = [
    { key: "analysis", label: "Resume Analysis" },
    { key: "qa", label: "Resume Q&A" },
    { key: "interview", label: "Interview Questions" },
    { key: "improvement", label: "Resume Improvement" },
    { key: "improved", label: "Improved Resume" }
  ];

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-center flex-wrap">

        {tabs.map((tab) => (
          <div
            key={tab.key}
            style={{
              ...tabStyle,
              backgroundColor: activeTab === tab.key ? "#1d4ed8" : "#1e293b",
              color: "white"
            }}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </div>
        ))}

      </div>

    </div>
  );
}

export default NavigationTabs;