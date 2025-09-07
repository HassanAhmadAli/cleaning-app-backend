import admin from "firebase-admin";
import fs from "fs";
import path from "path";


const serviceAccountPath = path.resolve(
  "./src/config/e-clean-90f83-firebase-adminsdk-fbsvc-1f1fd2f3db.json"
);


const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, "utf-8"));


if (!serviceAccount.project_id || typeof serviceAccount.project_id !== "string") {
  throw new Error(
    "Service account object must contain a string 'project_id' property."
  );
}


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

export default admin;
