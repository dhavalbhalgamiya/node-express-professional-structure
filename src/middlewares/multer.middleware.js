import multer from "multer";
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // this is just a temporary folder in local system
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    // const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    // cb(null, uniqueSuffix + "-" + file.originalname);
    cb(null, file.originalname);
  },
});
export const upload = multer({ storage });
