# runs timeline.mjs parts with their own debug server: sh tl.sh 1 3
HERE=$(cd "$(dirname "$0")" && pwd); cd "$HERE/../../src"; python debug_server.py 8774 "$TEMP/start-test-edits.json" >"$TEMP/srv.txt" 2>&1 & P=$!
for k in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null -m 2 http://localhost:8774/ && break; sleep 1; done
cd "$HERE"; for q in "$@"; do (timeout 70 node timeline.mjs $q >"$TEMP/t$q.txt" 2>&1) & W="$W $!"; done; wait $W; kill $P 2>/dev/null
for q in "$@"; do echo "=== part $q"; cut -c1-1800 "$TEMP/t$q.txt"; done; tail -3 "$TEMP/srv.txt"
