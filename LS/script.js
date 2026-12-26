// PAGE 1: Welcome page
const enterBtn = document.getElementById("enterBtn");

enterBtn.addEventListener("click", function () {
    document.querySelector(".welcome").style.display = "none";
    document.getElementById("letterPage").style.display = "block";
});


// PAGE 2: Open the letter
const openLetter = document.getElementById("openLetter");

openLetter.addEventListener("click", function () {
    document.getElementById("secretLetter").classList.add("show");
});


// PAGE 3: First conversation
const showStory = document.getElementById("showStory");

showStory.addEventListener("click", function () {
    document.getElementById("letterPage").style.display = "none";
    document.getElementById("firstConvo").style.display = "block";
});


// PAGE 4: Timeline
const continueTimeline = document.getElementById("continueTimeline");

continueTimeline.addEventListener("click", function () {
    document.getElementById("firstConvo").style.display = "none";
    document.getElementById("timeline").style.display = "block";
});


// PAGE 5: Memories gallery
const showGallery = document.getElementById("showGallery");

showGallery.addEventListener("click", function () {
    document.getElementById("timeline").style.display = "none";
    document.getElementById("gallery").style.display = "block";
});


// Back to timeline
const backToStory = document.getElementById("backToStory");

backToStory.addEventListener("click", function () {
    document.getElementById("gallery").style.display = "none";
    document.getElementById("timeline").style.display = "block";
});