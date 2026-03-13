function showInfo() {

    const text = document.getElementById("InfoText");

    if (text.style.display === "none") {
        text.style.display = "block";
    } 
    else {
        text.style.display = "none";
    }
}

function ToPage(page) {
    window.location.href = page;
}

function openMenu(){
    document.getElementById("sideMenu").style.width = "250px";
}

function closeMenu(){
    document.getElementById("sideMenu").style.width = "0px";
}


