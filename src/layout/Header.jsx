import React from 'react'
import { AiOutlineInfoCircle } from 'react-icons/ai'
import {
  IoHomeOutline,
  IoMenu,
  IoCallOutline,
  IoBriefcaseOutline,
  IoInformationCircleOutline,
} from 'react-icons/io5'
import { Link } from 'react-router-dom'

const Header = () => {
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <nav className="sticky top-0 z-50 shadow-md bg-white">
      <div className="w-full md:w-4/5 mx-auto flex justify-between items-center h-16 px-4">

        {/* Logo */}
        <div className="w-14 h-14">
          <img
            className="w-full h-full object-contain"
            src="../src/assets/images/Etec Center.png"
            alt="Logo"
          />
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <IoMenu
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl cursor-pointer"
          />
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="absolute top-16 right-0 w-4/5 bg-gray-100 shadow-xl z-50">
            <ul className="flex flex-col gap-5 p-5 text-lg font-medium">
              <li>
                <Link to="/" onClick={() => setMenuOpen(false)}>
                  <IoHomeOutline className="inline mr-2" />
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" onClick={() => setMenuOpen(false)}>
                  <AiOutlineInfoCircle className="inline mr-2" />
                  About
                </Link>
              </li>

              <li>
                <Link to="/services" onClick={() => setMenuOpen(false)}>
                  <IoBriefcaseOutline className="inline mr-2" />
                  Services
                </Link>
              </li>

              <li>
                <Link to="/contact" onClick={() => setMenuOpen(false)}>
                  <IoCallOutline className="inline mr-2" />
                  Contact
                </Link>
              </li>

              <li>
                <Link to="/info" onClick={() => setMenuOpen(false)}>
                  <IoInformationCircleOutline className="inline mr-2" />
                  Info
                </Link>
              </li>
            </ul>
          </div>
        )}

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="flex items-center gap-2 text-lg font-medium">
            <IoHomeOutline />
            Home
          </Link>

          <Link to="/about" className="flex items-center gap-2 text-lg font-medium">
            <AiOutlineInfoCircle />
            About
          </Link>

          <Link to="/services" className="flex items-center gap-2 text-lg font-medium">
            <IoBriefcaseOutline />
            Services
          </Link>

          <Link to="/contact" className="flex items-center gap-2 text-lg font-medium">
            <IoCallOutline />
            Contact
          </Link>

          <Link to="/info" className="flex items-center gap-2 text-lg font-medium">
            <IoInformationCircleOutline />
            Info
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Header
