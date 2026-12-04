# pxml-website

The website for pxml, served at https://pxml.junaid.guru.

- `public/` is the static site: `index.html`, styles in `css/` (tokens, base, components, home, sky), ES modules in
  `js/` (one per behaviour, wired by `main.js`) and example thumbnails in `images/examples/`.
- `/playground` is the pxml playground. Firebase Hosting passes it to a Cloud Run service that runs the released
  `ghcr.io/poly-glot/pxml` image.
- Releases of the `pxml` binaries are published on this repository's Releases page.

## Run it locally

`./start.sh` runs the site and the playground in Docker at http://localhost:8000. nginx serves `public/` and passes
`/playground` to the same pxml image the deploy uses, so the links between them work as they do live. The pxml version
comes from `PXML_VERSION` in the deploy workflow, and the script writes it to `.env` so `docker compose logs`, `ps` and
`down` work too. Edits to `public/` show on reload, because nothing is cached. Set `PORT` to use another port.

## Deploy

A push to `main` deploys. The workflow copies the image named by `PXML_VERSION` in `.github/workflows/deploy.yml` into
Artifact Registry, deploys it to Cloud Run, and then deploys `public/` to Firebase Hosting. The Cloud Run deploy also
passes the playground its arguments: the base path `/playground`, a 55-second limit on PDF builds, and the host names it
answers to, which are the public names and the service's own Cloud Run names. They go in as one shell command, because
`gcloud` refuses an option repeated inside `--args`, and the playground takes one `--host` for each name.

To ship a new pxml release, change `PXML_VERSION` and push.

The Cloud Run service, the Hosting site, the custom domain and the deploy identity are defined in the `firebase-cloud`
repository. The workflow needs two repository secrets from it, `WIF_PROVIDER` and `GCP_SA_EMAIL`, and one repository
variable, `GCP_PROJECT_ID`.
