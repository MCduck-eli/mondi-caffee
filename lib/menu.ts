export type MenuItem = {
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  presentation: "cutout" | "photo";
};

const pendingPrice = "Narxi tez orada";

export const signatureMenu: readonly MenuItem[] = [
  {
    name: "MONDI burger",
    description:
      "Olovda pishgan angus, erigan chedder va pishgan pomidor, kunjutli yaltiroq briosh bag‘rida.",
    price: pendingPrice,
    image: "/images/burger/assembled.webp",
    alt: "Kunjutli briosh bulochkadagi MONDI maxsus chizburgeri",
    presentation: "cutout",
  },
  {
    name: "Sariyog‘li kruassan",
    description: "Usti qarsildoq, ichi pardek qatlam-qatlam. Ikkinchi qahvadan oldin ayni muddao.",
    price: pendingPrice,
    image: "/images/photos/croissant.jpg",
    alt: "Quyosh nuridagi och kulrang likopchada tillarang kruassan",
    presentation: "photo",
  },
  {
    name: "Muzli latte",
    description: "Sovuq sut ustiga sekin quyilgan espresso. U pastga o‘z yo‘lini o‘zi topadi.",
    price: pendingPrice,
    image: "/images/photos/iced-latte.jpg",
    alt: "Oq sirt ustida, naqshli stakandagi qatlamli muzli latte",
    presentation: "photo",
  },
  {
    name: "Ko‘k mevali chizkeyk",
    description: "Ipakdek vanilli krem, yupqa pechenye qatlami va bir hovuch salqin ko‘k meva.",
    price: pendingPrice,
    image: "/images/photos/blueberry-cheesecake.jpg",
    alt: "Oq likopchada, ustiga ko‘k meva terilgan chizkeyk bo‘lagi",
    presentation: "photo",
  },
];
