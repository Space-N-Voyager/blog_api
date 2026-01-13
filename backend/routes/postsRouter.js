import express from 'express';
import { prisma } from '../lib/prisma.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch posts"});
  }
});

router.get('/all', authMiddleware, async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
    });

    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch posts" });
  }
});

router.get('/:id', async (req, res) => {
  const postId = Number(req.params.id);

  try {
    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        published: false,
      },
      include: {
        comments: true,
      }
    });

    if(!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.json(post);
  } catch(err) {
    res.status(500).json({ message: "Failed to fetch post" });
  }
});

router.post('/', authMiddleware, async (req, res) => {
  const { title, content } = req.body;

  if(!title || !content) {
    return res.status(400).json({ message: "Title and content required" });
  }

  try {
    const post = await prisma.post.create({
      data: {
        title, 
        content,
        authorId: req.user.userId,
      },
    });

    res.status(201).json(post);
  } catch(err) {
    res.status(500).json({ message: "Failed to create post" });
  }
});

// Update a specific post
router.put('/:id', authMiddleware, async (req, res) => {
  const postId = Number(req.params.id);
  const { title, content } = req.body;

  try{
    const post = await prisma.post.update({
      where: { id: postId },
      data: { title, content },
    });

    res.status(200).json(post);
  } catch (err) {
    res.status(404).json({ message: "Post not found" });
  }
});

// Delete post
router.delete('/:id', authMiddleware, async (req, res) => {
  const postId = Number(req.params.id);

  try {
    await prisma.post.delete({
      where: { id: postId },
    });

    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(404).json({ message: "Post not found" });
  }
});

router.patch("/:id/publish", authMiddleware, async (req, res) => {
  const postId = Number(req.params.id);
  // const { published } = req.body;

  try {
    const post = await prisma.post.update({
      where: { id: postId },
      data: { published: true },
    });

    res.json(post);
  } catch (err) {
    res.status(404).json({ message: "Post not found" });
  }
});

router.patch("/:id/unpublish", authMiddleware, async (req, res) => {
  const postId = Number(req.params.id);
  // const { published } = req.body;

  try {
    const post = await prisma.post.update({
      where: { id: postId },
      data: { published: false },
    });

    res.json(post);
  } catch (err) {
    res.status(404).json({ message: "Post not found" });
  }
});

export default router;
