import { Link } from 'react-router-dom';
import googleImage from '../src/assets/google-image.png';
import githubImg from '../src/assets/github-img.webp';
import Swal from 'sweetalert2';
import app from '../firebase.config';    
import { useNavigate } from 'react-router-dom';
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, GithubAuthProvider } from "firebase/auth";
import { useState } from 'react';

export const Login = () => {
    const [userEmail, setUserEmail] = useState('');
    const [userPass, setUserPass] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();
    const auth = getAuth(app);

    const handleLogin = () => {
        if (userEmail === '' || userPass === '') {
            setErrorMessage('Email and Password cannot be empty.');
            setTimeout(() => setErrorMessage(''), 1500);
            return;
        }

        signInWithEmailAndPassword(auth, userEmail, userPass)
            .then((userCredential) => {
                Swal.fire({
                    position: "top-end",
                    icon: "success",
                    title: "Successfully Logged In",
                    showConfirmButton: false,
                    timer: 1500,
                    width: '400px',
                    heightAuto: true,
                });
                setTimeout(() => navigate('/home'), 2000);
                setUserEmail('');
                setUserPass('');
            })
            .catch((error) => {
                setErrorMessage(error.message);
                setTimeout(() => setErrorMessage(''), 3000);
            });
    };

    const handleGoogleSignIn = () => {
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
            .then((result) => navigate('/home'))
            .catch((error) => console.log("Google Sign-In error:", error));
    };

    const handleGithubSignIn = () => {
        const provider = new GithubAuthProvider();
        signInWithPopup(auth, provider)
            .then((result) => navigate('/home'))
            .catch((error) => console.log("GitHub Sign-In error:", error));
    };

    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-purple-400 via-pink-300 to-yellow-200 px-4">
    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 md:p-10">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Welcome Back</h1>
        <p className="text-center text-gray-500 text-sm mb-6">Login to your account to continue</p>

        {/* Input Fields */}
        <div className="space-y-4">
            <input
                type="email"
                placeholder="Email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
            />
            <input
                type="password"
                placeholder="Password"
                value={userPass}
                onChange={(e) => setUserPass(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-400 focus:outline-none transition"
            />
            {errorMessage && <p className="text-red-500 text-sm">{errorMessage}</p>}
        </div>

        {/* Login Button */}
        <button
            onClick={handleLogin}
            className="w-full mt-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition duration-300"
        >
            Login
        </button>

        {/* SignUp Link */}
        <p className="text-center mt-4 text-gray-500 text-sm">
            Don't have an account? <Link to="/signup" className="text-purple-600 font-semibold hover:underline">Sign Up</Link>
        </p>

        {/* Divider */}
        <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Social Login */}
        <div className="flex justify-center gap-6">
            <img
                onClick={handleGoogleSignIn}
                src={googleImage}
                alt="Google Login"
                className="w-12 h-12 cursor-pointer hover:scale-110 transition-transform"
            />
            <img
                onClick={handleGithubSignIn}
                src={githubImg}
                alt="Github Login"
                className="w-12 h-12 cursor-pointer hover:scale-110 transition-transform"
            />
        </div>
    </div>
</div>
    );
};
