export const site = {
  name: "MONDI",
  year: 2026,
  address: ["Ko‘cha va uy raqami", "Shahar, pochta indeksi"],
  hours: [
    { days: "Dushanba – juma", time: "00:00 – 00:00" },
    { days: "Shanba va yakshanba", time: "00:00 – 00:00" },
  ],
  phone: "+00 000 000 000",
  mapEmbedUrl: "",
} as const;

export const navigation = [
  { label: "Bosh sahifa", href: "#home" },
  { label: "Menyu", href: "#menu" },
  { label: "Ichimliklar", href: "#drinks" },
  { label: "Biz haqimizda", href: "#about" },
  { label: "Aloqa", href: "#contact" },
] as const;

export const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "Facebook", href: "https://www.facebook.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
] as const;
