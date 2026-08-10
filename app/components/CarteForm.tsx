import { ReactNode } from "react";

const CarteForm = ({ children, title }: { children: ReactNode, title: string }) => {
    return (
        <div className="relative min-w-[85%] sm:min-w-[75%] max-w-md bg-gray-900/60 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl shadow-teal-500/20 p-6 sm:p-8 transition-all duration-300 hover:shadow-teal-500/30 hover:border-teal-500/30">

            <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-linear-to-r from-transparent via-teal-400 to-transparent rounded-full"></div>

            <div className="text-center mb-6">
                <h1 className="text-3xl font-extrabold bg-linear-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
                    ❤️ HealthBridge
                </h1>
                <p className="text-gray-300 text-md mt-2 leading-relaxed max-w-xs mx-auto font-bold">
                    Votre santé mérite un accès rapide et sécurisé.
                </p>
                <p className="text-gray-300 text-md leading-relaxed max-w-xs mx-auto"> {title}</p>
            </div>

            {children}
        </div>
    );
};

export default CarteForm;