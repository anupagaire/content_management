const express = require('express');
   const router = express.Router();
   const Content = require('../models/Content');
   const auth = require('../middleware/auth');

   // Get all content (optionally filter by type)
   router.get('/', auth, async (req, res) => {
     const { type } = req.query;
     const filter = type ? { type } : {};
     try {
       const contents = await Content.find(filter);
       res.json(contents);
     } catch (err) {
       res.status(500).json({ message: err.message });
     }
   });

   // Get single content by ID
   router.get('/:id', auth, async (req, res) => {
     try {
       const content = await Content.findById(req.params.id);
       if (!content) return res.status(404).json({ message: 'Content not found' });
       res.json(content);
     } catch (err) {
       res.status(500).json({ message: err.message });
     }
   });

   // Create new content
   router.post('/', auth, async (req, res) => {
     const { type, fields } = req.body;
     if (!type || !fields) return res.status(400).json({ message: 'Type and fields required' });
     try {
       const newContent = new Content({ type, fields });
       await newContent.save();
       res.status(201).json(newContent);
     } catch (err) {
       res.status(400).json({ message: err.message });
     }
   });

   // Update content
   router.put('/:id', auth, async (req, res) => {
     try {
       const updatedContent = await Content.findByIdAndUpdate(req.params.id, req.body, { new: true });
       if (!updatedContent) return res.status(404).json({ message: 'Content not found' });
       res.json(updatedContent);
     } catch (err) {
       res.status(400).json({ message: err.message });
     }
   });

   // Delete content
   router.delete('/:id', auth, async (req, res) => {
     try {
       const deletedContent = await Content.findByIdAndDelete(req.params.id);
       if (!deletedContent) return res.status(404).json({ message: 'Content not found' });
       res.json({ message: 'Content deleted' });
     } catch (err) {
       res.status(500).json({ message: err.message });
     }
   });

   module.exports = router;