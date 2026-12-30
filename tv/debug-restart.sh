#!/bin/bash
# Close the debug window on the TV and open it again at the very start (notes are copied to debug/safe first). "debug-restart.sh play" opens it as a player sees it, "debug-restart.sh here" the same but at the page where the game was left.
cd "$HOME/ore-to-battery-tv"; cp -p debug/src/edits.json "debug/safe/edits-$(date +%Y-%m-%d-%H%M%S)-before-restart.json"
curl -s -o /dev/null -m 5 http://localhost:8770/ || { cd debug/src; nohup python3 debug_server.py 8770 >../server.log 2>&1 </dev/null & sleep 3; }
P=$(ps ax -o pid=,command= | grep "MacOS/Google Chrome " | grep "user-data-dir=$HOME/ore-to-battery-tv/chrome-debug" | grep -v Helper | awk '{print $1}')
[ -n "$P" ] && kill $P; for k in 1 2 3 4 5 6 7 8; do [ -n "$P" ] && kill -0 $P 2>/dev/null && sleep 1; done
R=$(osascript -l JavaScript -e 'ObjC.import("AppKit"); var a=$.NSScreen.screens,r=""; if(a.count>1){var m=a.objectAtIndex(0).frame,f=a.objectAtIndex(1).frame; r=[f.origin.x,m.size.height-f.origin.y-f.size.height,f.size.width,f.size.height].join(",")} r')
[ -z "$R" ] && { echo "no TV"; exit 1; }; IFS=, read X Y W H <<<"$R"
open -na "/Applications/Google Chrome.app" --args --user-data-dir="$HOME/ore-to-battery-tv/chrome-debug" --autoplay-policy=no-user-gesture-required --no-first-run --no-default-browser-check --window-position=$X,$Y --window-size=$W,$H --new-window "http://localhost:8770/?${1:-start}"
sleep 3; echo "old window: $P; opened at $R; new window: $(ps ax -o pid=,command= | grep "MacOS/Google Chrome " | grep chrome-debug | grep -v Helper | awk '{print $1}')"
# keep the screen (and so the TV) on for as long as this window is open; it stops by itself when the window closes
N=$(ps ax -o pid=,command= | grep "MacOS/Google Chrome " | grep "user-data-dir=$HOME/ore-to-battery-tv/chrome-debug" | grep -v Helper | awk "{print \$1}" | head -1)
[ -n "$N" ] && { nohup caffeinate -dis -w $N >/dev/null 2>&1 </dev/null & }
