# BoxyMenu V1.6.0

This package adapts an archived open-source Gorilla Tag Quest menu Frida project so it can be launched **directly from a rooted ARM64 Android/Meta Quest device**. After copying the package to the device, you do not need a PC, an ADB-over-Wi-Fi connection, a Python Frida client, or a running `frida-server`.

BoxyMenu continues the upstream open-source [Quest menu project](https://github.com/protogenreal/ii-menu-quest). Original creator attribution to @goldentrophy and @crimsoncauldron is retained. BoxyMenu is licensed under GPL-3.0-or-later (see [LICENSE](LICENSE)); upstream MIT portions keep their notice in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

If you cloned this from GitHub, run `sh scripts/fetch-frida.sh` once to download the injector. The menu also uses a modified build of [frida-il2cpp-bridge](https://github.com/vfsfitvnm/frida-il2cpp-bridge).

> **Important:** This package does not root a device or bypass firmware restrictions. It assumes the device is already rooted and that `su` works in Termux. Use it only on hardware and software you are authorized to modify. Game modifications can cause crashes, data loss, or account sanctions. The included menu is old and may not match the latest Gorilla Tag classes or methods.


## V1.6.0 update

- V1.6.7: visual mod fixes (tracers, ESP, cosmetic tracers).
- V1.6.5: the two fake menus work together; a failing mod is logged once instead of every frame.
- V1.6.4: more Safety mods (fake menus, fake broken controller, fake power off, change identity).
- V1.6.3: fixes hands being stuck in place with Predictions on.
- V1.6.2: code cleanup only (formatting, section headings, themes in one table).
- V1.6.1: arms can be ripped off the SS ragdoll; client-side Rig Copier (up to 5).
- V1.6.0: rounded menu with a rainbow wave, black buttons and white text; own click and open sounds; Reset Theme; fixes for menu shoving, Predictions hand drift and Visual Mods; Rufus spins once inside a player.
- Rufus T-poses, flies straight at the target at a steady speed, stops on them without overshooting, and flies in again when they move.
- Guns show their beam the whole time grip is held and fire on trigger; a gun pointed at empty sky no longer errors.
- Info Gun speech is resampled to 44100 Hz and reports where it stops if it stays silent.
- Info Gun keeps its text on screen and reports the cause of any error.

## v1.5.7 update

- New jointed ragdoll: floppier, keeps your momentum, has body and head colliders and can land any way up.

## v1.5.5 update

- Player Info Gun speech now uses a bundled eSpeak engine (the old Android TTS path could not run without a Java bridge).
- Rufus makes repeated fly-bys at speeds from 20 to 50.
- Emotes are their own category under Fun Mods (Emote Mods).

- Rufus flies at the chosen player and keeps passing through them (Players > name > Rufus).
- New Emote Mods category (Fun Mods > Emote Mods): your rig hangs above you and dances. The dances are hand-made approximations.

## v1.5.3 update

This release carries forward the v1.4.2 microphone-recovery hotfix and v1.5.0 menu features, removes all game-mode and room-privacy restrictions, adds Player Info Gun speech transmitted through Photon Voice like the Soundboard, and restores a separate ID Gun with clipboard copying. There is one complete project and one launcher; do not mix individual files from older ZIPs.

- Soundboard saves its Photon Voice recorder and original microphone source before the first playback change. Stop Sound, failed playback setup, and Restore Microphone all attempt to restore microphone recording.
- Gameplay mods are no longer gated by room privacy or game mode. Player-targeting tools still require a valid player/room target.

## BoxyMenu-specific behavior

- Rufus and player teleport/bring actions are available in all game modes and room types.
- Ragdoll is available in all game modes and room types. It leaves the local VRRig enabled and applies its pose after the game's normal player update so the avatar remains visible.
- Player Info Gun reports the display name, room-scoped Photon actor number, local first-seen timestamp, and the Quest device's UTC offset, then transmits a spoken readout through Photon Voice. Account creation dates and another player's timezone are not exposed by the game session.
- ID Gun is separate and copies the target's Photon User ID to the Quest clipboard; it also shows the copied value in its tooltip and notification.


## What changed

The original `run.bat` launches a Frida client on a Windows computer and connects to the headset. This edition adds:

- `run-android.sh`, an on-device launcher for Termux or another Android shell;
- an official **Frida 17.18.0 Android ARM64 `frida-inject`** binary;
- `android/agent.js`, which combines the IL2CPP bridge and transpiled TypeScript menu in the required load order;
- process, root, architecture, integrity, and duplicate-injection checks;
- an optional foreground diagnostics mode;
- reproducible build and static-check scripts.

## Requirements

| Requirement | Details |
|---|---|
| Device | ARM64 Android device or Meta Quest headset |
| Root | A working `su` command available to the shell |
| Terminal | Termux is recommended; use a current F-Droid or GitHub build rather than the obsolete Play Store build |
| Game | Gorilla Tag installed as `com.AnotherAxiom.GorillaTag` |
| External computer | Needed only to transfer the ZIP if you cannot download it directly on the device |

## Install on the device

1. Put `BoxyMenu-Quest-Menu.zip` in the device's **Downloads** folder.
2. Open Termux and grant shared-storage access if you have not done so:

   ```sh
   termux-setup-storage
   ```

3. Install `unzip`, extract the package into the Termux home directory, and enter it:

   ```sh
   pkg update
   pkg install unzip
   cd ~
   unzip ~/storage/downloads/BoxyMenu-Quest-Menu.zip
   cd BoxyMenu-Quest-Menu
   ```

4. Verify that Termux can obtain root:

   ```sh
   su -c id
   ```

   The output must contain `uid=0`. If it does not, fix root access before continuing.

## Run completely on-device

1. Start Gorilla Tag and wait until the game has finished loading.
2. Return to Termux without closing the game.
3. From the extracted project directory, run:

   ```sh
   su -c "sh '$PWD/run-android.sh'"
   ```

A successful launch ends with:

```text
[+] Injection complete. The menu remains loaded until Gorilla Tag exits.
```

The launcher copies the executable and combined agent to `/data/local/tmp/boxymenu-quest-tag`, attaches to the running Gorilla Tag process, eternalizes the agent, and exits. **Do not start `frida-server` for this launch method.**

You must run the launcher again each time Gorilla Tag starts a new process.

## Diagnostics and options

Keep the injector attached so logs stay visible:

```sh
su -c "sh '$PWD/run-android.sh' --foreground"
```

In foreground mode, pressing **Ctrl+C** detaches and unloads the injected script. Closing or restarting Gorilla Tag also unloads it.

If QuickJS reports a script-runtime issue, retry after restarting the game with V8:

```sh
su -c "sh '$PWD/run-android.sh' --runtime v8"
```

Other options:

```text
--target PACKAGE   Override the target package/process name
--force            Bypass this launcher's duplicate-process guard
-h, --help         Show command help
```

Avoid `--force` unless the previous attempt failed before loading the agent. Hooking the same game methods twice may crash the process.

## Troubleshooting

| Symptom | Action |
|---|---|
| `Root is required` | Run `su -c id`. The result must show `uid=0`; grant Termux root permission in the device's root manager if applicable. |
| `Gorilla Tag is not running` | Launch the game, wait for it to finish loading, and retry. Confirm the process with `su -c 'pidof com.AnotherAxiom.GorillaTag'`. |
| `Permission denied` when starting the shell script | Invoke it with `sh` exactly as shown. Android shared storage is commonly mounted `noexec`. |
| `Unable to load SELinux policy` or an attach denial | The active root solution or firmware is blocking `ptrace`. This package cannot repair the root method or device policy. |
| JavaScript/IL2CPP class or method error | The archived menu no longer matches the installed game version. The on-device launcher is working, but `gtag.ts` needs to be updated for that game build. |
| Game closes during injection | Restart the game and try `--foreground` to capture the first error. Do not use `--force` on an already-hooked process. |
| Wrong CPU architecture | This package contains only the ARM64 Android injector used by Quest 3/3S-class devices. |

## Rebuild the combined agent on a computer

Rebuilding is only necessary after editing `gtag.ts` or `frida-il2cpp-bridge.js`. It is not required on the Android device.

```sh
npm install
npm run check
```

`npm run check` rebuilds `android/agent.js`, checks its JavaScript syntax, validates the Android shell scripts, confirms that the bundled injector is ARM64, and verifies its SHA-256 digest.

## Files

| Path | Purpose |
|---|---|
| `run-android.sh` | Convenient on-device entry point |
| `android/run-on-device.sh` | Rooted Android launcher and checks |
| `android/agent.js` | Generated single-file Frida agent |
| `android/vendor/frida-inject` | Official Frida 17.18.0 Android ARM64 injector |
| `gtag.ts` | Original editable menu source |
| `frida-il2cpp-bridge.js` | Existing bundled IL2CPP bridge |
| `scripts/build-agent.sh` | Rebuilds the generated agent |
| `scripts/check.sh` | Runs static validation |
| `run.bat` | Preserved original Windows/host launch method |

Frida binary provenance, hashes, and licensing are recorded in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).


## v1.5.3 changes

- Player TP, Bring, Rufus, ragdoll, Player Info Gun, ID Gun, and the Mod Checker are available in all game modes and public/private room types.
- Added a best-effort Mod Checker label in Visual Mods. It can only flag clients that expose one of the recognized Photon player-property markers; standard Gorilla Tag networking does not provide a trusted list of each remote player's installed mods, so this cannot detect every mod and a missing label does not prove a player is unmodded.
- Fixed Soundboard recorder recovery: the recorder reference and original voice source are saved before changing to AudioClip mode, and Stop Sound restores the previous source even after partial setup failure. Added a Restore Microphone control.

## Microphone permission note

BoxyMenu runs as an injected script and cannot add Android manifest permissions to the installed Gorilla Tag APK. Gorilla Tag must already have Android microphone permission (`RECORD_AUDIO`) granted in Quest app permissions. If the in-game mic still fails after selecting Restore Microphone, check the Quest app permission and microphone privacy toggle, then restart Gorilla Tag.


## Player info speech and ID Gun (v1.5.3)

- **Player Info Gun** remains separate from the ID Gun. It displays the player's nickname, room-scoped Photon actor number, local first-seen timestamp, and the headset's UTC offset. The bundled eSpeak engine synthesizes the readout, then BoxyMenu loads it through the Soundboard WAV loader and routes it through the Photon Voice recorder. Players listening to your voice chat can hear the readout. Account creation dates are not available from the exposed game session data.
- **ID Gun** is a separate tool. Aim at a player and pull the trigger to copy their Photon User ID to Unity's system clipboard (the Quest clipboard). The copied ID is shown in a notification and in the ID Gun's tooltip.
- All gameplay mods are available regardless of game mode and public/private room status. Player-targeted features still need an actual player target; the cooperative Bring action still requires the recipient to run compatible BoxyMenu code.


### Player Info Gun voice output (v1.5.3)

Player Info Gun speech is synthesized inside the menu by eSpeak (meSpeak), so no Android TTS engine is needed. It plays through the Soundboard path on the Photon Voice recorder, so join a voice-enabled room first. Expect a short hitch while the speech is generated.
