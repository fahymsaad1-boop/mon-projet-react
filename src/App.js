import { Routes, Route } from 'react-router-dom';
import NavBar from './tp5/NavBar';
import Home from './tp5/Home';
import About from './tp5/About';
import Articles from './tp5/Articles';
import Detatil from './tp5/Detatil';
import NotFound from './tp5/NotFound';

function App() {
  return (
    <div className="App">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Articles" element={<Articles />} />
       <Route path="/articles/:id" element={<Detatil />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;