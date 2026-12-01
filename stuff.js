(function() {
"use strict";

const maxTabs = 8;
var currentTab = 1;

window.addEventListener("load", init);

function init() {
	
	for(let i = 1; i <= maxTabs; i++){
		document.getElementById("tabbutton"+i).onclick = function(){ switchTab(i); }
	}

	function switchTab(newTab){
		if(newTab == currentTab){return;}
		document.getElementById("tab"+currentTab).style.display = "none";
		document.getElementById("tab"+newTab).style.display = "block";
		
		document.getElementById("tabbutton"+currentTab).style.backgroundColor = "#f0f0f0";
		document.getElementById("tabbutton"+newTab).style.backgroundColor = "#b3b3b3";
		currentTab = newTab;
	}
}

})();