
const API_URL = "https://dealfury-full-2.onrender.com/api/search?q=";

async function searchDeals(){
    const query = document.getElementById("searchInput").value.trim();
    if(!query){ alert("Enter a product name!"); return; }

    document.getElementById("results").innerHTML = "<h3>Loading...</h3>";

    try{
        const res = await fetch(API_URL + query);
        const data = await res.json();

        if(!data.deals || data.deals.length === 0){
            document.getElementById("results").innerHTML = "<h3>No results found</h3>";
            return;
        }

        let html = "";
        data.deals.forEach(item=>{
            html += `
            <div class="card">
              <img src="${item.thumbnail || item.serpapi_thumbnail || ''}" />
              <h4>${item.title}</h4>
              <p>Price: ${item.extracted_price || "N/A"}</p>
              <a href="${item.product_link}" target="_blank">View Deal</a>
            </div>`;
        });

        document.getElementById("results").innerHTML = html;

    }catch(err){
        document.getElementById("results").innerHTML = "<h3>Error fetching deals</h3>";
        console.log(err);
    }
}
