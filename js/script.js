  
  // Custom Loader JavaScript
window.addEventListener('load', function() {
    const loader = document.getElementById('foodieLoader');
    
    // 2 সেকেন্ড পরে লোডার সরান (আপনি চাইলে সময় কমাতে পারেন)
    setTimeout(function() {
        loader.classList.add('hide');
        
        // ডকুমেন্ট থেকে লোডার সরান (অপশনাল)
        setTimeout(function() {
            loader.style.display = 'none';
        }, 500);
    }, 2000);
});

// অথবা যদি পেজ সম্পূর্ণ লোড হওয়ার সাথে সাথে সরাতে চান
// window.addEventListener('load', function() {
//     const loader = document.getElementById('foodieLoader');
//     loader.classList.add('hide');
//     
//     setTimeout(function() {
//         loader.style.display = 'none';
//     }, 500);
// });
  // হেডার স্ক্রোল ইফেক্ট
    const header = document.getElementById('header');
    const scrollIndicator = document.getElementById('scrollIndicator');
    
    window.addEventListener('scroll', function() {
        // হেডারে স্ক্রোল ক্লাস যোগ/বাদ
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // স্ক্রোল ইন্ডিকেটর
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollIndicator.style.width = scrolled + '%';
    });
    
    // স্মুথ স্ক্রোলিং
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // মোবাইল মেনু অটো ক্লোজ ফাংশনালিটি
    document.addEventListener('DOMContentLoaded', function() {
        const navLinks = document.querySelectorAll('.nav-link');
        const navbarToggler = document.getElementById('navbarToggle');
        const navbarCollapse = document.getElementById('navbarContent');
        
        // নেভিগেশন লিংকে ক্লিক করলে মেনু বন্ধ হবে
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    // Bootstrap 5 এর মেনু টগল করার সঠিক পদ্ধতি
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        toggle: false
                    });
                    bsCollapse.hide();
                }
            });
        });
        
        // ডকুমেন্টের যেকোনো জায়গায় ক্লিক করলে মেনু বন্ধ হবে (মোবাইলে)
        document.addEventListener('click', (event) => {
            const isClickInsideNavbar = navbarCollapse.contains(event.target);
            const isClickOnToggler = navbarToggler.contains(event.target);
            
            if (!isClickInsideNavbar && !isClickOnToggler && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
        
        // স্ক্রোল করার সময় মেনু বন্ধ হবে (মোবাইলে)
        window.addEventListener('scroll', () => {
            if (window.innerWidth <= 991 && navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                    toggle: false
                });
                bsCollapse.hide();
            }
        });
    });
 
 // 48 ঘন্টা কাউন্টডাউন
    function startCountdown(durationInHours) {
        // 48 ঘন্টাকে সেকেন্ডে রূপান্তর
        let timeInSeconds = durationInHours * 60 * 60;
        
        const hoursElement = document.getElementById('hours');
        const minutesElement = document.getElementById('minutes');
        const secondsElement = document.getElementById('seconds');
        
        function updateCountdown() {
            const hours = Math.floor(timeInSeconds / 3600);
            const minutes = Math.floor((timeInSeconds % 3600) / 60);
            const seconds = timeInSeconds % 60;
            
            hoursElement.textContent = String(hours).padStart(2, '0');
            minutesElement.textContent = String(minutes).padStart(2, '0');
            secondsElement.textContent = String(seconds).padStart(2, '0');
            
            if (timeInSeconds > 0) {
                timeInSeconds--;
            } else {
                // টাইম শেষ হয়ে গেলে
                hoursElement.textContent = '00';
                minutesElement.textContent = '00';
                secondsElement.textContent = '00';
                clearInterval(timerInterval);
                
                // অফার শেষ হয়ে গেছে মেসেজ দেখান
                document.querySelector('.countdown-title').innerHTML = '<i class="fas fa-clock"></i> অফার শেষ হয়ে গেছে';
            }
        }
        
        // প্রথমবার আপডেট
        updateCountdown();
        
        // প্রতি সেকেন্ডে আপডেট
        const timerInterval = setInterval(updateCountdown, 1000);
    }
    
    // কাউন্টডাউন শুরু করুন (48 ঘন্টা)
    document.addEventListener('DOMContentLoaded', function() {
        startCountdown(48);
    });

     document.querySelector('.contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        // ফর্ম ডাটা সংগ্রহ
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // ভ্যালিডেশন
        if (!name || !email || !message) {
            alert('দয়া করে সব ঘর পূরণ করুন');
            return;
        }
        
        // এখানে আপনি AJAX দিয়ে ফর্ম ডাটা সার্ভারে পাঠাতে পারেন
        alert('আপনার বার্তা পাঠানো হয়েছে! ধন্যবাদ।');
        
        // ফর্ম রিসেট
        this.reset();
    });

    // Back to Top Button functionality
const backToTopButton = document.getElementById('backToTop');

// স্ক্রোল ইভেন্ট শুনুন
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

// বাটনে ক্লিক করলে উপরে যান
backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});