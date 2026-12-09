
window.onload = function() {

    const images = document.querySelectorAll(".carousel img");
    const dots = document.querySelectorAll(".dot");

    let current = 0;

    function showSlide(index) {

        images.forEach(function(img) {
            img.classList.remove("active");
        });

        dots.forEach(function(dot) {
            dot.classList.remove("active");
        });

        current = index;

        images[current].classList.add("active");
        dots[current].classList.add("active");
    }

    dots.forEach(function(dot, index) {

        dot.onclick = function() {
            showSlide(index);
        };

    });

    setInterval(function() {

        let next = (current + 1) % images.length;
        showSlide(next);

    }, 3000);

    console.log("CAROUSEL IS WORKING!");

};
