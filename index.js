function increaseL(points){
    let pointsNow = document.getElementById("home-points")
    let current = Number(pointsNow.textContent)
    pointsNow.textContent = current + points
}

function increaseR(points){
    let pointsNow = document.getElementById("guest-points")
    let current = Number(pointsNow.textContent)
    pointsNow.textContent = current + points
}