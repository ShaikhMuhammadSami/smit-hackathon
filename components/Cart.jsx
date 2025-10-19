import { Link } from "react-router-dom";

const Cart = () => {
  return (
    <div className="flex justify-center items-center">
      <Link
        to="/searchSection"
        className="w-96 h-48 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 
        rounded-3xl flex flex-col justify-center items-center text-white 
        shadow-xl shadow-purple-500/30 transform transition-all duration-500 hover:scale-105 hover:shadow-pink-500/40"
      >
        <p className="text-3xl font-semibold tracking-wide">🚀 StartUp Al Assistant</p>
        <p className="text-xl opacity-90 mt-1">Free Access to</p>
        <p className="text-xl font-bold text-white/90">LuminAI</p>
        <p className="text-[16px] mt-2 text-white/80 italic">
          Experience the Intelligent Model
        </p>
      </Link>
    </div>
  );
};

export default Cart;
