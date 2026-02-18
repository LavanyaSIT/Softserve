import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Home from './Home';
import About from './About';
import FreeConsultation from './FreeConsultation';
import Form from './Form';
import AllData from './AllData';
import './index.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="consultation" element={<FreeConsultation />} />
        <Route path="form" element={<Form />} />
        <Route path="roles" element={<AllData />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
