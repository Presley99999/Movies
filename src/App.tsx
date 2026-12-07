import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import logo from "./assets/logo.png";
import "./App.css";

function App() {
  return (
    <div>
      <header>
        <h6>Movie Reviews</h6> <img src={logo} alt="Logo" className="logo" />
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>


      <footer>
        <p>Easter egg</p>
      </footer>
    </div>
  );
}

      

export default App
