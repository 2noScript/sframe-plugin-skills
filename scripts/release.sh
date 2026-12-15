#!/usr/bin/env bash
set -euo pipefail

version=$(jq -er '.version | strings' plugin.json)
id=$(jq -er '.id | strings' plugin.json)
name=$(jq -er '.name | strings' plugin.json)
tag="v$version"
tag_ref="refs/tags/$tag"
number='(0|[1-9][0-9]*)'
identifier="($number|[0-9]*[A-Za-z-][0-9A-Za-z-]*)"
segment='[a-z0-9]([a-z0-9-]*[a-z0-9])?'

[[ "$version" =~ ^$number\.$number\.$number(-$identifier(\.$identifier)*)?$ ]]
[[ "$id" =~ ^$segment(\.$segment)+$ ]]
[[ "$(jq -er '.kind' plugin.json)" == skills_pack ]]
[[ "$(jq -er '.repository' plugin.json)" == "$GITHUB_SERVER_URL/$GITHUB_REPOSITORY" ]]
jq -e '.manifest_version == 1 and .api_version == 1 and (has("clips") | not) and (has("catalog") | not)' plugin.json >/dev/null

if [[ "$GITHUB_REF_TYPE" == tag ]]; then
  [[ "$GITHUB_REF_NAME" == "$tag" ]]
elif [[ "$BEFORE_SHA" != 0000000000000000000000000000000000000000 ]]; then
  git cat-file -e "$BEFORE_SHA^{commit}"
  if git cat-file -e "$BEFORE_SHA:plugin.json" 2>/dev/null; then
    previous=$(git show "$BEFORE_SHA:plugin.json" | jq -er '.version | strings')
    if [[ "$previous" == "$version" ]]; then
      echo "Plugin version unchanged ($version)"
      exit 0
    fi
  fi
fi

test -s skills/README.md
test -s skills/sframe-reverse-video/SKILL.md
test -s skills/sframe-remotion-migration/SKILL.md
test -s skills/sframe-chibi-story/SKILL.md
test -s skills/sframe-halfway-animated/SKILL.md
test -s skills/sframe-script-casting/SKILL.md
test -s skills/sframe-character-bible/SKILL.md
test -s skills/sframe-director-cinematography/SKILL.md
test -s skills/sframe-auto-qa-polish/SKILL.md
test -s skills/sframe-photo-to-chibi/SKILL.md
test -s skills/sframe-scene-builder/SKILL.md
git ls-tree -r "$GITHUB_SHA" -- plugin.json LICENSE skills | awk '$1 !~ /^100(644|755)$/ {exit 1}'
asset="$RUNNER_TEMP/$id-$version.zip"
git archive --format=zip --output="$asset" "$GITHUB_SHA" -- plugin.json LICENSE skills
unzip -tq "$asset"

if git show-ref --verify --quiet "$tag_ref"; then
  [[ "$(git rev-parse "$tag_ref^{commit}")" == "$GITHUB_SHA" ]]
else
  git push origin "$GITHUB_SHA:$tag_ref"
fi

publish=(gh release create "$tag" --repo "$GITHUB_REPOSITORY" --verify-tag --title "$name $version")
if [[ "$version" == *-* ]]; then
  publish+=(--prerelease)
fi
"${publish[@]}" "$asset" --notes "SFrame agent skills pack. The ZIP supports all desktop platforms."
