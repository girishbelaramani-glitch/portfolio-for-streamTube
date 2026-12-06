const router = require("express").Router();
const multer = require("multer");
const Video = require("../models/Video");
const auth = require("../middleware/auth");
const cloudinary = require("../config/cloudinary");

// ---------- Upload setup (file RAM me aati hai) ----------
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("video/")) cb(null, true);
    else cb(new Error("Only video files are allowed"));
  },
});

// Buffer ko Cloudinary par bhejne wala helper
const uploadToCloudinary = (buffer) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { resource_type: "video", folder: "streamtube" },
      (err, result) => (err ? reject(err) : resolve(result))
    );
    stream.end(buffer);
  });

// ---------- Upload (login required) ----------
router.post("/", auth, upload.single("video"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "Video file is required" });

    const result = await uploadToCloudinary(req.file.buffer);

    const video = await Video.create({
      title: req.body.title,
      description: req.body.description,
      videoUrl: result.secure_url,
      publicId: result.public_id,
      uploader: req.userId,
    });
    res.status(201).json(video);
  } catch (err) {
    console.log("Upload error:", err.message);
    res.status(500).json({ message: err.message });
  }
});

// ---------- All videos ----------
router.get("/", async (req, res) => {
  try {
    const videos = await Video.find().populate("uploader", "username").sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------- Single video + view count ----------
router.get("/:id", async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate("uploader", "username");
    if (!video) return res.status(404).json({ message: "Video not found" });
    res.json(video);
  } catch {
    res.status(400).json({ message: "Invalid video id" });
  }
});

// ---------- Delete (sirf owner) ----------
router.delete("/:id", auth, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) return res.status(404).json({ message: "Video not found" });

    if (video.uploader.toString() !== req.userId)
      return res.status(403).json({ message: "Aap sirf apni video delete kar sakte ho" });

    if (video.publicId)
      await cloudinary.uploader.destroy(video.publicId, { resource_type: "video" });

    await video.deleteOne();
    res.json({ message: "Video deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;