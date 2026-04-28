// bulk-export-JPG-mac.jsx — macOS only
// Requires: exiftool-macos/exiftool (in same folder as this script)
// First run: chmod +x clear_metadata.sh
var doc = app.activeDocument;
var docName = doc.name.slice(0, -4);
var bg = app.activeDocument.artLayers['Background'];

function main() {
    var selectedFolder = Folder.selectDialog('Chọn thư mục lưu file');
    if (!selectedFolder) {
        alert('Bạn chưa chọn thư mục. Dừng script.');
        return;
    }
    var docPath = selectedFolder.fsName;

    var titleGroup = app.activeDocument.layerSets.getByName('export');
    var x = titleGroup.layers.length - 1;

    var userTitle = prompt('Nhập tên file mong muốn:', '');
    if (!userTitle) {
        alert('Bạn chưa nhập tên file. Dừng script.');
        return;
    }

    var stt = 1;
    for (var a = 0; a <= x; a++) {
        var titleLayer = titleGroup.layers[a];
        titleLayer.visible = true;
        var saveFile = new File(docPath + '/' + userTitle + '_' + stt);
        saveJPG(saveFile, bg);
        titleLayer.visible = false;
        stt++;
    }

    clearMetadata(docPath);

    var openDesFolder = confirm(
        'Đã lưu thành công ' +
            (x + 1) +
            ' file JPG vào thư mục:\n' +
            docPath +
            '\n\nBạn có muốn mở thư mục này không?',
        true,
        'Mở thư mục?',
    );
    if (openDesFolder) {
        new Folder(docPath).execute();
    }
}

function saveJPG(saveFile, bg) {
    if (bg) bg.visible = true;
    var opts = new JPEGSaveOptions();
    opts.formatOptions = FormatOptions.OPTIMIZEDBASELINE;
    opts.embedColorProfile = true;
    opts.matte = MatteType.NONE;
    opts.quality = 8;
    activeDocument.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

function clearMetadata(path) {
    var scriptDir = new File($.fileName).parent.fsName;

    // Gọi clear_metadata.sh với path là argument — bash xử lý quoting bình thường
    var helperPath = scriptDir + '/clear_metadata.sh';
    app.system('/bin/bash "' + helperPath + '" "' + path + '"');
}

main();
