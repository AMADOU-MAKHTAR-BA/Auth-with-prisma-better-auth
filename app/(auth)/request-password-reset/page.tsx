"use client";

import CarteForm from "@/app/components/CarteForm";
import Input from "@/app/components/Input";
import { authClient } from "@/app/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import {
    FiLock,
    FiMail,
    FiArrowLeft,
    FiArrowRight,
    FiShield,
} from "react-icons/fi";

const zodDataForm = z.object({
    email: z.email({
        message: "Veuillez fournir une adresse email valide",
    }),
});

type TypezodDataForm = z.infer<typeof zodDataForm>;

const RequestResetPassword = () => {
    const [sentLink, setSentLink] = useState(false);

    const {
        handleSubmit,
        register,
        formState: { errors, isSubmitting },
    } = useForm<TypezodDataForm>({
        resolver: zodResolver(zodDataForm),
    });

    const onSubmit = async (data: TypezodDataForm) => {
        const { error } = await authClient.requestPasswordReset({
            email: data.email,
            redirectTo: "/reset-password",
        });

        if (error) {
            toast.error(error.message as string);
            return;
        }

        setSentLink(true);
        toast.success("Lien de réinitialisation envoyé !");
    };

    return (
        <div className="relative min-h-screen min-w-svw overflow-hidden bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 flex justify-center items-center p-4">

            {/* Background */}
            <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse" />

            <div className="absolute bottom-[-30%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl [animation-delay:1s]" />

            <div className="absolute w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />

            <CarteForm
                title={
                    sentLink
                        ? "Vérifiez votre boîte mail"
                        : "Réinitialiser votre mot de passe"
                }
            >
                {!sentLink ? (
                    /* =========================
                       FORMULAIRE
                    ========================== */
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="w-full flex flex-col items-center gap-5 py-5 px-2"
                    >
                        {/* Icone */}
                        <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/20 shadow-lg shadow-teal-500/10">
                            <FiLock
                                className="w-8 h-8 text-teal-400"
                                strokeWidth={1.5}
                            />
                        </div>

                        {/* Texte */}
                        <div className="w-[90%] sm:w-[80%] text-center">
                            <h2 className="text-lg font-semibold text-gray-100">
                                Vous avez oublié votre mot de passe ?
                            </h2>

                            <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                                Pas d’inquiétude. Entrez l’adresse email associée
                                à votre compte et nous vous enverrons un lien
                                sécurisé pour le réinitialiser.
                            </p>
                        </div>

                        {/* Input */}
                        <Input
                            {...register("email")}
                            error={errors.email?.message}
                            label="Adresse email"
                            type="email"
                            placeholder="unknown@gmail.com"
                            required
                        />

                        {/* Bouton */}
                        <button
                            disabled={isSubmitting}
                            type="submit"
                            className="
                                relative w-[90%] sm:w-[80%]
                                mt-2 py-3
                                bg-linear-to-r from-teal-400 to-cyan-500
                                text-white font-semibold
                                rounded-xl
                                shadow-lg shadow-teal-500/30
                                hover:scale-[1.02]
                                hover:shadow-xl
                                transition-all duration-300
                                overflow-hidden group
                                cursor-pointer
                                disabled:opacity-50
                                disabled:cursor-not-allowed
                                disabled:hover:scale-100
                            "
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {isSubmitting ? (
                                    <>
                                        <span
                                            className="
                                                w-4 h-4
                                                border-2 border-white/30
                                                border-t-white
                                                rounded-full
                                                animate-spin
                                            "
                                        />
                                        Envoi du lien...
                                    </>
                                ) : (
                                    <>
                                        Envoyer le lien
                                        <FiArrowRight size={18} />
                                    </>
                                )}
                            </span>

                            <span
                                className="
                                    absolute inset-0
                                    bg-linear-to-r from-teal-500 to-cyan-600
                                    opacity-0 group-hover:opacity-100
                                    transition-opacity duration-300
                                "
                            />
                        </button>

                        {/* Retour */}
                        <p className="flex justify-end"><span>Mot de passe retrouvé ? <Link
                            href="/sign-in"
                            className="text-blue-600"
                        >

                            {" Se connecter"}
                        </Link></span></p>

                        {/* Sécurité */}
                        <div
                            className="
                                w-[90%] sm:w-[80%]
                                mt-2 p-3
                                rounded-lg
                                bg-gray-800/40
                                border border-gray-700/50
                                flex items-start gap-3
                            "
                        >
                            <FiShield
                                className="text-teal-400 mt-0.5 shrink-0"
                                size={16}
                            />

                            <p className="text-xs text-gray-500 leading-relaxed">
                                Votre adresse email sera utilisée uniquement
                                pour sécuriser la récupération de votre compte.
                            </p>
                        </div>
                    </form>
                ) : (

                    <>
                        <div className="w-full flex flex-col items-center px-4 py-6">


                            <div
                                className="
                                relative
                                flex items-center justify-center
                                w-20 h-20
                                rounded-full
                                bg-teal-500/10
                                border border-teal-400/20
                                shadow-lg shadow-teal-500/10
                                mb-6
                            "
                            >
                                <FiMail
                                    className="relative text-teal-400"
                                    size={38}
                                    strokeWidth={1.4}
                                />
                            </div>


                            <div className="max-w-md text-center">
                                <h2 className="text-xl font-semibold text-white">
                                    ✅ Lien envoyé avec succès !
                                </h2>

                                <p className="text-sm text-gray-400 mt-3 leading-6">
                                    Nous vous avons envoyé un lien de
                                    réinitialisation à votre adresse email.
                                </p>

                                <p className="text-sm text-gray-400 leading-6">
                                    Ouvrez votre boîte de réception et cliquez sur
                                    le lien pour définir un nouveau mot de passe.
                                </p>


                                <div
                                    className="
                                    mt-6 p-4 rounded-xl
                                    bg-teal-500/5
                                    border border-teal-500/10
                                    flex items-start gap-3 text-left
                                "
                                >
                                    <FiMail
                                        className="text-teal-400 mt-0.5 shrink-0"
                                        size={17}
                                    />

                                    <p className="text-xs text-gray-500 leading-5">
                                        Vous ne trouvez pas le message ?
                                        Pensez à vérifier votre dossier{" "}
                                        <span className="text-gray-300">
                                            spam / courrier indésirable
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                        <p className="flex justify-end"><span>Mot de passe retrouvé ? <Link
                            href="/sign-in"
                            className="text-blue-600"
                        >

                            {" Se connecter"}
                        </Link></span></p>
                    </>
                )}
            </CarteForm>
        </div>
    );
};

export default RequestResetPassword;
