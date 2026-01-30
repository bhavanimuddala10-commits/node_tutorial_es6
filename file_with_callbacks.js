import fs from "fs";

function readfile(callback) {
  fs.readFile("sample.txt", "utf-8", (error, data) => {
    if (error) {
      console.log("the errror is ", error);
    }
    console.log("the data is", data);
    callback()
  });
}

function writefile() {
  fs.writeFile(
    "sample.txt",
    "\nI am appending the text",
    { flag: "a" },
    (err) => {
      if (err) {
        console.log("The error is ", err);
      }
      console.log("The data is written to file");
    },
  );
}
export { readfile, writefile };
