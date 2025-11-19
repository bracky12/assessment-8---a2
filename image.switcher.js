/* JavaScript for the week 8 index.html file. The images that the script should cycle through 
   are images/banner1.jpg, images/banner2.jpg, and images/banner3.jpg
*/

// Function to preload images
function preloadImages(imageList) {
    let preloaded = [];
    for (let i = 0; i < imageList.length; i++) {
        preloaded[i] = new Image();
        preloaded[i].src = imageList[i];
    }
    return preloaded; // useful if you want to reference preloaded images later
}

// Array of images (file names are allowed in the array itself)
let images = [
    "images/banner1.jpg",
    "images/banner2.jpg",
    "images/banner3.jpg"
];

// Variables for switching logic
let currentIndex = 0;

// Function to switch images
function switchImage() {
    // move to next image
    currentIndex++;

    // wrap to beginning when at end
    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    // find the <img> element inside #main-image
    let imgTag = document.querySelector("#main-image img");

    // update the src to the next image
    imgTag.src = images[currentIndex];
}

// When the page loads
window.onload = function () {
    // preload all images
    preloadImages(images);

    // switch images every 3 seconds (3000 ms)
    setInterval(switchImage, 3000);
};
