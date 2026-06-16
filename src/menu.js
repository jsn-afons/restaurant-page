import "./menu.css"

function createPage() {
    const content = document.getElementById('content')
    content.innerHTML = ``

    const textContainer = document.createElement('div')
    textContainer.classList.add('text-container')


    for (let i = 0; i < 3; i++) {
        const menuCard = document.createElement('div')
        menuCard.classList.add("menu-card")

        menuCard.innerHTML = `<div class="menu-item">
                    
                    <div class="food-image">
                        🌮
                    </div>
                    <div class="description">
                        <p>
                            A delicious Taco
                        </p>
                    </div>
                </div>`
        textContainer.append(menuCard)
    }
    content.append(textContainer)
}

export { createPage }