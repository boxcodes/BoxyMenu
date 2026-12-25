#!/bin/sh
# Downloads the Frida injector, which is too large to keep in the repository.
set -e
cd "$(dirname "$0")/.."
curl -fL https://github.com/frida/frida/releases/download/17.18.0/frida-inject-17.18.0-android-arm64.xz | xz -d > android/vendor/frida-inject
sha256sum -c android/vendor/frida-inject.sha256
chmod +x android/vendor/frida-inject
