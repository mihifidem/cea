import { useState } from 'react'; 
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar/Navbar';
import Sidebar from '../components/common/Sidebar/Sidebar';

const PrivateLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="d-flex flex-column vh-100">
      
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="d-flex flex-grow-1 overflow-hidden">
        
        <Sidebar isOpen={sidebarOpen} />

        
        <main 
          className="flex-grow-1 p-4 overflow-auto bg-light"
          style={{
            marginLeft: sidebarOpen ? '250px' : '0',
            transition: 'margin-left 0.3s ease'
          }}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PrivateLayout;