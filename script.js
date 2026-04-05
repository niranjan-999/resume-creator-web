function addField(sectionId, name) {
    let div = document.createElement('div');
    div.innerHTML = `<input name="${name}" placeholder="Enter ${name}">
                     <button type="button" onclick="this.parentElement.remove()">Remove</button>`;
    document.getElementById(sectionId).appendChild(div);
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
}
