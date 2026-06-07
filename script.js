const galleryImages = document.querySelectorAll(".image img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");

const prevBtn= document.querySelector(".prev");
const nextBtn= document.querySelector(".next");

let currentIndex = 0;

galleryImages.forEach(image => {
    image.addEventListener("click", function() {
        lightbox.style.display = "flex";
        lightboxImg.src = this.src;
    });
    
});
closeBtn.addEventListener("click", function(){
    lightbox.style.display = "none";
});

lightbox.addEventListener("click", function(e){
    if(e.target === lightbox){
        lightbox.style.display="none";
    }
});
nextBtn.addEventListener("click", function(){
    currentIndex++;
    if(currentIndex >= galleryImages.length){
        currentIndex = 0;
    }
    lightboxImg.src= galleryImages[currentIndex].src;
});
prevBtn.addEventListener("click", function(){
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = galleryImages.length - 1;
    }
    lightboxImg.src = galleryImages[currentIndex].src;
});