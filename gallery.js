/*  JavaScript for the gallery page
    Handles showing a larger image and text when a thumbnail is clicked,
    and clearing the details on mouse exit.
*/

// showImage() - Display the larger image and details text
function showImage(e) {

    // Get the details section element
    let detailsSection = document.getElementById("details");

    // Get the <img> that triggered the event
    let img = e.target;

    // Get just the filename (last piece of the path)
    let fileName = img.src.split("/").pop();

    // Read the text stored in the data-details attribute
    let captionText = img.getAttribute("data-details");

    // Build the HTML that will display in the details area
    let html = `
        <figure>
            <img class="details-image" src="images/${fileName}" 
                 alt="Larger version of selected image">
            <figcaption class="details-caption">
                ${captionText}
            </figcaption>
        </figure>
    `;

    // Place the new HTML in the details section
    detailsSection.innerHTML = html;
}


// clearImage() - Removes the content from the details section
function clearImage() {

    // Get the details section
    let detailsSection = document.getElementById("details");

    // Clear out any displayed image and text
    detailsSection.innerHTML = "";
}


// Set up event listeners once the page loads
window.onload = () => {

    // Get all images inside the gallery section
    let galleryImages = document.querySelectorAll(".gallery img");

    // Add event listeners for each image
    for (let img of galleryImages) {

        // Show the larger image when clicked
        img.addEventListener("click", showImage);

        // Clear the details when mouse leaves the image
        img.addEventListener("mouseout", clearImage);
    }
};
