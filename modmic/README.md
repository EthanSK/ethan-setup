# Antlion ModMic Wireless on a Mac

<!-- Generated from docs/gear.json by scripts/modmic_guide.py. -->

[Illustrated setup](https://ethansk.github.io/ethan-setup/#microphone) · [Download the Mac helper source](https://ethansk.github.io/ethan-setup/modmic.zip)

## A microphone on the end of a headset boom

I tape only the ModMic’s magnetic base to the end of the EPOS IMPACT 500 boom and wear the headset like a necklace. The ModMic attaches to the base by magnet, so I can rotate it freely or lift it off and reposition it. Its thinner arm reaches up beside my mouth. Any suitable headset boom can work if it’s sturdy and reaches far enough.

## Speech and playback use separate connections

The ModMic uses a Bluetooth link to its own Antlion USB receiver. Keep the receiver plugged in for audio. The Mac sees a USB microphone. I connect the EPOS directly to the Mac over Bluetooth for playback, or use speakers. I stopped using the EPOS BTD 900c dongle because I suspected interference. I haven’t established the cause.

## Set it up

1. Angle the headset boom up. Tape only the ModMic’s magnetic base to the end. Attach the ModMic to the base by its magnet and rotate it until the tip sits beside your mouth. Keep tape off the mic opening, button, mode switch and charging port. Check that the mic stays put as you move.
2. Set the switch to the full circle for omnidirectional pickup (Studio Mode). It picks up more of the room, so check the distance from your mouth.
3. Plug the Antlion receiver into the Mac or hub. Tap the mic button to turn it on. Check for a steady blue light. The micro-USB cable lets you charge while talking.
4. On my M4 Max MacBook Pro, in System Settings → Sound → Input, select Antlion Wireless Microphone. Pick the EPOS or speakers under Output. Make a short recording and listen for room noise and rubbing.

## Which apps follow the switch?

Use System Default in Agent Flow and Hey Mac to follow the Mac input. Check Hey Mac’s priority list and the Codex Voice input separately. My OBS++ recording has a dedicated ModMic source. After moving the receiver, check that source’s meter and a recording. A fixed source can stay silent even while the Mac input works.

## When the mic goes off

My Audio Control Helper runs at login. It selects Antlion once when I plug in the receiver. The receiver stays visible when the wireless mic goes off, so the helper listens for a distinctive pulse and decay in its audio. It switches to Scarlett 18i8 USB on that pattern and back to Antlion when audio returns. Suspected battery shutdowns produced a similar signal. The helper can’t tell why the mic went off. Choosing a different ordinary input cancels the return. If macOS selects the EPOS mic, the helper prefers Antlion when available.

## Mute and power are different

Tap while connected to mute or unmute. Hold for about two seconds and release to switch off. Mute alone didn’t trigger a switch in testing. This is an estimate from audio, so it can miss an event or switch to a live Scarlett mic by mistake. Mute in the call or recording app for privacy. There’s no battery percentage here.

## After 30 minutes away

With Antlion selected, the helper needs 30 minutes of quiet, unmuted mic audio and 30 minutes without Mac input. About a second of sound at or above −42 dBFS within five seconds resets the quiet timer. A brief blip can pass. Playback, calls, other capture apps, busy or unreachable OBS++ and an unexpected USB layout can block the cut. The helper checks that Scarlett took over before disconnecting anything. Hey Mac’s wake listener and the Sound settings meter are allowed to keep listening.

## What actually loses power?

The helper cuts power to a shared group of ports inside the hub (a USB branch) for up to 10 minutes. The receiver disappears. The wireless mic should then turn itself off after several minutes without the receiver. Other devices on that branch can lose power too, including chargers the Mac can’t see.

## Coming back

Move the mouse or press a key to restore receiver power early, or wait for the timer. If the mic is dark, tap its button once. If it’s already on, leave it on. The Mac waits on Scarlett until the same receiver returns and the helper recognises mic audio. If it missed the change, select Antlion manually and check the meter.

## What I’ve verified

On 14 December 2026 the Mac switched to Scarlett after 30 quiet, inactive minutes, disconnected the receiver for 10 minutes, restored it and later switched back to Antlion when audio returned. That confirms the USB and input changes. The mic’s own power light and battery savings weren’t measured. The receiver later appeared on a different USB path. The original power rule skips that path.

## Try the Mac helper without switching inputs

Download and unzip the source. Open Terminal in the modmic folder. Use a recent Mac with Xcode command line tools. This example was built with Swift 6.4 on macOS 27. It compiles the Swift and C files, signs locally and runs simulated checks. The default build has USB power control disabled. These commands don’t open the mic.

```sh
bash build.sh
.build/modmic --self-test
.build/modmic --check
```

## Watch the signal

Select Antlion. The first two commands clear any previous automatic mode and disable idle shutdown. The third starts a foreground listener. Grant microphone access if prompted. Run only one input helper at a time. Settings persist in ~/Library/Application Support/ModMicExample.

```sh
.build/modmic --modmic observe
.build/modmic --idle off
.build/modmic --run
```

## Check the listener

Open a second Terminal in the same folder for the rest of the commands. Check for observe mode. The first window should show 48 kHz audio arriving and preview changes as you switch the mic off and on. The helper keeps level statistics in memory and saves no audio. It can miss a change if you start with the mic already off.

```sh
.build/modmic --check
```

## Enable automatic switching

Connect one Scarlett 18i8 USB and one Antlion receiver. Between calls and recordings, try mute, unmute, off and on. Check the input in Sound settings. Auto mode can also move the input away from EPOS or a Continuity Camera mic. Playback stays separate.

```sh
.build/modmic --modmic auto
```

## Optional USB power control

The tested Manhattan 181167 hub had a Bridgesil USB 2 and USB 3 pair sharing power. Their four logical ports don’t map reliably to visible sockets. The MPK mini Plus keyboard was on a different branch. Inspect both trees with the read-only commands below. The code requires the exact hub models and descriptors, the Antlion on USB 2 logical port 1 and no other connected devices on that pair. The hub IDs are 35d6:2510 and 35d6:3510. The receiver is 2f96:0100.

```sh
ioreg -p IOUSB -w0
system_profiler SPUSBDataType
```

## Only for a verified, dedicated branch

Leave power control disabled unless you have confirmed that nothing else depends on that entire branch, including drives and chargers. Disable idle shutdown and stop the listener with Control-C before rebuilding. Replace each placeholder with your own eight-digit hexadecimal location ID starting with 0x. Restart the listener, then run the read-only check from the second window. Recheck after moving any cable. The public version blocks power cuts whenever OBS or OBS++ is open. My installed version can also check OBS++ outputs directly.

```sh
bash build.sh --shared-branch USB2_LOCATION USB3_LOCATION RECEIVER_LOCATION
.build/modmic --run
```

## Check before enabling idle shutdown

Run the first command on its own. Only continue if you see hub=true, usage=free and obs=closed. Leave the mic on and unmuted. The second command enables the normal 30-minute rule in auto mode.

```sh
.build/modmic --idle-check
.build/modmic --idle on
```

## One real power cycle

Optional. This can disconnect hardware. Finish calls and recordings, quit OBS and pause playback first. The one-off test needs 30 seconds of quiet and no Mac activity. It keeps the normal 10-minute power limit. Move the mouse after disconnection to restore early. The test reports whether audio and input selection returned.

```sh
.build/modmic --idle-test
```

## Turn it off

Disable idle shutdown and wait for the receiver to return. Turn off monitoring and press Control-C in the listener window. Choose your preferred input again if needed. Rebuild without flags to remove the USB locations.

```sh
.build/modmic --idle off
.build/modmic --modmic off
```

## Links

[ModMic modes](https://antlionaudio.com/blogs/faqs/what-do-the-symbols-near-the-mic-mean) · [EPOS IMPACT 500](https://www.eposaudio.com/en/epos-products/impact-500/) · [Power button and shutdown](https://antlionaudio.com/blogs/faqs/how-do-i-turn-off-the-modmic-wireless) · [Antlion wireless link](https://antlionaudio.com/blogs/news/introducing-modmic-wireless) · [Hey Mac](https://ethansk.github.io/hey-mac/) · [Agent Flow](https://ethansk.github.io/AgentFlow/) · [Mac helper on GitHub](https://github.com/EthanSK/ethan-setup/tree/main/modmic)
