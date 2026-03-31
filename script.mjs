async function Api(url) {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users");
    // return response;
    console.log(response)
    const output = document.querySelector("#output");

    response.data.forEach(item => { 

        console.log(item);
        output.innerHTML +=` <div class="card">
            <h2>${item.name}</h2>
            <p><strong>Username:</strong> ${item.username}</p>
            <p><strong>Email:</strong> ${item.email}</p>
            <p><strong>Street:</strong> ${item.address.street}</p>
            <p><strong>Suite:</strong> ${item.address.suite}</p>
            <p><strong>City:</strong> ${item.address.city}</p>
            <p><strong>Zipcode:</strong> ${item.address.zipcode}</p>
            <p><strong>Phone:</strong> ${item.phone}</p>
            <p><strong>Website:</strong> ${item.website}</p>
            <p><strong>Company:</strong> ${item.company.name}</p>
        </div>
        `;
    });
       
    
}

Api();

function toggleTheme() {
    document.body.classList.toggle("dark");
}

