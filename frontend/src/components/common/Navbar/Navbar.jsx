import { Link } from 'react-router-dom';

const Navbar = ({ toggleSidebar }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div className="container-fluid">
        <button
          className="btn btn-outline-light me-2"
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <i className="bi bi-list"></i> ☰
        </button>

        <Link to="/dashboard" className="navbar-brand">
          <span className="fw-bold">Cuidar el Alma</span>
          <span className="ms-2 badge bg-light text-primary">EVO</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link to="/perfil" className="nav-link">
                <i className="bi bi-person-circle"></i> Mi Perfil
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/configuracion" className="nav-link">
                <i className="bi bi-gear"></i> Configuración
              </Link>
            </li>
            <li className="nav-item">
              <button 
                className="btn btn-outline-light btn-sm"
                onClick={() => alert('Cerrar sesión (simulado)')}
              >
                <i className="bi bi-box-arrow-right"></i> Salir
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;