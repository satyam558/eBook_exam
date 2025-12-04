import Books from "../model/books.js"

const addBook = async(req,res)=>{
    const {user_id,auther_name,year,book_name}= req.body;
    await Books.create({user_id,auther_name,year,book_name})
    .then(res.json({
        success:true,
        message:"books added successfully"
    }))
    .catch((err)=>console.log(err))
}

const readBook = async(req,res)=>{
    await Books.find()
    .then((result)=>{
        return res.json({
            success:true,
            records:result
        })
    })
}

const deleteBook = async(req,res)=>{
    const {id}= req.query
    await Books.findByIdAndDelete(id)
    .then(()=>{
        return res.json({
            success:true,
            message:"books deleted successfully"
        })
    })
    .catch((err)=>console.log(err))
}

const updateBook = async(req,res)=>{
    const {id} = req.query;
    const {auther_name,year,book_name}=req.body;
    await Books.findByIdAndUpdate(id,{auther_name,year,book_name})
    .then(()=>{
        return res.json({
            success:true,
            message:"books updated successfully"
        })
    })
    .catch((err)=>console.log(err))
}

export {addBook,readBook,deleteBook,updateBook};