---
slug: /devices/surya
pagination_next: null
pagination_prev: null
title: "POCO X3 / POCO X3 NFC (surya)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FastbootNote from '@site/src/components/FastbootNote';

# POCO X3 / POCO X3 NFC (surya)
:::info
## Device Information

- **Device:** POCO X3 / POCO X3 NFC 
- **Release Date:** 
- **Chipset:** 	Qualcomm SM7150-AC Snapdragon 732G
- **RAM:** 6GB / 8GB
- **Storage:** 64GB / 128GB
- **Battery:** 5160 / 6000 mAh
- **Display:** 6.67 inches, IPS LCD, HDR10, 120Hz, 1080x2400 pixels
- **Rear Camera:** Quad 64 MP (wide) + 13 MP (ultrawide) + 2 MP (macro) + 2 MP (depth)
- **Front Camera:** 20 MP (wide)
- **Halcyon Version:** Ursinia, Viola, Bloom
- **Maintainer:** rktdnt, herobuxx
:::

<a href="https://get.hlcyn.org/builds/surya/" class="button button--primary">Get builds</a>

## Installation Guide
:::caution
Make sure to backup your data before proceeding.
:::

### Fastboot package installation

<FastbootNote />

### Installing Recovery
1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
3. Verify that your PC detects the device with `fastboot devices`.
4. Flash the recovery image onto your device using `fastboot flash recovery recovery.img`.
5. Reboot into recovery mode by typing `fastboot reboot recovery` in command line or by holding `Power + Vol Up`.

### Installing ROM
<InstallRom codename="surya" />

## Troubleshooting
<Troubleshooting />
