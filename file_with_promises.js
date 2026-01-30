import fs from "fs/promises";
//reading a file
async function readfilepro() {
  try {
    const data = await fs.readFile("sample.txt", "utf-8");
    console.log("the data is", data);
  } catch (err) {
    console.error("the error is ", err);
  }
}

//writing and appending file
async function writefilepro() {
  try {
    await fs.appendFile("sample.txt", "\nappending the data");
    await fs.writeFile("sample.txt", "\n writing with promises", { flag: "a" });

    console.log(`the data writing from promise is done`);
  } catch (err) {
    console.error("the error from promise calling", err);
  }
}

// hadnling file operation with filehandle
async function writeToFile(filename, data) {
  let fileh;
  try {
    // Open file in write mode ('w') or read/write ('r+')
    fileh = await fs.open(filename, "w");
    await fileh.writeFile(data);
    console.log("Data written to file successfully.");
  } catch (error) {
    console.error("Failed to write to file:", error);
  } finally {
    if (fileh) {
      await fileh.close();
    }
  }
}

async function deletefile() {
  const filepath = "./example.txt";
  try {
    await fs.access(filepath);
    await fs.unlink(filepath);
  } catch (err) {
    console.log(" the error in deleting the file ", err);
  }
}

async function deletedirectory(dirpath) {
  const oldPath = "./example.txt";
  const newPath = "./sample.txt";

  try {
    await fs.rm(dirpath, { recursive: true, force: true });
    // await fs.rename(oldPath, newPath);
  } catch (err) {
    if (err.code === "ENOENT") {
      console.log("Directory does not exist");
    } else {
      console.error("Error deleting directory:", err);
    }
  }
}

export { readfilepro, writefilepro, writeToFile, deletefile, deletedirectory };
