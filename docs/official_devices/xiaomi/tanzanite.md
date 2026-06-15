---
slug: /devices/tanzanite
pagination_next: null
pagination_prev: null
title: "Redmi Note 14 4G (tanzanite)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';

# Redmi Note 14 4G (tanzanite)

:::info

## Device Information

- **Device:** Redmi Note 14 4G
- **Release Date:** 2025, January 15
- **Chipset:** MediaTek Helio G99 (MT6789)
- **RAM:** 6 GB / 8 GB
- **Storage:** 128 GB / 256 GB
- **Battery:** 5500 mAh
- **Display:** 6.67 inches, AMOLED, 120Hz, 1080x2400 pixels
- **Rear Camera:** Triple 108 MP (wide) + 2 MP (macro) + 2 MP (depth)
- **Front Camera:** 20 MP (wide)
- **Halcyon Version:** Bloom
- **Maintainer:** Nathan
  :::

<a href="https://get.hlcyn.org/builds/tanzanite/" class="button button--primary">Get builds</a>


## Installation Guide

:::caution
Make sure you have fully charged battery, and backup your data before proceeding.
:::

### Installing Recovery

1. Enter fastboot mode by using a key combination `Power + Vol Down`.
2. Connect your device to your PC via USB.
3. Verify that your PC detects the device with `fastboot devices`.
4. Flash the boot image onto your device using `fastboot flash vendor_boot --slot=all vendor_boot.img`.
5. Reboot into recovery mode by typing `fastboot reboot` in command line then hold `Power + Vol Up`.

### Installing ROM
<InstallRom codename="tanzanite" prefix="halcyon" />

## Troubleshooting
<Troubleshooting />
