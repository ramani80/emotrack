const development = {
    apiBaseUrl: "http://localhost:5000/api/",
  };
  
  const staging = {
    apiBaseUrl: "https://staging-api.example.com/",
  };
  
  const production = {
    apiBaseUrl: "https://api.example.com/",
  };
  
  const config =
    process.env.REACT_APP_ENV === "staging"
      ? staging
      : process.env.REACT_APP_ENV === "production"
      ? production
      : development;
  
  export default config;
  