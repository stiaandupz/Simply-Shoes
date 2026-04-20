# Inventory Demo

This is a small Angular interview app for managing inventory items.

It includes:
- item listing
- item details
- search, filters, sorting, and pagination
- create item flow
- edit item flow
- delete confirmation
- responsive layout for desktop and mobile

## Run the app

The Angular project is inside the `app` folder, so go there first.

```bash
cd app
npm install
ng serve
```

Then open:

```text
http://localhost:4200
```

## Routes

- `/` → redirects to `/items`
- `/items` — items list
- `/items/new` — create item
- `/items/:id` — item details
- `/items/:id/edit` — edit item
- any unknown route redirects to `/items`

## Project structure

```text
TECHNICAL ASSESSMENT/
├── .vscode/
└── app/
    ├── .angular/
    ├── .vscode/
    ├── node_modules/
    ├── public/
    ├── src/
    │   ├── app/
    │   │   ├── core/
    │   │   │   ├── demo-data/
    │   │   │   │   └── items.demo.data.ts
    │   │   │   ├── models/
    │   │   │   │   └── ItemModel.ts
    │   │   │   └── services/
    │   │   │       └── item.service.ts
    │   │   ├── features/
    │   │   │   └── items/
    │   │   │       └── pages/
    │   │   │           ├── item-create-page/
    │   │   │           ├── item-detail-page/
    │   │   │           ├── item-edit-page/
    │   │   │           └── items-list-page/
    │   │   ├── layouts/
    │   │   │   ├── confirmation-popup/
    │   │   │   └── sidebar/
    │   │   ├── app.config.server.ts
    │   │   ├── app.config.ts
    │   │   ├── app.html
    │   │   ├── app.routes.server.ts
    │   │   ├── app.routes.ts
    │   │   ├── app.scss
    │   │   ├── app.spec.ts
    │   │   └── app.ts
    │   ├── index.html
    │   ├── main.server.ts
    │   ├── main.ts
    │   ├── server.ts
    │   └── styles.scss
    ├── .editorconfig
    ├── .gitignore
    ├── .prettierrc
    ├── angular.json
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.app.json
    ├── tsconfig.json
    └── tsconfig.spec.json
```

## Architecture

I kept the structure feature-based so it stays easy to read and easy to extend.

- `core` contains shared app logic like demo data, models, and services
- `features/items/pages` contains the route-level pages for the item flow
- `layouts` contains shared layout pieces like the sidebar, and confirmation popup

I chose this because it keeps shared logic separate from page logic without making the app too complex for the size of the project.

## Why I used demo data

I used `core/demo-data/items.demo.data.ts` to keep the app simple for the interview and to make the UI fully testable without needing a backend.

That made it easier to focus on:
- component structure
- routing
- forms and validation
- filtering, sorting, and pagination
- responsive layout

I kept the item logic in `core/services/item.service.ts`, so the demo data can be replaced with API calls later without needing to rewrite the page components.

## Notes

I used Angular Material to move quickly and keep the UI consistent.

I used Reactive Forms because the create and edit flows are step-based and validation is easier to manage that way.

The data flow is intentionally simple for the interview app, with logic kept in a service so it would be easy to swap for a real API later.

## What I would improve

Given more time, I would:

- connect the app to a real backend
- add more test coverage
- improve mobile table UX further
- add stronger error and empty states
- clean up repeated constants and shared config