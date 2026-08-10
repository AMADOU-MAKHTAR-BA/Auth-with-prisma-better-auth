"use client"
import CarteForm from "@/app/components/CarteForm";
import Input from "@/app/components/Input";
import MediaSocialIcon from "@/app/components/MediaSocialIcon";
import { authClient } from "@/app/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod"
const zodDataForm = z.object({
    email: z.email(),
    password: z.string().min(7, {
        message: "Le mot de passe doit contenir au moins 7 caracteres"
    })
})
type TypezodDataForm = z.infer<typeof zodDataForm>
const SignUpPage = () => {
    const router = useRouter()
    const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<TypezodDataForm>({
        resolver: zodResolver(zodDataForm)
    })
    const onSubmit = async (data: TypezodDataForm) => {
        const { error } = await authClient.signIn.email({
            email: data.email,
            password: data.password
        })
        if (error) {
            toast.error(error.message as string);
            return;
        }
        toast.success("Connexion reussi")
        router.push("/")
    }
    return (
        <div className="relative min-h-screen min-w-svw overflow-hidden bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 flex justify-center items-center p-4">
            <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-[-30%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <CarteForm title=" Accéder a votre espace personnel.">
                <form onSubmit={handleSubmit(onSubmit)} className="w-full flex flex-col items-center gap-5 py-4 px-2">
                    <Input error={errors.email?.message} {...register("email")} label="Email" type="email" placeholder="unknown@gmail.com" required />
                    <Input error={errors.password?.message} {...register("password")} label="Mot de passe" type="password" placeholder="***************" required />
                    <button
                        disabled={isSubmitting}
                        type="submit"
                        className="relative w-[90%] sm:w-[80%] mt-2 py-3 bg-linear-to-r from-teal-400 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/30 hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:font-bold"
                    >
                        <span className="relative z-10">{isSubmitting ? "Connexion..." : "Se connecter"}</span>
                        <span className="absolute inset-0 bg-linear-to-r from-teal-500 to-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                    </button>
                    <button type="button" className="relative w-[80%] sm:w-[70%] mt-1 py-2 bg-linear-to-r from-gray-800 to-gray-900 text-white rounded-xl shadow-lg shadow-gray-500/30 hover:scale-95 hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:font-bold"><Link href="/request-password-reset">Mot de passe oublié ?</Link></button>
                    <div className="flex items-center gap-4 w-[90%] sm:w-[80%] my-2">
                        <hr className="flex-1 border-gray-700" />
                        <span className="text-gray-400 text-xs font-light">OU CONNECTEZ-VOUS AVEC</span>
                        <hr className="flex-1 border-gray-700" />
                    </div>

                    {/* Boutons sociaux */}
                    <div className="flex gap-6 w-[90%] sm:w-[80%] justify-center">
                        <MediaSocialIcon />
                    </div>

                    {/* Liens */}
                    <p className="text-sm text-gray-400 mt-3">
                        Vous n'avez pas encore de compte ?{" "}
                        <Link href="sign-up" className="text-teal-400 hover:text-teal-300 transition-colors duration-200 font-medium">
                            En créer
                        </Link>
                    </p>
                    <p className="text-xs text-gray-500">
                        En vous connectant, vous acceptez nos{" "}
                        <Link href="/conditions" className="text-teal-400 hover:underline">
                            conditions d’utilisation
                        </Link>
                    </p>
                </form>
            </CarteForm>
        </div >
    );
};

export default SignUpPage;