const express =require('express');
const router = express.Router();

/* Get a home page. */
router.get('/', (req, res) => {
  res.render('index', { title: 'Home' });
});

/* Get an about page. */
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Me' });
});

/* Get a projects page. */
router.get('/projects', (req, res) => {
  res.render('projects', { title: 'Projects' });
});

/* Get a contact page. */
router.get('/contact', (req, res) => {
  res.render('contact', { title: 'Contact Me' });
});

module.exports = router;


