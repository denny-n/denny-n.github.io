window.addEventListener('load', function() {
    const coll = document.getElementsByClassName("collapsible-button");
    
    for (let i = 0; i < coll.length; i++) {
        const button = coll[i];
        const content = button.nextElementSibling;
        
        button.classList.add("active");
        
        // Disable transition briefly to prevent animation on load
        content.style.transition = "none";
        content.style.maxHeight = content.scrollHeight + "px";
        
        // requestAnimationFrame ensures 'none' transition is applied before restoring
        requestAnimationFrame(() => {
            content.style.transition = "max-height 0.2s ease-out";
        });
        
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
