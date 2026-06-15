---
slug: /devices/klee
pagination_next: null
pagination_prev: null
title: "POCO X8 Pro / Redmi Turbo 5 (klee)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FastbootNote from '@site/src/components/FastbootNote';

# POCO X8 Pro / Redmi Turbo 5 (klee)

:::info

## Device Information

- **Device:** POCO X8 Pro / Redmi Turbo 5 (klee)
- **Release Date:** 2026, March 17 (POCO) / 2026, January 29 (Redmi)
- **Chipset:** Mediatek Dimensity 8500 Ultra
- **RAM:** 8GB / 12GB / 16GB (Redmi variant)
- **Storage:** 256GB / 512GB
- **Battery:** 6500 mAh / 7560 mAh (Redmi variant)
- **Display:** 6.67 inches, AMOLED, HDR10+, 120Hz, 1220x2712 pixels
- **Rear Camera:** 50 MP (wide), 8MP (ultrawide)
- **Front Camera:** 20 MP (wide)
- **Halcyon Version:** Bloom
- **Maintainer:** [Ido](https://github.com/xyzuniverse)
  :::

<a href="https://get.hlcyn.org/builds/klee/" class="button button--primary">Get builds</a>

## Installation Guide

:::caution
Before proceeding, please remove all lockscreen security (PIN, password, pattern, and fingerprint) and ensure you have backed up your data. Keeping any lockscreen credentials active while switching ROMs can cause the fingerprint sensor to stop working, and in many cases this issue cannot be easily recovered. We are not responsible for any malfunction resulting from not following these steps. Firmware (OS3.0.5.0.WPJMIXM) is required.
:::

### Fastboot package installation

<FastbootNote />

### Installing Recovery

1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
3. Verify that your PC detects the device with `fastboot devices`.
4. Flash the recovery image onto your device using `fastboot flash vendor_boot vendor_boot.img`.
5. Reboot into recovery mode by typing `fastboot reboot` in command line and then hold `Power + Vol Up` to boot to recovery.

### Installing ROM
<InstallRom codename="klee" />

## Troubleshooting
<Troubleshooting />
