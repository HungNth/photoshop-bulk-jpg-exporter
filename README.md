# Bulk Export JPG for Photoshop

Ngôn ngữ: **Tiếng Việt** | [English](README-en.md)

## Giới thiệu

Đây là bộ script dùng cho Adobe Photoshop để xuất hàng loạt file `.jpg` và tùy chọn xóa metadata sau khi xuất file.

Tool phù hợp khi bạn cần export nhiều file ảnh JPG từ Photoshop và muốn loại bỏ metadata của file đầu ra.

## Yêu cầu

Nếu chỉ cần xuất file `.jpg`, bạn có thể chạy script Photoshop tương ứng với hệ điều hành.

Nếu muốn xóa metadata sau khi xuất file, bạn cần cài đặt ExifTool theo hướng dẫn chính thức:

https://exiftool.org/install.html

Sau khi download file ExifTool tương ứng với hệ điều hành, hãy giải nén và đổi tên thư mục theo đúng quy định bên dưới. Thư mục ExifTool phải nằm cùng cấp với các file script.

Tên thư mục bắt buộc:

| Hệ điều hành | Tên thư mục      |
| ------------ | ---------------- |
| Windows      | `exiftool-win`   |
| macOS        | `exiftool-macos` |

Ví dụ cấu trúc thư mục:

```text
mockup-script/
├── bulk-export-JPG-win.jsx
├── bulk-export-JPG-mac.jsx
├── exiftool-win/
└── exiftool-macos/
```

## Script theo hệ điều hành

| Hệ điều hành | File script               |
| ------------ | ------------------------- |
| Windows      | `bulk-export-JPG-win.jsx` |
| macOS        | `bulk-export-JPG-mac.jsx` |

## Cách sử dụng

1. Mở Adobe Photoshop.
2. Đặt các layer, group bên trong một group tên là `export`. Mỗi layer hoặc group bên trong group `export` sẽ được export thành một file JPG.

    ![group export](assets/Photoshop_01.png)

3. Chọn script phù hợp với hệ điều hành của bạn:
    - Windows: `bulk-export-JPG-win.jsx`
    - macOS: `bulk-export-JPG-mac.jsx`
4. Chọn thư mục lưu file.
5. Nhập tên file mong muốn.
6. Script sẽ tự động export file JPG và xóa metadata của file JPG sau khi export.

## Lưu ý

- Thư mục ExifTool phải được đặt đúng tên và nằm cùng cấp với các file script.
- Nếu thiếu ExifTool, tính năng xóa metadata sẽ không hoạt động đúng.
- Hãy download ExifTool từ trang chính thức để đảm bảo đúng phiên bản cho hệ điều hành của bạn.
