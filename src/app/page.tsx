import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-[28rem] flex-col items-center px-7 pb-10 pt-20 sm:px-8 sm:pt-24">
      <ThemeToggle />
      <Profile name={profile.name} bio={profile.bio} image={profile.image} />
      <ul className="mt-12 flex w-full flex-col gap-4">
        {links.map((link) => (
          <li key={link.id}>
            <LinkCard title={link.title} url={link.url} />
          </li>
        ))}
      </ul>
      <footer className="mt-auto pt-16 text-[11px] font-medium uppercase tracking-[0.2em] text-[#3b2f2a]/40 dark:text-[#f3e9e1]/35">
        링크나무
      </footer>
    </main>
  );
}
