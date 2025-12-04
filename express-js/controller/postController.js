

let posts = [
    { "id" : 1 ,'title' : "Dranzer"},
    { "id" : 2 ,'title' : "Draciel"},
    { "id" : 3 ,'title' : "Drigger"},
    { "id" : 4 ,'title' : "Dragoon"}
]

// @desc Get all Posts
// @route GET /api/posts
export const getPosts = (req,res) =>{
    const limit = parseInt(req.query.limit);
    {
        if(!isNaN(limit) && limit>0){  //?limit=2 or any variable in browser
            res.status(200).json(posts.slice(0,limit));
        }
    }
    res.status(200).json(posts);
};

// @desc Get Single Post Dynamically
// @route GET /api/posts/:id

export const getPost = (req,res,next) =>{
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id );

    if(!post){
        const error = new Error(`This post with ${id} doesnt exists`);
        error.status=404;
        return next(error);
    }
    res.status(200).json(post);
};

// @desc  Create new post
// @route POST /api/posts/:id

export const createPost = (req,res,next) =>{
    const newPost = {
        id : posts.length+1,
        title : req.body.title
    };
    if (!newPost.title){
        const error = new Error('Please Include the title ');
        error.status=400;
        return next(error);
    }
    posts.push(newPost);
    res.status(201).json(posts);
};

// @desc  Update a post
// @route POST /api/posts/:id

export const updatePost = (req,res) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);

    if(!post){
        const error = new Error(`This post with ${id} doesnt exists`);
        error.status=404;
        return next(error);
    }
    post.title = req.body.title;
    res.status(200).json(post);

};

// @desc  Delete a post
// @route POST /api/posts/:id

export const deletePost = (req,res) => {
    const id = parseInt(req.params.id);
    const post = posts.find((post) => post.id === id);

    if(!post){
        const error = new Error(`This post with ${id} doesnt exists`);
        error.status=404;
        return next(error);
    }
    posts = posts.filter((post) => post.id !== id);
    res.status(200).json(post);
};
