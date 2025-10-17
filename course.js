const exitBtn = document.getElementById('exit');
const courseDescription= document.querySelector('.course-description');
const course = document.querySelector('.course')
exitBtn.addEventListener('click',()=>{
  courseDescription.classList.add('exit');
})
course.addEventListener('click',()=>{
  courseDescription.classList.remove('exit');
})