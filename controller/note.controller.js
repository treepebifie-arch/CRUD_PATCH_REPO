const express = require ('express')
const Note = require('../models/note.models')

// Create
const newNotes = async (req, res)=> {
    try {
        const {title, content, category, pinned, locked } = req.body
        const newNote = new Note({ title, content, category, pinned: false, locked: false });
        await newNote.save();
        return res.status(201).json('Note created successfully')
    } catch (error) {
        console.log(error)
        return res.status(500).json('Internal server error')
    }
    };

// Read
// Get all Notes
const allNotes = async (req, res) => {
    try {
        const notes = await Note.find ();
        if (!Note) {
            return res.status(404).json('Note not found')
        }
        return res.status(200).json({notes, count:notes.length})
        
    } catch (error) {
        console.log (error)
        return res.status(500).json('Internal server error')
    }
};

// Find by Title
const searchNotes = async (req, res) => {
    try {
        const { title } = req.query
        const note = await Note.findOne({ title })
        if (!note) {
            return res.status(404).json('Note not found')
        }

        return res.status(200).json(note)
    } catch (error) {
        console.log(error)
        return res.status(500).json('Internal server error')
    }
};

// Find by Id
const findNotes = async (req, res) => {
    try {
        const {id} = req.params
        const note = await Note.findById ({id})
        if (!note) {
            return res.status(404).json('Cannot find Note')
        }
        return res.status(200).json(note)
        
    } catch (error) {
        console.log (error)
        return res.status(500).json('Internal server error') 
    }
};
 
//Update

const editNotes = async (req, res) => {
    try {
        const {id} = req.params
        const {title, content, category, pinned, locked } = req.body
        const edittedNote = await Note.findByIdAndUpdate (id, {title, content, category, pinned, locked}, 
         {new: true});

        if (!edittedNote) {
            return res.status(404).json('Cannot find note')
        }
        return res.status(200).json(edittedNote)
    } catch (error) {
        console.log (error)
        return res.status (500).json('Internal server error')  
    }
};

//Patch

const editNotesPartially = async (req, res) => {
    try {
        const {id} = req.params
        const {title} = req.body
        const updatedNote = await Note.findByIdAndUpdate(id, {title}, 
         {new: true});

        if (!updatedNote) {
            return res.status(404).json('Cannot find note')
        }
        return res.status(200).json(updatedNote)
    } catch (error) {
        console.log (error)
        return res.status (500).json('Internal server error')  
    }
};

// Delete
const deleteNotes = async (req, res) => {
    try {
        const {id} = req.body
        const deletedNote = await Note.findByIdAndDelete ({id}) 
         
        if (!deletedNote) {
            return res.status(404).json('Cannot find Note')
        }
        return res.status(200).json('Deleted successfully')
    } catch (error) {
        console.log (error)
        return res.status(500).json('Internal server error')
    }
}





module.exports = {newNotes, allNotes, searchNotes, findNotes, editNotes, editNotesPartially, deleteNotes}
