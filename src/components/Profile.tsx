import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        unoptimized={image.endsWith(".svg")}
        className="h-28 w-28 rounded-full object-cover shadow-md ring-4 ring-white dark:ring-slate-800"
      />
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{bio}</p>
    </section>
  );
}
