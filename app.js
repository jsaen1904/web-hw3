function posterUrl(path, size) {
    return "https://image.tmdb.org/t/p/" + size + path;
}

function sortBy(list, key, desc) {
    const copy = [...list];
    copy.sort((a, b) => {
        if (typeof a[key] === "string") return a[key].localeCompare(b[key]);
        return a[key] - b[key];
    });
    if (desc) copy.reverse();
    return copy;
}

function search(list, keyword) {
    const k = keyword.trim().toLowerCase();
    return list.filter(m => m.title.toLowerCase().includes(k));
}

function renderCards(list) {
    const board = document.querySelector(".board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";
        if (m.rating >= 8) {
            card.classList.add("hot");
        }
        card.setAttribute("data-type", m.type);
        card.setAttribute("data-title", m.title);

        let boxrank = "";
        if (m.type === "boxoffice") {
            boxrank = `<span class="rank">${m.rank}</span>`;
        }

        let posterHtml = "";
        if (m.poster === null) {
            card.classList.add("no-poster");
            posterHtml = `<div class="poster-fallback">${m.title[0]}</div>`;
        } else {
            posterHtml = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
        }

        card.innerHTML = `
  ${posterHtml}
  ${boxrank}
  <span class="badge">${m.rating}</span>
  <div class="info">
    <h3>${m.title}</h3>
    <p class="year">${m.year}</p>
    <button class="like" type="button">♥</button>
  </div>`;
        board.appendChild(card);
    }
    document.getElementById("count").textContent = list.length + "편";
    updateLikeCount();
    if (list.length === 0) {
        board.classList.add("is-empty");
    } else {
        board.classList.remove("is-empty");
    }
}

renderCards(movies); 
