const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealItems.forEach((item) => observer.observe(item));

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.style.background = 'rgba(8,8,10,0.78)';
    header.style.borderBottomColor = 'rgba(255,255,255,0.08)';
  } else {
    header.style.background = 'rgba(10,10,12,0.58)';
    header.style.borderBottomColor = 'rgba(255,255,255,0.05)';
  }
});
