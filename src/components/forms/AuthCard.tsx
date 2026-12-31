import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import { EmailForm } from "./EmailForm";
import { Logo } from "@/components/ui/Logo";

export function AuthCard({
  title,
  text,
  button,
  done,
  children,
}: {
  title: string;
  text: string;
  button: string;
  done: string;
  children: ReactNode;
}) {
  return (
    <main className="auth">
      <div className="auth-card">
        <Link href="/" aria-label={`${site.name} home`}>
          <Logo />
        </Link>
        <h1>{title}</h1>
        <p>{text}</p>
        <EmailForm button={button} done={done} source="signup" label="Email" />
        <div className="auth-foot">{children}</div>
      </div>
    </main>
  );
}
