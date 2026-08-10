import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { auth } from "@/app/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";


export const metadata: Metadata = {
  title: "Les pages non proteges de health bridge",
  description: "Les pages de connexion de health bridge",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
   const session = await auth.api.getSession({
        headers: await headers()
    })
    if(session) {
        redirect("/dashboard")
    }
  return (
    <>
        {children}
    </>
);
}
