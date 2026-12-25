#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
cd "$ROOT_DIR"

bash -n scripts/build-agent.sh
sh -n run-android.sh
sh -n android/run-on-device.sh
node --check android/agent.js

test -s android/agent.js
if [ -f android/vendor/frida-inject ]; then
test -x android/vendor/frida-inject
file android/vendor/frida-inject | grep -q 'ARM aarch64'

EXPECTED_HASH=$(cut -d' ' -f1 android/vendor/frida-inject.sha256)
ACTUAL_HASH=$(sha256sum android/vendor/frida-inject | cut -d' ' -f1)
test "$EXPECTED_HASH" = "$ACTUAL_HASH"
fi

grep -q 'globalThis.Il2Cpp = Il2Cpp' android/agent.js
grep -q "BoxyMenu Quest" android/agent.js
grep -q 'PhotonUnityNetworking.class("Photon.Pun.PhotonView")' gtag.ts
grep -q 'PhotonUnityNetworking.class("Photon.Pun.PhotonView")' android/agent.js
! grep -q 'assembly("Photon.Pun")' gtag.ts
! grep -q 'isCasualOrSuperCasualRoom\|modsAvailable\|blockedHere' gtag.ts
! grep -q 'readRoomGameMode\|gameMode' gtag.ts
grep -q 'function speakPlayerInfo(text: string)' gtag.ts
grep -q 'startClip(sound.clip, sound.seconds, false)' gtag.ts
grep -q 'buttonText: "Player Info Gun"' gtag.ts
grep -q 'buttonText: "ID Gun"' gtag.ts
grep -q 'copyPlayerIdToClipboard' gtag.ts
grep -q 'Last copied player ID:' gtag.ts
grep -q 'buttonText: "Restore Microphone"' gtag.ts
grep -q 'function restoreMicrophoneNow' gtag.ts
! grep -q 'isCasualOrSuperCasualRoom\|modsAvailable\|blockedHere' android/agent.js
! grep -q 'readRoomGameMode\|gameMode' android/agent.js
grep -q 'Player Info Gun' android/agent.js
grep -q 'ID Gun' android/agent.js
grep -q 'startClip(sound.clip, sound.seconds, false)' android/agent.js
grep -q 'buttonText: "Restore Microphone"' android/agent.js

grep -q 'boxySynth' android/agent.js
printf '%s\n' 'All static checks passed.'
