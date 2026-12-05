import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="rounded-full bg-gradient-to-b from-white to-white/40 p-1 shadow-[0_12px_32px_-8px_rgba(180,100,60,0.35),0_2px_6px_rgba(120,70,40,0.08)] dark:from-white/20 dark:to-white/5 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)]">
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={104}
          height={104}
          priority
          unoptimized={image.endsWith(".svg")}
          className="h-[104px] w-[104px] rounded-full object-cover"
        />
      </div>
      <h1 className="mt-6 text-[22px] font-bold tracking-tight">{name}</h1>
      <p className="mt-2 max-w-[18rem] text-[14px] leading-relaxed text-[#3b2f2a]/65 dark:text-[#f3e9e1]/60">
        {bio}
      </p>
    </section>
  );
}
