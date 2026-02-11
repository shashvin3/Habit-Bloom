import React, { useState } from 'react';
import { logIn, signUp, loginWithGoogle } from "../../firebaseUtils";

const Login = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      if (isSignup) await signUp(email, password);
      else await logIn(email, password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError("Google Sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf2f8] px-4">
      <div className="bg-white p-10 rounded-[40px] shadow-sm w-full max-w-md border border-pink-100 text-center">
        <img src="/HeaderFlower.png" className="w-16 h-16 mx-auto mb-4" alt="logo" />
        <h2 className="text-3xl font-black text-gray-800 tracking-tight">
          {isSignup ? 'Grow with us' : 'Welcome Back'}
        </h2>
        {error && <p className="text-red-400 text-xs mt-2 font-bold">{error}</p>}

        <form className="space-y-4 mt-8" onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)}
            className="w-full px-6 py-4 bg-[#fdf2f8] rounded-2xl outline-none focus:ring-2 focus:ring-[#f7a4b8]" />
          <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)}
            className="w-full px-6 py-4 bg-[#fdf2f8] rounded-2xl outline-none focus:ring-2 focus:ring-[#f7a4b8]" />
          
          <button type="submit" disabled={loading} className="w-full bg-[#f7a4b8] text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-[#f386a1] transition-all disabled:opacity-50">
            {loading ? 'Processing...' : (isSignup ? 'Sign Up' : 'Sign In')}
          </button>

          <div className="flex items-center my-4">
            <div className="flex-grow border-t border-gray-100"></div>
            <span className="px-3 text-gray-300 text-xs font-bold">OR</span>
            <div className="flex-grow border-t border-gray-100"></div>
          </div>

          <button type="button" onClick={handleGoogle} className="w-full py-4 bg-white border-2 border-[#fdf2f8] rounded-2xl flex items-center justify-center gap-3 hover:bg-[#fdf2f8]/50 transition-all">
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" className="w-5 h-5" />
            <span className="font-bold text-gray-600">Continue with Google</span>
          </button>
        </form>

        <button onClick={() => setIsSignup(!isSignup)} className="mt-8 text-[#f7a4b8] font-bold text-sm hover:underline">
          {isSignup ? 'Already have an account? Sign In' : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
};
export default Login; 