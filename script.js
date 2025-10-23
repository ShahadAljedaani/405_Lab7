const accessKey = "Y2kMtVOs5EQoNhmavpEaeCRYJjHwt4JPpSDe836YLuU"; 
const container = document.getElementById("images");

// --- Method 1: XHR ---
function searchXHR() {
    const query = document.getElementById("searchTerm").value || "nature";
    container.innerHTML = "Loading...";

    const xhr = new XMLHttpRequest();
    xhr.open("GET", `https://api.unsplash.com/search/photos?query=${query}`, true);
    xhr.setRequestHeader("Authorization", `Client-ID ${accessKey}`);

    xhr.onload = function() {
        if(xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            displayImages(data.results);
        } else {
            container.innerHTML = "Error fetching images";
        }
    };

    xhr.send();
}

// --- Method 2: Fetch with Promises ---
function searchFetch() {
    const query = document.getElementById("searchTerm").value || "nature";
    container.innerHTML = "Loading...";

    fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
        headers: { Authorization: `Client-ID ${accessKey}` }
    })
    .then(response => response.json())
    .then(data => displayImages(data.results))
    .catch(err => container.innerHTML = "Error fetching images");
}

// --- Method 3: Fetch with Async/Await ---
async function searchAsync() {
    const query = document.getElementById("searchTerm").value || "nature";
    container.innerHTML = "Loading...";

    try {
        const response = await fetch(`https://api.unsplash.com/search/photos?query=${query}`, {
            headers: { Authorization: `Client-ID ${accessKey}` }
        });
        const data = await response.json();
        displayImages(data.results);
    } catch (err) {
        container.innerHTML = "Error fetching images";
    }
}

// --- Display Images ---
function displayImages(images) {
    if(images.length === 0) {
        container.innerHTML = "No images found";
        return;
    }

    container.innerHTML = "";
    images.forEach(img => {
        const imageElem = document.createElement("img");
        imageElem.src = img.urls.small;
        imageElem.alt = img.alt_description || "Unsplash Image";
        container.appendChild(imageElem);
    });
}
