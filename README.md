# Ethan Saux — Portfolio

Code source de **[ethansaux.fr](https://ethansaux.fr)**, le portfolio d’Ethan Saux, développeur full-stack web et mobile basé à Paris.

Le site présente mes projets en production, mon parcours et mes compétences, avec deux études de cas détaillées :

- **[Songspot](https://ethansaux.fr/projects/songspot)** : un blind test musical à jouer seul ou en duel, avec plus de 60 000 inscrits sur iOS, Android et le Web.
- **[Cinemap](https://ethansaux.fr/projects/cinemap)** : la carte de plus de 3 000 cinémas en France et de leurs séances, avec un backend Rust et une PWA Svelte.

## Stack

- [Next.js 16](https://nextjs.org) (App Router) et React 19, en TypeScript.
- Tailwind CSS 4 et CSS global.
- Pages rendues côté serveur, avec métadonnées, sitemap, `robots.txt`, image Open Graph et données structurées schema.org.
- Contenu défini dans le dépôt : aucune base de données ni backend séparé.
- Auto-hébergé : image Docker construite par GitHub Actions et déployée sur un VPS derrière Nginx.

## Lancer le projet

Prérequis : Node.js 20.9 ou plus récent et [Bun](https://bun.sh) 1.3. Bun installe les dépendances et lance les scripts ; Next.js tourne sur Node.js.

```bash
bun install
bun run dev
```

Le site est accessible sur [localhost:3000](http://localhost:3000).

Les URL absolues (métadonnées, sitemap, `robots.txt`) utilisent `NEXT_PUBLIC_SITE_URL`, et `http://localhost:3000` par défaut. Pour en changer, la définir dans `.env.local`, sans slash final (voir `.env.example`).

| Commande | Usage |
| --- | --- |
| `bun run dev` | Serveur de développement. |
| `bun run build` | Build de production. |
| `bun run start` | Servir le build de production. |
| `bun run lint` | ESLint. |
| `bun run typecheck` | Vérification TypeScript (lancer `bunx next typegen` avant, sur une installation neuve). |
| `python3 -m unittest discover -s tests` | Tests des scripts de déploiement. |

## Organisation

```text
src/
  app/          Pages, layout, sitemap, robots.txt et image Open Graph
  components/   En-tête, pied de page, blocs projets et galerie
  data/         Contenu du site : identité, parcours, projets, données structurées
  assets/       Captures importées par les pages
public/         Logos, captures de la galerie et CV (FR et EN)
deploy/         Modèle de configuration Nginx
scripts/        Scripts de déploiement et de gestion du registre d’images
tests/          Tests des scripts de déploiement
```

L’essentiel du contenu se modifie dans `src/data/` : `site.ts` pour l’identité et les contacts, `profile.ts` pour le parcours et les compétences, `projects.ts` pour les projets. Le texte détaillé d’une étude de cas est dans `src/app/projects/<projet>/page.tsx` ; une nouvelle page projet doit aussi être ajoutée à `src/app/sitemap.ts`.

## Déploiement

Chaque push sur `main` lance le lint, les tests, le build d’une image Docker publiée sur un registre GHCR privé, puis son déploiement sur le VPS avec contrôle de santé et retour arrière automatique. Le détail se trouve dans [docs/deploiement.md](docs/deploiement.md).

## Contact

[contact@ethansaux.fr](mailto:contact@ethansaux.fr) · [LinkedIn](https://www.linkedin.com/in/ethan-saux) · [GitHub](https://github.com/Eowiin)
