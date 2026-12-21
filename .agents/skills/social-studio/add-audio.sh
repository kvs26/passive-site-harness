#!/bin/sh
# Usage: sh add-audio.sh <reel.mp4> <voice.wav|-> <music-track> [music_start_s] [voice_delay_s]
# Mixes the voice-over and a music bed under a rendered (silent) reel, in place. Video stream is copied.
#   voice:  normalised to -16 LUFS, starts at voice_delay_s (default 0, i.e. timeline t=0 = voice t=0)
#   music:  from the site's style-kit/audio/<mood>/, normalised then set to 0.28 (about -11 dB, about -27 LUFS) under the voice,
#           override with MUSIC_VOL=0.35 sh add-audio.sh ... (louder bed for TV / speaker listening, owner decision 2026-12-07),
#           starts at music_start_s in the track, 0.3 s fade in, 1.5 s fade out at the reel's end
#   output: AAC 48 kHz 160 kbps stereo, limiter at about -1 dBTP, final mix around -16 to -15 LUFS
# Pass "-" as the voice for a music-only reel (music at full -16 LUFS, the old behaviour).
# Re-running on the same video replaces the audio.
set -e
v="$1"; voice="$2"; a="$3"; ss="${4:-0}"; vd="${5:-0}"; mv_="${MUSIC_VOL:-0.28}"
[ -f "$v" ] && [ -f "$a" ] && { [ "$voice" = "-" ] || [ -f "$voice" ]; } || {
  echo "usage: add-audio.sh <reel.mp4> <voice.wav|-> <music-track> [music_start_s] [voice_delay_s]" >&2; exit 1; }
d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$v")
fo=$(echo "$d - 1.5" | bc)
tmp="${v%.mp4}.audio-tmp.mp4"
if [ "$voice" = "-" ]; then
  ffmpeg -v error -y -i "$v" -ss "$ss" -i "$a" -map 0:v:0 -map 1:a:0 -c:v copy \
    -af "afade=t=in:d=0.3,afade=t=out:st=$fo:d=1.5,loudnorm=I=-16:TP=-1.5:LRA=11" \
    -c:a aac -ar 48000 -ac 2 -b:a 160k -t "$d" -movflags +faststart "$tmp"
else
  vl=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$voice")
  if [ "$(echo "$vl + $vd > $d" | bc)" = 1 ]; then
    echo "voice ($vl s + $vd s delay) is longer than the video ($d s): lengthen the composition" >&2; exit 1; fi
  ms=$(echo "$vd * 1000 / 1" | bc)
  ffmpeg -v error -y -i "$v" -i "$voice" -ss "$ss" -i "$a" -filter_complex \
    "[1:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${ms}|${ms},apad,loudnorm=I=-16:TP=-3:LRA=11:linear=true[vo];
     [2:a]aresample=48000,aformat=channel_layouts=stereo,loudnorm=I=-16:TP=-1.5:LRA=11,volume=$mv_,afade=t=in:d=0.3,afade=t=out:st=$fo:d=1.5[mu];
     [vo][mu]amix=inputs=2:duration=longest:normalize=0,alimiter=limit=0.89:attack=7:release=100:level=false[out]" \
    -map 0:v:0 -map "[out]" -c:v copy -c:a aac -ar 48000 -ac 2 -b:a 160k -t "$d" -movflags +faststart "$tmp"
fi
mv "$tmp" "$v"
