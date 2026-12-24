export function deltaTSeconds(centuries, msPerDayPerCy = 1.7) {
  // Average slowing over [0, T] = 0.5 * rate * T ms/day; * 36525 days/century * T centuries / 1000
  return 0.5 * (msPerDayPerCy / 1000) * 36525 * centuries * centuries;
}
