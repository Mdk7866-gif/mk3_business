export const business = {
  name: "MUSTAK ISHAMOHAMMAD KHAN",
  tagline: "An Expert in Plaster of Paris (POP)",
  address: "C-1/207 Marjan Residency, Nr. Alkuba Canal Road, Vatva, Ahmedabad – 382440, Gujarat, India.",
  phone: "+91 99791 74216",
  email: "mustakkhan.mk550@gmail.com",
  gstin: "24BEQPK9997B1ZW",
  terms: [
    "An additional 15% will be charged for work outside Ahmedabad.",
    "Additional charges apply for shifting materials to upper floors without a lift.",
  ],
} as const;

const phoneDigits = business.phone.replace(/\D/g, "");
const whatsappMessage = "Hello, I saw your service catalogue. Could you share more details about the services and rates?";

export const contact = {
  call: `tel:+${phoneDigits}`,
  whatsapp: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`,
  email: `mailto:${business.email}`,
};
