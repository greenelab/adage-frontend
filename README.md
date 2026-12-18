![](https://github.com/greenelab/adage-frontend/workflows/ci/badge.svg)

<p align="center">
  <img width="100" height="100" src="https://raw.githubusercontent.com/greenelab/adage-frontend/master/src/images/logo.svg?sanitize=true">
</p>

## Adage front end

[~ Use the app ~](https://adage.greenelab.com)

Adage is a tool that helps you explore gene expression data and discover new insights from machine learning models.
This repository contains the code for the "front end", ie the web app itself.
The "back end", where the model data is loaded and then provided to the web app, can be found [here](https://github.com/greenelab/adage-backend).

## Local development and release

Use Node 24 and npm. Install the committed lock with `npm ci --ignore-scripts`.
Run `npm start` for a loopback-only preview and `npm run build` to populate
`build/`. The build uses Rsbuild. Public strings in .env ship to browsers.
Keep credentials out of client code and configuration.

Pull requests build with read-only repository permissions. Only pushes to master
publish the resulting artifact to gh-pages, in a separate job. Check the staged
site before merging. To roll back, revert the change and publish a fresh build.

Run `npm test` to check the UI and numerical fixtures. Pull requests must
increase the package version. Check direct navigation, model selection, gene
lookup and a worker calculation in staging. The supported public site is served
at the domain root. The API must allow that origin. For local testing use a
local backend with the matching development origin in cors_allowed_origins.

The client queries the ADAGE API for model and gene data. For enrichment,
the browser requests gene sets from `https://mygeneset.info/v1/query` using
the organism taxonomy ID. The enrichment calculation runs locally. This
request does not include the user's gene list or selected signature.

Anyone receiving a shared link can see the selections encoded in it.
Keep sensitive inputs out of URLs.
The build has no analytics, session recording or browser error reporting.
