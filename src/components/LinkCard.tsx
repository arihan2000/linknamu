type Props = {
  title: string;
  url: string;
  clicks?: number;
};

export default function LinkCard({ title, url, clicks }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="relative block w-full rounded-[20px] border border-white/70 bg-white/45 px-16 py-[18px] text-center text-[15px] font-semibold shadow-[0_4px_20px_-6px_rgba(160,90,50,0.15)] backdrop-blur-md transition duration-300 ease-out hover:-translate-y-px hover:bg-white/65 hover:shadow-[0_8px_28px_-8px_rgba(160,90,50,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8956b]/60 active:translate-y-0 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_4px_20px_-6px_rgba(0,0,0,0.5)] dark:hover:bg-white/[0.1]"
    >
      {title}
      {clicks !== undefined && (
        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[11px] font-medium tabular-nums text-[#3b2f2a]/45 dark:text-[#f3e9e1]/40">
          <span className="sr-only">클릭 수 </span>
          {clicks.toLocaleString("ko-KR")}
        </span>
      )}
    </a>
  );
}
