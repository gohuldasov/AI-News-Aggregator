import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <aside>
      <nav>
        <ul>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <NavLink to="/bookmarks">
              Bookmarks
            </NavLink>
          </li>

          <li>
            <NavLink to="/categories">
              Categories
            </NavLink>
          </li>

          <li>
            <NavLink to="/profile">
              Profile
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings">
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;