---
slug: /devices/garnet
pagination_next: null
pagination_prev: null
title: "Redmi Note 13 Pro 5G / POCO X6 5G (garnet)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FastbootNote from '@site/src/components/FastbootNote';

# Redmi Note 13 Pro 5G / POCO X6 5G (garnet)
:::info
## Device Information

- **Device:** Redmi Note 13 Pro 5G / POCO X6 5G 
- **Release Date:** 2023 September
- **Chipset:** 	Qualcomm SM7435 Snapdragon 7s Gen 2
- **RAM:** 8 GB / 12 GB / 16 GB
- **Storage:** 128 GB / 256 GB / 512 GB (UFS 2.2 / 3.1)
- **Battery:** 5100 mAh
- **Display:** 6.67 inches, AMOLED, HDR10+, 120Hz, 1220x2712 pixels
- **Rear Camera:** Triple 200/64 MP (main) + 8 MP (ultrawide) + 2 MP (telephoto macro)
- **Front Camera:** 16 MP (wide)
- **Halcyon Version:** Viola, Bloom
- **Maintainer:** mysellysenpai
:::

<a href="https://www.pling.com/p/2058150/" class="button button--primary">Get builds</a>
<a href="https://www.pling.com/p/1685941/" class="button button--primary">Get builds - Beta</a>

## Installation Guide
:::caution
Make sure to backup your data before proceeding.
:::

### Fastboot package installation

<FastbootNote />

### Installing Recovery
1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
3. Flash the recovery image onto your device using `fastboot flash recovery_ab recovery.img`.
4. Reboot into recovery mode by typing `fastboot reboot recovery` in command line or by holding `Power + Vol Up`.

### Installing ROM
<InstallRom codename="garnet" />

## Troubleshooting
<Troubleshooting />
