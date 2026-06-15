---
slug: /devices/lime
pagination_next: null
pagination_prev: null
title: "Redmi 9T/9T NFC/9 Power/Note 9 4G (lime)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FastbootNote from '@site/src/components/FastbootNote';

# Redmi 9T/9T NFC/9 Power/Note 9 4G (lime)
:::info
## Device Information

- **Device:** Redmi 9T/9T NFC/9 Power/Note 9 4G
- **Release Date:** January 08, 2021
- **Chipset:** 	Qualcomm SM6115 Snapdragon 662
- **RAM:** 4 GB / 6 GB
- **Storage:** 64 GB / 128 GB
- **Battery:** 6000 mAh
- **Display:** 6.53 inches, IPS LCD, 1080 x 2340 pixels
- **Rear Camera:** Quad 48 MP (main) + 8 MP (ultrawide) + 2 MP (macro) + 2 MP (depth)
- **Front Camera:** 8 MP
- **Halcyon Version:** Tithonia, Ursinia, Viola, Bloom
- **Maintainer:** herobuxx
:::

<a href="https://get.hlcyn.org/builds/lime/" class="button button--primary">Get builds</a>

## Installation Guide
:::caution
Make sure to backup your data before proceeding.
:::

### Web-based Installer
The easiest way to install Halcyon is via our browser-based Web Flasher. 

1. Reboot your device into **Fastboot mode** (Power + Volume Down).
2. Connect your device to your PC via USB.
3. Open the [Halcyon Web Flasher](https://flash.hlcyn.org) in a Chromium-based browser (Chrome, Edge, or Brave).
4. Select **Redmi 9T/9T NFC/9 Power/Note 9 4G (lime)** from the device list.
5. Click **Connect Device** and follow the on-screen instructions to complete the installation.

### Fastboot package installation

<FastbootNote />

### Installing Recovery
1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
4. Verify that your PC detects the device with `fastboot devices`.
5. Flash the recovery onto your device using `fastboot flash recovery recovery.img`.
6. Reboot into recovery mode by holding `Power + Vol Up`.

### Installing ROM
<InstallRom codename="lime" />

## Troubleshooting
<Troubleshooting />
