import "./App.css";
import { Routes, Route } from "react-router-dom";
import Layout from "./Layout.jsx";
import Home from "./components/Home/Home.jsx";
import About from "./components/About/About.jsx";
import Contact from "./components/Contact/Contact.jsx";
import NotFound from "./NotFound.jsx";
import User from "./components/User/User.jsx";
import Github, { githubLoader } from "./components/Github/Github.jsx";

function App() {


  return (
    
    <Routes>

      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="user/:userid" element={<User />} />
        <Route loader= {githubLoader} path="github" element={<Github />} />
      </Route>
    </Routes>
  );
}

export default App;
