import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { styled } from "@mui/material/styles";
import {
  Box,
  Card,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  LinearProgress,
  Modal,
  Fade,
  Backdrop,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

// Styled components - identical to Ques
const StyledCard = styled(Card)(({ theme }) => ({
  background: "rgba(255, 255, 255, 0.95)",
  borderRadius: "24px",
  padding: "32px",
  width: "100%",
  maxWidth: "500px",
  boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
  position: "relative",
  overflow: "hidden",
  animation: "fadeIn 0.6s ease-out",
  "@keyframes fadeIn": {
    "0%": {
      opacity: 0,
      transform: "translateY(20px)",
    },
    "100%": {
      opacity: 1,
      transform: "translateY(0)",
    },
  },
  "@media (max-width: 480px)": {
    padding: "24px",
  },
}));

const StyledRadio = styled(Radio)(({ theme }) => ({
  "&.Mui-checked": {
    color: "#FF8B37",
  },
}));

const StyledFormControlLabel = styled(FormControlLabel)(({ theme }) => ({
  margin: 0,
  width: "100%",
  ".MuiFormControlLabel-label": {
    width: "100%",
  },
}));

const OptionBox = styled(Box)(({ theme, selected }) => ({
  display: "flex",
  alignItems: "center",
  padding: "16px",
  background: selected ? "#fff5f0" : "white",
  border: `2px solid ${selected ? "#FF8B37" : "#e5e7eb"}`,
  borderRadius: "12px",
  cursor: "pointer",
  transition: "all 0.3s ease",
  marginBottom: "12px",
  "&:hover": {
    borderColor: "#FF8B37",
    background: "#fff5f0",
    transform: "translateY(-2px)",
  },
  "@media (max-width: 480px)": {
    padding: "12px",
  },
}));

const StyledModal = styled(Modal)({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
});

const Questw = () => {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [progress, setProgress] = useState(20);

  const handleOptionChange = (event) => {
    setSelectedOption(event.target.value);
  };

  const handleNext = () => {
    setProgress(100);
    setTimeout(() => {
      if (selectedOption === "agree") {
        setShowModal(true);
      } else {
        const routes = {
          "strongly-agree": "/fortune",
          "neutral": "/nature",
          "disagree": "/meditation",
          "strongly-disagree": "/exe",
        };
        navigate(routes[selectedOption]);
      }
    }, 500); // Delay to show progress animation
  };

  const handleModalConfirm = () => {
    navigate("/next-page");
    setShowModal(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #FFD25F 0%, #FF8B37 50%, #FF69B4 100%)",
        padding: "20px",
      }}
    >
      <StyledCard>
        <Box sx={{ width: "100%", mb: 2 }}>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 4,
              borderRadius: 2,
              backgroundColor: "rgba(255, 139, 55, 0.1)",
              "& .MuiLinearProgress-bar": {
                backgroundColor: "#FF8B37",
                transition: "transform 1s ease",
              },
            }}
          />
        </Box>

        <Typography
          variant="h6"
          sx={{
            color: "#4b5563",
            fontSize: "1.25rem",
            lineHeight: 1.6,
            mb: 4,
            textAlign: "center",
            fontWeight: 500,
          }}
        >
         I take mindful breaks and manage my energy effectively to stay productive and balanced.
        </Typography>

        <RadioGroup value={selectedOption} onChange={handleOptionChange} sx={{ mb: 4 }}>
          {["strongly-agree", "agree", "neutral", "disagree", "strongly-disagree"].map((option) => (
            <StyledFormControlLabel
              key={option}
              value={option}
              control={<StyledRadio />}
              label={
                <OptionBox selected={selectedOption === option}>
                  <Typography sx={{ color: "#4b5563", fontWeight: 500 }}>
                    {option.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </Typography>
                </OptionBox>
              }
            />
          ))}
        </RadioGroup>

        <Button
          variant="contained"
          disabled={!selectedOption}
          onClick={handleNext}
          fullWidth
          sx={{
            padding: "16px",
            borderRadius: "12px",
            fontSize: "1rem",
            fontWeight: 600,
            textTransform: "none",
            backgroundColor: "#FF8B37",
            "&:hover": {
              backgroundColor: "#FF7417",
              transform: "translateY(-2px)",
            },
            "&:disabled": {
              backgroundColor: "#FFD8BF",
            },
            transition: "all 0.3s ease",
          }}
          endIcon={<ArrowForwardIcon />}
        >
          Next
        </Button>

        <StyledModal
          open={showModal}
          onClose={() => setShowModal(false)}
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{ timeout: 500 }}
        >
          <Fade in={showModal}>
            <Box
              sx={{
                bgcolor: "white",
                p: 4,
                borderRadius: "24px",
                width: "90%",
                maxWidth: 400,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.2)",
                textAlign: "center",
                mx: 2,
              }}
            >
              <Typography variant="h6" sx={{ color: "#FF8B37", mb: 2, fontWeight: 600 }}>
                Confirm Navigation
              </Typography>
              <Typography variant="body1" sx={{ color: "#4b5563", mb: 4 }}>
                Are you sure you want to proceed to the next page?
              </Typography>
              <Button
                variant="contained"
                onClick={handleModalConfirm}
                sx={{
                  mr: 2,
                  backgroundColor: "#FF8B37",
                  "&:hover": { backgroundColor: "#FF7417" },
                }}
              >
                Yes, Proceed
              </Button>
              <Button
                variant="outlined"
                onClick={() => setShowModal(false)}
                sx={{
                  borderColor: "#FF8B37",
                  color: "#FF8B37",
                  "&:hover": {
                    borderColor: "#FF7417",
                    backgroundColor: "#fff5f0",
                  },
                }}
              >
                Cancel
              </Button>
            </Box>
          </Fade>
        </StyledModal>
      </StyledCard>
    </Box>
  );
};

export default Questw;