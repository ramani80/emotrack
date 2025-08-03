// // 
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { PlayCircle, Star, ArrowRight } from 'lucide-react';
// import "./exe.css";


// function Exe() {
//   const [isVideoPlaying, setIsVideoPlaying] = useState(false);
//   const navigate = useNavigate();

//   const youtubeLink = "https://www.youtube.com/embed/azv8eJgoGLk?autoplay=1&mute=1";

//   const handleFinishClick = () => {
//     navigate("/nextpage");
//   };

//   const handleExploreClick = () => {
//     // Future: Could open a modal or navigate to explore page
//     console.log("Explore clicked");
//   };

//   const handleVideoInteraction = () => {
//     setIsVideoPlaying(true);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
//       <div className="w-full max-w-md">
//         <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl transform transition-all hover:scale-[1.02]">
//           {/* Animated Header */}
//           <div className="text-center mb-8 space-y-4">
//             <h2 className="text-5xl font-bold text-white tracking-tight animate-pulse">
//               EXERCISE
//               <br />
//               JOURNEY
//             </h2>
//             <div className="h-1 w-24 bg-white/50 rounded-full mx-auto"></div>
//           </div>

//           {/* Video Section with Interactive Overlay */}
//           <div className="relative group mb-8">
//             <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/30 to-pink-500/30 rounded-2xl -z-10 group-hover:opacity-80 transition-opacity"></div>
            
//             <div className="video-card bg-white/20 rounded-2xl p-4">
//               <div className="video-header mb-4">
//                 <h3 className="text-2xl font-semibold text-white text-center">
//                   ENERGIZE & FLOW
//                 </h3>
//               </div>
              
//               <div className="video-wrapper relative rounded-xl overflow-hidden shadow-lg">
//                 {!isVideoPlaying ? (
//                   <div 
//                     className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer"
//                     onClick={handleVideoInteraction}
//                   >
//                     <PlayCircle 
//                       size={80} 
//                       className="text-white/80 hover:text-white transition-all hover:scale-110" 
//                     />
//                   </div>
//                 ) : null}
                
//                 <iframe
//                   src={isVideoPlaying ? youtubeLink : ''}
//                   title="Exercise Video"
//                   className="w-full h-[250px]"
//                   frameBorder="0"
//                   allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//                   allowFullScreen
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Action Buttons with Hover Effects */}
//           <div className="space-y-4">
//             <button 
//               onClick={handleExploreClick}
//               className="w-full bg-white/20 text-white py-4 rounded-2xl 
//                          flex items-center justify-center gap-3
//                          hover:bg-white/30 hover:shadow-lg
//                          transition-all transform hover:-translate-y-1
//                          group"
//             >
//               Explore More Content
//               <ArrowRight 
//                 className="group-hover:translate-x-2 transition-transform" 
//                 size={24} 
//               />
//             </button>
            
//             <button 
//               onClick={handleFinishClick}
//               className="w-full bg-white text-indigo-600 py-4 rounded-2xl 
//                          flex items-center justify-center gap-3
//                          hover:bg-white/90 hover:shadow-xl
//                          transition-all transform hover:-translate-y-1
//                          group"
//             >
//               Finish Workout
//               <Star 
//                 className="group-hover:scale-110 group-hover:rotate-12 transition-transform text-yellow-500" 
//                 size={24} 
//                 fill="currentColor"
//               />
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Exe;                                

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardHeader,
  CardContent,
  Button,
  Typography,
  Container,
  IconButton,
  useTheme
} from '@mui/material';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import StarIcon from '@mui/icons-material/Star';

const Exe = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();

  const youtubeLink = "https://www.youtube.com/embed/azv8eJgoGLk?autoplay=1&mute=1";

  const handleFinishClick = () => {
    navigate("/nextpage");
  };

  const handleExploreClick = () => {
    console.log("Explore clicked");
  };

  const handleVideoInteraction = () => {
    setIsVideoPlaying(true);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        position: 'relative',
        overflow: 'hidden',
        background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
        display: 'flex',
        alignItems: 'center'
      }}
    >
      <Container maxWidth="md">
        <Card
          elevation={8}
          sx={{
            borderRadius: 4,
            overflow: 'hidden',
            position: 'relative',
            mx: 'auto',
            maxWidth: 'lg'
          }}
        >
          <CardHeader
            sx={{
              backgroundColor: 'primary.main',
              color: 'white',
              textAlign: 'center',
              py: 4
            }}
            title={
              <Box>
                <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
                  EXERCISE
                </Typography>
                <Box
                  sx={{
                    width: '25%',
                    mx: 'auto',
                    borderTop: 3,
                    borderColor: 'white',
                    opacity: 0.75,
                    mt: 2
                  }}
                />
              </Box>
            }
          />

          <CardContent sx={{ p: 4, bgcolor: 'grey.50' }}>
            {/* Video Section */}
            <Box
              sx={{
                position: 'relative',
                mb: 4,
                borderRadius: 2,
                overflow: 'hidden',
                boxShadow: 1
              }}
            >
              {!isVideoPlaying && (
                <Box
                  onClick={handleVideoInteraction}
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    bgcolor: 'rgba(0, 0, 0, 0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 1
                  }}
                >
                  <IconButton
                    sx={{
                      color: 'white',
                      '&:hover': { transform: 'scale(1.1)' },
                      transition: 'transform 0.2s'
                    }}
                  >
                    <PlayCircleIcon sx={{ fontSize: 80 }} />
                  </IconButton>
                </Box>
              )}
              
              <Box
                component="iframe"
                src={isVideoPlaying ? youtubeLink : ''}
                sx={{
                  width: '100%',
                  height: 350,
                  border: 0,
                  display: 'block'
                }}
                title="Exercise Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </Box>

            {/* Action Buttons */}
            <Box sx={{ display: 'grid', gap: 2 }}>
              <Button
                variant="outlined"
                size="large"
                onClick={handleExploreClick}
                endIcon={<ArrowForwardIcon />}
                sx={{
                  justifyContent: 'space-between',
                  px: 3,
                  py: 1.5
                }}
              >
                Explore More Content
              </Button>

              <Button
                variant="contained"
                size="large"
                onClick={handleFinishClick}
                endIcon={<StarIcon sx={{ color: 'warning.main' }} />}
                sx={{
                  justifyContent: 'space-between',
                  px: 3,
                  py: 1.5
                }}
              >
                Finish Workout
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>

      {/* Background Gradient Overlay */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)',
          opacity: 0.75,
          zIndex: -1
        }}
      />
    </Box>
  );
};

export default Exe;