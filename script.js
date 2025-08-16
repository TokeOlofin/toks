// Simple JS interactivity example: highlight sidebar item on hover
const sidebarLinks = document.querySelectorAll('.sidebar a');
sidebarLinks.forEach(link => {
  link.addEventListener('mouseenter', () => {
    link.style.fontWeight = 'bold';
  });
  link.addEventListener('mouseleave', () => {
    link.style.fontWeight = 'normal';
  });
});

