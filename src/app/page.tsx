import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center px-6 py-16">
      <ThemeToggle />
      <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-10 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-12 text-xs text-slate-400 dark:text-slate-500">
        링크나무
      </footer>
    </main>
  );
}
