export interface CountryOption {
  name: string;
  dialCode: string;
  aliases?: string[];
}

export const COUNTRIES: CountryOption[] = [
  { name: "Afghanistan", dialCode: "+93" },
  { name: "Albania", dialCode: "+355" },
  { name: "Algeria", dialCode: "+213" },
  { name: "Angola", dialCode: "+244" },
  { name: "Argentina", dialCode: "+54" },
  { name: "Armenia", dialCode: "+374" },
  { name: "Australia", dialCode: "+61" },
  { name: "Austria", dialCode: "+43" },
  { name: "Azerbaijan", dialCode: "+994" },
  { name: "Bahrain", dialCode: "+973" },
  { name: "Bangladesh", dialCode: "+880" },
  { name: "Belarus", dialCode: "+375" },
  { name: "Belgium", dialCode: "+32" },
  { name: "Benin", dialCode: "+229" },
  { name: "Bhutan", dialCode: "+975" },
  { name: "Bolivia", dialCode: "+591" },
  { name: "Botswana", dialCode: "+267" },
  { name: "Brazil", dialCode: "+55" },
  { name: "Brunei", dialCode: "+673" },
  { name: "Bulgaria", dialCode: "+359" },
  { name: "Cambodia", dialCode: "+855" },
  { name: "Cameroon", dialCode: "+237" },
  { name: "Canada", dialCode: "+1" },
  { name: "Chile", dialCode: "+56" },
  { name: "China", dialCode: "+86" },
  { name: "Colombia", dialCode: "+57" },
  { name: "Costa Rica", dialCode: "+506" },
  { name: "Croatia", dialCode: "+385" },
  { name: "Cyprus", dialCode: "+357" },
  { name: "Czech Republic", dialCode: "+420", aliases: ["Czechia"] },
  { name: "Denmark", dialCode: "+45" },
  { name: "Djibouti", dialCode: "+253" },
  { name: "Ecuador", dialCode: "+593" },
  { name: "Egypt", dialCode: "+20" },
  { name: "Estonia", dialCode: "+372" },
  { name: "Ethiopia", dialCode: "+251" },
  { name: "Fiji", dialCode: "+679" },
  { name: "Finland", dialCode: "+358" },
  { name: "France", dialCode: "+33" },
  { name: "Georgia", dialCode: "+995" },
  { name: "Germany", dialCode: "+49" },
  { name: "Ghana", dialCode: "+233" },
  { name: "Greece", dialCode: "+30" },
  { name: "Guatemala", dialCode: "+502" },
  { name: "Hong Kong", dialCode: "+852" },
  { name: "Hungary", dialCode: "+36" },
  { name: "Iceland", dialCode: "+354" },
  { name: "India", dialCode: "+91" },
  { name: "Indonesia", dialCode: "+62" },
  { name: "Iran", dialCode: "+98" },
  { name: "Iraq", dialCode: "+964" },
  { name: "Ireland", dialCode: "+353" },
  { name: "Israel", dialCode: "+972" },
  { name: "Italy", dialCode: "+39" },
  { name: "Ivory Coast", dialCode: "+225", aliases: ["Cote d'Ivoire"] },
  { name: "Jamaica", dialCode: "+1" },
  { name: "Japan", dialCode: "+81" },
  { name: "Jordan", dialCode: "+962" },
  { name: "Kazakhstan", dialCode: "+7" },
  { name: "Kenya", dialCode: "+254" },
  { name: "Kuwait", dialCode: "+965" },
  { name: "Kyrgyzstan", dialCode: "+996" },
  { name: "Laos", dialCode: "+856" },
  { name: "Latvia", dialCode: "+371" },
  { name: "Lebanon", dialCode: "+961" },
  { name: "Libya", dialCode: "+218" },
  { name: "Lithuania", dialCode: "+370" },
  { name: "Luxembourg", dialCode: "+352" },
  { name: "Madagascar", dialCode: "+261" },
  { name: "Malawi", dialCode: "+265" },
  { name: "Malaysia", dialCode: "+60" },
  { name: "Maldives", dialCode: "+960" },
  { name: "Mali", dialCode: "+223" },
  { name: "Malta", dialCode: "+356" },
  { name: "Mauritius", dialCode: "+230" },
  { name: "Mexico", dialCode: "+52" },
  { name: "Mongolia", dialCode: "+976" },
  { name: "Morocco", dialCode: "+212" },
  { name: "Mozambique", dialCode: "+258" },
  { name: "Myanmar", dialCode: "+95" },
  { name: "Namibia", dialCode: "+264" },
  { name: "Nepal", dialCode: "+977" },
  { name: "Netherlands", dialCode: "+31", aliases: ["Holland"] },
  { name: "New Zealand", dialCode: "+64" },
  { name: "Nigeria", dialCode: "+234" },
  { name: "Norway", dialCode: "+47" },
  { name: "Oman", dialCode: "+968" },
  { name: "Pakistan", dialCode: "+92" },
  { name: "Panama", dialCode: "+507" },
  { name: "Peru", dialCode: "+51" },
  { name: "Philippines", dialCode: "+63" },
  { name: "Poland", dialCode: "+48" },
  { name: "Portugal", dialCode: "+351" },
  { name: "Qatar", dialCode: "+974" },
  { name: "Romania", dialCode: "+40" },
  { name: "Russia", dialCode: "+7" },
  { name: "Rwanda", dialCode: "+250" },
  { name: "Saudi Arabia", dialCode: "+966", aliases: ["KSA"] },
  { name: "Senegal", dialCode: "+221" },
  { name: "Serbia", dialCode: "+381" },
  { name: "Seychelles", dialCode: "+248" },
  { name: "Singapore", dialCode: "+65" },
  { name: "Slovakia", dialCode: "+421" },
  { name: "Slovenia", dialCode: "+386" },
  { name: "Somalia", dialCode: "+252" },
  { name: "South Africa", dialCode: "+27" },
  { name: "South Korea", dialCode: "+82", aliases: ["Korea"] },
  { name: "Spain", dialCode: "+34" },
  { name: "Sri Lanka", dialCode: "+94" },
  { name: "Sudan", dialCode: "+249" },
  { name: "Sweden", dialCode: "+46" },
  { name: "Switzerland", dialCode: "+41" },
  { name: "Syria", dialCode: "+963" },
  { name: "Taiwan", dialCode: "+886" },
  { name: "Tanzania", dialCode: "+255" },
  { name: "Thailand", dialCode: "+66" },
  { name: "Tunisia", dialCode: "+216" },
  { name: "Turkey", dialCode: "+90", aliases: ["Turkiye"] },
  { name: "Uganda", dialCode: "+256" },
  { name: "Ukraine", dialCode: "+380" },
  {
    name: "United Arab Emirates",
    dialCode: "+971",
    aliases: ["UAE", "Dubai", "Abu Dhabi"],
  },
  {
    name: "United Kingdom",
    dialCode: "+44",
    aliases: ["UK", "Britain", "England"],
  },
  {
    name: "United States",
    dialCode: "+1",
    aliases: ["USA", "US", "America"],
  },
  { name: "Uruguay", dialCode: "+598" },
  { name: "Uzbekistan", dialCode: "+998" },
  { name: "Vietnam", dialCode: "+84" },
  { name: "Yemen", dialCode: "+967" },
  { name: "Zambia", dialCode: "+260" },
  { name: "Zimbabwe", dialCode: "+263" },
];

export function filterCountries(query: string, limit = 8): CountryOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return COUNTRIES.slice(0, limit);

  const startsWith: CountryOption[] = [];
  const includes: CountryOption[] = [];

  for (const c of COUNTRIES) {
    const nameLower = c.name.toLowerCase();
    const aliasMatch = c.aliases?.some((a) => a.toLowerCase().includes(q));
    if (nameLower.startsWith(q)) {
      startsWith.push(c);
    } else if (nameLower.includes(q) || aliasMatch) {
      includes.push(c);
    }
  }

  return [...startsWith, ...includes].slice(0, limit);
}

export function findExactCountry(value: string): CountryOption | undefined {
  const q = value.trim().toLowerCase();
  if (!q) return undefined;
  return COUNTRIES.find(
    (c) =>
      c.name.toLowerCase() === q ||
      c.aliases?.some((a) => a.toLowerCase() === q)
  );
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}
