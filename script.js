document.querySelector(".location").addEventListener("click", function () {
    document.querySelector(".step").scrollIntoView({
        behavior: "smooth"
    });
});


document.addEventListener("DOMContentLoaded", function () {
    const container = document.querySelector(".students .words");
    const items = container ? container.querySelectorAll(":scope > div") : [];

    if (!container || items.length === 0) return;

    let currentIndex = 0;

   
    let maxHeight = 0;

    items.forEach(item => {
        const old = item.style.display;

        item.style.display = "block";
        const h = item.offsetHeight;
        if (h > maxHeight) maxHeight = h;

        item.style.display = old || "none";
    });

    container.style.height = maxHeight + "px";

    
    function showTestimonial(i) {
        items.forEach((item, index) => {
            item.style.display = index === i ? "block" : "none";
        });
    }

    showTestimonial(currentIndex);


    function nextText() {
        currentIndex = (currentIndex + 1) % items.length;
        showTestimonial(currentIndex);
    }

    function previousText() {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        showTestimonial(currentIndex);
    }

    window.nextText = nextText;
    window.previousText = previousText;


    setInterval(() => {
        nextText();
    }, 5000); 
});

document.querySelector('.submit').addEventListener('click', () => {
    alert('Form submitted!');
    document.querySelector('.name').value = '';
    document.querySelector('.email').value = '';
    document.querySelector('select').value = 'Select Course';
    document.querySelector('textarea').value = '';
})