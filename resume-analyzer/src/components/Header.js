// function Header() {
//   return (
//     <div
//       style={{
//         background: "linear-gradient(90deg, #3b82f6, #1d4ed8)",
//         padding: "40px 20px",
//         textAlign: "center",
//         boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
//       }}
//     >
//       <h1 style={{ fontWeight: "bold", marginBottom: "8px" }}>
//         Resume Analyzer
//       </h1>

//       <p style={{ margin: 0, fontSize: "16px" }}>
//         Smart Resume Analysis & Interview Preparation
//       </p>
//     </div>
//   );
// }

// export default Header;

function Header() {
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 1100,
        background: "linear-gradient(90deg, #3b82f6, #1d4ed8)",
        padding: "40px 20px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
      }}
    >
      <h1
        style={{
          fontWeight: "bold",
          marginBottom: "8px",
          marginTop: 0,
          color: "white",
        }}
      >
        Resume Analyzer
      </h1>

      <p
        style={{
          margin: 0,
          fontSize: "16px",
          color: "white",
        }}
      >
        Smart Resume Analysis & Interview Preparation
      </p>
    </div>
  );
}

export default Header;