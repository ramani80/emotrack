// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import FrontLogin from './components/Pages/welcome';
// // import ManagerLogin from './components/ManagerLogin/ManagerLogin'
// // import GroupManagerLogin from './components/GroupManagerLogin/GroupManagerLogin';
// import EmployeeLogin from './components/EmployeeLogin/EmployeeLogin';
// import Ques from './components/Qestions/ques';
// import Fortune from './components/Fortune/fortune';
// import Questw from './components/twoqs/Questw';
// import FortuneCookie from './components/Fortune/fortune';
// import Neutral from './components/neutralnext/neutral';
// // import SelectRole from './components/Auth/SelectRole';
// import PrimaryLogin from './components/Auth/PrimaryLogin';
// import Articles from './components/Articles/Article';
// import Meditation from './components/meditation/meditation';
// import Nature from './components/naturepage/nature';
// import Exe from './components/exercisevideo/exe';
// import Next from './components/nextpage/next';
// import Percent from './components/percent/percent';
// import Stat from './components/statpage/stat';
// // import Welcome from './components/Pages/welcome'; // Import Welcome page
// import Welcome from './components/welcomepage/welcome'; // Import Welcome page
// import Secondary from './components/Auth/Secondary';
// import Signup from './components/Auth/Signup'; 
// import GmSignup from './components/Auth/GmSignup'; 
// import ManagerDash from './components/managerdash/managerdash';
// import GroupManagerDash from './components/Groupmanagerdash/Groupmanager';

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         {/* Welcome page as default */}
//         <Route path="/" element={<Welcome />} /> 

//         {/* Stat page */}
//         <Route path="/stat" element={<Stat />} />
//         {/* <Route path="/selectrole" element={<SelectRole />} /> */}
//         <Route path="/primarylogin" element={<PrimaryLogin/>} />
//         <Route path="/secondary" element={<Secondary/>} />
//         {/* Other routes */}
//         <Route path="/front" element={<FrontLogin />} />
//         {/* <Route path="/manager-login" element={<ManagerLogin />} /> */}
//         {/* <Route path="/group-manager-login" element={<GroupManagerLogin />} /> */}
//         <Route path="/employee-login" element={<EmployeeLogin />} />
//         <Route path="/employee-dashboard" element={<Ques />} />
//         <Route path="/fortune" element={<Fortune />} />
//         <Route path="/svg" element={<FortuneCookie />} />
//         <Route path="/neutral" element={<Neutral />} />
//         <Route path="/article" element={<Articles />} />
//         <Route path="/Questw" element={<Questw />} />
//         <Route path="/meditation" element={<Meditation />} />
//         <Route path="/nature" element={<Nature />} />
//         <Route path="/exe" element={<Exe />} />
//         <Route path="/nextpage" element={<Next />} />
//         <Route path="/percent" element={<Percent />} />
//         <Route path="/qestions" element={<Ques />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/Gmsignup" element={<GmSignup />} />
//         <Route path="/managerdash" element={<ManagerDash />} />
//         <Route path="/groupmanager" element={<GroupManagerDash />}

//       </Routes>
//     </Router>
//   );
// };

// export default App;
import React from 'react';
import Loadable from "./common/Loadable";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer, Zoom } from "react-toastify";

// Lazy load components
const FrontLogin = Loadable(React.lazy(() => import('./components/Pages/welcome')));
const EmployeeLogin = Loadable(React.lazy(() => import('./components/EmployeeLogin/EmployeeLogin')));
const Ques = Loadable(React.lazy(() => import('./components/Qestions/ques')));
const Fortune = Loadable(React.lazy(() => import('./components/Fortune/fortune')));
const Questw = Loadable(React.lazy(() => import('./components/twoqs/Questw')));
const FortuneCookie = Loadable(React.lazy(() => import('./components/Fortune/fortune')));
const Neutral = Loadable(React.lazy(() => import('./components/neutralnext/neutral')));
const PrimaryLogin = Loadable(React.lazy(() => import('./components/Auth/PrimaryLogin')));
const Articles = Loadable(React.lazy(() => import('./components/Articles/Article')));
const Meditation = Loadable(React.lazy(() => import('./components/meditation/meditation')));
const Nature = Loadable(React.lazy(() => import('./components/naturepage/nature')));
const Exe = Loadable(React.lazy(() => import('./components/exercisevideo/exe')));
const Next = Loadable(React.lazy(() => import('./components/nextpage/next')));
const Percent = Loadable(React.lazy(() => import('./components/percent/percent')));
const Stat = Loadable(React.lazy(() => import('./components/statpage/stat')));
const Welcome = Loadable(React.lazy(() => import('./components/welcomepage/welcome')));
const Secondary = Loadable(React.lazy(() => import('./components/Auth/Secondary')));
const Signup = Loadable(React.lazy(() => import('./components/Auth/Signup')));
const GmSignup = Loadable(React.lazy(() => import('./components/Auth/GmSignup')));
const ManagerDash = Loadable(React.lazy(() => import('./components/managerdash/managerdash')));
const GroupManagerDash = Loadable(React.lazy(() => import('./components/Groupmanagerdash/groupmanager')));

const App = () => {
  return (
    <Router>
      <ToastContainer position="top-right" theme="dark" transition={Zoom} />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Welcome />} />
        <Route path="/front" element={<FrontLogin />} />
        <Route path="/primarylogin" element={<PrimaryLogin />} />
        <Route path="/secondary" element={<Secondary />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Gmsignup" element={<GmSignup />} />
        <Route path="/employee-login" element={<EmployeeLogin />} />

        {/* Other Protected Pages */}
        <Route path="/stat" element={<Stat />} />
        <Route path="/fortune" element={<Fortune />} />
        <Route path="/svg" element={<FortuneCookie />} />
        <Route path="/neutral" element={<Neutral />} />
        <Route path="/article" element={<Articles />} />
        <Route path="/Questw" element={<Questw />} />
        <Route path="/meditation" element={<Meditation />} />
        <Route path="/nature" element={<Nature />} />
        <Route path="/exe" element={<Exe />} />
        <Route path="/nextpage" element={<Next />} />
        <Route path="/percent" element={<Percent />} />
        <Route path="/qestions" element={<Ques />} />
        <Route path="/managerdash" element={<ManagerDash />} />
        <Route path="/groupmanagerdash" element={<GroupManagerDash />} />
      </Routes>
    </Router>
  );
};

export default App;