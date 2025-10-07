// --- Course Data ---
const courses = [
  {
    id: 1,
    title: "HTML Basics",
    lessons: ["Introduction to HTML", "Tags & Elements", "Building a Simple Page"],
    completed: false
  },
  {
    id: 2,
    title: "CSS Fundamentals",
    lessons: ["Selectors & Properties", "Box Model", "Responsive Design"],
    completed: false
  },
  {
    id: 3,
    title: "JavaScript Essentials",
    lessons: ["Variables & Data Types", "Functions", "DOM Manipulation"],
    completed: false
  }
];

// --- DOM Elements ---
const courseList = document.getElementById('course-list');
const coursesDiv = document.getElementById('courses');
const courseDetail = document.getElementById('course-detail');
const backBtn = document.getElementById('back-btn');
const courseTitle = document.getElementById('course-title');
const lessonsUl = document.getElementById('lessons');
const completeBtn = document.getElementById('complete-btn');
const completedMsg = document.getElementById('completed-msg');

let currentCourse = null;

// --- Render Course List ---
function renderCourses() {
  coursesDiv.innerHTML = '';
  courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.textContent = course.title + (course.completed ? " (Completed)" : "");
    card.onclick = () => showCourseDetail(course.id);
    coursesDiv.appendChild(card);
  });
}

// --- Show Course Detail ---
function showCourseDetail(courseId) {
  currentCourse = courses.find(c => c.id === courseId);
  courseList.classList.add('hidden');
  courseDetail.classList.remove('hidden');
  courseTitle.textContent = currentCourse.title;
  lessonsUl.innerHTML = '';
  currentCourse.lessons.forEach(lesson => {
    const li = document.createElement('li');
    li.textContent = lesson;
    lessonsUl.appendChild(li);
  });
  completedMsg.classList.toggle('hidden', !currentCourse.completed);
  completeBtn.disabled = currentCourse.completed;
}

// --- Mark as Completed ---
completeBtn.onclick = function() {
  if (currentCourse) {
    currentCourse.completed = true;
    completedMsg.classList.remove('hidden');
    completeBtn.disabled = true;
    renderCourses();
  }
};

// --- Back to Courses ---
backBtn.onclick = function() {
  courseDetail.classList.add('hidden');
  courseList.classList.remove('hidden');
  renderCourses();
};

// --- Initial Render ---
renderCourses();