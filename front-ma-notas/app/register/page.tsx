import type { Metadata } from "next";
import AuthForm from "@/app/components/AuthForm";

export const metadata: Metadata = {
  title: "Criar conta",
};

type RegisterPageProps = {
  searchParams: Promise<{ next?: string }>;
};

function safeRedirect(next: string | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//")) {
    return "/";
  }
  return next;
}

export default async function RegisterPage({ searchParams }: RegisterPageProps) {
  const params = await searchParams;

  return <AuthForm mode="register" redirectTo={safeRedirect(params.next)} />;
}
