import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import 'bootstrap'
import MainPage from './pages/main';
import Login from './pages/login';
import Signup from './pages/signup';


// bootstrap
function App() {
  return (
    <div className="App">
      
      <Router>
        <Routes>
          <Route path="/" element={<MainPage />} />
            <Route path="/login" element={<Login />} />
            <Route path='/signup' element={<Signup />}/>
        </Routes>
    </Router>
    </div>
  );
}

export default App;
