function createPage() {
    const content = document.getElementById('content')
    content.innerHTML = ``

    // ------------ Creating the intro section ----------- // 
    const headlineSection = document.createElement('section')
    headlineSection.id = "headline"

    const welcomeH4 = document.createElement('h4')
    welcomeH4.textContent = "Welcome to Jay Cooks"
    headlineSection.appendChild(welcomeH4)

    const greetingH1 = document.createElement('h1')
    greetingH1.textContent = 'ENJOY A TASTE OF AFRICA'
    headlineSection.appendChild(greetingH1)

    const reserveButton = document.createElement('button')
    reserveButton.textContent = "Book a Reservation"
    headlineSection.appendChild(reserveButton)
    content.append(headlineSection)

    // ---------------- Story and Card Section ------------------//
    const storyCards = document.createElement('section')
    storyCards.classList.add('details')

    const storyDiv = document.createElement('div')
    storyDiv.classList.add('story')
    storyDiv.classList.add('detail-card')
    const storyH3 = document.createElement('h3')
    storyH3.textContent = "Our Story"
    const storyPar = document.createElement('p')
    storyPar.textContent = `Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Incidunt culpa porro obcaecati explicabo in! Voluptatum expedita distinctio repellat et,
                        corrupti ullam. Exercitationem blanditiis dolor voluptas dolore neque at sed atque.`

    storyDiv.append(storyH3, storyPar)
    storyCards.append(storyDiv)

    //Food emoji
    const foodEmoji = document.createElement('div')
    foodEmoji.classList.add("food-img")
    foodEmoji.classList.add("detail-card")
    foodEmoji.textContent = "🥘"
    storyCards.append(foodEmoji)

    content.append(storyCards)

    // ------------- Last Section ---------------------//
    const longTextSection = document.createElement("section")
    longTextSection.classList.add("details")

    const textDiv = document.createElement("div")
    textDiv.classList.add("inner-extra")
    const textH3 = document.createElement("h3")
    textH3.textContent = "SOME EXTRA TEXT"

    const textPara = document.createElement('p')

    textPara.textContent = `Lorem ipsum dolor sit amet, consectetur adipisicing elit. 
                        Magnam exercitationem necessitatibus voluptates dignissimos nesciunt itaque reiciendis excepturi quis distinctio ipsam cum enim iusto quas iure, 
                        reprehenderit mollitia maxime quibusdam, natus deleniti voluptatem et corrupti, consequuntur totam nihil? Expedita iusto minima vero veniam unde, 
                        mollitia dolorum nobis voluptas quam alias nisi, deserunt sit. Hic rerum numquam expedita quibusdam a mollitia assumenda fugiat doloremque cum quo quam voluptatem,
                        temporibus maxime blanditiis aspernatur culpa iste itaque nisi eius consectetur ipsam libero? Nihil dolorem rerum pariatur sint provident,
                        at tempora voluptate quibusdam, modi quidem vel culpa totam iusto ad qui, ut cum dolore nemo quisquam ratione recusandae aliquam.
                        Impedit mollitia nostrum corrupti. Nesciunt deleniti dolores sed! Incidunt blanditiis nobis commodi explicabo dolores odit maxime consectetur delectus quidem. 
                        Recusandae odit, itaque impedit placeat natus facilis laudantium animi, ipsam libero soluta iusto expedita aspernatur quisquam quasi cum doloremque consectetur quas iure! Debitis, 
                        reiciendis culpa sequi iusto nihil officiis laborum, ad, molestiae libero omnis atque eligendi et ex illum repellendus? Magni,
                        vero adipisci? Illo at dolor numquam incidunt architecto laboriosam sapiente adipisci nesciunt ad ipsum! 
                        Porro possimus tenetur nesciunt provident quia omnis rem ut laudantium! Officiis iste aliquam commodi alias modi odit sapiente debitis libero veniam. Ipsam!`

    textDiv.append(textH3, textPara)
    longTextSection.append(textDiv,)
    //---------------------------------------------------------------//

    content.append(longTextSection)
}

export {createPage}