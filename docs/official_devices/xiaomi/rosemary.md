---
slug: /devices/rosemary
pagination_next: null
pagination_prev: null
title: "Redmi Note 10S / 11SE India / POCO M5s (rosemary)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FastbootNote from '@site/src/components/FastbootNote';

# Redmi Note 10S / 11SE India / POCO M5s (rosemary)

:::info
## Device Information

- **Device:** Redmi Note 10S / 11SE India / POCO M5s
- **Release Date:** 10 March, 2021
- **Chipset:** 	Mediatek Helio G95
- **RAM:** 4 GB / 6 GB / 8 GB
- **Storage:** 64 GB / 128 GB / 256 GB
- **Battery:** 5000 mAh
- **Display:** 16.33cm (6.43 Inches), 1100 nits peak brightness, 1080 x 2400 pixels, 19.5:9 ratio (~440 ppi density)
- **Rear Camera:** 64MP(main) + 8MP(Ultra-Wide) + 2MP(Macro) + 2MP(Depth)
- **Front Camera:** 13 MP
- **Halcyon Version:** Bloom
- **Maintainer:** probaero
:::

<a href="https://get.hlcyn.org/builds/rosemary" class="button button--primary">Get builds</a>

## Installation Guide

:::caution
- Make sure to backup your data before proceeding.
- Firmware version 14.0.17.0.TFFMIXM is required.
:::

### Fastboot package installation

<FastbootNote />

### Installing Recovery
1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
4. Verify that your PC detects the device with `fastboot devices`.
5. Flash the recovery onto your device using `fastboot flash boot boot.img`.
6. Reboot into recovery mode by using `fastboot reboot recovery`.

### Installing ROM
<InstallRom codename="rosemary" prefix="halcyon" />

## Troubleshooting
<Troubleshooting />
