import { useNavigate } from 'react-router-dom';
import { getAuth, signOut } from "firebase/auth";
import app from '../firebase.config';
import logo from '../src/assets/logo1.png';
import Cart from './Cart';

const Home = () => {
    const navigate = useNavigate();
    
    const logOut = () => {
        const auth = getAuth(app);
        signOut(auth).then(() => {
            navigate('/');
        }).catch((error) => {
            console.log("Sign out error:", error);
        });
    }

    const aiFeatures = [
        {
            title: "Answer Questions",
            description: "Ask anything and get accurate, concise answers instantly.",
            gradient: "from-blue-400 to-blue-600"
        },
        {
            title: "Generate Ideas",
            description: "Creative writing, business ideas, coding solutions, and more.",
            gradient: "from-purple-400 to-purple-600"
        },
        {
            title: "Summarize Content",
            description: "Summarize long articles, documents, or notes in seconds.",
            gradient: "from-pink-400 to-pink-600"
        },
        {
            title: "Learn & Practice",
            description: "Helps you learn new skills, solve problems, and practice concepts interactively.",
            gradient: "from-green-400 to-green-600"
        }
    ];

    return (
        <div className='min-h-screen bg-gradient-to-br from-slate-50 to-blue-50'>
            {/* Header */}
            <div className='flex justify-between items-center p-6 border-b border-gray-200 bg-white/80 backdrop-blur-sm flex-wrap'>
                <div className='flex items-center gap-3'>
                    <img 
                        className='w-16 h-14 rounded-full shadow-lg border border-gray-200' 
                        src={logo} 
                        alt="LuminAI Logo" 
                    />
                    <p className='text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent'>
                        LuminAI
                    </p>
                </div>
                <button 
                    onClick={logOut} 
                    className='px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 mt-4 sm:mt-0'
                >
                    Sign Out
                </button>
            </div>

            {/* Main Content */}
            <div className='flex flex-col items-center min-h-[80vh] px-4 py-8'>
                <p className='text-lg text-gray-600 mb-2 font-medium tracking-wide text-center'>
                    🚀 Ask Anything From Lumin AI
                </p>
                
                <h1 className='text-5xl md:text-7xl font-bold text-center mb-4'>
                    <span className='bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent'>
                        LuminAI
                    </span>
                </h1>
                
                <p className='text-2xl md:text-4xl font-bold text-center mt-2 mb-12'>
                    <span className='bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent'>
                        Into The Unknown
                    </span>
                </p>

                {/* AI Feature Cards */}
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-6xl'>
                    {aiFeatures.map((feature, index) => (
                        <div 
                            key={index} 
                            className={`bg-gradient-to-br ${feature.gradient} p-6 rounded-2xl shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-2xl text-white flex flex-col justify-between`}
                        >
                            <h2 className='text-xl md:text-2xl font-bold mb-2'>{feature.title}</h2>
                            <p className='text-sm md:text-base'>{feature.description}</p>
                        </div>
                    ))}
                </div>

                {/* Main Cart Component */}
                <div className='mt-12 w-full max-w-2xl'>
                    <Cart />
                </div>
            </div>
        </div>
    )
}

export default Home;
