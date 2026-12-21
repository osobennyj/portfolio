#!/usr/bin/env bash
# Chooses which design of the portfolio is built.
#   SITE_VERSION = v2  the current code ("On the shelf", since December 2026)
#   SITE_VERSION = v1  the previous dark design, taken from the last commit before the redesign
# To switch, change the one word in SITE_VERSION on master. Nothing is lost either way.
set -euo pipefail

V1_COMMIT="70b09164a56016253918779d6d55ab990c29d1fd"

version="$(tr -d '[:space:]' < SITE_VERSION)"
case "$version" in
  v2)
    echo "Building v2 from the current code"
    ;;
  v1)
    echo "Building v1 from $V1_COMMIT"
    rm -rf projects .github/scripts
    git checkout "$V1_COMMIT" -- projects .github/scripts
    ;;
  *)
    echo "SITE_VERSION must be v1 or v2, got: '$version'" >&2
    exit 1
    ;;
esac
