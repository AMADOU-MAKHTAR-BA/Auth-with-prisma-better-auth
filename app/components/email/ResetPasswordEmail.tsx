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

interface ResetPasswordEmailProps {
    resetLink?: string;
    userName?: string;
    companyName?: string;
    companyWebsite?: string;
}

export default function ResetPasswordEmail({
    resetLink = "#",
    userName = "Utilisateur",
    companyName = "HealthBridge",
    companyWebsite = "#",
}: ResetPasswordEmailProps) {
    const currentYear = new Date().getFullYear();

    return (
        <Html>
            <Head />

            <Preview>
                Réinitialisez votre mot de passe HealthBridge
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

                        {/* CONTENU */}
                        <Section className="px-8 py-10">

                            <Text className="mb-2 text-sm font-semibold text-teal-600">
                                SÉCURITÉ DE VOTRE COMPTE 🔐
                            </Text>

                            <Heading className="mb-5 text-3xl font-bold text-gray-900">
                                Bonjour {userName},
                            </Heading>

                            <Text className="text-base leading-7 text-gray-600">
                                Nous avons reçu une demande de réinitialisation du
                                mot de passe associé à votre compte{" "}
                                <strong>{companyName}</strong>.
                            </Text>

                            <Text className="text-base leading-7 text-gray-600">
                                Si vous êtes à l’origine de cette demande, cliquez
                                sur le bouton ci-dessous pour choisir un nouveau
                                mot de passe.
                            </Text>

                            {/* BOUTON */}
                            <Section className="my-8 text-center">
                                <Button
                                    href={resetLink}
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
                                    Réinitialiser mon mot de passe
                                </Button>
                            </Section>

                            {/* AVERTISSEMENT */}
                            <Section
                                style={{
                                    backgroundColor: "#f0fdfa",
                                    border: "1px solid #ccfbf1",
                                    borderRadius: "10px",
                                    padding: "16px",
                                }}
                            >
                                <Text className="m-0 text-sm leading-6 text-gray-600">
                                    🛡️ <strong>Votre sécurité avant tout.</strong>
                                    <br />
                                    Si vous n’avez pas demandé à modifier votre
                                    mot de passe, aucune action n’est nécessaire.
                                    Votre compte reste sécurisé.
                                </Text>
                            </Section>

                            {/* LIEN DE SECOURS */}
                            <Section className="mt-8">
                                <Text className="text-sm text-gray-500">
                                    Le bouton ne fonctionne pas ?
                                </Text>

                                <Text className="text-xs leading-5 text-teal-600 break-all">
                                    Copiez et collez ce lien dans votre navigateur :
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
                                    {resetLink}
                                </Text>
                            </Section>

                            {/* CONSEIL */}
                            <Section className="mt-8">
                                <Text className="text-sm leading-6 text-gray-500">
                                    💡 <strong>Conseil :</strong> choisissez un mot
                                    de passe suffisamment long et évitez de
                                    réutiliser le même mot de passe sur plusieurs
                                    services.
                                </Text>
                            </Section>

                            <Text className="mt-8 text-sm leading-6 text-gray-500">
                                Si vous n’êtes pas à l’origine de cette demande,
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

                            <Text className="mt-4 text-xs text-gray-500">
                                © {currentYear} {companyName}. Tous droits réservés.
                            </Text>

                            <Text className="mt-2 text-xs text-gray-500">
                                Cet email concerne la sécurité de votre compte.
                            </Text>
                        </Section>
                    </Container>
                </Body>
            </Tailwind>
        </Html>
    );
}

