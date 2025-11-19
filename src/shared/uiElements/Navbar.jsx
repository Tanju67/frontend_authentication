import { CgProfile } from "react-icons/cg";
import { CiLogin, CiLogout, CiSettings } from "react-icons/ci";
import { SiAegisauthenticator } from "react-icons/si";
import { NavLink } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const { authUser, logout } = useAuthStore();
  const navigate = useNavigate();
  return (
    <nav className="bg-base-100 border-base-300 border-b p-4 text-sm sm:text-lg">
      <div className="mx-auto flex max-w-[1450px] items-center justify-between">
        <NavLink to="/" className="flex items-center justify-center gap-2">
          <SiAegisauthenticator className="text-primary text-md sm:text-2xl" />
          <span className="text-md font-bold sm:text-xl">Simple Auth</span>
        </NavLink>
        <div className="flex items-center justify-center gap-2 sm:gap-4">
          {authUser && (
            <>
              <NavLink
                to="/settings"
                className="bg-primary/10 flex items-center justify-center gap-1 rounded-md px-2 py-1 transition-all duration-300 hover:opacity-80 sm:gap-2"
              >
                <CiSettings />
                <span>Settings</span>
              </NavLink>
              <NavLink
                to="/profile"
                className="bg-primary/10 flex items-center justify-center gap-1 rounded-md px-2 py-1 transition-all duration-300 hover:opacity-80 sm:gap-2"
              >
                <CgProfile />
                <span>Profile</span>
              </NavLink>
            </>
          )}
          {!authUser && (
            <NavLink
              to="/login"
              className="flex items-center justify-center gap-1 sm:gap-2"
            >
              <CiLogin />
              <span>Login</span>
            </NavLink>
          )}
          {authUser && (
            <div
              onClick={() => logout(navigate)}
              className="flex items-center justify-center gap-1 sm:gap-2"
            >
              <CiLogout />
              <span>Logout</span>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
