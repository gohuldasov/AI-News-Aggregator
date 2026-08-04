import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthProvider";

function Header() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header>
      <h2>AI News Reader</h2>

      <div>
        <span>{user?.username}</span>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;