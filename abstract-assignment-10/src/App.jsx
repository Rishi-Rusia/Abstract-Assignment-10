import { useState } from "react";
import "./App.css";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoggedIn(true);
  };

  return (
    <div className="min-h-screen bg-[#FDEBD0] font-[Comic_Sans_MS]">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 py-4 bg-[#DC143C] text-white shadow-lg">
        <h1 className="text-2xl font-bold tracking-wide">Login App</h1>
        <ul className="flex gap-6 text-lg">
          <li className="hover:text-[#F7CAC9] cursor-pointer">Home</li>
          <li className="hover:text-[#F7CAC9] cursor-pointer">About</li>
          <li className="hover:text-[#F7CAC9] cursor-pointer">Contact</li>
        </ul>
      </nav>

      {/* Content */}
      <div className="flex justify-center items-center h-[80vh] px-4">
        {!loggedIn ? (
          <form
            onSubmit={handleLogin}
            className="bg-[#F7CAC9] p-8 rounded-2xl shadow-2xl w-full max-w-sm text-center"
          >
            <h2 className="text-2xl font-bold mb-6 text-[#DC143C]">
              Welcome Back!
            </h2>
            <input
              type="text"
              placeholder="Username"
              className="w-full p-3 mb-4 rounded-lg border-2 border-[#F75270] focus:outline-none focus:ring-2 focus:ring-[#DC143C]"
              required
            />
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 mb-6 rounded-lg border-2 border-[#F75270] focus:outline-none focus:ring-2 focus:ring-[#DC143C]"
              required
            />
            <button
              type="submit"
              className="w-full bg-[#F75270] text-white py-3 rounded-lg text-lg font-semibold hover:bg-[#DC143C] transition"
            >
              Login
            </button>
          </form>
        ) : (
          <div className="text-center">
            <h2 className="text-4xl font-extrabold text-[#DC143C] mb-4">
              WELCOME!
            </h2>
            <p className="text-lg text-[#313131]">
              You’ve successfully logged in. Enjoy the app!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
