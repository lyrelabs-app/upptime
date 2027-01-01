# LyreLabs status

[Status page](https://lyrelabs-app.github.io/upptime/) · [Infrastructure](https://github.com/lyrelabs-app/infrastructure)

<!--start: status pages-->
Upptime adds the first summary after a monitoring run.
<!--end: status pages-->

## Configure monitoring

Each directory under `apps` contains a list of checks. The Core checks cover shared servers. The LyreLabs checks cover the public site, workspace and recipe registry. The TeXlyre checks cover its workspace and package lookup. The package check uses HEAD to verify that the mounted tree contains the article class.

Run `npm ci` with Node.js 24, then `npm run build` and `npm test`. Commit the generated Upptime configuration with changes to the site lists or schedules. The workflows read that file directly.

The deployment defaults use `lyrelabs.app` for server subdomains and `https://lyrelabs-app.github.io` for Pages. Set `BASE_DOMAIN` and `PAGES_URL` for both commands when deploying elsewhere. Update the navigation in [settings.yml](settings.yml) for a different Pages site. Enable the package check only where the optional TeXlyre profile is deployed.

## Check a local deployment

Run `npm run test:local` with the infrastructure services running. Add `-- --texlyre` to check the mounted distribution. Export any custom port variables from the infrastructure configuration first.

The supplied Upptime workflows publish the status site under `/upptime`. Configure Pages and the workflow token in the destination repository before enabling the scheduled checks.
