import fs from "fs";

const deleteFile = (filePath: string) => {
  try {
    fs.unlinkSync(filePath);
    console.log("file deleted successfully!");
  } catch (error: unknown) {
    console.log(error)
  }
}
export default deleteFile