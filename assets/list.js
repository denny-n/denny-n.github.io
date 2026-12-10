var coll = document.getElementsByClassName("collapsible-button");
var buttons = document.getElementsByClassName("collapsible-content");
var i;

for (i = 0; i < coll.length; i++) {
    var content = coll[i].nextElementSibling;
    content.style.transition = "none";
}

// 1. Initialize all lists as expanded on page load
for (i = 0; i < coll.length; i++) {
    // Add the 'active' class to change the + icon to -
    coll[i].classList.add("active");

    // Set the max-height to the content's scrollHeight to reveal it
    var content = coll[i].nextElementSibling;
    content.style.maxHeight = content.scrollHeight + "px";
}

for (i = 0; i < coll.length; i++) {
    var content = coll[i].nextElementSibling;
    content.style.transition = "max-height 0.2s ease-out";
}

// 2. Existing click logic to toggle expansion
for (i = 0; i < coll.length; i++) {
    coll[i].addEventListener("click", function () {
        this.classList.toggle("active");
        var content = this.nextElementSibling;
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
        }
    });
}