const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

/// 📌 ADD POST
router.post("/add", async (req, res) => {
  try {
    const newPost = new Post({
      location: req.body.location,
      review: req.body.review,
      rating: req.body.rating,
      image: req.body.image,
    });

    await newPost.save();
    res.json(newPost);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/// 📌 GET ALL POSTS (FEED)
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ _id: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/// ❤️ LIKE / UNLIKE POST
router.post("/like/:id", async (req, res) => {
  try {
    const userId = req.body.userId;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    /// toggle like
    if (post.likedBy.includes(userId)) {
      post.likedBy = post.likedBy.filter(id => id !== userId);
    } else {
      post.likedBy.push(userId);
    }

    post.likes = post.likedBy.length;

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/// 💬 ADD COMMENT
router.post("/comment/:id", async (req, res) => {
  try {
    const { user, text } = req.body;

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }

    post.comments.push({
      user,
      text,
    });

    await post.save();
    res.json(post);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


/// 🗑 DELETE POST (optional but useful)
router.delete("/delete/:id", async (req, res) => {
  try {
    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;