const express = require('express');
const router = express.Router();

// Shared data 
const shopData = {
  shopName: 'The Thirsty Student',
  productCategories: ['Beer', 'Wine', 'Soft Drinks', 'Hot Drinks'],
  shops: [
    { name: 'New Cross', manager: 'Soubhaan Aslam', address: '12 Deptford Rd, London' },
    { name: 'Peckham', manager: 'Rojkan Kadiro', address: '77 Rye Lane, London' },
    { name: 'Lewisham', manager: 'Usayd Hossenbaccus', address: '5 High St, London' },
  ],
};

// Helper to build view model with shared data
function view(model = {}) {
  return { ...shopData, ...model };
}

// Home
router.get('/', (req, res) => {
  res.render('index.ejs', view({ homeActive: true }));
});

// About
router.get('/about', (req, res) => {
  res.render('about.ejs', view({ aboutActive: true }));
});

// Search
router.get('/search', (req, res) => {
  res.render('search.ejs', view({ searchActive: true }));
});

router.get('/search_result', (req, res) => {
  const { search_text = '', category = '' } = req.query;
  res.render('search_result.ejs', view({ searchActive: true, search_text, category }));
});

// Register
router.get('/register', (req, res) => {
  res.render('register.ejs', view({ registerActive: true }));
});

router.post('/registered', (req, res) => {
  const { first, last, email } = req.body;
  const okEmail = typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  res.render('registered.ejs', view({ registerActive: true, first, last, email, okEmail }));
});

// Survey
router.get('/survey', (req, res) => {
  res.render('survey.ejs', view({ surveyActive: true }));
});

router.post('/survey_submitted', (req, res) => {
  const { first, last, email, age, drink_category, is_student } = req.body;
  res.render('survey_result.ejs', view({
    surveyActive: true,
    first,
    last,
    email,
    age,
    drink_category,
    is_student: is_student === 'on' ? 'Yes' : 'No',
  }));
});

function view(model = {}) {
  const defaults = {
    homeActive: false,
    aboutActive: false,
    searchActive: false,
    registerActive: false,
    surveyActive: false,
  };
  return { ...defaults, ...shopData, ...model };
}

module.exports = router;
