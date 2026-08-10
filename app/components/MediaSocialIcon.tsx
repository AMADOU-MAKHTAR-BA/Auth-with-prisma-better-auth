import { FaGithub } from "react-icons/fa"
import { FcGoogle } from "react-icons/fc"
import { SignInWithGithub, SignInWithGoogle } from "../lib/socialMediaAuth"

// interface TypeProps {
//     SignInWithGithub: () => void;
//     SignInWithGoogle: () => void
// }
const MediaSocialIcon = () => {
    return (
        <>

            {/* SOCIAL AUTH */}
            <div className="flex justify-around items-center gap-3 min-w-[90%]">
                <button onClick={SignInWithGoogle} type="button" className="flex items-center justify-center gap-2 border border-gray-700 hover:border-gray-600 hover:bg-gray-800 transition text-white py-3 flex-1 rounded-lg text-sm cursor-pointer ">
                    <FcGoogle className="w-5 h-5" />
                    Google
                </button>

                <button onClick={SignInWithGithub} type="button" className="flex items-center justify-center gap-2 border border-gray-700 hover:border-gray-600 hover:bg-gray-800 transition text-white py-3 rounded-lg text-sm cursor-pointer flex-1">
                    <FaGithub className="w-5 h-5" />
                    Github
                </button>
            </div>
        </>
    )
}

export default MediaSocialIcon