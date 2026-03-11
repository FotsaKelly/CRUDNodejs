import logo from './logo.svg';
import './App.css';
import { BrowserRouter,Routes, Route } from "react-router-dom";
import { Provider } from "./components/ui/provider"
import Home from './Views/Home';
import Add from './components/core/pages/Add';
import Update from './components/core/pages/Update';
import Show from './components/core/pages/Show';
function App() {
  return (
   <Provider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/add" element={<Add/>} />
          <Route path="/update/:id" element={<Update/>} />
          <Route path="/show/:id" element={<Show/>} />
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
