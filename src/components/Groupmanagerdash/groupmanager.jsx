import React, { useState } from "react";
import {
  AppBar,
  Avatar,
  Container,
  IconButton,
  Toolbar,
  Typography,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Divider,
  Menu,
  MenuItem,
} from "@mui/material";
import { Settings, Notifications, Close } from "@mui/icons-material";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { keyframes } from "@mui/system";

ChartJS.register(ArcElement, Tooltip, Legend);

const gradientAnimation = keyframes`
  0% {
    background: linear-gradient(135deg, #FF69B4 0%, #8B5CF6 100%);
  }
  50% {
    background: linear-gradient(135deg, #8B5CF6 0%, #FF69B4 100%);
  }
  100% {
    background: linear-gradient(135deg, #FF69B4 0%, #8B5CF6 100%);
  }
`;

const Dash = () => {
const [selectedEmployee, setSelectedEmployee] = useState(null);
const [profileAnchorEl, setProfileAnchorEl] = useState(null);
const isProfileMenuOpen = Boolean(profileAnchorEl);

  const employees = [
    { id: 1, name: "John Doe", role: "Manager", emotion: "Happy", reason: "Workload", reportingTo: "Manager A", percentage: 20, avatar: "J", department: "Sales", joinDate: "2023-01-15" },
    { id: 2, name: "Jane Smith", role: "Developer", emotion: "Angry", reason: "Conflict", reportingTo: "Manager A", percentage: 15, avatar: "J", department: "IT", joinDate: "2023-02-20" },
    { id: 3, name: "Alice Johnson", role: "Designer", emotion: "Neutral", reason: "Stress", reportingTo: "Manager B", percentage: 25, avatar: "A", department: "Design", joinDate: "2023-03-10" },
    { id: 4, name: "Bob Brown", role: "Tester", emotion: "Excited", reason: "Achievement", reportingTo: "Manager A", percentage: 20, avatar: "B", department: "QA", joinDate: "2023-04-05" },
    { id: 5, name: "Charlie Davis", role: "Analyst", emotion: "Stressed", reason: "Deadline", reportingTo: "Manager C", percentage: 20, avatar: "C", department: "Analytics", joinDate: "2023-05-15" },
    { id: 6, name: "Eva Wilson", role: "Developer", emotion: "Happy", reason: "Recognition", reportingTo: "Manager B", percentage: 15, avatar: "E", department: "IT", joinDate: "2023-06-20" },
    { id: 7, name: "Frank Miller", role: "Designer", emotion: "Angry", reason: "Resources", reportingTo: "Manager B", percentage: 15, avatar: "F", department: "Design", joinDate: "2023-07-25" },
    { id: 8, name: "Grace Lee", role: "Manager", emotion: "Neutral", reason: "Regular", reportingTo: "Manager A", percentage: 20, avatar: "G", department: "Operations", joinDate: "2023-08-30" },
    { id: 9, name: "Henry Wang", role: "Developer", emotion: "Excited", reason: "Project Success", reportingTo: "Manager C", percentage: 25, avatar: "H", department: "IT", joinDate: "2023-09-10" },
    { id: 10, name: "Ivy Chen", role: "Analyst", emotion: "Stressed", reason: "Workload", reportingTo: "Manager C", percentage: 25, avatar: "I", department: "Analytics", joinDate: "2023-10-15" },
  ];

  const emotionColors = {
    Happy: { bg: '#4CAF50', light: '#E8F5E9' },
    Angry: { bg: '#F44336', light: '#FFEBEE' },
    Neutral: { bg: '#2196F3', light: '#E3F2FD' },
    Excited: { bg: '#FF9800', light: '#FFF3E0' },
    Stressed: { bg: '#9C27B0', light: '#F3E5F5' },
  };

  const emotionData = {
    labels: ['Happy', 'Angry', 'Neutral', 'Excited', 'Stressed'],
    datasets: [{
      data: [35, 30, 45, 45, 45],
      backgroundColor: Object.values(emotionColors).map(color => color.bg),
      borderWidth: 0,
    }]
  };

  const getEmotionStyle = (emotion) => ({
    backgroundColor: emotionColors[emotion]?.light || '#f5f5f5',
    color: emotionColors[emotion]?.bg || '#333333',
  });
  const handleProfileMenuOpen = (event) => {
    setProfileAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileAnchorEl(null);
  };

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      animation: `${gradientAnimation} 10s ease infinite`,
      backgroundSize: '200% 200%',
      position: 'relative',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none',
      }
    }}>
      {/* Premium Navbar */}
      <AppBar 
        position="static" 
        sx={{ 
          background: 'linear-gradient(to right, #4B0082, rgb(16, 1, 48))',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
        }}
      >
        <Toolbar>
          <Typography 
            variant="h6" 
            sx={{ 
              flexGrow: 1,
              background: 'linear-gradient(45deg, #fff, #e0e0e0)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}
          >
            Group Manager Dashboard
          </Typography>
          <IconButton 
            color="inherit"
            sx={{
              '&:hover': {
                background: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              }
            }}
          >
            <Notifications />
          </IconButton>
          <IconButton 
            color="inherit"
            sx={{
              '&:hover': {
                background: 'rgba(255,255,255,0.1)',
                transform: 'translateY(-2px)',
                transition: 'all 0.3s ease'
              }
            }}
          >
            <Settings />
          </IconButton>
          <IconButton 
             onClick={handleProfileMenuOpen}
          sx={{ ml: 1 }}>
            <Avatar sx={{ 
              bgcolor: 'rgba(255,255,255,0.9)', 
              color: '#4B0082',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
            }}>GM</Avatar>
          </IconButton>
          <Menu
            anchorEl={profileAnchorEl}
            open={isProfileMenuOpen}
            onClose={handleProfileMenuClose}
            sx={{
              "& .MuiPaper-root": {
                backgroundColor: "#333333",
                color: "white",
                textAlign: "center",
                justifyContent: "center",
                padding: "0px 0px",
                marginTop: "10px"
              },
              "& .MuiMenuItem-root": {
                fontWeight: "bold",
              },
            }}
          >
            <MenuItem onClick={handleProfileMenuClose} sx={{
              '&:hover': {
                bgcolor: '#FFDB58',
                color: '#000',
              },
            }} >Profile</MenuItem>
            <MenuItem onClick={handleProfileMenuClose}
              sx={{
                '&:hover': {
                  bgcolor: '#FFDB58',
                  color: '#000',
                },
              }}>Settings</MenuItem>
            <MenuItem onClick={handleLogout} sx={{
              '&:hover': {
                bgcolor: '#FFDB58',
                color: '#000',
              },
            }}>Logout</MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {/* Employee Cards Section */}
      <Box sx={{ py: 3 }}>
        <Container maxWidth="xl">
          <Typography 
            variant="h5" 
            sx={{ 
              mb: 2, 
              color: '#FFFFFF',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
            }}
          >
            Team Members
          </Typography>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 2,
              bgcolor: 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(20px)',
              borderRadius: '20px',
              overflowX: 'auto',
              border: '1px solid rgba(255,255,255,0.1)',
              '&::-webkit-scrollbar': {
                height: '8px',
              },
              '&::-webkit-scrollbar-track': {
                bgcolor: 'rgba(255,255,255,0.1)',
                borderRadius: '4px',
              },
              '&::-webkit-scrollbar-thumb': {
                bgcolor: 'rgba(255,255,255,0.3)',
                borderRadius: '4px',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.4)',
                }
              },
            }}
          >
            <Box sx={{ 
              display: 'flex', 
              gap: 2,
              pb: 1,
              minWidth: 'min-content'
            }}>
              {employees.map((employee) => (
                <Paper
                  key={employee.id}
                  elevation={0}
                  onClick={() => setSelectedEmployee(employee)}
                  sx={{
                    p: 3,
                    width: 180,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 1.5,
                    cursor: 'pointer',
                    transition: 'all 0.4s ease',
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                      background: 'rgba(255, 255, 255, 0.98)',
                    },
                  }}
                >
                  <Avatar
                    sx={{
                      width: 70,
                      height: 70,
                      bgcolor: '#4B0082',
                      fontSize: '1.8rem',
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                      border: '4px solid #fff'
                    }}
                  >
                    {employee.avatar}
                  </Avatar>
                  
                  <Box sx={{ width: '100%', textAlign: 'center' }}>
                    <Typography variant="h6" sx={{ 
                      fontWeight: 'bold',
                      color: '#4B0082',
                      fontSize: '1.1rem',
                    }}>
                      {employee.name}
                    </Typography>
                    <Divider sx={{ 
                      my: 1,
                      background: 'linear-gradient(to right, transparent, rgba(75, 0, 130, 0.2), transparent)',
                    }} />
                  </Box>

                  <Typography sx={{ 
                    color: '#666',
                    fontSize: '0.9rem',
                    fontWeight: 500
                  }}>
                    {employee.role}
                  </Typography>

                  <Typography sx={{ 
                    fontSize: '0.85rem',
                    color: '#FF69B4',
                    fontWeight: 600
                  }}>
                    {employee.department}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Paper>
        </Container>
      </Box>

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Container maxWidth="xl">
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Paper elevation={0} sx={{ 
                p: 3, 
                borderRadius: '20px', 
                bgcolor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
              }}>
                <Typography variant="h6" sx={{ 
                  mb: 3, 
                  color: '#4B0082', 
                  fontWeight: 'bold',
                  borderBottom: '2px solid rgba(75, 0, 130, 0.1)',
                  paddingBottom: '10px'
                }}>
                  Employee Details
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          color: '#4B0082',
                          fontSize: '0.95rem'
                        }}>S.No</TableCell>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          color: '#4B0082',
                          fontSize: '0.95rem'
                        }}>Employee</TableCell>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          color: '#4B0082',
                          fontSize: '0.95rem'
                        }}>Emotion</TableCell>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          color: '#4B0082',
                          fontSize: '0.95rem'
                        }}>Reason</TableCell>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          color: '#4B0082',
                          fontSize: '0.95rem'
                        }}>Reporting to</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {employees.slice(0, 5).map((employee, index) => (
                        <TableRow key={employee.id} 
                          sx={{ 
                            '&:hover': { 
                              bgcolor: 'rgba(75, 0, 130, 0.02)',
                              transition: 'background-color 0.3s ease'
                            } 
                          }}
                        >
                          <TableCell>{index + 1}</TableCell>
                          <TableCell sx={{ fontWeight: 500 }}>{employee.name}</TableCell>
                          <TableCell>
                            <Box sx={{
                              display: 'inline-block',
                              px: 2,
                              py: 0.5,
                              borderRadius: '12px',
                              ...getEmotionStyle(employee.emotion)
                            }}>
                              {employee.emotion}
                            </Box>
                          </TableCell>
                          <TableCell>{employee.reason}</TableCell>
                          <TableCell>{employee.reportingTo}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Grid>

            <Grid item xs={12} md={4}>
              <Paper elevation={0} sx={{p: 3, 
                borderRadius: '20px', 
                bgcolor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                boxShadow: '0 15px 35px rgba(0,0,0,0.1)'
              }}>
                <Typography variant="h6" sx={{ 
                  mb: 3, 
                  color: '#4B0082', 
                  fontWeight: 'bold',
                  borderBottom: '2px solid rgba(75, 0, 130, 0.1)',
                  paddingBottom: '10px'
                }}>
                  Emotion Distribution
                </Typography>
                <Box sx={{ height: 360 }}>
                  <Pie 
                    data={emotionData}
                    options={{
                      plugins: {
                        legend: {
                          position: 'bottom',
                          labels: {
                            padding: 20,
                            usePointStyle: true,
                            font: {
                              size: 12,
                              weight: 500
                            }
                          }
                        }
                      },
                      maintainAspectRatio: false,
                      cutout: '50%',
                      radius: '90%'
                    }}
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Employee Detail Dialog */}
      <Dialog 
        open={Boolean(selectedEmployee)} 
        onClose={() => setSelectedEmployee(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '20px',
            bgcolor: 'rgba(255, 255, 255, 0.98)',
            backdropFilter: 'blur(10px)',
          }
        }}
      >
        {selectedEmployee && (
          <>
            <DialogTitle sx={{ 
              display: 'flex', 
              justifyContent: 'space-between',
              alignItems: 'center',
              bgcolor: emotionColors[selectedEmployee.emotion]?.light 
            }}>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>Employee Details</Typography>
              <IconButton onClick={() => setSelectedEmployee(null)}>
                <Close />
              </IconButton>
            </DialogTitle>
            <DialogContent sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Avatar
                    sx={{
                      width: 80,
                      height: 80,
                      bgcolor: '#4B0082',
                      fontSize: '2rem'
                    }}
                  >
                    {selectedEmployee.avatar}
                  </Avatar>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#4B0082' }}>
                      {selectedEmployee.name}
                    </Typography>
                    <Typography color="text.secondary">{selectedEmployee.role}</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">Department</Typography>
                  <Typography variant="body1" sx={{ color: '#EC4899' }}>{selectedEmployee.department}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">Join Date</Typography>
                  <Typography variant="body1">{selectedEmployee.joinDate}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">Reporting To</Typography>
                  <Typography variant="body1">{selectedEmployee.reportingTo}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="subtitle2" color="text.secondary">Current Emotion</Typography>
                  <Box sx={{
                    display: 'inline-block',
                    px: 2,
                    py: 0.5,
                    borderRadius: 1,
                    mt: 0.5,
                    ...getEmotionStyle(selectedEmployee.emotion)
                  }}>
                    {selectedEmployee.emotion}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">Reason</Typography>
                  <Typography variant="body1">{selectedEmployee.reason}</Typography>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions>
              <Button 
                onClick={() => setSelectedEmployee(null)}
                sx={{
                  color: '#4B0082',
                  '&:hover': {
                    backgroundColor: 'rgba(75, 0, 130, 0.1)',
                  }
                }}
              >
                Close
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default Dash;