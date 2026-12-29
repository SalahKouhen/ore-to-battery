#!/bin/bash
# Waits for a second screen, then opens the game full screen on it. Gives up after 5 minutes.
C="/Applications/Google Chrome.app"; P="$HOME/ore-to-battery-tv/chrome-profile"
for k in $(seq 100); do
 R=$(osascript -l JavaScript -e 'ObjC.import("AppKit"); var a=$.NSScreen.screens,r=""; if(a.count>1){var m=a.objectAtIndex(0).frame,f=a.objectAtIndex(1).frame; r=[f.origin.x,m.size.height-f.origin.y-f.size.height,f.size.width,f.size.height].join(",")} r')
 if [ -n "$R" ]; then IFS=, read X Y W H <<<"$R"; sleep 2
  open -na "$C" --args --user-data-dir="$P" --no-first-run --no-default-browser-check --window-position=$X,$Y --window-size=$W,$H --autoplay-policy=no-user-gesture-required --kiosk --app=http://127.0.0.1:8765/tv
  (caffeinate -d -t 14400 >/dev/null 2>&1 &)
  echo "$(date +%T) opened at $R"; exit 0; fi
 sleep 3
done; echo "$(date +%T) no TV"
