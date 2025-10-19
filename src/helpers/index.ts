export default function formatCurrency(amount: number): string {
  // Crear un formateador de moneda para Bolivia
  const formatBo = new Intl.NumberFormat("es-BO", {
    style: "currency",
    currency: "BOB",
    currencyDisplay: "symbol", // Muestra el símbolo ($ o B$)
  });

  // Formatear el número
  const numeroFormateado = formatBo.format(amount);

  return numeroFormateado;
}
