import toast from "react-hot-toast";
import { authClient } from "./auth-client";

export const SignInWithGoogle = async () => {
    const { error } = await authClient.signIn.social({
        provider: "google",

    });
    if (error) {
        toast.error(error.message as string);
        return;
    }
}

export const SignInWithGithub = async () => {
    const { error } = await authClient.signIn.social({
        provider: "github"
    });
    if (error) {
        toast.error(error.message as string);
        return;
    }
}