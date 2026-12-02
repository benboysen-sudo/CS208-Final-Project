var express = require('express');
var router = express.Router();
var menu = require('../data/menu');

/* GET menu page. */
router.get('/', function (req, res) {
  res.render('menu', { title: 'Menu', active: 'menu', menu: menu });
});

module.exports = router;
