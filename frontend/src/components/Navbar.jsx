import { Link, NavLink } from "react-router-dom";
import { Plus } from "lucide-react";
export default function Navbar() {
  return (
    <header>
      <nav>
        <Link className="brand" to="/">
          <img width="38" src="/campus.svg" alt="" />
          CampusCare
        </Link>
        <div className="tabs">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/complaints">All complaints</NavLink>
        </div>
        <NavLink className="btn" to="/submit">
          <Plus />
          Submit complaint
        </NavLink>
      </nav>
    </header>
  );
}
