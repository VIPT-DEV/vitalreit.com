# vitalreit.com CMS (Strapi 5)

## Content model

Schemas live in code: `src/api/<type>/content-types/<type>/schema.json` and `src/components/<category>/<name>.json`. Change them through a pull request, not in the admin's Content-Type Builder (it is read-only on Strapi Cloud production). After a schema change, run `npx strapi ts:generate-types` (or `npm run develop`, which does it automatically) and commit `types/generated/`.

Every type has Draft & Publish and Internationalization (i18n) turned on. Text fields are translated per language; dropdowns, dates and most images are shared across languages.

| Type | Kind | Used for |
| --- | --- | --- |
| Page | Collection | Every fixed URL except `/` and `/contact`, found by its `path` (e.g. `/investors/governance`). On listing pages it holds the title, intro and SEO; the site adds the list. |
| Homepage | Single | `/` |
| Contact | Single | `/contact` |
| Global | Single | Site name, header and footer menus, default SEO |
| Person | Collection | `/about/leadership-board/[slug]` |
| Leadership Group | Collection | Groups on the Leadership & Trustees page; members are shown in the order set in the group |
| Property | Collection | `/portfolio/[slug]`. Status "Completed" lists it under Our Properties; any other status under Developments. Slugs `our-properties` and `developments` are reserved. |
| News & Events | Collection | `/investors/news-events/[slug]` |
| Report / Filing | Collection | `/investors/reports-filings` |
| Glossary Term | Collection | `/glossary` |

| Component | Used for |
| --- | --- |
| `shared.seo` | Meta title, description, share image, noindex |
| `shared.link` | One menu link (label, URL, open in new tab) |
| `blocks.rich-text` | Placeholder page block until the wireframes define the real blocks |

Slugs and page paths must be lowercase letters, numbers and hyphens. Strapi only enforces this when an entry is published, so drafts can be saved while they are being fixed.

# 🚀 Getting started with Strapi

Strapi comes with a full featured [Command Line Interface](https://docs.strapi.io/dev-docs/cli) (CLI) which lets you scaffold and manage your project in seconds.

### `develop`

Start your Strapi application with autoReload enabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-develop)

```
npm run develop
# or
yarn develop
```

### `start`

Start your Strapi application with autoReload disabled. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-start)

```
npm run start
# or
yarn start
```

### `build`

Build your admin panel. [Learn more](https://docs.strapi.io/dev-docs/cli#strapi-build)

```
npm run build
# or
yarn build
```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project including [Strapi Cloud](https://cloud.strapi.io). Browse the [deployment section of the documentation](https://docs.strapi.io/dev-docs/deployment) to find the best solution for your use case.

```
yarn strapi deploy
```

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
