import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import { AiFillGoogleCircle } from "react-icons/ai";
import { FaEye } from "react-icons/fa";
import { IoEyeOff } from "react-icons/io5";
import { AuthContext } from "../../provider/AuthContext";
import Swal from "sweetalert2";
import Loading from "../../components/Loading/Loading";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const { user, loading, signInWithGoogle, createUser, profileUpdate } =
    useContext(AuthContext);

  if (loading) {
    return <Loading />;
  }

  if (user) {
    return <Navigate to="/" />;
  }
  //   handle signin with google
  const handleSignInWithGoogle = () => {
    signInWithGoogle()
      .then(() => {
        Swal.fire({
          title: "Register successfully",
          icon: "success",
          draggable: true,
        });
      })
      .catch((err) => {
        Swal.fire({
          title: err.message,
          icon: "error",
          draggable: true,
        });
        console.log(err);
      });
  };

  const handleSignup = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const photoURL = e.target.photoURL.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    createUser(email, password)
      .then(() => {
        // profile update/create new
        if (name && photoURL) {
          profileUpdate(name, photoURL)
            .then()
            .catch((err) => {
              console.log(err);
            });
        }
        Swal.fire({
          title: "Register successfully",
          icon: "success",
          draggable: true,
        });
        navigate("/");
      })
      .catch((err) => {
        Swal.fire({
          title: `${err.message}`,
          icon: "error",
        });
        console.log(err);
      });
  };
  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-82px)] md:my-10">
      <div className="flex flex-col max-w-md p-6 rounded-md sm:p-10 border border-white bg-base-50 text-base-800 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="my-3 text-4xl font-bold">Sign up</h1>
          <p className="text-sm dark:text-gray-600">
            Sign up to create your account
          </p>
        </div>
        <form onSubmit={handleSignup} className="space-y-12">
          <div className="space-y-4">
            {/* name */}
            <div>
              <label className="block mb-2 text-sm">Your Name</label>
              <input
                type="text"
                name="name"
                required
                placeholder="leroy@jenkins.com"
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
            </div>
            {/* photo url */}
            <div>
              <label className="block mb-2 text-sm">Your Photo URL</label>
              <input
                type="text"
                name="photoURL"
                placeholder="https://photoURL.jpg"
                className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
            </div>
            {/* email */}
            <div>
              <label className="block mb-2 text-sm">Email address</label>
              <input
                type="email"
                name="email"
                required
                placeholder="leroy@jenkins.com"
                className="validator w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800"
              />
              <div className="validator-hint">Enter valid email address</div>
            </div>
            {/* password */}
            <div>
              <div className="flex justify-between mb-2">
                <label className="text-sm">Password</label>
              </div>
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="*****"
                  required
                  pattern="^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$"
                  title="Password should be at least 8 characters and include 1 uppercase, 1 lowercase, and a special character"
                  className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-3 text-gray-600 dark:text-gray-700"
                  tabIndex={-1} // so it doesn't interfere with form focus
                >
                  {showPassword ? <IoEyeOff /> : <FaEye />}
                </button>
              </div>
              <p className="validator-hint">
                Must be more than 8 characters, including at least one number,
                one lowercase letter, one uppercase letter
              </p>
            </div>
          </div>
          <div className="space-y-2">
            <div>
              <button type="submit" className="btn btn-primary w-full">
                register
              </button>
            </div>
            <p className="px-6 text-sm text-center dark:text-gray-600">
              Already have an account?
              <Link to="/login" className="hover:underline text-primary">
                {" "}
                Sign in
              </Link>
              .
            </p>
          </div>
        </form>
        {/* signup using other */}
        <div className="my-6 mx-auto text-center space-x-3">
          <h3 className="text-sm text-accent my-4">Or, Signup using</h3>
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

export default Register;
