import Create from "./Components/Create";
import Readall from "./Components/Readall";
import Update from "./Components/Update";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route exact path="/create" element={<Create />} />
          <Route exact path="/readall" element={<Readall />} />
          <Route exact path="/update" element={<Update />} />
        </Routes>
      </BrowserRouter>
       
    </div>
  );
}

export default App;