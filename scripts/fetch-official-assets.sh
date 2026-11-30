#!/bin/sh
# Downloads the Habbo artwork the official theme uses. The files belong to
# Sulake, so they stay out of git. Set HABBO_PROXY (for example
# socks5h://127.0.0.1:1080) when habbo.com blocks the build machine.
set -eu

target="themes/official/public/official/habbo"
base="https://images.habbo.com/habbo-web/america/en/assets/images"

mkdir -p "$target"

fetch() {
  [ -s "$target/$2" ] && return
  curl -fsSL ${HABBO_PROXY:+--proxy "$HABBO_PROXY"} -A "Mozilla/5.0" \
    -o "$target/$2.part" "$base/$1"
  mv "$target/$2.part" "$target/$2"
}

fetch sprite.ddeb5dc6.png sprite.png
fetch sprite@2x.058b42c3.png sprite@2x.png
fetch backgrounds/hotel.c5bc8f85.png hotel.png
fetch teaser_registration.5cc2a11b.png teaser-registration.png

# The hotel's own furniture: the white podium in three heights.
furni="${HOTEL_FURNI_URL:-https://assets.plusemu.dev/assets/furniture}"

if [ ! -s "$target/podium.png" ]; then
  curl -fsSL -o "$target/podium.nitro" "$furni/track12_ele_podium2.nitro"
  node "$(dirname "$0")/extract-nitro-sheet.mjs" "$target/podium.nitro" "$target/podium.png"
  rm -f "$target/podium.nitro"
fi
