---
slug: /devices/bitra
pagination_next: null
pagination_prev: null
title: "GT Neo2 5G (bitra)*"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';

# Realme GT Neo2 5G (bitra)
:::info
## Device Information

- **Device:** Realme GT Neo2 5G
- **Release Date:** September 2021.
- **Chipset:** 	Qualcomm SM8250-AC Snapdragon 870 5G (7 nm)
- **RAM:** 12  GB / 8 GB LPDDR4X RAM
- **Storage:** 128 GB / 256 GB UFS 3.1
- **Battery:** 5000 mAh Li-Po (non-removable), 65W fast charge
- **Display:** 6.62 inch, 1080 x 2400 (20:9 ratio) AMOLED, 120Hz, HDR10+
- **Rear Camera:** 64MP (wide) / 8MP (ultrawide) / 2MP (macro)
- **Front Camera:** 16MP (wide)
- **Halcyon Version:** Ursinia
- **Maintainer:** EisregenHaha
:::

<a href="https://www.pling.com/p/2058150/" class="button button--primary">Get builds</a>

## Installation Guide
:::caution
Make sure to backup your data before proceeding.
:::

### Installing Recovery
1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
3. Verify that your PC detects the device with `fastboot devices`.
4. Flash the recovery image onto your device using `fastboot flash recovery recovery.img`.
5. Reboot into recovery mode by typing `fastboot reboot recovery` in command line.

### Installing ROM
<InstallRom codename="bitra" prefix="halcyon" />

## Troubleshooting
<Troubleshooting />
