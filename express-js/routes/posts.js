import { error } from 'console';
import express from 'express'
import { deletePost, getPost, createPost ,getPosts, updatePost } from '../controller/postController.js'

const router = express.Router();

router.get('/',getPosts)

//Get posts Dynamically / Single post
router.get('/:id',getPost);

//Create new post
router.post('/',createPost);

//Update POST
router.put('/:id',updatePost);

//Delete POST
router.delete('/:id',deletePost);


export default router;