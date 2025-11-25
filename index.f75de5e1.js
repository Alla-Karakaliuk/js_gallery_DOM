"use strict";
const list = document.getElementById("thumbs");
const largeImg = document.getElementById("largeImg");
list.addEventListener("click", (e)=>{
    const link = e.target.closest(".list-item__link");
    if (!link) return;
    e.preventDefault();
    largeImg.src = link.href;
});

//# sourceMappingURL=index.f75de5e1.js.map
