#!/usr/bin/env python3
"""Rebuild the original room with its local equipment layers, including the taped ModMic. — GPT-6.1 Sol"""
import base64
from pathlib import Path
import shutil
import subprocess
import tempfile

ASSETS = Path(__file__).resolve().parents[1] / 'docs' / 'assets'


def room_image():
    """Compose the selected portrait and existing inserts, then add the separate taped-headset layer. — GPT-6.1 Sol"""
    original = base64.b64encode((ASSETS / 'room.webp').read_bytes()).decode('ascii')
    screens = base64.b64encode((ASSETS / 'room-screens.webp').read_bytes()).decode('ascii')
    obs_camera = base64.b64encode((ASSETS / 'obs-camera.webp').read_bytes()).decode('ascii')
    details = base64.b64encode((ASSETS / 'room-details.webp').read_bytes()).decode('ascii')
    dell = base64.b64encode((ASSETS / 'room-dell-legs.webp').read_bytes()).decode('ascii')
    massage = base64.b64encode((ASSETS / 'room-massage-guns.webp').read_bytes()).decode('ascii')
    wand = base64.b64encode((ASSETS / 'magic-wand.png').read_bytes()).decode('ascii')
    modmic = base64.b64encode((ASSETS / 'room-modmic.png').read_bytes()).decode('ascii')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="1586" height="992" viewBox="0 0 1586 992">
  <title>Ethan's setup with his work screen and OBS layout</title>
  <defs>
    <clipPath id="screens">
      <polygon points="452,313 811,326 807,473 454,468"/>
      <polygon points="965,64 1390,34 1380,305 1174,311 1170,298 1163,286 1151,278 1137,273 1121,270 1105,272 1090,276 1076,283 1065,293 1057,304 1053,312 965,311"/>
    </clipPath>
    <clipPath id="dell">
      <polygon points="452,313 811,326 807,473 454,468"/>
    </clipPath>
    <image id="details" width="1586" height="992" href="data:image/webp;base64,{details}"/>
    <filter id="portrait-edge"><feGaussianBlur stdDeviation="2"/></filter>
    <mask id="portrait" maskUnits="userSpaceOnUse" x="0" y="0" width="1586" height="992">
      <ellipse cx="1109" cy="375" rx="76" ry="114" fill="white" filter="url(#portrait-edge)"/>
    </mask>
    <clipPath id="laptop">
      <polygon points="26,433 235,428 253,535 57,560"/>
    </clipPath>
    <clipPath id="massage-guns">
      <path d="M750 480 H882 V501 H925 V540 L912 549 L894 561 L869 574 L843 583 H750 Z"/>
    </clipPath>
  </defs>
  <image width="1586" height="992" href="data:image/webp;base64,{original}"/>
  <image width="1586" height="992" href="data:image/webp;base64,{screens}" clip-path="url(#screens)"/>
  <!-- Remove the old webcam below the captured desktop, then overlay its replacement inside the desktop's bottom-right corner. -->
  <path d="M1043 138 L1064 134 L1176 131 L1176 208 L1043 208 Z" fill="#12151d"/>
  <image x="1138" y="111" width="32" height="18.3" transform="rotate(-1.5 1154 120)" href="data:image/webp;base64,{obs_camera}"/>
  <image width="1586" height="992" href="data:image/webp;base64,{dell}" clip-path="url(#dell)"/>
  <use href="#details" clip-path="url(#laptop)"/>
  <use href="#details" mask="url(#portrait)"/>
  <image x="750" y="480" width="180" height="110" href="data:image/webp;base64,{massage}" clip-path="url(#massage-guns)"/>
  <image x="420" y="660" width="300" height="45" href="data:image/png;base64,{wand}"/>
  <image x="1033" y="385" width="180" height="140" href="data:image/png;base64,{modmic}"/>
</svg>
'''  # Ethan selected the c220035 reference: preserve its exact portrait, body, sausage legs and room outside the requested Dell screen and local massage-gun inserts; do not reintroduce the later camera patch or full-frame regeneration (task 01a07944-b48e-7e43-8c2f-34b9cfe3df70).


if __name__ == '__main__':
    source = room_image()
    room = ASSETS / 'room.svg'
    room.write_text(source)
    # Both views derive from the same complete composition; the photo reference is never a public asset.
    with tempfile.TemporaryDirectory() as temporary:
        raster = Path(temporary) / 'room.png'
        if shutil.which('sips'):
            subprocess.run(['sips', '-s', 'format', 'png', str(room), '--out', str(raster)], check=True, capture_output=True)
        elif shutil.which('magick'):
            subprocess.run(['magick', str(room), str(raster)], check=True)
        else:
            raise SystemExit('Install ImageMagick to export the room social image, or run this script on macOS with sips.')
        from PIL import Image
        rendered = Image.open(raster).convert('RGB')
        rendered.crop((963, 285, 1245, 640)).save(ASSETS / 'products' / 'modmic-setup.webp', quality=92)
        rendered.save(ASSETS / 'sausage-legs-social.jpg', quality=93)
    print('Rebuilt the preserved room, microphone close-up and social image from the same local layers.')
