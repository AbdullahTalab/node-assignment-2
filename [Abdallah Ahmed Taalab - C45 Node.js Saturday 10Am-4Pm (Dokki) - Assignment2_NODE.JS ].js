// 1=========== __filename vs __dirname

// function logsPath() {
//   const result = {
//     File: __filename,
//     Dir: __dirname,
//   };
//   console.log(result);
// }
// logsPath();




// 2===========basename

// const path = require("path");
// function getFileName(filepath){
//     return path.basename(filepath);
// }
// console.log(getFileName("/user/files/report.pdf"));






// 3=========== format

// const path = require("path");
// function buildsPath(pathObj) {
//   return path.format(pathObj);
// }
// console.log(buildsPath({ dir: "/folder", name: "app", ext: ".js" }));






// 4=========== extname
// const path = require("path");
// function getFileExtension(filePath) {
//   return path.extname(filePath);
// }
// console.log(getFileExtension("/docs/readme.md"));






// 5=========== parse


// const path = require("path");
// function getNameAndExt(filePath) {
//   const parsed = path.parse(filePath);
//   return {
//     Name: parsed.name,
//     EXT: parsed.ext,
//   };
// }
// console.log(getNameAndExt("/home/app/main.js"));






// 6=========== isAbsolute

// const path = require("path");
// function checkAbsolute(filePath) {
//   return path.isAbsolute(filePath);
// }
// console.log(checkAbsolute("/home/user/file.txt"));






// 7=========== join

// const path = require("path");
// function joinSegments(...Segment) {
//   return path.join(...Segment);
// }
// console.log(joinSegments("src", "components", "App.js"));






// 8=========== resolve

// const path = require ("path");
// function resolveAbsolute(relativePath) {
//     return path.resolve(relativePath);
// }
// console.log(resolveAbsolute("./index.js"));






// 9=========== joins two paths

// const path = require("path");
// function joinTowPaths(path1, path2) {
//   return path.join(path1, path2);
// }
// console.log(joinTowPaths("/folder1", "folder2/file.txt"));






// 10=========== fs - fs.unlink() -Sync

// const { error } = require("console");
// const fs = require("fs");
// const path = require("path");
// function deleteFile(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.log("Error", err.message);
//       return;
//     }
//     console.log(`The ${path.basename(filePath)} is deleted.`);
//   });
// }
// deleteFile("/path/to/file.txt");






// 11=========== fs.mkdirSync

// const fs = require("fs");
// const path = require("path");

// function createFolder(folderPath) {
//   try {
//     fs.mkdirSync(folderPath, { recursive: true });
//     console.log("Success");
//   } catch (err) {
//     console.log("Error", err.message);
//   }
// }
// createFolder("./newFolder")






// 12=========== Event EventEmitter

// const EventEmitter = require ("events");

// const emitter = new EventEmitter();

// emitter.on("start", () => {
//     console.log("Welcome event triggered!");

// });

// emitter.emit("start")






// 13===========

// const EventEmitter = require ("events");

// const emitter = new EventEmitter ();

// emitter.on("login", (username)=>{
//     console.log(`User logged in: ${username}`);

// });

// emitter.emit("login","Ahmed")






// 14=========== FS

// const fs = require("fs");
// function readFileSyncAndLog(path) {
//   const data = fs.readFileSync(path, "utf-8");
//   console.log(`the file content => "${data}"`);
// }
// readFileSyncAndLog("./notes.txt");






// 15===========fs.writeFile

// const fs = require("fs");
// function writeFileAsync(path, content) {
//   fs.writeFile(path, content, "utf-8", (err) => {
//     if (err) {
//       console.error("Error writing file", err);
//     } else {
//       console.log("File written successfully!");

//     }
//   });
// }
// writeFileAsync("./async.txt", "Async save")






// 16=========== fs.existsSync

// const fs = require("fs");
// const path = require("path");
// function checkDirectoryExists(path) {
//   return fs.existsSync(path);
// }
// console.log(checkDirectoryExists("./notes.txt"));






// 17=========== OS module

// const os = require("os");

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch(),
//   };
// }
// console.log(getSystemInfo());
