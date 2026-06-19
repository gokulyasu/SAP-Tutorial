import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Abap from './pages/Abap';
import Cds from './pages/Cds';
import Rap from './pages/Rap';
import Odata from './pages/Odata';
import Fiori from './pages/Fiori';
import Ui5 from './pages/Ui5';

export const moduleConfig = [
  { id: 'abap',  path: '/abap',  label: 'ABAP',  color: '#F0A500', chapters: 10 },
  { id: 'cds',   path: '/cds',   label: 'CDS',   color: '#1ABC9C', chapters: 10 },
  { id: 'rap',   path: '/rap',   label: 'RAP',   color: '#00C8FF', chapters: 12 },
  { id: 'odata', path: '/odata', label: 'OData', color: '#2ECC71', chapters: 10 },
  { id: 'fiori', path: '/fiori', label: 'Fiori', color: '#9B59B6', chapters: 10 },
  { id: 'ui5',   path: '/ui5',   label: 'UI5',   color: '#0070F2', chapters: 12 },
];

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="abap" element={<Abap />} />
          <Route path="cds" element={<Cds />} />
          <Route path="rap" element={<Rap />} />
          <Route path="odata" element={<Odata />} />
          <Route path="fiori" element={<Fiori />} />
          <Route path="ui5" element={<Ui5 />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
