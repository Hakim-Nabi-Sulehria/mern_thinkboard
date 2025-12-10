import Note from "../models/Note.js";

export async function getAllNote(req, res) {
    try {
        const notes = (await Note.find().sort({ createdAt: -1 }));
        res.status(200).json(notes);
    }
    catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

export async function getNoteById(req, res) {
    try {
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({ message: "Note does not exist" });
        }
        res.status(200).json({ message: "Note fetched Successfully", note });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content })
        await newNote.save();
        res.status(201).json({ message: "Note created successfully" });
    }
    catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

export async function updateNote(req, res) {
    try {
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true }); // new set to true returns the updated note.
        // check if note exists?
        if (!updatedNote) {
            return res.status(404).json({ message: "Note not found" });
        };
        res.status(200).json({ message: "Note updated successfully", updatedNote });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

export async function deleteNote(req, res) {
    try {
        const deletetedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletetedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (err) {
        return res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
};

