var navLinks = document.querySelectorAll(".nav a");

for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].addEventListener("mouseover", function () {
        this.style.transform = "scale(1.08)";
        this.style.transition = "transform 0.2s";
    });
    navLinks[i].addEventListener("mouseout", function () {
        this.style.transform = "scale(1)";
    });

}

