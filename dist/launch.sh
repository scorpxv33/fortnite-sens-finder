#!/bin/sh
set -eu
cd -P "$(dirname "$0")"
if [ ! -r Finder.html ]; then
    echo "Finder.html is missing. Extract the entire archive first." >&2
    exit 1
fi
if command -v xdg-open >/dev/null && xdg-open "$PWD/Finder.html"; then
    exit 0
fi
if command -v gio >/dev/null && gio open "$PWD/Finder.html"; then
    exit 0
fi
echo "Open $PWD/Finder.html in your browser." >&2
exit 1
