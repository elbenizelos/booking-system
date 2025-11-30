export default function RegisterPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl rounded-2xl p-10 shadow-2xl">

        <h1 className="text-3xl font-bold text-white text-center mb-6 tracking-wide">
          Create Your Studio
        </h1>

        <p className="text-gray-300 text-center mb-8">
          Start accepting bookings in minutes
        </p>

        {/* Name */}
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-4 mb-4 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-4 mb-4 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="w-full p-4 mb-4 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Business Name */}
        <input
          type="text"
          placeholder="Studio / Business Name"
          className="w-full p-4 mb-4 bg-white/20 text-white placeholder-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
        />

        {/* Business Type */}
        <select
          className="w-full p-4 mb-6 bg-white/20 text-white rounded-xl outline-none focus:ring-2 focus:ring-purple-400"
        >
          <option className="text-black">Barbershop</option>
          <option className="text-black">Tattoo Studio</option>
          <option className="text-black">Nail Artist</option>
          <option className="text-black">Hair Salon</option>
          <option className="text-black">Beauty & Spa</option>
          <option className="text-black">Fitness Coach</option>
          <option className="text-black">Other</option>
        </select>

        {/* Button */}
        <button
          className="w-full bg-purple-600 hover:bg-purple-700 transition-all text-white py-3 rounded-xl text-lg font-semibold shadow-lg"
        >
          Create Account
        </button>

        <p className="text-gray-300 text-center mt-6">
          Already have an account?
          <span className="text-purple-400 hover:underline cursor-pointer"> Log in</span>
        </p>

      </div>
    </div>
  );
}
