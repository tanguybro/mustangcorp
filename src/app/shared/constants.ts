// Compte admin exclu du classement (et du calcul de rang) car ce n'est pas un joueur.
export const RANKING_EXCLUDED_EMAIL = 'tanguy.brouassin@gmail.com';

// Compte pour qui l'inscription aux jeux est gratuite.
export const FREE_REGISTRATION_EMAIL = 'losegoabel@gmail.com';

// Seul compte autorisé à accéder à la partie admin du site.
export const ADMIN_EMAIL = 'tanguy.brouassin@gmail.com';

// Promo boutique : s'applique automatiquement jusqu'à `endsAt` (exclu).
export const SHOP_PROMO = {
  label: 'Promo de Noël',
  discount: 0.5,
  endsAt: new Date('2026-12-26T00:00:00+01:00'),
};
