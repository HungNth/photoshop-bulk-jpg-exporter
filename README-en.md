# Bulk Export JPG for Photoshop

Language: [Tiếng Việt](README.md) | **English**

## Introduction

This is a set of Adobe Photoshop scripts for bulk exporting `.jpg` files and optionally removing metadata after export.

The tool is useful when you need to export many JPG images from Photoshop and remove metadata from the output files.

## Requirements

If you only need to export `.jpg` files, you can run the Photoshop script that matches your operating system.

If you want to remove metadata after exporting, install ExifTool by following the official instructions:

https://exiftool.org/install.html

After downloading the ExifTool package for your operating system, extract it and rename the folder exactly as shown below. The ExifTool folder must be placed at the same level as the script files.

Required folder names:

| Operating system | Folder name        |
| ---------------- | ------------------ |
| Windows          | `exiftool-win`     |
| macOS            | `exiftool-macos`   |

Example folder structure:

```text
mockup-script/
├── bulk-export-JPG-win.jsx
├── bulk-export-JPG-mac.jsx
├── exiftool-win/
└── exiftool-macos/
```

## Scripts by Operating System

| Operating system | Script file               |
| ---------------- | ------------------------- |
| Windows          | `bulk-export-JPG-win.jsx` |
| macOS            | `bulk-export-JPG-mac.jsx` |

## Usage

1. Open Adobe Photoshop.
2. Place the layers and groups inside a group named `export`. Each layer or group inside the `export` group will be exported as one JPG file.

    ![export group](assets/Photoshop_01.png)

3. Choose the script that matches your operating system:
    - Windows: `bulk-export-JPG-win.jsx`
    - macOS: `bulk-export-JPG-mac.jsx`
4. Choose the output folder.
5. Enter the desired file name.
6. The script will automatically export the JPG file and remove metadata from the exported JPG file.

## Notes

- The ExifTool folder must use the exact required name and be placed at the same level as the script files.
- If ExifTool is missing, metadata removal will not work correctly.
- Download ExifTool from the official website to make sure you get the correct version for your operating system.
