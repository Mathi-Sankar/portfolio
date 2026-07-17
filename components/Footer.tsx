import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-ink-faint">
      Designed &amp; built by {profile.name} ·{" "}
      <a
        href={profile.github}
        target="_blank"
        rel="noopener"
        className="text-accent hover:underline"
      >
        View source
      </a>
    </footer>
  );
}
