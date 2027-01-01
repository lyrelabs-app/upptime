# LyreLabs status

[Status page](https://lyrelabs-app.github.io/upptime/) · [Infrastructure](https://github.com/lyrelabs-app/infrastructure)

<!--start: status pages-->
Upptime adds the first summary after a monitoring run.
<!--end: status pages-->

## Configure monitoring

Each directory under `apps` contains a list of checks. The Core checks cover shared servers. The LyreLabs checks cover the public site, workspace and recipe registry. The TeXlyre checks cover its workspace and package lookup. The package check uses HEAD to verify that the mounted tree contains the article class.

Run `npm ci` with Node.js 24, then `npm run build` and `npm test`. Commit the generated Upptime configuration with changes to the site lists or schedules. The workflows read that file directly.

The default checks use the endpoints configured in the applications. The proxy returns HTTP 400 and a missing URL message for requests without a target. The WebSocket relay has no public endpoint yet. Its local check still runs.

For a deployment of the infrastructure stack, set `BASE_DOMAIN` and `PAGES_URL` for both commands. This selects the service health routes and includes the WebSocket relay. Update the navigation in [settings.yml](settings.yml) for a different site.

## Check a local deployment

Run `npm run test:local` with the infrastructure services running. Add `-- --texlyre` to check the mounted distribution. Export any custom port variables from the infrastructure configuration first.

## Publish the status site

This repository uses the [Upptime template](https://github.com/upptime/upptime). Select GitHub Actions as the Pages source and run Setup CI after changing the endpoints. The workflows use the repository token to record history, manage incidents and deploy Pages. Dependabot checks action versions. Review upstream workflow changes before applying them so the deployment permissions and the Pages source stay consistent.
