---
slug: /devices/fogos
pagination_next: null
pagination_prev: null
title: "Motorola g34 / g35 5G (fogos)"
---

import InstallRom from '@site/src/components/InstallRom';
import Troubleshooting from '@site/src/components/Troubleshooting';
import FlashingPreparation from '@site/src/components/FlashingPreparation';

# Motorola g34 / g35 5G (fogos)
:::info
## Device Information

- **Device:** Motorola G34 / G35 5G  
- **Release Date:** 2024, August 28  
- **Chipset:** Qualcomm SM6375 Snapdragon 6s Gen 3 (6 nm)  
- **RAM:** 4 GB / 8 GB  
- **Storage:** 128 GB  
- **Battery:** 5000 mAh  
- **Display:** 6.5 inches, IPS LCD, 120Hz, 720x1600 pixels (~270 ppi)  
- **Rear Camera:**  
  - 50 MP, f/1.8 (wide), 1/2.76", 0.64µm, PDAF  
  - 2 MP (macro)  
- **Front Camera:** 16 MP, f/2.4 (wide), 1.0µm  
- **Halcyon Version:** Bloom  
- **Maintainer:** herobuxx  
:::

<a href="https://get.hlcyn.org/builds/fogos/" class="button button--primary">Get builds</a>

## Installation Guide
:::caution
Make sure to back up your data before proceeding.  
Make sure to flash the required firmware to avoid bricks. 
:::

### Installing Recovery
1. Enter bootloader mode by holding **Power + Volume Down**.
2. Connect your device to your PC via USB.
3. Verify that your PC detects the device using `fastboot devices`.
4. Flash the boot image onto your device using `fastboot flash boot boot.img`.
5. Flash the vendor boot imahe onto your device using `fastboot flash vendor_boot vendor_boot.img`
6. Reboot into recovery mode by typing `fastboot reboot recovery` in command line or navigate through bootloader and choose `Reboot to recovery`

### Flashing Preparation
<FlashingPreparation />

### Installing the ROM
<InstallRom codename="fogos" />

## Troubleshooting
<Troubleshooting />
