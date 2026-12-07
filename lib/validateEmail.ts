/*
  EMAIL VALIDATION
  Checks format, dots, domain, TLD and common typos.
  (A browser cannot check if the mailbox really exists.)
*/

const COMMON_TYPOS: Record<string, string> = {
  "gmial.com": "gmail.com",
  "gmai.com": "gmail.com",
  "gamil.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.con": "gmail.com",
  "gmail.cm": "gmail.com",
  "yahooo.com": "yahoo.com",
  "yaho.com": "yahoo.com",
  "yahoo.con": "yahoo.com",
  "hotmial.com": "hotmail.com",
  "hotmail.con": "hotmail.com",
  "outlok.com": "outlook.com",
  "outlook.con": "outlook.com",
};

export type EmailResult = { valid: boolean; message: string };

export function validateEmail(email: string): EmailResult {
  const fail = (message: string): EmailResult => ({ valid: false, message });

  if (!email) return fail("Please enter your email address.");
  if (/\s/.test(email)) return fail("Email address cannot contain spaces.");
  if (email.length > 254) return fail("Email address is too long.");

  const parts = email.split("@");

  if (parts.length < 2) return fail("Invalid email: the @ symbol is missing.");
  if (parts.length > 2) return fail("Invalid email: only one @ symbol is allowed.");

  const local = parts[0];
  const domain = parts[1].toLowerCase();

  if (!local) return fail("Invalid email: nothing before the @ symbol.");
  if (local.length > 64) return fail("Invalid email: the part before @ is too long.");
  if (/^\.|\.$|\.\./.test(local)) return fail("Invalid email: check the dots before the @ symbol.");
  if (!/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)) {
    return fail("Invalid email: it contains unsupported characters.");
  }

  if (!domain) return fail("Invalid email: nothing after the @ symbol.");
  if (!domain.includes(".")) return fail("Invalid email: the domain needs a dot, like gmail.com.");
  if (/^\.|\.$|\.\./.test(domain)) return fail("Invalid email: check the dots in the domain.");

  const labels = domain.split(".");

  for (const label of labels) {
    if (!/^[a-z0-9-]{1,63}$/.test(label) || /^-|-$/.test(label)) {
      return fail("Invalid email: the domain name is not valid.");
    }
  }

  const tld = labels[labels.length - 1];

  if (!/^[a-z]{2,}$/.test(tld)) return fail("Invalid email: the ending (like .com) is not valid.");

  if (COMMON_TYPOS[domain]) {
    return fail(`Invalid email: did you mean ${local}@${COMMON_TYPOS[domain]}?`);
  }

  return { valid: true, message: "" };
}
