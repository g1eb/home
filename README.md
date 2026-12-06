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

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every
push to `main`. In the repository settings, set Pages > Source to
"GitHub Actions". For g1eb.com, add a `public/CNAME` file containing `g1eb.com`.
