# Contexte du Projet : Portfolio Eyam
Il s'agit de mon portfolio personnel. L'objectif principal de ce site est de démontrer mon expertise en tant que développeur Full-Stack pour décrocher une alternance. Le code doit être une vitrine de mes compétences : propre, sécurisé, scalable et visuellement moderne.

## 1. Directives pour l'Agent (Claude Code)
- **Utilisation de context7 :** Avant toute implémentation majeure ou en cas de doute sur une librairie, tu dois IMPÉRATIVEMENT utiliser la commande/l'outil `context7` pour récupérer la documentation technique à jour.
- **Validation :** Ne code jamais une fonctionnalité entière d'un coup. Propose un plan d'action (architecture, design pattern) et attends ma validation avant de générer le code.
- **Réponses :** Sois concis, technique et direct. Pas de blabla inutile.

## 2. Architecture & Maintenabilité (Scalabilité)
- **Modularité :** Chaque composant (UI) et chaque logique (métier) doit être isolé. Si le site passe en dynamique plus tard (ex: ajout d'un back-end Symfony/Laravel ou d'une BDD), le front-end ne doit pas nécessiter une réécriture complète.
- **Nommage :** Utilise des conventions claires et strictes (ex: BEM pour le CSS natif, camelCase pour les variables JS/TS, PascalCase pour les composants).
- **Commentaires :** Documente uniquement le code complexe (le "pourquoi", pas le "comment"). Le code doit être auto-porteur.

## 3. Sécurité Opérationnelle (Zéro Bug)
- **Validation des données :** Toute entrée utilisateur (formulaire de contact, paramètres d'URL) doit être strictement typée, validée et assainie pour éviter les failles XSS et les injections.
- **Gestion des erreurs :** Implémente des "Error Boundaries" ou des blocs try/catch élégants. L'utilisateur ne doit jamais voir une page blanche ou une stack trace d'erreur en production.
- **Variables d'environnement :** Aucune clé API ou donnée sensible ne doit être hardcodée.

## 4. Design & UI/UX (Superbe & Moderne)
- **Palette :** Respecte strictement ma palette de couleurs existante, mais modernise le rendu via les contrastes, les ombres subtiles et les espaces (whitespace).
- **Accessibilité (a11y) :** Contraste suffisant, balises HTML5 sémantiques strictes, attributs `aria` si nécessaire, navigation au clavier fonctionnelle.
- **Performances :** Optimise le chargement (lazy loading des images, minification, pas de re-render inutile). Le site doit viser un score de 100 sur Lighthouse.
- **Responsive :** Approche Mobile First systématique. Le layout doit s'adapter parfaitement à tous les écrans sans casser les animations.

## 5. Commandes Utiles
- Dev : `php artisan serve` + `npm run dev` (admin sur `/admin`)
- Base : `php artisan migrate:fresh --seed` (contenu initial dans `database/seeders/data/`, admin via `ADMIN_EMAIL`/`ADMIN_PASSWORD` du `.env`)
- Tests : `php artisan test`
- Formatage PHP : `vendor/bin/pint`
- Types TS : `npm run typecheck`
- Build : `npm run build` (client + bundle SSR)
- Rendu serveur en local : `php artisan inertia:start-ssr` après le build (`INERTIA_SSR_ENABLED=true`)
- Déploiement alwaysdata : `./deploy.sh setup` (première fois), puis `./deploy.sh` (identifiants dans `.deploy.env`)