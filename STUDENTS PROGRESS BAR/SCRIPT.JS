const tabs = document.querySelectorAll(".tab");
const fills = document.querySelectorAll(".fill");

function updateTab(tab) {
  let selected = tab.dataset.tab; // today, week, month

  tabs.forEach(btn => btn.classList.remove("active"));
  tab.classList.add("active");

  fills.forEach(fill => {
    let value = fill.dataset[selected];  
    fill.style.width = value + "%";

    let row = fill.closest(".row");

    row.querySelector(".points").textContent = fill.dataset["points" + selected];
    row.querySelector(".loss").textContent = fill.dataset["loss" + selected];
  });
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => updateTab(tab));
});

// Default load – TODAY
updateTab(document.querySelector(".tab.active"));