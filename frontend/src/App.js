import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/contact";
import { ProfessorLogin } from "./pages/Login";
import { StudentLogin } from "./pages/StudentLogin";
import StudentDashboard from "./pages/student-dashboard";
import First from "./pages/First";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<First />} />
        <Route path="/login" element={<ProfessorLogin />} />
        <Route path="/profdashboard" element={<Home />} />
        <Route path="/studentlogin" element={<StudentLogin />} />
        <Route path="/studentdashboard" element={<StudentDashboard />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
}

export default App;
