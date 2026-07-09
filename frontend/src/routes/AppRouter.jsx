import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PrivateLayout from '../layouts/PrivateLayout';
import Dashboard from '../pages/Dashboard/Dashboard';
// import Perfil from '../pages/Perfil/Perfil';
// import Configuracion from '../pages/Configuracion/Configuracion';
// import Favoritos from '../pages/Favoritos/Favoritos';
// import Historial from '../pages/Historial/Historial';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PrivateLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />    
          {/* Quedan definidas todas las rutas según se me solicita, a la espera de que se integren los archivos de las mismas por parte de mis compañeros  */}
          {/* <Route path="perfil" element={<Perfil />} />
          <Route path="configuracion" element={<Configuracion />} />
          <Route path="favoritos" element={<Favoritos />} />
          <Route path="historial" element={<Historial />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;