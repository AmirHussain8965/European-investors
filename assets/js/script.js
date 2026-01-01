document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll("#CounterStart .home_sec3_text_counter_inner h1");
    let started = false;

    function startCounters() {
        if (started) return;
        started = true;

        counters.forEach(counter => {

            // Skip static counters like 24/7
            if (counter.dataset.static) return;

            const target = parseInt(counter.dataset.value, 10);
            const suffix = counter.dataset.suffix || "";
            let current = 0;
            const speed = 80; // lower = faster

            function update() {
                current += target / speed;

                if (current < target) {
                    counter.textContent = Math.ceil(current) + suffix;
                    requestAnimationFrame(update);
                } else {
                    counter.textContent = target + suffix;
                }
            }

            update();
        });
    }

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startCounters();
            observer.disconnect();
        }
    }, { threshold: 0.4 });

    observer.observe(document.getElementById("CounterStart"));
});

// on scroll script Change BG

  const header = document.querySelector('.header_section');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
