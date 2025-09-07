document.querySelector("ul.tree").querySelectorAll("li").forEach(function(e){e.addEventListener("click",function(l){l.stopPropagation();var t=e.querySelector(":scope > ul");t&&"null"!==l.target&&(t.style.display="none"===t.style.display?"block":"none")})});
//# sourceMappingURL=index.7b9dfdd3.js.map
