const road = localStorage.getItem("roadName");
document.getElementById("roadTitle").innerText = road;

// Example fake data
const data = {
  "Chennamma circle": { status: "Heavy Traffic", color: "red", percent: "75%", speed: "18 km/h" },
  "third gate": { status: "Normal Traffic", color: "yellow", percent: "40%", speed: "30 km/h" },
  "broadway avenue": { status: "No Traffic", color: "green", percent: "0%", speed: "50 km/h" },
  "lake view":{status:"Heavy traffic",color:"red", percent:"75%", speed:"15 km/h"},
  "ramdev":{status:"low traffic",color:"yellow",percent:"40%",speed:"40 km/h"},
  "Railway Station":{status:"low traffic",color:"green",percent:"0%",speed:"40 km/h"},
  "Kolhapur Circle":{status:"heavy traffic",color:"red",percent:"75%",speed:"18 km/h"},
  "Goaves":{status:"Normal traffic",color:"yellow",percent:"40%",speed:"30 km/h"},
  "rpd cross":{status:"Heavy traffic",color:"red", percent:"75%", speed:"15 km/h"},
  "Bus Stand":{status:"Heavy traffic",color:"red", percent:"80%", speed:"10 km/h"},
  
};

// default
const key = road.toLowerCase();
const result = data[key] || { status: "No Traffic", color: "green", percent: "0%", speed: "50 km/h" };

document.getElementById("trafficStatus").innerText = result.status;
document.getElementById("trafficPercent").innerText = result.percent;
document.getElementById("speed").innerText = result.speed;

document.getElementById("signalLight").style.background = result.color;

document.getElementById("updatedTime").innerText = "Updated just now";