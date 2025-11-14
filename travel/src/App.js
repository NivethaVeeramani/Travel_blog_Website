import Topbar from "./Components/topbar/Topbar";
import Homepage from "./Pages/homepage/Homepage";
import Login from "./Pages/login/Login";
import Register from "./Pages/register/Register";
import Settings from "./Pages/settings/Settings";
import Single from "./Pages/single/Single";
import Aboutpage from "./Pages/aboutpage/Aboutpage";
import Contact from "./Pages/contact/Contact";
import Write from "./Pages/write/Write";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


function App() {
  const currentUser = true;
  return ( 
   <Router>
      <Topbar />
      <Routes>
  <Route path="/" element={<Homepage />} />
  <Route path="/posts" element={<Homepage />} />
  <Route path="/register" element={currentUser ? <Homepage /> : <Register />} />
  <Route path="/login" element={currentUser ? <Login /> : <Login />} />
  <Route path="/post/:id" element={<Single />} />
  <Route path="/write" element={currentUser ? <Write /> : <Login />} />
  <Route path="/aboutpage" element={currentUser ? <Aboutpage /> : <Login />} />
  <Route path="/contact" element={currentUser ? <Contact /> : <Login />} />
  <Route path="/settings" element={currentUser ? <Settings /> : <Login />} />
</Routes>

        
    </Router>
  );
}

export default App;


