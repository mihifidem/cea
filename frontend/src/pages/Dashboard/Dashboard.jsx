import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getUserData } from '../../services/userService';
import Avatar from '../../components/profile/Avatar/Avatar';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUserData()
      .then(data => {
        setUser(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error cargando usuario:', error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center mt-5">Cargando tu panel personal...</div>;
  }

  return (
    <div className="container-fluid py-4">
      {/* Heading del usuario */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex align-items-center bg-white p-4 rounded shadow-sm">
            <Avatar src={user.avatar} size="lg" />
            <div className="ms-3">
              <h2 className="mb-0">{user.name}</h2>
              <p className="text-muted mb-0">{user.email}</p>
              <span className={`badge ${user.premium ? 'bg-warning' : 'bg-secondary'} mt-1`}>
                {user.premium ? '⭐ Premium' : 'Free'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Algunas estadísticas en vista rápida */}
      <div className="row mb-4 g-3">
        <div className="col-md-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">❤️ Favoritos</h5>
              <p className="display-4">{user.stats.favoritos}</p>
              <Link to="/favoritos" className="btn btn-outline-primary btn-sm">
                Ver todos
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📖 Historial</h5>
              <p className="display-4">{user.stats.historial}</p>
              <Link to="/historial" className="btn btn-outline-primary btn-sm">
                Ver historial
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card text-center h-100 shadow-sm">
            <div className="card-body">
              <h5 className="card-title">📅 Domingos</h5>
              <p className="display-4">{user.stats.domingosVistos}</p>
              <Link to="/historial" className="btn btn-outline-primary btn-sm">
                Ver domingos
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* bloque de accesos directos */}
      <div className="row mb-4 g-3">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">⚡ Acceso rápido</h5>
              <div className="d-flex flex-wrap gap-2">
                <Link to="/perfil" className="btn btn-outline-secondary">
                  👤 Mi perfil
                </Link>
                <Link to="/configuracion" className="btn btn-outline-secondary">
                  ⚙️ Configuración
                </Link>
                <Link to="/favoritos" className="btn btn-outline-secondary">
                  ❤️ Favoritos
                </Link>
                <Link to="/historial" className="btn btn-outline-secondary">
                  📖 Historial
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Últimos favoritos (proveninetes del grupo flux y hexa) */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">🔄 Últimos favoritos</h5>
              <ul className="list-group list-group-flush">
                {user.recentFavorites.map(item => (
                  <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <span>
                      {item.type === 'recurso' ? '📘' : '⛪'} {item.title}
                    </span>
                    <small className="text-muted">{item.date}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;