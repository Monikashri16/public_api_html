const apiUrl = "https://dragonball-api.com/api/characters?limit=30";
const container = document.getElementById("characters-container");

fetch(apiUrl)
  .then(res => res.json())
  .then(result => {

    result.items.forEach(item => {

      let card = document.createElement("div");
      card.className = "card";

      let image = document.createElement("img");
      image.src = item.image;

      let name = document.createElement("h2");
      name.innerText = item.name;

      let ki = document.createElement("p");
      ki.innerText = "Base ki: " + item.ki;

      let maxKi = document.createElement("p");
      maxKi.innerText = "Total ki: " + item.maxKi;

      let aff = document.createElement("p");
      aff.innerText = "Affiliation: " + item.affiliation;

      card.append(image, name, ki, maxKi, aff);
      container.append(card);
    });

  })
  .catch(() => {
    container.innerText = "Data is not loaded";
  });
