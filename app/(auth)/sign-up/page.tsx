"use client"
import CarteForm from "@/app/components/CarteForm";
import Input from "@/app/components/Input";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link"
import { useForm } from "react-hook-form";
import z from "zod"
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";
import toast from "react-hot-toast";
import MediaSocialIcon from "@/app/components/MediaSocialIcon";
const FormData = z.object({
    fullName: z.string(),
    email: z.email(),
    password: z.string(),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "Les mot de passes ne correspondent pas",
    path: ["confirmPassword"]
});
type TypeFormdata = z.infer<typeof FormData>
const SignUpPage = () => {
    const router = useRouter();
    const { handleSubmit, register, formState: { errors, isSubmitting } } = useForm<TypeFormdata>({
        resolver: zodResolver(FormData)
    });
    const onSubmit = async (data: TypeFormdata) => {
        const { error } = await authClient.signUp.email({
            name: data.fullName,
            email: data.email,
            password: data.password
        });
        if (error) {
            toast.error(error.message as string);
            return;
        }
        toast.success("Compte cree avec succes");
        router.push("/sign-in")
    }
    return (
        <div className="relative min-h-screen min-w-svw overflow-hidden bg-linear-to-br from-gray-950 via-indigo-950 to-purple-950 flex justify-center items-center p-4">
            <div className="absolute top-[-20%] left-[-10%] w-72 h-72 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-[-30%] right-[-10%] w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

            <CarteForm title=" Créons votre espace personnel.">
                <form className="w-full flex flex-col items-center gap-5 py-4 px-2" onSubmit={handleSubmit(onSubmit)}>
                    <Input {...register("fullName")} label="Nom complet" placeholder="Promise <unknown>" required error={errors.fullName?.message} />
                    <Input {...register("email")} label="Email" type="email" placeholder="unknown@gmail.com" required error={errors.email?.message} />
                    <Input {...register("password")} label="Mot de passe" type="password" placeholder="***************" required error={errors.password?.message} />
                    <Input {...register("confirmPassword")} label="Confirmer le mot de passe" type="password" placeholder="***************" required error={errors.confirmPassword?.message} />

                    <button
                        type="submit"
                        className="relative w-[90%] sm:w-[80%] mt-2 py-3 bg-linear-to-r from-teal-400 to-cyan-500 text-white font-semibold rounded-xl shadow-lg shadow-teal-500/30 hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden group"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "Inscription...." : "S’inscrire"}
                    </button>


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
                        Déjà membre ?{" "}
                        <Link href="/sign-in" className="text-teal-400 hover:text-teal-300 transition-colors duration-200 font-medium">
                            Connectez-vous
                        </Link>
                    </p>
                    <p className="text-xs text-gray-500">
                        En vous inscrivant, vous acceptez nos{" "}
                        <Link href="/conditions" className="text-teal-400 hover:underline">
                            conditions d’utilisation
                        </Link>
                    </p>
                </form>
            </CarteForm>
        </div>
    );
};

export default SignUpPage;