import "./styles.css"
import "./menu.css"
import {content as homeContent} from "./home" 

const contentContainer = document.getElementById('content')

async function loadPage(page){
    contentContainer = page
}

const navButtons = document.querySelectorAll("button")

navButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
        let text = btn.textContent
        const buttonName = text.toLowerCase()
        if (buttonName === "book a reservation"){return}
        await import(`./${buttonName}.js`)
    }
    )
}
)
