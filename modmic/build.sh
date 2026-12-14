#!/bin/bash
# Build and test only. Never start a listener, open a mic or send USB requests.
set -euo pipefail
cd "$(dirname "$0")"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
flags=()
if [[ $# != 0 ]]; then
    if [[ $# != 4 || "$1" != --shared-branch ]]; then
        echo "Expected --shared-branch USB2_LOCATION USB3_LOCATION RECEIVER_LOCATION" >&2
        exit 2
    fi
    for value in "$2" "$3" "$4"; do
        [[ $value =~ ^0x[0-9a-fA-F]{8}$ ]] || { echo "Use a 32-bit hexadecimal USB location" >&2; exit 2; }
    done
    if (( !$2 || !$3 || $2 == $3 || ($2 & 65535) || ($3 & 65535) || $4 != ($2 | 4096) )); then
        echo "Expected separate hub locations and the receiver on USB 2 logical port 1" >&2
        exit 2
    fi
    flags=("-DHUB_USB2=$2" "-DHUB_USB3=$3" "-DRECEIVER=$4")
fi
clang -O2 -Wall -Werror -Wno-deprecated-declarations ${flags[@]+"${flags[@]}"} -c modmic-usb.c -o "$work/usb.o"
swiftc -O -import-objc-header modmic-usb.h main.swift modmic-idle.swift modmic-test.swift "$work/usb.o" \
    -framework IOKit -o "$work/modmic" -Xlinker -sectcreate -Xlinker __TEXT -Xlinker __info_plist -Xlinker audio-control-input.plist
codesign --force --sign - --identifier org.example.ModMicInput "$work/modmic"
codesign --verify --strict "$work/modmic"
"$work/modmic" --self-test
mkdir -p .build
install -m 755 "$work/modmic" .build/modmic
