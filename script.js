document.addEventListener('DOMContentLoaded', () => {

  // ── 当前页高亮导航 ──
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === page) link.classList.add('active');
  });

  // ── Scroll Reveal ──
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revealIO.observe(el));

  // ── 技能进度条动画 ──
  const skillIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const lvl = e.target.dataset.level;
        if (lvl) e.target.style.width = lvl + '%';
        skillIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-fill').forEach(el => skillIO.observe(el));

  // ── 回到顶部 ──
  const btt = document.createElement('button');
  btt.id = 'btt';
  btt.title = '回到顶部';
  btt.textContent = '↑';
  document.body.appendChild(btt);
  window.addEventListener('scroll', () => btt.classList.toggle('show', scrollY > 280), { passive: true });
  btt.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  // ── 文章筛选（tech 页面） ──
  const filterBtns = document.querySelectorAll('.f-btn');
  const acards = document.querySelectorAll('.acard[data-cat]');
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('on'));
        btn.classList.add('on');
        const cat = btn.dataset.cat;
        acards.forEach(card => {
          card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
        });
      });
    });
  }

  // ── Terminal 打字光标（仅首页） ──
  // 光标已通过 CSS animation 实现，无需额外 JS

});
