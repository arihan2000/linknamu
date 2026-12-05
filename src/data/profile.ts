export type Profile = {
  name: string;
  bio: string;
  image: string;
};

export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

// TODO: 실제 프로필 정보와 링크로 바꿔 주세요.
export const profile: Profile = {
  name: "김민석",
  bio: "온라인 마케터 | 요즘에는 AI 개발에 관심이 많아요",
  image: "https://placehold.co/224x224/orange/white/png",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com" },
  { id: "blog", title: "블로그", url: "https://velog.io" },
  { id: "instagram", title: "Instagram", url: "https://instagram.com" },
  { id: "youtube", title: "YouTube", url: "https://youtube.com" },
];
