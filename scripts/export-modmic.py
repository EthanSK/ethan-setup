"""Rebuild the public ModMic example from reviewed Audio Control Helper sources.

Only the maintainer needs the originals. Never sweep a directory into the site.
Review upstream changes before updating the input digests below.
"""
from hashlib import sha256
from pathlib import Path
import re
import sys

DEST = Path(__file__).resolve().parents[1] / "modmic"
REVIEWED = {
    "audio-control-input.swift": "99fbcf4554d43b39e27f5fc1109e28268efe4741f5b3d2c9d1fa16501297562a",
    "audio-control-input.plist": "3bec5e9c42e812a3ac5adc0b91adca6162af112ba1e118440b004949ebb07846",
    "modmic-idle.swift": "d81988cf85ca85c755b7ec29aeaceb30f09968c22b576e311644e7b0f4e91ac0",
    "modmic-test.swift": "9beb2b05e85cfbd68017dd130349260e9ab66dc35ed967a32bd7e947f4741009",
    "modmic-usb.c": "29ebc40a984332687cc275d32453ab9097bbf49a10b983795a775133f33b2320",
    "modmic-usb.h": "9f5c8d91a8c0efa0b0de3c4d7960fd2f01bb144d0d6af9f6f6c349f0d72ecb5b",
}


def public_source(name, text):
    # Separate settings, notifications and lock from any installed input helper.
    text = re.sub(r'/\.[a-z]+/state', '/Library/Application Support/ModMicExample', text)
    text = text.replace("com.ethansk.audio-control-input", "org.example.ModMicInput")
    text = text.replace("com.ethansk.audio-control-helper.input", "org.example.ModMicInput.queue")
    text = text.replace("Audio Control Helper", "ModMic Example")
    text = text.replace("four shared sockets", "shared USB branch").replace("its shared USB branch", "the shared USB branch")
    if name == "audio-control-input.swift":
        text = text[text.index("import Foundation"):]
        text = re.sub(r'(let (\w+)InputUID = )"[^"]+"', lambda m: m[1] + '"example-' + m[2].lower() + '"', text)
        text = text.replace("AirPods Pro (paired UID)", "Example earbuds (test only)")
        text = text.replace("Bose Flex 2 SoundLink", "Example speaker A").replace("Soundcore Motion Boom Plus", "Example speaker B")
        text = text.replace("Ethan's Bose and kitchen/Soundcore", "The example speakers")
        text = text.replace("bose", "speakerA").replace("kitchen", "speakerB")
        text = text.replace('case nil: runProtection()', 'case "--run": runProtection()')
        text = text.replace('audio-control-input [--self-test', 'modmic [--run|--self-test')
        text = text.replace("Keep this pair on music playback even if renamed.", "Paired IDs are artificial fixtures for the routing tests.")
        # Permit a safe mode to be saved before the first listener starts.
        text = text.replace("switch CommandLine.arguments.dropFirst().first {", """if ["--modmic", "--idle"].contains(CommandLine.arguments.dropFirst().first ?? "") {
    let directory = URL(fileURLWithPath: ModMicMonitor.modePath).deletingLastPathComponent()
    try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
}
switch CommandLine.arguments.dropFirst().first {""")
        # Observation must never change the Mac input, even on a hot plug.
        text = text.replace("select: NativeMicrophones.select,", """select: { id in
        guard ModMicMonitor.mode == "auto" else { return kAudioHardwareIllegalOperationError }
        return NativeMicrophones.select(id)
    },""")
    elif name == "modmic-idle.swift":
        text = text[text.index("import Foundation"):].replace("The always-listening H Chat,", "The always-listening voice assistant,")
        start = text.index("    static func obsIsIdle()")
        end = text.index("\n}", start)
        text = text[:start] + """    // The public example has no access to an OBS control connection.
    // Fail closed whenever OBS or OBS++ is running.
    static func obsIsIdle() -> Bool { false }""" + text[end:]
        text = text.replace('var obs = !NSRunningApplication', 'var obs = !NSRunningApplication.runningApplications(withBundleIdentifier: "com.obsproject.obs-studio").isEmpty || !NSRunningApplication')
        text = text.replace("The OBS connection must separately report all outputs inactive.", "The public build waits for OBS to close.")
    elif name == "modmic-usb.c":
        text = text[text.index("#include"):]
        text = re.sub(r'loc\[2\]=\{[^}]+\}', 'loc[2]={HUB_USB2,HUB_USB3}', text)
        text = re.sub(r'mic=findDevice\(0x\w+,', 'mic=findDevice(RECEIVER,', text)
        text = text.replace('static IOUSBDeviceInterface', '''// Disabled until all three locations have been independently verified.
#ifndef HUB_USB2
#define HUB_USB2 0
#define HUB_USB3 0
#define RECEIVER 0
#endif

static IOUSBDeviceInterface''', 1)
        text = text.replace('io_service_t obj=findDevice', '''if(!HUB_USB2 || !HUB_USB3 || !RECEIVER || HUB_USB2==HUB_USB3 ||
       (HUB_USB2 & 0xffff) || (HUB_USB3 & 0xffff) || RECEIVER!=(HUB_USB2|0x1000))return false;
    io_service_t obj=findDevice''')
        text = text.replace('Check all sockets', 'Check all logical ports')
    if re.search(r'(?:[0-9a-f]{2}[:-]){5}[0-9a-f]{2}|/Users/|/\.[a-z]+/|0x[0-9a-f]{8}|Apple Development:', text, re.I):
        raise ValueError(f"Review identifying data in {name}")
    prefix = "" if name.endswith(".plist") else "// Generated by scripts/export-modmic.py. See README.md for scope and limitations.\n"
    return prefix + text


def export(source):
    outputs = {}
    for name, expected in REVIEWED.items():
        data = (source / name).read_bytes()
        if sha256(data).hexdigest() != expected:
            raise SystemExit(f"Unreviewed source: {name}")
        outputs["main.swift" if name.endswith("input.swift") else name] = public_source(name, data.decode())
    for name, text in outputs.items():
        (DEST / name).write_text(text, encoding="utf-8")


if __name__ == "__main__":
    export(Path(sys.argv[1]))
