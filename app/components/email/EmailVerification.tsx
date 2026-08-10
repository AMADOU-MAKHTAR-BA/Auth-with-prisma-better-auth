
import {
    Body,
    Button,
    Container,
    Head,
    Heading,
    Html,
    Preview,
    Section,
    Text,
    Tailwind,
    pixelBasedPreset,
    Hr,
} from "react-email";

interface EmailVerificationProps {
    verificationLink?: string;
    userName?: string;
    companyName?: string;
    companyWebsite?: string;
}

export default function EmailVerification({
    verificationLink = "#",
    userName = "Utilisateur",
    companyName = "HealthBridge",
    companyWebsite = "#",

}: EmailVerificationProps) {
    const currentYear = new Date().getFullYear();

    return (
        <Html>
            <Head />

            <Preview>
                Vérifiez votre adresse email pour activer votre compte HealthBridge
            </Preview>

            <Tailwind config={{ presets: [pixelBasedPreset] }}>
                <Body className="bg-gray-100 font-sans">
                    <Container className="mx-auto max-w-2xl bg-white">

                        {/* HEADER */}
                        <Section className="bg-gray-950 px-8 py-7 text-center">
                            <Heading className="m-0 text-3xl font-bold">
                                <span className="text-teal-400">Health</span>
                                <span className="text-cyan-400">Bridge</span>
                            </Heading>

                            <Text className="mt-2 mb-0 text-sm text-gray-400">
                                Votre réflexe sécurité pour vos urgences médicales et pharmaceutiques.
                            </Text>
                        </Section>

                        {/* CONTENU PRINCIPAL */}
                        <Section className="px-8 py-10">

                            <Text className="mb-2 text-sm font-semibold text-teal-600">
                                BIENVENUE SUR HEALTHBRIDGE 👋
                            </Text>

                            <Heading className="mb-5 text-3xl font-bold text-gray-900">
                                Bonjour {userName} !
                            </Heading>

                            <Text className="text-base leading-7 text-gray-600">
                                Merci d’avoir rejoint <strong>{companyName}</strong>.
                                Nous sommes ravis de vous compter parmi nous.
                            </Text>

                            <Text className="text-base leading-7 text-gray-600">
                                Pour sécuriser votre compte et accéder à toutes les
                                fonctionnalités de HealthBridge, veuillez confirmer votre
                                adresse email.
                            </Text>

                            {/* BOUTON */}
                            <Section className="my-8 text-center">
                                <Button
                                    href={verificationLink}
                                    style={{
                                        backgroundColor: "#0d9488",
                                        backgroundImage:
                                            "linear-gradient(to right, #14b8a6, #06b6d4)",
                                        color: "#ffffff",
                                        fontWeight: "700",
                                        fontSize: "16px",
                                        padding: "14px 32px",
                                        borderRadius: "10px",
                                        textDecoration: "none",
                                        display: "inline-block",
                                    }}
                                >
                                    Vérifier mon adresse email
                                </Button>
                            </Section>

                            {/* MESSAGE SÉCURITÉ */}
                            <Section
                                style={{
                                    backgroundColor: "#f0fdfa",
                                    border: "1px solid #ccfbf1",
                                    borderRadius: "10px",
                                    padding: "16px",
                                }}
                            >
                                <Text className="m-0 text-sm leading-6 text-gray-600">
                                    🔐 <strong>Votre sécurité est importante.</strong>
                                    <br />
                                    Cette vérification permet de confirmer que cette
                                    adresse email vous appartient et de protéger votre
                                    compte HealthBridge.
                                </Text>
                            </Section>

                            {/* LIEN DE SECOURS */}
                            <Section className="mt-8">
                                <Text className="text-sm text-gray-500">
                                    Le bouton ne fonctionne pas ?
                                </Text>

                                <Text className="text-xs leading-5 text-teal-600 break-all">
                                    Copiez et collez le lien suivant dans votre navigateur :
                                </Text>

                                <Text
                                    style={{
                                        backgroundColor: "#f9fafb",
                                        border: "1px solid #e5e7eb",
                                        borderRadius: "8px",
                                        padding: "12px",
                                        fontSize: "12px",
                                        color: "#0d9488",
                                        wordBreak: "break-all",
                                    }}
                                >
                                    {verificationLink}
                                </Text>
                            </Section>

                            <Text className="mt-8 text-sm leading-6 text-gray-500">
                                Si vous n’êtes pas à l’origine de cette inscription,
                                vous pouvez simplement ignorer cet email.
                            </Text>
                        </Section>

                        <Hr className="border-gray-200" />

                        {/* FOOTER */}
                        <Section className="bg-gray-950 px-8 py-7 text-center">

                            <Text className="m-0 text-lg font-bold">
                                <span className="text-teal-400">Health</span>
                                <span className="text-cyan-400">Bridge</span>
                            </Text>

                            <Text className="mt-2 text-xs leading-5 text-gray-400">
                                Le réflexe sécurité pour vos urgences médicales
                                et pharmaceutiques.
                            </Text>

                            <Text className="mt-4 text-xs text-gray-500">
                                © {currentYear} {companyName}. Tous droits réservés.
                            </Text>

                            <Text className="mt-2 text-xs text-gray-500">
                                Vous recevez cet email car une inscription a été
                                effectuée avec cette adresse.
                            </Text>

                            {companyWebsite !== "#" && (
                                <Text className="mt-4">
                                    <a
                                        href={companyWebsite}
                                        style={{
                                            color: "#2dd4bf",
                                            fontSize: "12px",
                                            textDecoration: "none",
                                        }}
                                    >
                                        Visiter HealthBridge
                                    </a>
                                </Text>
                            )}
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
}
