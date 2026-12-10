# Maître Sanae

Site vitrine en français d’un cabinet d’avocat à Casablanca. React en JavaScript, Vite, Tailwind CSS et Lucide React.

## Installation et développement

Utiliser Node.js 22 ou plus récent, puis lancer les commandes depuis la racine du projet.

```sh
npm ci
npm run dev
```

Vite affiche l’adresse de développement dans le terminal. Si PowerShell bloque `npm.ps1`, utiliser `npm.cmd ci` et `npm.cmd run dev`.

## Configuration

Copier `.env.example` dans `.env.local`. Les variables `VITE_` sont publiques. Les identifiants d’un service d’envoi doivent rester côté serveur.

| Variable | Utilisation |
| --- | --- |
| `SITE_URL` | URL HTTPS officielle de l’accueil, sans sous-chemin. Le build l’utilise pour l’URL canonique, Open Graph et le sitemap. |
| `SITE_OG_IMAGE`, `SITE_OG_IMAGE_ALT` | Facultatif. Visuel de partage présent dans `public/` et texte alternatif. Utiliser un chemin comme `/images/partage.webp`. |
| `VITE_CABINET_ADDRESS`, `VITE_CABINET_HOURS` | Adresse et horaires publics vérifiés. |
| `VITE_CABINET_PHONE`, `VITE_CABINET_EMAIL` | Téléphone et email professionnels vérifiés. |
| `VITE_CABINET_WHATSAPP` | Numéro WhatsApp professionnel au format international, par exemple au format `+indicatif numéro`. |
| `VITE_CABINET_CONTACT_ENDPOINT` | Chemin de l’API sur le même domaine, ou URL HTTPS de l’API. |

Les textes généraux se modifient dans `src/content.js`. Les fiches par domaine sont dans `src/expertises.js`. Le site sélectionne les photos fournies lorsqu’elles sont présentes dans `public/images/avocate.png` (ou `.jpg`/`.webp`) et `public/images/cabinet-office.webp`. Pour les témoignages, renseigner `testimonials.config.js` uniquement avec des citations dont l’authenticité et l’autorisation de publication ont été confirmées.

### Formulaire de contact

Le formulaire envoie un `POST` JSON avec `name`, `phone`, `email`, `subject`, `message` et `consent`. L’API valide les données côté serveur et renvoie un statut HTTP 2xx avec `{"accepted":true}` après avoir accepté la demande. Si le service se trouve sur une autre origine, configurer CORS sur l’API pour autoriser le domaine officiel. Sans API configurée, l’envoi reste indisponible. Les liens d’appel et WhatsApp dépendent des numéros professionnels renseignés.

## Compilation et déploiement

```sh
npm run build
npm run preview
```

La compilation produit un site statique dans `dist/`. L’accueil, le cabinet, les expertises et le contact sont pré-rendus dans `index.html`, `le-cabinet/index.html`, `expertises/index.html` et `contact/index.html`. Les six fiches sont générées dans `expertises/<domaine>/index.html`. React hydrate ce HTML pour activer le menu, les dialogues et le formulaire. Aucun serveur Node n’est nécessaire pour héberger ces fichiers statiques. La commande `preview` sert uniquement à vérifier la compilation localement.

Déployer le contenu de `dist/` à la racine du domaine HTTPS officiel. Servir `robots.txt` et `sitemap.xml` directement, renvoyer un statut 404 pour les chemins inconnus et router l’API de contact vers son service. Activer la compression HTTP et la mise en cache longue des fichiers versionnés dans `/assets/`. Servir chaque chemin de navigation avec son `index.html`. Le sitemap liste les pages principales et les six fiches canoniques. Les paramètres de présélection du formulaire se rattachent à la page Contact.

La balise canonique, l’URL de partage et `sitemap.xml` utilisent `SITE_URL` ou, sur Vercel, le domaine de production fourni par la plateforme. Si aucun domaine n’est disponible, le build permet un aperçu local et génère `robots.txt`. Les données `LegalService` incluent les coordonnées renseignées et omettent les champs inconnus.

## Audit local

Après la compilation et le lancement de l’aperçu, lancer Lighthouse sur l’URL imprimée par Vite. Le deuxième audit utilise le profil ordinateur.

```sh
npx lighthouse http://localhost:4173/ --output=html
npx lighthouse http://localhost:4173/ --preset=desktop --output=html
```

Les scores locaux varient selon l’ordinateur et les conditions de mesure. Les performances de l’hébergement se mesurent sur le domaine après le déploiement.

Mesure locale avec Lighthouse 13.7.0 sur `dist/` :

| Profil | Performance | Accessibilité | Bonnes pratiques | SEO |
| --- | ---: | ---: | ---: | ---: |
| Mobile | 98 | 100 | 100 | 100 |
| Ordinateur | 100 | 100 | 100 | 100 |

Le CLS mesuré était de 0 sur les deux profils. Ces mesures portent sur l’aperçu local.

Références techniques : [plan de site Google Search Central](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), [type LegalService de Schema.org](https://schema.org/LegalService), [calcul des scores Lighthouse](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring).
