function navigate(page) {
  
  const sections = document.querySelectorAll(".page-section");
  
  sections.forEach(section => {
    section.classList.remove("active");
  });
  
  
  document
    .getElementById(page + "-view")
    .classList.add("active");
  
  
  const links = document.querySelectorAll(".nav-link");
  
  links.forEach(link => {
    link.classList.remove("active");
  });
  
  
  const activeLink = document.querySelector(
    `[data-target="${page}"]`
  );
  
  if (activeLink) {
    activeLink.classList.add("active");
  }
  
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}