#!/bin/bash
# Makes small web copies of the website films in films/. Run in Google Cloud Shell from the project folder. Originals are never changed.
# Each film in Drive must be shared as "Anyone with the link: Viewer".
cd "$(dirname "$0")/.." || exit 1
command -v ffmpeg >/dev/null || { sudo apt-get -qq update; sudo apt-get -qq install -y ffmpeg >/dev/null; }
mkdir -p films; T=$(mktemp -d)
grep -oE "\['1[A-Za-z0-9_-]{30,}','f-[a-z]+'" assets/app.js | tr -d "['" | while IFS=, read -r id name; do
  out="films/$name.mp4"; [ -s "$out" ] && continue
  curl -sL --fail -o "$T/in" "https://drive.usercontent.google.com/download?id=$id&export=download&confirm=t" || { echo "FAILED download $name"; continue; }
  ffmpeg -nostdin -v error -y -i "$T/in" -map 0:v:0 -map 0:a:0? -vf "scale='if(gt(iw,ih),-2,min(iw,720))':'if(gt(iw,ih),min(ih,720),-2)',fps=30,format=yuv420p" -c:v libx264 -preset fast -crf 26 -maxrate 1500k -bufsize 3000k -c:a aac -b:a 96k -movflags +faststart "$T/out.mp4" && [ "$(stat -c%s "$T/out.mp4")" -lt 95000000 ] && mv "$T/out.mp4" "$out" && echo "ok $name $(du -h "$out" | cut -f1)" || echo "FAILED convert $name"
done
rm -rf "$T"; ls films | wc -l; du -sh films
