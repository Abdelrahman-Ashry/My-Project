/* بيبني الفصول والرسائل من js/data/messages.js */
(function () {
  var D = window.STORY, h = '';
  function sec(c, inner, x, y, s) { return '<section class="' + c + '" data-hx="' + x + '" data-hy="' + y + '" data-hs="' + s + '">' + inner + '</section>'; }
  D.chapters.forEach(function (c) {
    h += sec('ch c chap', '<div class="rv"><h2>' + c.title + '</h2><p>' + c.intro + '</p></div>', 0, .4, 1.1);
    c.items.forEach(function (m, i) {
      var r = i % 2 === 0;
      h += sec('ch m ' + (r ? 'r' : 'l'), '<div class="ring rv' + (m.big ? ' bg' : '') + '"><div><span class="tag">' + m.d + '</span><p class="msg' + (m.big ? ' big' : '') + '" data-w>' + m.t + '</p></div></div>', r ? -2 : 2, 0, .85);
    });
    if (c.photo) h += sec('ch c', '<div class="photo rv"><div class="pol"><img src="assets/images/first-breakfast.jpg" alt="أول فطار بيننا"><p>' + D.photo.cap + '</p></div><div class="story"><h2>' + D.photo.title + '</h2><p>' + D.photo.text + '</p></div></div>', -2.3, 1, .5);
  });
  h += sec('ch c fin', '<div class="rv"><h1>' + D.finale.title + '</h1><p>' + D.finale.text + '</p></div>', 0, .9, 1.2);
  document.querySelector('.hero').insertAdjacentHTML('afterend', h);
})();
