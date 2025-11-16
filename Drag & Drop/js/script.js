let $ = document;

const lists = $.querySelectorAll(".list");
const leftBox = $.getElementById("left");
const rightBox = $.getElementById("right");

let draggedItem = null;

// forEach lists
function dragStartHandler(e) {
  draggedItem = e.target;
}

function allowDrop(e) {
  e.preventDefault();
}

// right,left box dragover
[leftBox, rightBox].forEach(function (box) {
  box.addEventListener("dragover", allowDrop);

  // right,left box drop
  box.addEventListener("drop", function (e) {
    if (draggedItem) {
      box.appendChild(draggedItem);
      draggedItem = null;
    }
  });
});
