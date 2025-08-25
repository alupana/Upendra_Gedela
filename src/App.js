import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './Header';
import Home from './Home';
import Checkout from './Checkout';
import Login from './Login';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/Login" exact element={<Login />}></Route>
          <Route path="/" exact element={<><Header /> <Home /></>}></Route>
          <Route path='/Checkout' exact element={<><Header /><Checkout /></>}></Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
