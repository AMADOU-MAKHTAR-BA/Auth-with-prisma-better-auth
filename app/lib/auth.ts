import { resend } from './resend';
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "./prisma";
import EmailVerification from '../components/email/EmailVerification';
import ResetPasswordEmail from '../components/email/ResetPasswordEmail';
export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    baseURL: process.env.BETTER_AUTH_URL,
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
    },
    account: {
		accountLinking: {
			enabled: true,
			trustedProviders: ["google", "github"] 
		}
	},
    emailAndPassword: {
        enabled: true,
        requireEmailVerification: true,
        sendResetPassword: async ({ user, url }) => {
            await resend.emails.send({
                from: `${process.env.NEXT_PUBLIC_TEST_EMAIL_ONBOARDING}`,
                to: user.email,
                subject: "Changer votre mot de passe",
                react: ResetPasswordEmail({
                    resetLink: url,
                    userName: user.email,
                    companyName: "HealthBridge",
                    companyWebsite: "#",
                }),
            });
        },
    },
    emailVerification: {
        sendOnSignUp: true,
        autoSignInAfterVerification: true,
        sendVerificationEmail: async ({ user, url }) => {
            await resend.emails.send({
                from: `${process.env.NEXT_PUBLIC_TEST_EMAIL_ONBOARDING}`,
                subject: "VERIFIER VOTRE EMAIL",
                react: EmailVerification({
                    verificationLink: url,
                    userName: user?.name,
                    companyName: 'health bridge',
                    companyWebsite: ' http://localhost:3000',
                }),
                to: user.email,
            })
        }

    }
});



// import EmailVerification from './emails/email-verification';
// import { render } from '@react-email/render';

// const html = render(
//     <EmailVerification
//     verificationLink="https://yourapp.com/verify?token=xyz"
//     userName = "Jean"
//     companyName = "Votre Entreprise"
//     companyLogo = "https://yourapp.com/logo.png"
//     companyWebsite = "https://yourapp.com"
//     />
// );

// // Puis envoyer avec Resend
// await resend.emails.send({
//     from: 'noreply@yourapp.com',
//     to: 'user@example.com',
//     subject: 'Vérifiez votre adresse email',
//     html: html,
// });