// One place for contact details. Change the number here and every button updates.
export const site = {
  name: 'LOS Agency',
  phoneDisplay: '+27 (65) 872-1273',
  phoneTel: '+27658721273',
  whatsappNumber: '27658721273', // country code + number, digits only
  email: 'los.agencyy@gmail.com',
};

export const whatsappLink = (text = "Hi LOS Agency, I'd like to start a print project.") =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
