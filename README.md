# Personal website

One-page site for Gleb Satyukov. React, Vite and GSAP.

## Run it

    npm install
    npm run dev

## Edit the content

Everything on the page comes from `src/data.js`: the intro, the project cards,
teaching and publications.

- When a project moves to GitHub Pages, set its `demo` URL. The card then links
  to the live demo and shows a separate Code link.
- To use a screenshot instead of the drawn thumbnail, put the image in
  `public/previews/` and set `image: './previews/name.png'` on the project.
- Add `url` to a publication to make its title a link.

## Deploy

    npm run deploy

This builds the site and pushes the contents of `dist/` to the `gh-pages`
branch, which GitHub Pages serves. The branch is created on the first run.
In the repository settings, set Pages > Source to "Deploy from a branch" and
pick `gh-pages`.
