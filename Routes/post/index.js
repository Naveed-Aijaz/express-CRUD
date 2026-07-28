import express from "express"


const Routes = express.Router()

let allPosts = []


//  <===== Create Api =======>

Routes.post("/", (req, res) => {

    if (!req.body.title) {
        return res.status(400).send({
            message: "title is required!"
        })
    }

    if (!req.body.desc) {
        return res.status(400).send({
            message: "desc is required!"
        })
    }



    const newPost = {
        title: req.body.title,
        desc: req.body.desc,
        id: new Date().getTime(),
    }

    allPosts.unshift(newPost)

    res.status(201).send({
        message: "created!"
    })
})


// <====== Get All data ====>

Routes.get("/post", (req, res) => {
    return res.status(200).send({
        message: "All data get",
        data: allPosts
    })
})



//  <======= Get data by id  ========>
Routes.get("/post/:userId", (req, res) => {
    const userId = req.params.userId
    if (!userId) {
        return res.send({
            message: "id is required"

        })
    }

    const post = allPosts.find((singlePost) => {
        return singlePost.id == userId

    })

    if (!post) {
        return res.status(404).send({
            message: "not found!"
        })
    }

    res.send({
        message: "post fetch",
        data: post
    })
})





// <======== Edit data =============>

    Routes.put("/post/:userId", (req, res) =>{
        const userId = req .params.userId

        if(!req.body.title){
            return res.status(400).send({
                message: "title is required!"
            })
        }

        if(!req.body.desc){
         return res.status(400).send({
            message: "desc is required!"
         })
        }

        if(!userId){
            res.status(400).send({
                message: "id is required!"
            })
        }

        const post = allPosts.find((singlePost)=>{
            return singlePost.id == userId
        })

        if(!post){
            return res.status(404).send({
                message: "not found"
            })
        }

        const newPost = allPosts.map((singlePost) =>{
        return singlePost.id == userId ? 
        {
            title: req.body.title,
            desc: req.body.desc,
        }
        : singlePost
        })

        allPosts = newPost

        return res.send({
            message: "post edited"
        })

    })





// <================ DElete api ===============>

Routes.delete("/post/:userId", (req, res) => {
    const userId = req.params.userId

    if (!userId) {
        return res.status(400).send({
            message: "id is required!"
        })
    }
    const post = allPosts.find((singlePost) => {
        return singlePost.id == userId

    })

    if (!post) {
        return res.status(404).send({
            message: "not found!"
        })
    }
    const newPost = allPosts.filter((singlePost) => {
        return singlePost.id != userId
    })

    allPosts = newPost


    return res.send({
        message: "post deleted!"
    })
})

export default Routes