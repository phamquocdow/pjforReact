import { Routes, Route, Link } from 'react-router-dom';
import Portfolio from './components/Portfolio';
import SearchCountry from './minipj/SearchCountry';
import Calculator from './minipj/Calculator';


export default function AppLayout() {
    return (
    <div className="app-layout">
      <nav className="sidebar">
        <div className="sidebar-header">Menu</div>
        <ul className="sidebar-menu">
          <li>
            <Link to="/">Portfolio</Link>
          </li>
          <li>
            <Link to="/SearchCountry">Search Country</Link>
          </li>
          <li>
            <Link to="/Calculator">Calculator</Link>
          </li>
        </ul>   
      </nav>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Portfolio />} />
          <Route path="/SearchCountry" element={<SearchCountry />} />
          <Route path="/Calculator" element={<Calculator />} />
        </Routes>
      </div>
    </div>
    );
}