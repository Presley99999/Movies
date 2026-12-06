import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import "./App.css";

function App() {
  return (
    <div>
      <header>
        <h1>Movie Reviews</h1>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      </main>


      <footer>
        <p>Movie Reviews © 2026</p>
      </footer>
    </div>
  );
}

      

export default App
