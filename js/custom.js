
// -------------------------------------------- //

const tabbox = document.querySelector(".tabs-listed");

let isDragging = false;

arrowIcons = document.querySelectorAll(".icon");

const handleIcons = () =>{
  // let scrollVal = tabbox.scrollLeft;
  let scrollVal = Math.round(tabbox.scrollLeft);
  let maxScrollableWidth = tabbox.scrollWidth - tabbox.clientWidth;
  arrowIcons[0].parentElement.display = scrollVal > 0 ? "flex" : "none";
  arrowIcons[1].parentElement.display = maxScrollableWidth > scrollVal > 1 ? "flex" : "none";
}

arrowIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    console.log(icon.id);
    tabbox.scrollLeft += icon.id === "leftMove" ? -350 : 350;
    handleIcons();
  });
});



const dragging = (e) => {
  if (!isDragging) return;
  tabbox.scrollLeft -= e.movementX;
  // console.log('Dragging...');
  tabbox.classList.add("dragging");
  handleIcons();
}

const dragStop = () => {
  isDragging = false;
  tabbox.classList.remove("dragging");
}


tabbox.addEventListener("mousemove", dragging);
tabbox.addEventListener("mousedown", () => isDragging = true );
document.addEventListener("mouseup", dragStop);

