
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, LogIn, LayoutDashboard, Menu, X } from 'lucide-react';
import { useState } from 'react';

import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navigate = useNavigate();
    const {currentUser  , logout} = useAuth()
    console.log(currentUser);
    

  async function handleLogout(){
    try {
      await logout()
      navigate('/login')
      
    } catch (err) {
       console.error("Logout failed:", err);

      
    }
  }

  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/login', label: 'Login', icon: LogIn },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <nav className="navbar bg-base-100 shadow-lg px-4 lg:px-8">
      <div className="flex-1">
        <NavLink to='/' className="btn btn-ghost normal-case text-xl lg:text-2xl font-bold">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-content font-bold">E</span>
          </div>
          <span className="ml-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hidden sm:block md:block">
            Expense-Tracker
          </span>
        </NavLink>
      </div>

      {/* Desktop Menu */}
      <div className="flex-none hidden lg:block">
        <ul className="menu menu-horizontal px-1 gap-2">
          {navLinks.filter(({label}) => currentUser ? label !== "Login" : label !== "Dashboard").map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-2 transition-all duration-200 ${
                    isActive
                      ? 'bg-primary text-primary-content font-semibold shadow-md'
                      : 'hover:bg-base-200'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </NavLink>
             
            </li>
          ))}
          {currentUser && <li>
             <button onClick={handleLogout} className='btn btn-sm btn-error'>Logout</button>
          </li>}
        </ul>
      </div>

      {/* Mobile Menu Button */}
      <div className="flex-none lg:hidden">
        <button
          className="btn btn-square btn-ghost"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 right-4  lg:hidden z-50">
          <ul className="menu bg-base-100 rounded-box shadow-2xl p-2 gap-2">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 transition-all duration-200 ${
                      isActive
                        ? 'bg-primary text-primary-content font-semibold'
                        : 'hover:bg-base-200'
                    }`
                  }
                >
                  <Icon className="w-5 h-5" />
                  <span>{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;