// JavaScript Document
var PNGquality = 24;
var doc = app.activeDocument;
var docName = doc.name;
docName = docName.slice(0, -4);
var bg = app.activeDocument.artLayers["Background"];

function main() {
    var dskTop = doc.path;
    var dskPth = String(dskTop);

    // var newSpot = new File(dskPth + "/Chọn thư mục lưu file");
    // var selectedFolder = newSpot.saveDlg('Select Destination Folder');
    // var docPath = selectedFolder.path;

    var selectedFolder = Folder.selectDialog('Chọn thư mục lưu file');
    if (!selectedFolder) {
        alert('Bạn chưa chọn thư mục. Dừng script.');
        return;
    }
    var docPath = selectedFolder.fsName;

    var titleGroup = app.activeDocument.layerSets.getByName('export');
    var x = titleGroup.layers.length - 1;
    // Hiển thị hộp thoại hỏi tên file mong muốn
    var userTitle = prompt('Nhập tên file mong muốn:', '');
    if (!userTitle) {
        alert('Bạn chưa nhập tên file. Dừng script.');
        return;
    }
    var stt = 1;

    for (var a = 0; a <= x; a++) {
        var titleLayer = titleGroup.layers[a];
        titleLayer.visible = true;
        var saveFile = new File(docPath + '/' + userTitle + "_" + stt);
        SaveJPG(saveFile, bg);
        titleLayer.visible = false;
        stt++;
    }

    // alert("Đã lưu thành công " + x + " file JPG vào thư mục: " + docPath);
    // var f = new Folder(docPath);
    // f.execute();

    var openDesFolder = confirm("Đã lưu thành công " + (x + 1) + " file JPG vào thư mục: " + docPath + "\n\nBạn có muốn mở thư mục này không?", true, "Mở thư mục?");
    if (openDesFolder) {
        var f = new Folder(docPath);
        f.execute();
    }
}

function SaveJPG(saveFile, bg) {
    if (bg) bg.visible = true;
    var opts = new JPEGSaveOptions();
    opts.formatOptions = FormatOptions.OPTIMIZEDBASELINE;
    opts.embedColorProfile = true;
    opts.matte = MatteType.NONE;
    opts.quality = 8;
    activeDocument.saveAs(saveFile, opts, true, Extension.LOWERCASE);
}

main();