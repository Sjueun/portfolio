const hamburgerBtn = document.getElementById('hamburger-btn');
const menu = document.getElementById('menu');

/* 메뉴: 햄버거 버튼을 누르면 열고 닫기, 버튼 바깥(메뉴 링크 포함)을 누르면 닫기 */
hamburgerBtn.addEventListener('click', () => {
    menu.classList.toggle('active');
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.hamburger')) menu.classList.remove('active');
});

/* 상단 스크롤 진행바 */
const progress = document.getElementById('progress');
function updateProgress() {
    const max = document.documentElement.scrollHeight - innerHeight;
    let percent = 0;
    if (max > 0) percent = scrollY / max * 100;
    progress.style.width = percent + '%';
}
addEventListener('scroll', updateProgress);

/* 네비: ABOUT 영역에 들어서면 햄버거 대신 가로 메뉴 */
const navbar = document.querySelector('.navbar');
const aboutSec = document.getElementById('about');
function updateNav() {
    const full = aboutSec.getBoundingClientRect().top <= navbar.offsetHeight;
    navbar.classList.toggle('full', full);
    if (full) menu.classList.remove('active');
}
addEventListener('scroll', updateNav);
addEventListener('resize', updateNav);
updateNav();

/* 스킬 게이지: 페이지가 열릴 때 data-level 값만큼 한 번에 채움 */
document.querySelectorAll('.bar span').forEach(bar => {
    bar.style.width = bar.dataset.level + '%';
});
document.querySelectorAll('.ring').forEach(ring => {
    ring.querySelector('.val').style.strokeDashoffset = 264 - 264 * ring.dataset.level / 100;
});

/* 카드가 화면에 들어오면 나타나기 */
const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show');
        io.unobserve(entry.target);
    });
}, { threshold: 0.25 });
document.querySelectorAll('.skill-card, .proj-card, .cont-item, .big').forEach(el => {
    el.classList.add('reveal');
    io.observe(el);
});

/* 스킬 필터 */
const filters = document.getElementById('filters');
filters.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    filters.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c === chip));
    document.querySelectorAll('.skill-card').forEach(card => {
        let show = false;
        if (chip.dataset.filter === 'all') show = true;
        else if (card.dataset.cat === chip.dataset.filter) show = true;
        card.classList.toggle('hide', !show);
    });
});

/* 프로젝트: 영상 썸네일은 마우스를 올리면 재생 */
document.querySelectorAll('.proj-card').forEach(card => {
    const video = card.querySelector('video');
    if (!video) return;
    card.addEventListener('mouseenter', () => video.play().catch(() => {}));
    card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
});

/* 프로젝트: 카드를 누르면 상세 모달 (모달은 하나, 내용만 갈아 끼움) */
const modal = document.getElementById('modal');
const mDate = document.getElementById('m-date');
const mTitle = document.getElementById('m-title');
const mDesc = document.getElementById('m-desc');
const mLink = document.getElementById('m-link');
const closeModal = () => modal.classList.remove('show');

document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('click', (e) => {
        if (e.target.closest('.go')) return;   
        e.preventDefault();                    
        mDate.textContent = card.dataset.date;
        mTitle.textContent = card.dataset.title;
        mDesc.textContent = card.dataset.desc;
        if (card.dataset.link) {
            mLink.href = card.dataset.link;
            mLink.classList.remove('hide');
        } else {
            mLink.classList.add('hide');  
        }
        modal.classList.add('show');
    });
});

modal.querySelector('.close').addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();      
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

/* 연락처: 복사 + 토스트 */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
}
document.querySelectorAll('.copy').forEach(btn => {
    btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(btn.dataset.copy);
            showToast('복사됐어요: ' + btn.dataset.copy);
        } catch {
            showToast('복사에 실패했어요. 직접 선택해 주세요.');
        }
    });
});

/* 시계 */
const clock = document.getElementById('clock');
function updateClock() {
    clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Seoul' });
}
updateClock();
setInterval(updateClock, 1000);

/* 맨 위로 */
document.getElementById('to-top').addEventListener('click', () => {
    scrollTo({ top: 0, behavior: 'smooth' });
});

/* about 소제목/ 애니메이션ㄴ */
new Typed('#typed', {
    strings: ['UX/UI designer.', 'front-end developer.', 'maker.'],
    typeSpeed: 80,
    backSpeed: 40,
    backDelay: 1200,
    loop: true,
});
