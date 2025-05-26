import { Link } from "react-router";
import {
  FaFacebook,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";
import { useContext } from "react";
import { ThemeContext } from "../../provider/ThemeContext";
import { FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div
      className={`bg-gradient-to-r ${
        theme === "light"
          ? "from-green-800 to-green-700"
          : "from-gray-900 to-gray-800 text-gray-300"
      } text-gray-100 py-12 px-4 sm:px-6 lg:px-8`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Column 1: Contact Info */}
          <div className="space-y-4">
            <h3
              className={`text-lg font-semibold text-white border-b ${
                theme === "light" ? "border-green-600" : "border-gray-600"
              } pb-2`}
            >
              Contact Info
            </h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <FaMapMarkerAlt className="mt-1 mr-3 flex-shrink-0" />
                <span>123 Garden Way, Greenville, GT 12345</span>
              </div>
              <div className="flex items-center">
                <FaEnvelope className="mr-3" />
                <Link
                  to="mailto:gardenercommunity@gmail.com"
                  className="hover:text-white transition"
                >
                  gardenercommunity@gmail.com
                </Link>
              </div>
              <div className="flex items-center">
                <FaPhone className="mr-3" />
                <Link
                  to="tel:+8801700000000"
                  className="hover:text-white transition"
                >
                  (123) 456-7890
                </Link>
              </div>
            </div>
          </div>

          {/* Column 2: Terms */}
          <div className="space-y-4">
            <h3
              className={`text-lg font-semibold text-white border-b ${
                theme === "light" ? "border-green-600" : "border-gray-600"
              } pb-2`}
            >
              Terms
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="#" className="hover:text-white transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-white transition">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-white transition">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link to="#" className="hover:text-white transition">
                  Community Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Social Links */}
          <div className="space-y-4">
            <h3
              className={`text-lg font-semibold text-white border-b ${
                theme === "light" ? "border-green-600" : "border-gray-600"
              } pb-2`}
            >
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <Link
                to="#"
                className={`${
                  theme === "light"
                    ? "bg-green-700 hover:bg-green-600"
                    : "bg-gray-700 hover:bg-gray-600"
                } text-white p-3 rounded-full transition`}
                aria-label="Facebook"
              >
                <FaFacebook className="w-5 h-5" />
              </Link>
              <Link
                to="#"
                className={`${
                  theme === "light"
                    ? "bg-green-700 hover:bg-green-600"
                    : "bg-gray-700 hover:bg-gray-600"
                } text-white p-3 rounded-full transition`}
                aria-label="Instagram"
              >
                <FaInstagram className="w-5 h-5" />
              </Link>
              <Link
                to="#"
                className={`${
                  theme === "light"
                    ? "bg-green-700 hover:bg-green-600"
                    : "bg-gray-700 hover:bg-gray-600"
                } text-white p-3 rounded-full transition`}
                aria-label="Twitter"
              >
                <FaXTwitter className="w-5 h-5" />
              </Link>
            </div>
            <div className="pt-2">
              <p className="text-sm">Join our gardening community</p>
              <div className="mt-3">
                <Link
                  to="#"
                  className="inline-block bg-white hover:bg-gray-100 text-primary py-2 px-4 rounded-md transition text-sm font-medium"
                >
                  Subscribe to Newsletter
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div
          className={`border-t ${
            theme === "light" ? "border-green-600" : "border-gray-600"
          } mt-8 pt-6 text-center text-sm `}
        >
          © {new Date().getFullYear()} Gardening Community. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default Footer;
