import { useContext, useState } from "react";
import { AiFillGoogleCircle } from "react-icons/ai";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../provider/AuthContext";
import Loading from "../../components/Loading/Loading";
import Swal from "sweetalert2";
import { IoEyeOff } from "react-icons/io5";
import { FaEye } from "react-icons/fa";
import PageTitle from "../../utils/PageTitle.jsx";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { user, loading, signInWithGoogle, loginUser } =
    useContext(AuthContext);

  const location = useLocation();
  const navigate = useNavigate();

  // console.log(location.state);

  if (loading) {
    return <Loading />;
  }

  if (user) {
    return <Navigate to={location?.state || "/"} />;
  }
  //   handle signin with google
  const handleSignInWithGoogle = () => {
    signInWithGoogle()
      .then(() => {
        Swal.fire({
          title: "login successfully",
          icon: "success",
          draggable: true,
        });
        navigate(location?.state || "/");
      })
      .catch((err) => {
        Swal.fire({
          title: "login failed",
          icon: "error",
          draggable: true,
        });
        console.log(err);
      });
  };

  //   handle login using email & password
  const handleLogin = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    loginUser(email, password)
      .then(() => {
        Swal.fire({
          title: "Login successfully",
          icon: "success",
          draggable: true,
        });
        navigate(location?.state || "/");
      })
      .catch((err) => {
        Swal.fire({
          title: "User name or Password is not correct",
          icon: "error",
          draggable: true,
        });
        console.log(err.message);
      });
  };
  return (
    <div className="p-2 flex md:items-center justify-center min-h-[calc(100vh-82px)]">
      <PageTitle title="Login" />
      <div className="flex flex-col w-full max-w-md p-6 rounded-md sm:p-10 border border-white bg-base-50 text-base-800 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="my-3 text-4xl font-bold">Sign in</h1>
          <p className="text-sm opacity-70">Sign in to access your account</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="">
            {/* email */}
            <div>
              <label htmlFor="email" className="block mb-2 text-sm">
                Email address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                placeholder="email@domain.com"
                className="validator input w-full"
              />
              <div className="validator-hint">Enter valid email address</div>
            </div>
            {/* password */}
            <div className="relative">
              <div className="flex justify-between mb-2">
                <label htmlFor="password" className="text-sm">
                  Password
                </label>
                <a
                  rel="noopener noreferrer"
                  href="#"
                  className="text-xs text-primary hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                id="password"
                placeholder="*****"
                required
                className="validator input w-full"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 bottom-3 z-10 opacity-70 cursor-pointer"
                tabIndex={-1} // so it doesn't interfere with form focus
              >
                {showPassword ? <IoEyeOff /> : <FaEye />}
              </button>
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <button type="submit" className="btn btn-primary w-full">
                Sign in
              </button>
            </div>
            <p className="px-6 text-sm text-center">
              Don't have an account?
              <Link to="/register" className="hover:underline text-primary">
                {" "}
                Sign up
              </Link>
            </p>
          </div>
        </form>
        {/* signup using other */}
        <div className="my-6 mx-auto text-center space-x-3">
          <h3 className="text-sm text-accent my-4">Or Signup using</h3>
          <button
            onClick={() => handleSignInWithGoogle()}
            className="text-secondary cursor-pointer"
          >
            <AiFillGoogleCircle size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
