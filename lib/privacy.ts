export function maskAccountNumber(value: string | null | undefined) {
  if (!value) return "";
  const digits = value.replace(/\D/g, "");
  if (!digits) return "";
  return `•••• ${digits.slice(-4)}`;
}

/** Menyimpan hanya empat digit terakhir pada bank/wallet. */
export function walletSafeSuffix(value: string) {
  const digits = value.replace(/\D/g, "");
  return digits.slice(-4);
}
