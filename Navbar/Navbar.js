const navbar = document.querySelector(".custom-navbar");

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-link");

/* Navbar Background Change */

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.classList.add("scrolled");

    }else{

        navbar.classList.remove("scrolled");
    }
});

/* Active Section Highlighting */

const observer = new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            const id =
            entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if(
                    link.getAttribute("href")
                    === `#${id}`
                ){
                    link.classList.add("active");
                }
            });
        }
    });

},

{
    threshold:0.6
}

);

sections.forEach(section => {
    observer.observe(section);
});

/* Fade-In Animation */

const contentObserver =
new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");
        }
    });

},

{
    threshold:0.2
}

);

document
.querySelectorAll(".content")
.forEach(content => {

    contentObserver.observe(content);
});

/* Keyboard Accessibility */

navLinks.forEach(link => {

    link.addEventListener("keydown", (e) => {

        if(e.key === "Enter"){

            link.click();
        }
    });
});