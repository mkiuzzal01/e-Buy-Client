import { Link, NavLink } from "react-router-dom";
import useAuth from "../../Hooks/useAuth";
import { Tooltip } from "react-tooltip";
import Swal from "sweetalert2";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const defaultImage =
    "https://i.ibb.co/x19M7TG/blank-profile-picture-973460-1280.png";

  const navLink = (
    <>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/Shop">Shop</NavLink>
      </li>
      <li>
        <NavLink to="/cart">Cart</NavLink>
      </li>
    </>
  );

  const handleLogout = async () => {
    await logOut();
    Swal.fire({
      position: "center",
      icon: "warning",
      title: "Logout Successful",
      showConfirmButton: false,
      timer: 1500,
    });
  };

  return null;
};

export default Navbar;
