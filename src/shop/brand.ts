const phone = "+996 554 852 004";
const digits = phone.replace(/\D/g, "");

export const brand = {
  name: "techno.bulak",
  icon: "/techno-bulak.svg",
  phone,
  tel: "tel:+" + digits,
  whatsapp: "https://wa.me/" + digits,
  instagram: "https://www.instagram.com/techno.bulak/",
} as const;
