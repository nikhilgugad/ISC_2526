const rangeInput = document.getElementById("range")
const value = document.getElementById("rangeValue")


value.innerText = rangeInput.value

rangeInput.addEventListener("change", ()=> {
    value.innerText = rangeInput.value
})