import Link from "next/link";
import { AuthCard } from "@/components/forms/AuthCard";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Sign in", path: "/login", noindex: true });

export default function Page() {
  return (
    <AuthCard
      title={`Sign in to ${site.name}`}
      text="Leave your email and we'll write back with how to get into your account."
      button="Continue"
      done="Thanks. We'll write to this address."
    >
      <p>
        New here? <Link href={site.signupUrl}>{site.cta}</Link>
      </p>
    </AuthCard>
  );
}
