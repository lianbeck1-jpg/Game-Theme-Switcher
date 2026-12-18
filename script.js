console.log("Gaming Theme Switcher is ready!");
const title =
  document.getElementById("title");

const description =
  document.getElementById("description");

const themeName =
  document.getElementById("themeName");
const title =
  document.getElementById("title");
const cyberBtn =
  document.getElementById("cyberBtn");

const oceanBtn =
  document.getElementById("oceanBtn");

const forestBtn =
  document.getElementById("forestBtn");

const fireBtn =
  document.getElementById("fireBtn");

const resetBtn =
  document.getElementById("resetBtn");
cyberBtn.addEventListener("click", function() {

  console.log("Cyberpunk button clicked!");
document.body.style.backgroundColor =
  "#24113e";
title.style.color = "#e879f9";
themeName.textContent = "Cyberpunk";
themeName.style.color = "#00545c";
description.textContent =
  "Enter the futuristic gaming universe.";

});
oceanBtn.addEventListener("click", function() {

  document.body.style.backgroundColor =
    "#082f49";

  title.style.color = "#38bdf8";

  themeName.textContent = "Ocean";

  themeName.style.color = "#00185c";

  description.textContent =
    "Explore the aquatic depths of the adventure.";

});
