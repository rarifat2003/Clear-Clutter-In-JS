//You have to write a node js program to clear clutter inside of a 
//directory and organise the contents of that directory into diffrent folders

// for example , these files become

// 1 name.png
// 2 name.jpg
// 3 this.pdf
// 4 rifat.zip
// 5 rohan.zip
// 6 cat.jpg
// 7 harry.pdf

// this
// jpg/name.jpg , jpg/cat.jpg

import * as fs from "fs";
import * as fsp from "fs/promises"
import * as path from "path";

const dir = "F:\\Coding\\Rifat\\Web Development\\Backend\\video91";


let file = await fsp.readdir(dir);

for (const item of file) {

    let files = path.extname(item);
    let extType = files.split(".")[files.split(".").length - 1];
    let fileName = extType.toUpperCase();
    let targetFolder = path.join(dir, fileName);

    // FIX: If the file has no extension (like a folder), skip it entirely!
    if (extType === "js" || extType === "json" || extType === "html" || extType === "css") continue;
    if (!files) continue;
    if (!fs.existsSync(extType)) {
        if (extType === "js" && extType === "json" && extType === "html" && extType === "css") continue;
        await fsp.mkdir(fileName);
    }
    else {
        let oldPath = path.join(dir, item);
        let newPath = path.join(targetFolder, item);
        await fsp.rename(oldPath, newPath);
    }
}