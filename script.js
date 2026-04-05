function myColourFunction() {
    //Generate Random RGB Values
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    //Apply the colors to the background
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b}) `
}