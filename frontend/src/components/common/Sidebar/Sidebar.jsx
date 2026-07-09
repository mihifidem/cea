import { NavLink } from 'react-router-dom';
import { FaHome, FaUser, FaHeart, FaHistory, FaCog } from 'react-icons/fa';

const Sidebar = ({ isOpen }) => {
  const menuItems = [
    { path: '/', icon: <FaHome />, label: 'Dashboard' },
    { path: '/perfil', icon: <FaUser />, label: 'Mi Perfil' },
    { path: '/favoritos', icon: <FaHeart />, label: 'Favoritos' },
    { path: '/historial', icon: <FaHistory />, label: 'Historial' },
    { path: '/configuracion', icon: <FaCog />, label: 'Configuración' },
  ];

  return (
    <aside
      className="bg-dark text-white vh-100 position-fixed start-0 top-0"
      style={{
        width: isOpen ? '250px' : '0',
        overflow: 'hidden',
        transition: 'width 0.3s ease',
        marginTop: '56px',
        zIndex: 1000,
      }}
    >
      <nav className="nav flex-column p-3">
        <h6 className="text-muted text-uppercase mb-3">Menú Principal</h6>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-link text-white d-flex align-items-center gap-3 rounded mb-1 ${
                isActive ? 'bg-primary' : 'hover-bg-secondary'
              }`
            }
            style={{
              padding: '10px 15px',
              transition: 'background-color 0.2s ease',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}

        <hr className="border-secondary" />

        <div className="mt-auto">
          <div className="bg-warning bg-opacity-10 p-2 rounded">
            <small className="text-warning d-flex align-items-center">
              <span className="me-1">⭐</span> Premium Activo
            </small>
          </div>
          <small className="text-muted d-block mt-2 text-center">
            v1.0.0 - Sprint 1
          </small>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;