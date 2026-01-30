import { log } from "console";
import path from "path";
import { fileURLToPath } from "url";

function pathexample() {
  const filename = path.basename("/users/docs/file.txt");
  console.log("file name is ", filename);

  const filenameWithoutExt = path.basename("/users/docs/file.txt", ".txt");
  console.log("file name without extension is ", filenameWithoutExt);

  const filePath = path.join("src", "files", "data.txt");
  console.log(filePath);

  const absPath = path.resolve("data.txt");
  console.log(absPath);

  const extname = path.extname("index.js");
  console.log(extname);
  console.log(path.extname('index.html'));
  console.log(path.extname('index.coffee.md'));
  console.log(path.extname('index.'));
  console.log(path.extname('index'));
  console.log(path.extname('.index'));
  
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  console.log('ES Module file path:',__filename)
  console.log('ES Module directory:',__dirname)
}
export { pathexample };
