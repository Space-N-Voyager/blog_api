import express from 'express';
import { prisma } from '../lib/prisma.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();


// Add comment to a post
router.post('/posts/:id/comments', async (req, res) => {
  const postId = Number(req.params.id);
  const { username, content } = req.body;

  if(!username || !content) {
    return res.status(400).json({ message: "Username and content are required" });
  }

  try {
    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        published: true,
      },
    });

    if(!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const comment = await prisma.comment.create({
      data: {
        username,
        content,
        postId,
      }
    });

    res.status(201).json(comment);
  } catch(err) {
    res.status(500).json({ message: "Failed to add comment" });
  }
});


// Admin : delete comment
router.delete('/comments/:id', authMiddleware, async (req, res) => {
  const commentId = Number(req.params.id);

  try {
    await prisma.comment.delete({
      where: { id: commentId },
    });

    res.json({ message: "Comment deleted successfully" });
  } catch (err) {
    res.status(404).json({ message: "Comment not found" });
  }
});

export default router;