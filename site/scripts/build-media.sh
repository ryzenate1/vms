#!/usr/bin/env bash
# WebP only (supported by all current browsers); only the OG image is JPEG for social scrapers.
# Builds web derivatives from the untouched originals in ../assets (never modified).
# Strips all metadata (incl. GPS), auto-orients, writes responsive WebP + one JPEG fallback.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/../../assets" && pwd)"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/media"
mkdir -p "$OUT"

# source-file | web-name | max width
MAP=(
"IMG_8764.jpg|jcb-backhoe-digging-beside-block-wall|2400"
"IMG_8762.jpg|jcb-backhoe-operator-cab-closeup|2400"
"IMG_8763.jpg|jcb-backhoe-bucket-in-spoil-heap|2400"
"IMG_8765.jpg|jcb-backhoe-bucket-raised-over-spoil|2400"
"IMG_8766.jpg|jcb-backhoe-working-along-wall|2400"
"PHOTO-2026-10-19-19-09-43.jpg|jcb-loader-handling-aggregate|1600"
"PHOTO-2026-10-19-19-09-44 2.jpg|jcb-operator-cab-beside-metal-sheet-fence|1600"
"PHOTO-2026-10-19-19-09-44.jpg|jcb-loader-bucket-on-site-track|1600"
"PHOTO-2026-10-19-19-11-23.jpg|jcb-backhoe-excavating-around-concrete-ring|1600"
"PHOTO-2026-10-19-21-56-07.jpg|jcb-backhoe-foundation-site-wide|1280"
"PHOTO-2026-10-19-21-56-21.jpg|jcb-backhoe-beside-block-foundation-wall|1280"
"PHOTO-2026-10-19-19-09-05.jpg|night-excavation-under-floodlights-pit|1600"
"PHOTO-2026-10-19-19-09-21.jpg|night-excavation-under-floodlights-bucket|1600"
)
WIDTHS=(480 800 1200 1800 2400)
for row in "${MAP[@]}"; do
  IFS='|' read -r f name max <<<"$row"
  for w in "${WIDTHS[@]}"; do
    [ "$w" -gt "$max" ] && continue
    magick "$SRC/$f" -auto-orient -strip -resize "${w}x" -quality 68 -define webp:method=6 "$OUT/$name-$w.webp"
  done
  [ "$max" -lt 2400 ] && magick "$SRC/$f" -auto-orient -strip -resize "${max}x" -quality 68 -define webp:method=6 "$OUT/$name-$max.webp"
  echo "$name $(magick identify -format '%wx%h' "$SRC/$f")"
done
# Open Graph image (1200x630 crop of the hero, JPEG for scrapers)
magick "$SRC/IMG_8764.jpg" -auto-orient -strip -resize 1200x630^ -gravity center -extent 1200x630 -quality 82 "$OUT/og-vms-jcb-earthmoving.jpg"

# Video: long night clip is only upright for ~14s, then the phone rotates. Trim, keep original resolution.
ffmpeg -v error -y -ss 0 -t 14 -i "$SRC/VIDEO-2026-10-19-22-01-00.mp4" -c:v libx264 -crf 26 -preset slow -pix_fmt yuv420p -an -movflags +faststart "$OUT/night-excavation-floodlit-jcb.mp4"
ffmpeg -v error -y -ss 3 -i "$SRC/VIDEO-2026-10-19-22-01-00.mp4" -frames:v 1 -q:v 3 /tmp/vms-poster.jpg
magick /tmp/vms-poster.jpg -strip -quality 80 "$OUT/night-excavation-floodlit-jcb-poster.webp"
ls -la "$OUT" | awk '{s+=$5} END {print "total bytes:", s}'
