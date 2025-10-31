// Schedule data
const schedule = {
  Monday: [
    { icon: "🥊", title: "Boxing", trainer: "Keaf Shen", time: "06AM-08AM" },
    { icon: "🥋", title: "Karate", trainer: "Keaf Shen", time: "06AM-08AM" },
    { icon: "🏋️", title: "Body Building", trainer: "Rachel Adam", time: "06AM-08AM" },
    { icon: "🤸", title: "Aerobics & Skipping", trainer: "Rachel Adam", time: "06AM-08AM" },
    { icon: "❤️", title: "Cardio", trainer: "Rachel Adam", time: "06AM-08AM" },
    { icon: "⚖️", title: "Weight Loss", trainer: "Rachel Adam", time: "06AM-08AM" },
    { icon: "🧘", title: "Yoga", trainer: "Rachel Adam", time: "06AM-08AM" },
    { icon: "💪", title: "Crossfit", trainer: "Lefew D. Loee", time: "06AM-08AM" }
  ],
  Tuesday: [
    { icon: "🧘", title: "Morning Yoga", trainer: "Anna Lee", time: "07AM-08AM" },
    { icon: "🏃", title: "Cardio Burn", trainer: "David Ross", time: "08AM-09AM" },
    { icon: "🕺", title: "Dance Fitness", trainer: "Linda Joy", time: "10AM-11AM" }
  ],
  Wednesday: [
    { icon: "🥊", title: "Boxing", trainer: "Keaf Shen", time: "06AM-08AM" },
    { icon: "🏋️", title: "Strength Training", trainer: "John Smith", time: "08AM-10AM" }
  ],
  Thursday: [],
  Friday: [],
  Saturday: [],
  Sunday: []
};

// Select elements
const buttons = document.querySelectorAll('.week button');
const container = document.getElementById('schedule-cards');

// Load classes for selected day
function loadClasses(day) {
  const classes = schedule[day] || [];
  container.innerHTML = classes.map(item => `
    <div class="schedule-card">
      <div class="cl-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.trainer}</p>
      <span>${item.time}</span>
    </div>
  `).join('');

  if (classes.length === 0) {
    container.innerHTML = `<p style="font-size:18px;color:#777;">No classes available for ${day}</p>`;
  }
}

// Add event listeners to buttons
buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const day = btn.textContent.trim();
    loadClasses(day);
  });
});

// Default load Monday
window.addEventListener('DOMContentLoaded', () => {
  buttons[0].classList.add('active'); // Monday orange
  loadClasses('Monday'); // Monday schedule
});

// Optional: Add interactivity when "Buy Now" is clicked
document.querySelectorAll('.buy-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    alert('Thank you for choosing your plan!');
  });
});



// ======== Testimonial Slider =========
const reviewContainer = document.querySelector('.review-container');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

// Function to update the active slide
function updateSlider(index) {
  currentSlide = index;

  // Move the container
  const offset = -index * 380; // card width (350px) + gap (30px)
  reviewContainer.style.transform = `translateX(${offset}px)`;

  // Update active dot
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Add click events to dots
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => updateSlider(index));
});

