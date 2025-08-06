/* Address utilities */
export function formatAddress(address: {
  street: string,
  city: string,
  state: string,
  zip: string,
  country: string
}): string {
  return `${address.street}, ${address.city}, ${address.state}, ${address.zip}, ${address.country}`;
}

export function isValidZip(zip: string, country: string): boolean {
  const zipRegex = {
    'US': /^\d{5}(-\d{4})?$/,
    'CA': /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/
    // Add more country-specific regex patterns here
  };
  const regex = zipRegex[country];
  if (!regex) {
    throw new Error('Country not supported for ZIP validation');
  }
  return regex.test(zip);
}