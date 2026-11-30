#!/bin/bash
O="$(dirname "$0")/../media/films/$2"
rm -rf "$O"; mkdir -p "$O"; cd "$O"
ffmpeg -v error -y -i "$1" -c copy -f hls -hls_time 8 -hls_playlist_type vod -hls_segment_type fmp4 \
  -hls_fmp4_init_filename init.mp4 -hls_segment_filename "s%03d.mp4" index.txt
echo "$2: $(ls | wc -l) file, $(du -sm . | cut -f1) MB, lớn nhất $(du -k "$(ls -S | head -1)" | cut -f1) KB"
