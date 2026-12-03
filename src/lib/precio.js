// Precio con el símbolo del euro donde toca en cada idioma: «45 €» / «€45».
export function precio(n, lang = 'es') {
  return lang === 'en' ? `€${n}` : `${n} €`;
}
