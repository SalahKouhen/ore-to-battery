#!/bin/bash
# Debug mode on the TV: starts the debug server if needed, waits up to 10 minutes for the TV and for the Mac to be unlocked, then opens a normal Chrome window there (with tabs, for the source links).
C="/Applications/Google Chrome.app"; D="$HOME/ore-to-battery-tv/debug"
if ! curl -s -o /dev/null http://localhost:8770/; then cd "$D/src"; nohup python3 debug_server.py 8770 >"$D/server.log" 2>&1 </dev/null & echo $! >"$D/server.pid"; sleep 3; fi
for k in $(seq 200); do
 R=""; ioreg -n Root -d1 | grep -q 'CGSSessionScreenIsLocked"=Yes' || R=$(osascript -l JavaScript -e 'ObjC.import("AppKit"); var a=$.NSScreen.screens,r=""; if(a.count>1){var m=a.objectAtIndex(0).frame,f=a.objectAtIndex(1).frame; r=[f.origin.x,m.size.height-f.origin.y-f.size.height,f.size.width,f.size.height].join(",")} r')
 if [ -n "$R" ]; then IFS=, read X Y W H <<<"$R"; sleep 2
  open -na "$C" --args --user-data-dir="$HOME/ore-to-battery-tv/chrome-debug" --no-first-run --no-default-browser-check --window-position=$X,$Y --window-size=$W,$H --new-window http://localhost:8770/
  echo "$(date +%T) opened at $R"; exit 0; fi
 sleep 3
done; echo "$(date +%T) no TV, or still locked"
