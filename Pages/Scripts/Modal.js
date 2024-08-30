// Get the Modal
var Modal = document.getElementById('MyModal');

// Get the image and insert it inside the modal - use its "alt" text as a caption
var images = document.getElementsByClassName('_ModalImage');
var modalImg = document.getElementById("img01");
var captionText = document.getElementById("caption");

for (var i = 0; i < images.length; i++) {
    var img = images[i];

    img.onclick = function(){
        Modal.style.display = "block";
        modalImg.src = this.src;
        captionText.innerHTML = this.alt;
    }
}

// Get the <span> element that closes the modal
var span = document.getElementsByClassName("_ModalClose")[0];

// When the user clicks on <span> (x), close the modal
span.onclick = function() {
    Modal.style.display = "none";
}

Modal.onclick = function() {
    Modal.style.display = "none";
}