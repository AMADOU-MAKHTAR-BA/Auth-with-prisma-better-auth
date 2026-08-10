"use client";

import CarteForm from "@/app/components/CarteForm";
import Input from "@/app/components/Input";
import { authClient } from "@/app/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { useState } from "react";
import toast from "react-hot-toast";
import z from "zod";
import {
    FiLock,
    FiCheckCircle,
    FiArrowRight,
    FiShield,
    FiLoader,
} from "react-icons/fi";

const FormData = z
    .object({
        password: z.string().min(8, {
            message: "Le mot de passe doit contenir au moins 8 caractères",
        }),

        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Les mots de passe ne correspondent pas",
        path: ["confirmPassword"],
    });

type TypeFormdata = z.infer<typeof FormData>;

const ResetPassword = () => {
    const [succes, setSucces] = useState(false);
    const token = new URLSearchParams(window.location.search).get("token") as string;
    const {
        handleSubmit,
        register,
        formState: { errors, isSubmitting },
    } = useForm<TypeFormdata>({
        resolver: zodResolver(FormData),
    });

    const onSubmit = async (data: TypeFormdata) => {
        const { error } = await authClient.resetPassword({
            newPassword: data.password,
            token
        });

        if (error) {
            toast.error(error.message as string);
            return;
        }

        setSucces(true);

        toast.success("Mot de passe changé avec succès !");
    };

    return (
        <div className="relative min-h-screen min-w-svw overflow-hidden bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 flex justify-center items-center p-4">

            {/* Background */}
            <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />

            <div className="absolute bottom-[-30%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl [animation-delay:1s]" />

            <div className="absolute w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

            <CarteForm
                title={
                    succes
                        ? "Mot de passe modifié"
                        : "Créer un nouveau mot de passe"
                }
            >
                {!succes ? (
                    /* =====================================================
                       FORMULAIRE
                    ====================================================== */
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="w-full flex flex-col items-center gap-5 py-5 px-2"
                    >
                        {/* Icone */}
                        <div
                            className="
                                flex items-center justify-center
                                w-16 h-16
                                rounded-2xl
                                bg-teal-500/10
                                border border-teal-500/20
                                shadow-lg shadow-teal-500/10
                            "
                        >
                            <FiLock
                                className="text-teal-400"
                                size={30}
                                strokeWidth={1.5}
                            />
                        </div>

                        {/* Texte */}
                        <div className="w-[90%] sm:w-[80%] text-center">
                            <h2 className="text-lg font-semibold text-gray-100">
                                Choisissez un nouveau mot de passe
                            </h2>

                            <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                                Votre nouveau mot de passe doit être suffisamment
                                sécurisé pour protéger votre compte HealthBridge.
                            </p>
                        </div>

                        {/* Nouveau mot de passe */}
                        <Input
                            {...register("password")}
                            label="Nouveau mot de passe"
                            type="password"
                            placeholder="••••••••••••"
                            required
                            error={errors.password?.message}
                        />

                        {/* Confirmation */}
                        <Input
                            {...register("confirmPassword")}
                            label="Confirmer le mot de passe"
                            type="password"
                            placeholder="••••••••••••"
                            required
                            error={errors.confirmPassword?.message}
                        />

                        {/* Conseils sécurité */}
                        <div
                            className="
                                w-[90%] sm:w-[80%]
                                p-3
                                rounded-xl
                                bg-gray-800/40
                                border border-gray-700/50
                                flex items-start gap-3
                            "
                        >
                            <FiShield
                                className="text-teal-400 mt-0.5 shrink-0"
                                size={17}
                            />

                            <div className="text-xs text-gray-500 leading-relaxed">
                                <p className="text-gray-400 font-medium mb-1">
                                    Conseil de sécurité
                                </p>

                                <p>
                                    Utilisez au moins 8 caractères avec un mélange
                                    de lettres, chiffres et symboles.
                                </p>
                            </div>
                        </div>

                        {/* Bouton */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="
                                relative
                                w-[90%] sm:w-[80%]
                                mt-1
                                py-3
                                bg-linear-to-r
                                from-teal-400
                                to-cyan-500
                                text-white
                                font-semibold
                                rounded-xl
                                shadow-lg
                                shadow-teal-500/30
                                hover:scale-[1.02]
                                hover:shadow-xl
                                transition-all
                                duration-300
                                overflow-hidden
                                group
                                cursor-pointer
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                disabled:hover:scale-100
                            "
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {isSubmitting ? (
                                    <>
                                        <FiLoader
                                            className="animate-spin"
                                            size={17}
                                        />
                                        Modification en cours...
                                    </>
                                ) : (
                                    <>
                                        Modifier mon mot de passe
                                        <FiArrowRight size={18} />
                                    </>
                                )}
                            </span>

                            <span
                                className="
                                    absolute inset-0
                                    bg-linear-to-r
                                    from-teal-500
                                    to-cyan-600
                                    opacity-0
                                    group-hover:opacity-100
                                    transition-opacity
                                    duration-300
                                "
                            />
                        </button>
                    </form>
                ) : (
                    /* =====================================================
                       SUCCÈS
                    ====================================================== */
                    <div className="w-full flex flex-col items-center px-4 py-6">

                        {/* Icone succès */}
                        <div
                            className="
                                relative
                                flex items-center justify-center
                                w-20 h-20
                                rounded-full
                                bg-teal-500/10
                                border border-teal-400/20
                                shadow-lg
                                shadow-teal-500/10
                                mb-6
                            "
                        >
                            <FiCheckCircle
                                className="text-teal-400"
                                size={42}
                                strokeWidth={1.4}
                            />
                        </div>

                        {/* Message */}
                        <div className="max-w-md text-center">

                            <h2 className="text-xl font-semibold text-white">
                                Mot de passe modifié !
                            </h2>

                            <p className="text-sm text-gray-400 mt-3 leading-6">
                                Votre mot de passe a été modifié avec succès.
                            </p>

                            <p className="text-sm text-gray-400 leading-6">
                                Vous pouvez maintenant vous connecter à votre
                                espace HealthBridge avec votre nouveau mot de passe.
                            </p>

                            {/* Sécurité */}
                            <div
                                className="
                                    mt-6
                                    p-4
                                    rounded-xl
                                    bg-teal-500/5
                                    border border-teal-500/10
                                    flex items-start gap-3
                                    text-left
                                "
                            >
                                <FiShield
                                    className="text-teal-400 mt-0.5 shrink-0"
                                    size={17}
                                />

                                <p className="text-xs text-gray-500 leading-5">
                                    Pour protéger votre compte, ne partagez jamais
                                    votre mot de passe avec quelqu'un.
                                </p>
                            </div>

                            {/* Connexion */}
                            <Link
                                href="/sign-in"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    mt-7
                                    px-6
                                    py-2.5
                                    rounded-xl
                                    bg-linear-to-r
                                    from-teal-500
                                    to-cyan-500
                                    text-white
                                    text-sm
                                    font-medium
                                    shadow-lg
                                    shadow-teal-500/20
                                    hover:scale-[1.02]
                                    hover:shadow-xl
                                    transition-all
                                    duration-200
                                "
                            >
                                Se connecter
                                <FiArrowRight size={16} />
                            </Link>

                        </div>
                    </div>
                )}
            </CarteForm>
        </div>
    );
};

export default ResetPassword;
