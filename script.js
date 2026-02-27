document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Typing Effect
       ========================================================================== */
    const typingTextElement = document.getElementById('typingText');
    const wordsToType = ["My Manooo", "My Chanda", "My Princess", "My Shahzadi", "My Baggoo"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function typeEffect() {
        const currentWord = wordsToType[wordIndex];
        
        if (isDeleting) {
            typingTextElement.innerText = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster deleting
        } else {
            typingTextElement.innerText = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % wordsToType.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(typeEffect, typeSpeed);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);


    /* ==========================================================================
       Music Toggle
       ========================================================================== */
    const musicBtn = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const musicIcon = musicBtn.querySelector('i');
    let isPlaying = false;

    // Optional: Reduce volume for softer feel
    bgMusic.volume = 0.4;

    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicIcon.classList.remove('fa-volume-up');
            musicIcon.classList.add('fa-music');
            musicBtn.classList.remove('playing');
        } else {
            // Browsers might block auto-play until interaction
            bgMusic.play().catch(e => console.log("Audio play failed:", e));
            musicIcon.classList.remove('fa-music');
            musicIcon.classList.add('fa-volume-up');
            musicBtn.classList.add('playing');
        }
        isPlaying = !isPlaying;
    });


    /* ==========================================================================
       Theme Toggle (Dark/Light Mode)
       ========================================================================== */
    const themeBtn = document.getElementById('themeToggle');
    const themeIcon = themeBtn.querySelector('i');
    
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        } else {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
        }
    });


    /* ==========================================================================
       Custom 3D Tilt Effect (Glassmorphism Cards)
       ========================================================================== */
    const cards = document.querySelectorAll('.glass-card[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -15; // Max 15 deg tilt
            const rotateY = ((x - centerX) / centerX) * 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });


    /* ==========================================================================
       Love Counter
       ========================================================================== */
    // Change this date to the actual date
    const startDate = new Date('2023-01-01T00:00:00'); 
    const counterElement = document.getElementById('daysCounter');
    
    function updateCounter() {
        const now = new Date();
        const difference = now - startDate;
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        counterElement.innerText = days;
    }
    
    updateCounter();
    setInterval(updateCounter, 1000 * 60 * 60); // Update every hour


    /* ==========================================================================
       Secret Section Logic
       ========================================================================== */
    const secretTrigger = document.getElementById('secretTrigger');
    const secretOverlay = document.getElementById('secretOverlay');

    secretTrigger.addEventListener('click', () => {
        secretOverlay.classList.remove('hidden');
    });

    secretOverlay.addEventListener('click', () => {
        secretOverlay.classList.add('hidden');
    });


    /* ==========================================================================
       Floating Love Notes
       ========================================================================== */
    const notesContainer = document.getElementById('floatingNotes');
    const loveNotes = [
        "You're my favorite notification.",
        "You feel like home.",
        "I am proud of you.",
        "Your smile is my peace.",
        "I love you more today than yesterday.",
        "Aamir <3 Iman",
        "Forever and always."
    ];

    function spawnNote() {
        const noteText = loveNotes[Math.floor(Math.random() * loveNotes.length)];
        const noteElement = document.createElement('div');
        noteElement.className = 'floating-note';
        noteElement.innerText = noteText;
        
        // Random position
        const maxLeft = window.innerWidth - 250;
        const maxTop = window.innerHeight - 100;
        
        noteElement.style.left = `${Math.random() * maxLeft}px`;
        noteElement.style.top = `${Math.random() * maxTop}px`;
        
        notesContainer.appendChild(noteElement);
        
        // Trigger reflow to apply transition
        setTimeout(() => {
            noteElement.classList.add('show');
        }, 50);

        // Remove note after some time
        setTimeout(() => {
            noteElement.style.opacity = '0';
            noteElement.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                noteElement.remove();
            }, 800);
        }, 4000); // 4 seconds visible
    }

    // Spawn a note every 8-15 seconds
    setInterval(() => {
        spawnNote();
    }, Math.random() * 7000 + 8000);


    /* ==========================================================================
       Background Ambient Animations (Sparkles & Hearts)
       ========================================================================== */
    const sparklesContainer = document.getElementById('sparklesContainer');
    const heartsContainer = document.getElementById('heartsContainer');

    function createSparkle() {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = `${Math.random() * 100}vw`;
        sparkle.style.top = `${Math.random() * 100}vh`;
        
        // Random size and duration
        const size = Math.random() * 3 + 1;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        sparkle.style.animationDuration = `${Math.random() * 2 + 2}s`;
        
        sparklesContainer.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 4000);
    }

    function createFloatingHeart() {
        const heart = document.createElement('i');
        heart.className = 'fas fa-heart floating-heart';
        heart.style.left = `${Math.random() * 100}vw`;
        
        // Random size and duration
        const size = Math.random() * 1.5 + 0.5;
        heart.style.fontSize = `${size}rem`;
        heart.style.animationDuration = `${Math.random() * 5 + 8}s`;
        
        const colors = ['#F6C1CF', '#FFE5D9', '#C75C8A', '#E6D6F5'];
        heart.style.color = colors[Math.floor(Math.random() * colors.length)];
        
        heartsContainer.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 13000);
    }

    // Create particles periodically
    setInterval(createSparkle, 300);
    setInterval(createFloatingHeart, 2000);

    // Parallax background movement on scroll
    const parallaxBg = document.getElementById('parallaxBg');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxBg.style.transform = `translateY(${scrolled * 0.1}px)`;
    });

});
