const express = require('express');
const multer = require('multer');
const router = express.Router();

// Configure multer for video uploads
const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('video/')) {
      cb(null, true);
    } else {
      cb(new Error('Only video files allowed'));
    }
  }
});

// Sample videos for demo (replace with real uploads)
const sampleVideos = [
  {
    id: '1',
    title: 'Physics: Understanding Gravity',
    description: 'Learn how gravity works with visual demonstrations',
  videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    category: 'Physics',
    difficulty: 'Beginner',
    duration: 45,
    hasVisualElements: true,
    hasAudioNarration: true,
    transcript: 'Gravity is a fundamental force that attracts objects...'
  },
  {
    id: '2', 
    title: 'Math: Quadratic Equations',
    description: 'Step by step solution methods',
  videoUrl: 'https://www.w3schools.com/html/movie.mp4',
    difficulty: 'Intermediate',
    duration: 60,
    hasVisualElements: true,
    hasAudioNarration: true,
    transcript: 'A quadratic equation is a second-degree polynomial...'
  },
  {
    id: '3',
    title: 'Chemistry: Atomic Structure',
    description: 'Understanding atoms and electrons',
  videoUrl: 'https://filesamples.com/samples/video/mp4/sample_640x360.mp4',
    category: 'Chemistry',
    difficulty: 'Beginner',
    duration: 60,
    hasVisualElements: true,
    hasAudioNarration: true,
    transcript: 'An atom consists of a nucleus containing protons and neutrons, surrounded by electrons in orbital shells. The number of protons determines the element, while electrons determine chemical behavior. Picture the atom like a miniature solar system with the nucleus as the sun and electrons as planets.'
  }
];

// Get video feed
router.get('/feed', (req, res) => {
  try {
    res.json(sampleVideos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Upload video (simplified for hackathon)
router.post('/upload', upload.single('video'), (req, res) => {
  try {
    const { title, description, category } = req.body;
    
    const newVideo = {
      id: Date.now().toString(),
      title,
      description,
      category,
      videoUrl: `/uploads/${req.file.filename}`,
      uploadedAt: new Date()
    };

    global.videos.push(newVideo);
    res.status(201).json({ message: 'Video uploaded successfully', video: newVideo });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get single video
router.get('/:id', (req, res) => {
  try {
    const video = sampleVideos.find(v => v.id === req.params.id);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    res.json(video);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
