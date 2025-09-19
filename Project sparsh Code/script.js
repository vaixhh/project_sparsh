document.addEventListener('DOMContentLoaded', () => {
  const testimonials = document.querySelectorAll('.testimonial');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Delay each testimonial slightly
        setTimeout(() => {
          entry.target.classList.add('pop-up');
        }, index * 300); // 300ms delay between each item

        observer.unobserve(entry.target); // Animate only once
      }
    });
  }, {
    threshold: 0.2
  });

  testimonials.forEach(testimonial => {
    observer.observe(testimonial);
  });
});
