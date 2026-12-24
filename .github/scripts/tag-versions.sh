#!/usr/bin/env bash
# Tags the version of every design system that has no tag yet, as <system>-vX.Y.Z.
# The version is read from the version badge in the system's README.
# A tag that already exists is left alone: it is never moved or deleted.
set -euo pipefail

remote="${1:-origin}"
commit="$(git rev-parse HEAD)"
existing="$(git ls-remote --tags "$remote")"
failed=0

for manifest in */design-system.json; do
  system="${manifest%/*}"
  version="$(grep -oE 'badge/version-v[0-9]+\.[0-9]+\.[0-9]+-' "$system/README.md" | sed -E 's|badge/version-v(.*)-|\1|' | sort -u || true)"
  if ! [[ "$version" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "$system: no single version found in $system/README.md"
    failed=1
    continue
  fi
  tag="$system-v$version"
  if grep -qxE "[0-9a-f]+[[:space:]]refs/tags/${tag//./\\.}" <<<"$existing"; then
    echo "$tag: already there"
  elif git push "$remote" "$commit:refs/tags/$tag"; then
    echo "$tag: created on $commit"
  else
    echo "$tag: could not be created"
    failed=1
  fi
done

exit "$failed"
