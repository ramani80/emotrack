import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Typography, Paper } from "@mui/material";
import { styled, keyframes } from "@mui/system";

// Keyframes for animations
const progressFill = keyframes`
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
`;

const fadeIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const scaleIn = keyframes`
  from { transform: scale(0); }
  to { transform: scale(1); }
`;

const slideUp = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const CompletionContainer = styled(Box)({
  minHeight: "100vh",
  background: "linear-gradient(145deg, #f8fafc 0%, #eef2ff 100%)",
  display: "flex",
  flexDirection: "column",
  padding: "1.5rem",
  fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
});

const ProgressWrapper = styled(Box)({
  flex: 1,
  margin: "0 2rem",
});

const ProgressBar = styled(Box)({
  height: "4px",
  backgroundColor: "#e2e8f0",
  borderRadius: "2px",
  overflow: "hidden",
});

const ProgressFill = styled(Box)({
  height: "100%",
  width: "100%",
  backgroundColor: "#10b981",
  transformOrigin: "left",
  animation: `${progressFill} 1s ease-out forwards`,
});

const CheckmarkCircle = styled(Box)({
  width: "80px",
  height: "80px",
  background: "linear-gradient(145deg, #10b981, #059669)",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto",
  boxShadow: "0 10px 20px rgba(16, 185, 129, 0.2)",
  animation: `${scaleIn} 0.5s ease-out`,
});

const Next = () => {
  const navigate = useNavigate();

  const handleNextClick = () => {
    navigate("/percent");
  };

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <CompletionContainer>
      {/* Header */}
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.5rem 0", marginBottom: "2rem" }}>
        <span style={{ color: "#64748b", fontSize: "0.875rem", fontWeight: 500 }}>{getCurrentTime()}</span>
        <ProgressWrapper>
          <ProgressBar>
            <ProgressFill />
          </ProgressBar>
        </ProgressWrapper>
        <Button variant="text" sx={{ color: "#64748b", fontSize: "0.875rem", fontWeight: 500 }}>
          Cancel
        </Button>
      </header>

      {/* Main Content */}
      <main style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem 0" }}>
        <div style={{ textAlign: "center", animation: `${fadeIn} 0.6s ease-out` }}>
          <CheckmarkCircle>
            <span style={{ color: "white", fontSize: "2.5rem", transform: "translateY(-2px)" }}>✓</span>
          </CheckmarkCircle>
          <Typography variant="h4" sx={{ color: "#1e293b", fontWeight: 700, margin: "0 0 0.5rem 0", animation: `${slideUp} 0.6s ease-out` }}>
            That's all!
          </Typography>
          <Typography variant="body1" sx={{ color: "#64748b", fontSize: "1.125rem", margin: 0, animation: `${slideUp} 0.6s ease-out 0.1s backwards` }}>
            Click next to see the result.
          </Typography>
        </div>
      </main>

      {/* Footer */}
      <footer style={{ padding: "1rem 0" }}>
        <Button
          variant="contained"
          onClick={handleNextClick}
          sx={{
            width: "100%",
            maxWidth: "400px",
            background: "linear-gradient(135deg, #6d28d9, #5b21b6)",
            color: "white",
            borderRadius: "12px",
            padding: "1rem",
            fontSize: "1rem",
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            margin: "0 auto",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
            boxShadow: "0 4px 12px rgba(109, 40, 217, 0.2)",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "0 6px 16px rgba(109, 40, 217, 0.3)",
            },
          }}
        >
          <span style={{ fontSize: "1.125rem" }}>Next</span>
          <span style={{ fontSize: "1.25rem", transition: "transform 0.2s ease" }}>→</span>
        </Button>
      </footer>
    </CompletionContainer>
  );
};

export default Next;