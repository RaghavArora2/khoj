export type PinPlace = {
  city: string;
  region: string;
};

const CITIES: Record<string, PinPlace> = {
  "110": { city: "New Delhi", region: "Delhi" },
  "122": { city: "Gurugram", region: "Haryana" },
  "160": { city: "Chandigarh", region: "Chandigarh" },
  "201": { city: "Noida", region: "Uttar Pradesh" },
  "226": { city: "Lucknow", region: "Uttar Pradesh" },
  "248": { city: "Dehradun", region: "Uttarakhand" },
  "302": { city: "Jaipur", region: "Rajasthan" },
  "380": { city: "Ahmedabad", region: "Gujarat" },
  "395": { city: "Surat", region: "Gujarat" },
  "400": { city: "Mumbai", region: "Maharashtra" },
  "401": { city: "Thane", region: "Maharashtra" },
  "411": { city: "Pune", region: "Maharashtra" },
  "440": { city: "Nagpur", region: "Maharashtra" },
  "452": { city: "Indore", region: "Madhya Pradesh" },
  "462": { city: "Bhopal", region: "Madhya Pradesh" },
  "500": { city: "Hyderabad", region: "Telangana" },
  "530": { city: "Visakhapatnam", region: "Andhra Pradesh" },
  "560": { city: "Bengaluru", region: "Karnataka" },
  "600": { city: "Chennai", region: "Tamil Nadu" },
  "641": { city: "Coimbatore", region: "Tamil Nadu" },
  "682": { city: "Kochi", region: "Kerala" },
  "700": { city: "Kolkata", region: "West Bengal" },
  "751": { city: "Bhubaneswar", region: "Odisha" },
  "781": { city: "Guwahati", region: "Assam" },
  "800": { city: "Patna", region: "Bihar" },
};

const CIRCLES: Record<string, PinPlace> = {
  "11": { city: "Delhi", region: "Delhi" },
  "12": { city: "Gurugram", region: "Haryana" },
  "14": { city: "Ludhiana", region: "Punjab" },
  "16": { city: "Chandigarh", region: "Chandigarh" },
  "20": { city: "Kanpur", region: "Uttar Pradesh" },
  "22": { city: "Lucknow", region: "Uttar Pradesh" },
  "30": { city: "Jaipur", region: "Rajasthan" },
  "38": { city: "Ahmedabad", region: "Gujarat" },
  "40": { city: "Mumbai", region: "Maharashtra" },
  "41": { city: "Pune", region: "Maharashtra" },
  "45": { city: "Indore", region: "Madhya Pradesh" },
  "50": { city: "Hyderabad", region: "Telangana" },
  "56": { city: "Bengaluru", region: "Karnataka" },
  "60": { city: "Chennai", region: "Tamil Nadu" },
  "68": { city: "Kochi", region: "Kerala" },
  "70": { city: "Kolkata", region: "West Bengal" },
  "75": { city: "Bhubaneswar", region: "Odisha" },
  "78": { city: "Guwahati", region: "Assam" },
  "80": { city: "Patna", region: "Bihar" },
};

export function parsePincode(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  return /^\d{6}$/.test(digits) ? digits : null;
}

export function placeForPincode(pincode: string): PinPlace | null {
  const pin = parsePincode(pincode);
  if (!pin) return null;
  return CITIES[pin.slice(0, 3)] ?? CIRCLES[pin.slice(0, 2)] ?? null;
}

export function recommendCacheKey(termKey: string, pincode?: string): string {
  const pin = pincode && parsePincode(pincode);
  return `${termKey}:${pin ?? "in"}`;
}
