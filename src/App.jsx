import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Header from "./Header";
import Services from "./Services";
import Appointment from "./Appointment";
import Home from "./Home";
import Footer from "./Footer";
function App()
{
  return(
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/appointment" element={<Appointment />} />
      </Routes>
      <Footer />
    </Router>
  );
}
export default App;