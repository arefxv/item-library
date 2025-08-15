const Author = require('../models/Author');
const Book = require('../models/Book');

const createAuthor = async(req, res) => {
    try{
        const author = new Author(req.body);
        await author.save();

        res.status(201).json({
            success: true,
            message: 'Author Added!',
            data: author
        });

    }catch(e){
        console.error(e);
        res.status(500).json({
            success: false,
            message: 'Something Went Wrong!'
        });
    }
};

const createBook = async(req, res) => {
    try{
        const book = new Book(req.body);
        await book.save();

        res.status(201).json({
            success: true,
            message: 'Book Added!',
            data: book
        });

    }catch(e){
        console.error(e);
        res.status(500).json({
            success: false,
            message: 'Something Went Wrong!'
        });
    }
};

const getBookByAuthor = async(req, res)=>{
    try{
        const book = await Book.findById(req.params.id).populate("author");

        if(!book){
            res.status(404).json({
                success: false,
                message: 'Book Not Found!'
            });
        }

        res.status(201).json({
            success: true,
            data: book
        });

    }catch(e){
        console.error(e);
        res.status(500).json({
            success: false,
            message: 'Something Went Wrong!'
        });
    }
}

module.exports = {createAuthor, createBook, getBookByAuthor};