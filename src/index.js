import "./styles.css"
import "./menu.css"
// import {content as homeContent} from "./home" 
// import { content } from "./menu"

let contentContainer = document.getElementById('content')

// async function loadPage(page){
//     contentContainer = page
// }
const {createPage} = await import('./home.js')
createPage()

const navButtons = document.querySelectorAll("button")

navButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
        let text = btn.textContent
        const buttonName = text.toLowerCase()
        if (buttonName === "book a reservation"){return}
        const {createPage} = await import(`./${buttonName}.js`)
        createPage()
        
    }
    )
}
)
