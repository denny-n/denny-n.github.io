window.addEventListener('load', function() {
    const coll = document.getElementsByClassName("collapsible-button");

    for (let i = 0; i < coll.length; i++) {
        const button = coll[i];
        const content = button.nextElementSibling;
        
        button.classList.add("active");
        content.style.transition = "none";
        
        
        const fullHeight = content.scrollHeight;
        content.style.maxHeight = fullHeight + "px";
        
        content.offsetHeight; 
        
        content.style.transition = "max-height 0.2s ease-out";
        
        button.addEventListener("click", function () {
            this.classList.toggle("active");
            
            if (this.classList.contains("active")) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = "0px";
            }
        });
    }
});
