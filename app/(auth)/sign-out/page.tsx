"use client";

import { useState } from "react";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";
import { CiLogout } from "react-icons/ci";
import { FaUserCheck } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import CarteForm from "@/app/components/CarteForm";

function Dashboard() {
    const router = useRouter()
    const { data: session } = authClient.useSession()
    const [logOutUi, setLogOutUi] = useState(false)
    const ChangeLogOutUi = () => setLogOutUi(!logOutUi);
    const handleLogOut = async () => {
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    ChangeLogOutUi();
                    router.push("/sign-in");
                },
            },
        });
    }
    return (
        <div className="relative min-h-screen min-w-svw overflow-hidden bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 flex justify-center items-center p-4">
            <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-[-30%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <CarteForm title="Bienvenue sur votre espace personnel">
                <div className="w-full flex flex-col items-center gap-8 py-4 px-2">
                    {/* Carte utilisateur */}
                    <div className="flex flex-col sm:flex-row items-center gap-6 w-full">
                        {/* Avatar */}
                        <div className="relative group">
                            <div className="absolute inset-0 bg-teal-400 rounded-full blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
                            <div className="relative w-24 h-24 bg-linear-to-br from-teal-400 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-teal-500/30 ring-4 ring-teal-400/20">
                                <span className="text-4xl font-bold text-black">
                                    {session?.user?.name?.charAt(0).toUpperCase()}
                                </span>
                            </div>
                        </div>

                        {/* Infos utilisateur */}
                        <div className="space-y-2 text-center sm:text-left">
                            <div className="flex items-center gap-2 justify-center sm:justify-start">
                                <FaUserCheck className="text-teal-300" />
                                <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                                    {session?.user?.name}
                                </h3>
                            </div>
                            <div className="flex items-center gap-2 text-gray-300 justify-center sm:justify-start">
                                <MdEmail className="text-teal-300" />
                                <span className="text-sm md:text-base">
                                    {session?.user?.email}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Bouton de déconnexion */}
                    <button
                        onClick={ChangeLogOutUi}
                        className="group relative flex items-center gap-3 px-6 py-3 bg-linear-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-xl text-white font-medium shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95"
                    >
                        <CiLogout className="text-xl" />
                        <span>Se déconnecter</span>
                        <div className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                </div>
            </CarteForm>

            {/* Modal de confirmation de déconnexion (inchangé) */}
            {logOutUi && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex items-center justify-center z-50 p-4">
                    <div className="bg-gray-800/90 border border-gray-700 rounded-2xl p-8 max-w-md w-full text-center shadow-2xl transform transition-all animate-fadeIn">
                        <div className="w-16 h-16 mx-auto bg-red-500/20 rounded-full flex items-center justify-center mb-4">
                            <CiLogout className="text-3xl text-red-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-2">
                            Confirmer la déconnexion
                        </h2>
                        <p className="text-gray-300 mb-6">
                            Êtes-vous sûr de vouloir vous déconnecter ? Vous devrez vous reconnecter pour accéder à votre compte.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 justify-center">
                            <button
                                onClick={ChangeLogOutUi}
                                className="px-6 py-2.5 bg-gray-600 hover:bg-gray-700 rounded-lg text-white transition font-medium cursor-pointer"
                            >
                                Annuler
                            </button>
                            <button
                                onClick={handleLogOut}
                                className="px-6 py-2.5 bg-red-500 hover:bg-red-600 rounded-lg text-white transition font-medium shadow-lg shadow-red-500/30 cursor-pointer"
                            >
                                Oui, me déconnecter
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Dashboard;