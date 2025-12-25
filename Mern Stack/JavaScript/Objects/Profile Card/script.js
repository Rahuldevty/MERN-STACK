const appcontainer=document.getElementById("app")
const generate=document.getElementById('generateBtn')
function createProfileCard(){
    const profcard=document.createElement("div")
    profcard.className="profile-card"
    const profimg=document.createElement("img")
    profimg.src="https://cdn.pixabay.com/photo/2025/05/22/15/49/wood-9616079_1280.jpg"
    const profname=document.createElement("h3")
    profname.textContent="Rahul Dev T Y"
    const profdescr=document.createElement("p")
    profdescr.textContent="A passionate web developer with experience in Javascript and React"
    profcard.appendChild(profimg)
    profcard.appendChild(profname)
    profcard.appendChild(profdescr)
    appcontainer.append(profcard)
}
createProfileCard()