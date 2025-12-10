const express = require ('express');
const {allNotes, newNotes, searchNotes, findNotes, editNotes, editNotesPartially, deleteNotes } = require('../controller/note.controller');

const router = express.Router();



router.post('/new-notes', newNotes)
router.get('/all-notes', allNotes)
router.get('/search-notes', searchNotes)
router.get('/find-notes/:id', findNotes)
router.put('/edit-notes/:id', editNotes)
router.patch('/update-notes/:id', editNotesPartially)
router.delete('/delete-notes/:id', deleteNotes)


module.exports = router;