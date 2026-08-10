import { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string | undefined;
}

const Input = ({ label, error, className = "", ...props }: InputProps) => {
    return (
        <div className="flex flex-col w-[90%] sm:w-[80%] text-sm group">
            <label className="text-gray-300 font-medium mb-1 flex items-center gap-1">
                {label}
            </label>

            <div className="relative">
                <input
                    className={`
            w-full p-3 bg-gray-800/50 border-2 rounded-xl
            text-gray-100 placeholder-gray-500
            transition-all duration-200 ease-out
            focus:outline-none focus:ring-2 focus:ring-teal-400/60 focus:border-teal-400
            hover:border-teal-500/50
            ${error ? "border-red-500 focus:ring-red-400/60" : "border-gray-700"}
            ${className}
          `}
                    {...props}
                />
                <div className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 shadow-[0_0_20px_rgba(45,212,191,0.15)]"></div>
            </div>
            <p className="text-red-400 text-xs mt-1">{error}</p>
        </div>
    );
};

export default Input;