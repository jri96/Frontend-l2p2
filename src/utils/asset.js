/*
 * Maakt van een pad uit de map /public een werkende link,
 * ook als de site in een submap staat (zoals op GitHub Pages).
 *   asset('/projecten/jamin.png') → '/Frontend-l2p2/projecten/jamin.png'
 * Volledige url's (https://...) blijven ongewijzigd.
 */
export default function asset(pad) {
  if (!pad || /^https?:\/\//.test(pad)) return pad
  return import.meta.env.BASE_URL + pad.replace(/^\//, '')
}
