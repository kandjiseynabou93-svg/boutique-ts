const formateurPrix = new Intl.NumberFormat("fr-SN", {
  style: "currency",
  currency: "XOF",
});

export function formatPrix(prix: number): string {
  return formateurPrix.format(prix);
}