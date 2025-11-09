// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor=>{
    anchor.addEventListener('click',function(e){
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
});

// Blog Filter
const filterButtons = document.querySelectorAll('.filter button');
const cards = document.querySelectorAll('.blog-cards .card');
filterButtons.forEach(btn=>{
    btn.addEventListener('click',()=>{
        filterButtons.forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-category');
        cards.forEach(card=>{
            card.style.display=(cat==='all'||card.getAttribute('data-category')===cat)?'grid':'none';
        });
    });
});

// Contact Form Dummy
const form=document.getElementById('contactForm');
form.addEventListener('submit',e=>{
    e.preventDefault();
    alert("Terima kasih! Pesanmu telah terkirim.");
    form.reset();
});

// Light/Dark Mode
const modeToggle=document.getElementById('modeToggle');
modeToggle.addEventListener('click',()=>{
    document.body.classList.toggle('dark-mode');
    modeToggle.textContent=document.body.classList.contains('dark-mode')?'☀️':'🌙';
});

// Hamburger Menu
const hamburger=document.getElementById('hamburger');
const navLinks=document.getElementById('navLinks');
hamburger.addEventListener('click',()=>{
    navLinks.classList.toggle('show');
    hamburger.classList.toggle('active');
});
