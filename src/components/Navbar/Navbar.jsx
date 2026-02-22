import React from "react";
import { navbarMenu } from "../../mockdata/data";
import logo from "../../assets/Logo.png";
import { CiMenuBurger } from "react-icons/ci";
import ResponsiveMenu from "./ResponsiveMenu"; 

const Navbar = () => {
  const [open, setOpen] = React.useState(false);

  return (
    <>
      <nav className="w-full shadow-md">
        <div
          className="container mx-auto flex items-center justify-between px-4 py-3"
          style={{ position: "relative" }}
        >
          
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Logo"
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />
            <p style={{ color: "#ff66b2", fontWeight: "bold", fontSize: "1.1rem" }}>
              Ai_agent
            </p>
          </div>

          
          <ul
            className="hidden md:flex items-center gap-6 text-gray-600"
            style={{
              listStyle: "none",
              margin: 0,
              padding: 0,
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          >
            {navbarMenu.map((item) => (
              <li key={item.id}>
                <a
                  href={item.link}
                  style={{ textDecoration: "none" }}
                  className="hover:text-pink-500"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>

          
          <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
            <CiMenuBurger className="text-4xl text-gray-700" />
          </div>
        </div>
      </nav>
      <ResponsiveMenu open={open} setOpen={setOpen} />
    </>
  );
};

export default Navbar;