# Portfolio · Eyam RUEL

[![CI](https://github.com/Eyam-Ruel/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/Eyam-Ruel/portfolio/actions/workflows/ci.yml)

**En ligne : [eyam.alwaysdata.net](https://eyam.alwaysdata.net/)**

Portfolio personnel en **Laravel 13 + Inertia v3 + React 19 (TypeScript)**. Tout le contenu (profil, projets, compétences, parcours, liens, CV) est stocké en base et se modifie depuis un panel d'administration. Style minimaliste et neumorphique, mode sombre et mascotte grenouille animée.

## Démarrer

```bash
composer install && npm install
cp .env.example .env && php artisan key:generate
# Renseigner ADMIN_EMAIL et ADMIN_PASSWORD dans .env
php artisan migrate --seed   # schéma + contenu initial + compte admin
php artisan storage:link     # expose les images et le CV envoyés
php artisan serve            # http://localhost:8000
npm run dev                  # dans un second terminal
```

L'administration est sur `/admin`.

| Commande | Rôle |
|---|---|
| `php artisan test` | Tests (accès admin, validation, CRUD, pages publiques, seed) |
| `vendor/bin/pint` | Formatage PHP |
| `npm run typecheck` | Vérification TypeScript |
| `npm run build` | Build client + bundle SSR |

## Architecture

```
app/
  Enums/                    Valeurs fermées (réseaux, illustrations, listes réordonnables)
  Http/Controllers/Admin/   CRUD de l'administration
  Http/Controllers/Site/    Pages publiques (accueil, mentions légales, téléchargement du CV)
  Http/Requests/Admin/      Validation stricte de chaque formulaire
  Http/Resources/           Forme des données envoyées au site public (découplée du schéma)
  Models/                   Modèles Eloquent ; Concerns/HasPosition gère l'ordre d'affichage
  Services/ImageStorage.php Conversion des images envoyées en WebP redimensionné
database/
  migrations/               Schéma normalisé (projets ↔ technologies en N-N, compétences par groupe…)
  seeders/data/             Contenu initial (JSON) et fichiers (images, CV)
lang/fr/validation.php      Messages de validation en français
resources/
  css/                      tokens.css (palette), base.css (reset, utilitaires)
  js/Pages/                 Pages Inertia : Home, Legal, Error, Auth/Login, Admin/*
  js/layouts/               SiteLayout (public), AdminLayout
  js/sections/              Sections de l'accueil (Hero, Projects, About, Contact)
  js/components/site/       Composants du site (dont la mascotte, components/site/frog)
  js/components/admin/      Composants de l'administration (liste réordonnable, éditeur de listes…)
  js/types/                 Types des props (site.ts : public, models.ts : admin)
```

Le site public reçoit ses données sous forme de props Inertia produites par les API Resources : changer le schéma de la base n'impacte pas le front tant que les Resources gardent leur forme.

## Formulaire de contact

Chaque message est enregistré en base puis envoyé par mail (« Répondre à » = le visiteur). Si l'envoi échoue, il reste consultable dans **Admin › Messages** : aucun message n'est perdu. Protections : validation serveur, pot de miel, 5 messages par heure et par IP, contenu échappé dans le mail.

Destinataire : `MAIL_CONTACT_RECIPIENT`, ou l'e-mail du profil s'il est vide.

## Déploiement (alwaysdata)

1. Créer un compte alwaysdata **dédié** au portfolio et une clé d'API Resend.
2. `cp .deploy.env.example .deploy.env` puis remplir les identifiants (fichier ignoré par git).
3. `./deploy.sh setup` : configure le compte via l'API (PHP, MySQL, site en HTTPS, SSH), envoie le code, crée le `.env` de production, la base et le compte admin.
4. Ensuite, pour chaque mise à jour : `./deploy.sh` (build, envoi, migrations, caches).

La CI GitHub (`.github/workflows/ci.yml`) vérifie le formatage, les types, le build et les tests à chaque push.

## Rendu serveur (SSR) et SEO

- Les balises SEO (description, Open Graph, canonical) sont rendues par Blade : elles sont lues par tous les robots, même sans SSR.
- Le SSR Inertia est optionnel : `INERTIA_SSR_ENABLED=true` puis `php artisan inertia:start-ssr` (process Node). Sans lui, la page se rend côté client.
- L'administration est exclue de l'indexation (`noindex`).

## Accessibilité et performance

- Contrastes WCAG AA dans les deux thèmes, lien d'évitement, focus visible, menu mobile avec `inert` et fermeture par Échap.
- Formulaires avec labels visibles, erreurs reliées par `aria-describedby`, résumé des erreurs annoncé.
- Animations désactivées avec `prefers-reduced-motion` ; GSAP chargé après le contenu, côté client uniquement.
- Images en WebP avec dimensions fixées (pas de décalage de mise en page), lazy loading hors projet mis en avant.
