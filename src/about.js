const createPage = () =>{
    let content = document.getElementById('content')
    content.innerHTML = ``

    const textContainer = document.createElement('div')
    textContainer.classList.add('text-container')
    textContainer.innerHTML = `<div class="heading"><h3>A Taste of Africa</h3></div>
            <div class="main-section">
               <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Delectus dignissimos minus adipisci at ratione, 
                labore itaque nemo aliquam sint blanditiis in odit atque exercitationem inventore tempora beatae voluptatum 
                saepe provident nostrum maiores! Tenetur suscipit excepturi facilis sit quisquam sint maxime harum, impedit 
                commodi velit deserunt ut hic officia eaque iste corporis dicta vitae tempora reprehenderit rem libero sed! 
                Ut consequatur vero hic inventore dignissimos. Eaque libero cupiditate, dignissimos laboriosam consectetur 
                porro! Impedit, maiores! Aut doloremque repellendus iure laudantium voluptatum dolores quae veritatis quis 
                ut nam facere incidunt.
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptas delectus eligendi fuga. Consequatur id ullam
                 architecto excepturi dicta suscipit. Modi cum repudiandae eligendi magni quas libero veniam nisi. Maiores facere 
                 placeat veniam error, tempora voluptatem veritatis amet aliquid culpa! Ex nesciunt ut officia sint tempora voluptate 
                 dolorem magnam libero quidem voluptas dicta, dignissimos inventore, odit excepturi reprehenderit nulla! Nulla pariatur 
                 quaerat ipsa optio enim eligendi hic? Ad earum perferendis incidunt aliquid non quasi animi rerum fugit, ipsam nihil quia 
                 sint, iure hic soluta voluptate. Eos sit accusantium praesentium. Perspiciatis vel maxime omnis quisquam autem repellat 
                 hic temporibus? Pariatur laudantium cupiditate sit saepe maiores voluptatem doloribus asperiores eius animi repellat 
                 optio atque dolores ea delectus obcaecati nisi, itaque commodi eum vitae non. Temporibus excepturi, libero placeat esse 
                 facere error recusandae saepe blanditiis officia, sint exercitationem natus omnis sunt dolor dolores rem veniam aspernatur 
                minima mollitia ea consectetur nihil! Consectetur voluptatum qui harum mollitia nihil facilis, illum commodi repellat 
                incidunt praesentium voluptate excepturi ratione vel optio. Alias, quisquam accusamus quos iure repellat at et dignissimos 
                commodi, pariatur tempora ut omnis harum minima corporis impedit ipsa nostrum sint fugit voluptates dolores nulla. Deserunt, 
                impedit cumque. Impedit neque sunt ullam eaque dolorum perferendis ipsa!
               </p>
            </div>`
            
    content.append(textContainer)
}


export {createPage}