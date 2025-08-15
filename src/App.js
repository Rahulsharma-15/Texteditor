import logo from "./logo.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Textform from "./components/Textform";
import About from "./components/About";
import React, { useState } from "react";
//for react router
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

function App() {
  const [mode, setMode] = useState("light"); //dark mode enable or not

  const removeBodyClasses =()=>{
    document.body.classList.remove('bg-light');
    document.body.classList.remove('bg-dark');
    document.body.classList.remove('bg-warning');
    document.body.classList.remove('bg-success');
    document.body.classList.remove('bg-danger');
   
  }
  const toggleMode = (cls) => {
    removeBodyClasses();
document.body.classList.add('bg-'+cls) //it is use to add multicolour in bodys background

    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
    }
  };
  return (
    <>
      {/* we can access title and about using props e.g. = {props.title} in Navbar component  // here togglemode is a function*/}
      <Router>
          {/* react router , we will pack these all itema in Router to use react routes */}
        <Navbar
          title="Texo"
          about="About Us"
          mode={mode}
          toggleMode={toggleMode}
        />
        <div className="container my-4">
        
          <Routes>
            <Route path="/about" element={<About  mode={mode}  />}></Route>
            <Route
              path="/"
              element={<Textform heading="Texo-Word Counter" mode={mode} />}
            ></Route>
          </Routes>
        </div>
      </Router>
    </>
  );
}

export default App;
