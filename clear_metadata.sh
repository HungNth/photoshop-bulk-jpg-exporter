#!/bin/bash
# macOS helper — xóa metadata JPG trong thư mục được truyền vào ($1)
# Dùng exiftool trong thư mục exiftool-macos cùng cấp với file này
DIR="$(cd "$(dirname "$0")" && pwd)"
"$DIR/exiftool-macos/exiftool" -r -ext jpg -ext jpeg -all= -overwrite_original "$1"
