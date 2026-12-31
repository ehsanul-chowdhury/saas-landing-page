import Link from "next/link";
import { AuthCard } from "@/components/forms/AuthCard";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: site.cta,
  description: `Create your ${site.name} account. Free to build, pay only when you publish.`,
  path: "/signup",
});

export default function Page() {
  return (
    <AuthCard
      title={site.cta}
      text="Leave your email and we'll write back to set up your account."
      button="Get started"
      done="Thanks. We'll write to this address to get you started."
    >
      <p>
        By continuing you agree to the <Link href="/terms">terms</Link> and{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>
      <p>
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </AuthCard>
  );
}
