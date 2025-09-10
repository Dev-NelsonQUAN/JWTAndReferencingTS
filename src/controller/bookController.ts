import { Request, Response } from "express";
import { userModel } from "../model/userModel";
import { bookModel } from "../model/bookModel";


export const createBook = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        const { author, yearPublished, title, category } = req.body;

        const user = await userModel.findById(id);

        if (!user) {
            res.status(404).json({ error: "user not found" })
            return;
        }

        if (!user.isLogin) {
            res.status(401).json({ error: "User not loggedin" })
            return;
        }

        const book = new bookModel({
            title, yearPublished,
            seller: user._id,
            author, category
        });

        await book.save()

        await userModel.findByIdAndUpdate(user._id, { $push: { books: book._id } })

        res.status(201).json({ message: "Book created successfully", data: book })
    }
    catch (err: any) {
        res.status(500).json({ message: "Failed to create book", err })
    }
}

