import { BrowserRouter, Routes, Route } from "react-router-dom";
import Album from "./assets/pages/album";
import PlayerDetail from "./assets/pages/playerDetail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Album />} />
        <Route path="/player/:id" element={<PlayerDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
