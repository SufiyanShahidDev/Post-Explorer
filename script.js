const postsList = document.getElementById("postsList")
const postDetails = document.getElementById("postDetails")


const baseURL = "https://dummyjson.com/posts"

// Load all posts
async function loadPosts() {

    const response = await fetch("https://dummyjson.com/posts")


    const data = await response.json()
    console.log(data)

    displayPosts(data.posts)

}

loadPosts()


function displayPosts(posts) {
    postsList.innerHTML = "";

    posts.forEach(post => {
        const card = document.createElement("div");

        card.className = "post-card";

        console.log(post);



        card.innerHTML = `
            <h4>${post.title}</h4>
            <p>${post.body.substring(0, 100)}...</p>
        `;


        card.onclick = () => {
            loadSinglePost(post.id);
        };


        postsList.appendChild(card);

    });
}




async function loadSinglePost(id) {

    const response = await fetch(`https://dummyjson.com/posts/${id}`)

    const post = await response.json()

    postDetails.innerHTML = `

        <h2>${post.title}</h2>

        <p>
            ${post.body}
        </p>

        <br>

        <h4>Likes: ${post.reactions.likes}</h4>

        <h4>Dislikes: ${post.reactions.dislikes}</h4>

        <br>

        <h4>Tags:</h4>

        <div class="tags">

        ${post.tags.map(tag => `
                    <span>${tag}</span>
                `).join("")
        }

        </div>

        <br>

        <p>
            Views: ${post.views}
        </p>

    `;

}

// Search posts
async function searchPosts() {

    const value = document.getElementById("searchInput").value;


    if (value.trim() === "") {
        loadPosts();
        return;
    }


    const response = await fetch(
        `https://dummyjson.com/posts/search?q=${value}`
    );


    const data = await response.json();


    displayPosts(data.posts);

}

loadPosts();


