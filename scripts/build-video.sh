#!/usr/bin/env bash
# Transcodes the client's 4K HLG iPhone clips (../assets/IMG_8767/8768/8770/8841.mov) into small SDR web files.
# - HLG (BT.2020) is converted to SDR BT.709 with an explicit lutrgb tonemap (this ffmpeg build has no zscale).
# - All metadata (incl. GPS location tags) is dropped; audio removed; faststart for streaming.
# Originals are never modified.
set -euo pipefail
SRC="$(cd "$(dirname "$0")/../../assets" && pwd)"
OUT="$(cd "$(dirname "$0")/.." && pwd)/public/media/video"
STILLS="$(cd "$(dirname "$0")/.." && pwd)/public/media"
mkdir -p "$OUT"

W=0.42
HLG="if(lte(val/65535,0.5),pow(val/65535,2)/3,(exp((val/65535-0.55991073)/0.17883277)+0.28466892)/12)"
X="(($HLG)/$W)"
S1="min(1,($X/(1+0.12*$X))*1.12)"
CURVE="65535*if(lt($S1,0.018),4.5*$S1,1.099*pow($S1,0.45)-0.099)"
GAMUT="colorchannelmixer=rr=1.4:rg=-0.35:rb=-0.05:gr=-0.08:gg=1.1:gb=-0.02:br=-0.02:bg=-0.08:bb=1.1"
tm() { # $1 = output width
  echo "scale=$1:-2:in_color_matrix=bt2020:out_color_matrix=bt2020:flags=accurate_rnd,format=gbrp16le,lutrgb=r='$CURVE':g='$CURVE':b='$CURVE',$GAMUT"
}

# name | source | start | duration
CLIPS=(
"dig-sand-beside-block-channel|IMG_8768|8|12"
"backhoe-sand-pile|IMG_8767|0|4.3"
"loader-hauling-soil|IMG_8770|0|13"
"loader-and-crew-on-site|IMG_8770|24|12"
"backhoe-handling-concrete-rings|IMG_8841|0|14"
)
for row in "${CLIPS[@]}"; do
  IFS='|' read -r name src ss dur <<<"$row"
  echo ">> $name"
  ffmpeg -v error -y -ss "$ss" -t "$dur" -i "$SRC/$src.mov" \
    -vf "fps=30,$(tm 1280),format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv" \
    -c:v libx264 -profile:v high -crf 27 -preset slow -an -map_metadata -1 -movflags +faststart \
    -color_primaries bt709 -color_trc bt709 -colorspace bt709 "$OUT/$name-1280.mp4"
  ffmpeg -v error -y -ss "$ss" -i "$SRC/$src.mov" -frames:v 1 -vf "$(tm 1280),format=rgb48le" /tmp/vms-poster.png
  magick /tmp/vms-poster.png -strip -quality 70 "$OUT/$name-poster.webp"
done

# Candidate stills from the 4K footage (tonemapped, 2400w) for the photo story and page headers
STILLS_LIST=(
"IMG_8767|2" "IMG_8768|5" "IMG_8768|14" "IMG_8768|24" "IMG_8768|30"
"IMG_8770|3" "IMG_8770|10" "IMG_8770|18" "IMG_8770|28" "IMG_8770|35"
"IMG_8841|3" "IMG_8841|12" "IMG_8841|25" "IMG_8841|45"
)
mkdir -p "$STILLS/cand"
for row in "${STILLS_LIST[@]}"; do
  IFS='|' read -r src t <<<"$row"
  ffmpeg -v error -y -ss "$t" -i "$SRC/$src.mov" -frames:v 1 -vf "$(tm 2400),format=rgb48le" /tmp/vms-still.png
  magick /tmp/vms-still.png -strip -quality 72 "$STILLS/cand/${src}-${t}s.webp"
done
echo done

# ---- Follow-up steps that were run by hand after the script above (kept here so the pipeline is reproducible) ----
# 1) Smaller web clips: for each *-1280.mp4 ->
#    ffmpeg -i X-1280.mp4 -vf scale=1024:-2 -r 24 -c:v libx264 -profile:v high -crf 31 -preset slow -an -map_metadata -1 -movflags +faststart X-1024.mp4   (then delete the -1280 file)
# 2) Chosen stills from public/media/cand were resized to 480/800/1200/1800/2400 WebP (q68) and renamed (see lib/media.ts), then cand/ was deleted.
# 3) Hero mobile crop: magick jcb-loader-bucket-tilting-soil-blue-sky-2400.webp -crop 1500x1350+900+0 -resize <480|800|1200>x -quality 64 ...-m-<w>.webp
