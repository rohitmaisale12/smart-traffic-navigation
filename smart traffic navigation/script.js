function autoFill(name) {
  document.getElementById("roadInput").value = name;
}

function checkTraffic() {
  const road = document.getElementById("roadInput").value.trim();

  if (road === "") {
    alert("Please enter a road name");
    return;
  }

  localStorage.setItem("roadName", road);
  window.location.href = "traffic.html";
}

