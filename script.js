const elButton = document.querySelector(".header__btn")
elButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

let elList = document.querySelector(".section__hero__list")

world.forEach((davlat) => {
    let li = document.createElement("li");
    li.classList.add("section__hero__item");
    li.innerHTML += `
    <a href="/germany.html">
    <img src="${davlat.flags.svg}"width="264" height="150" alt="${davlat.name} rasmi">
    <div class="section__box">
    <h3 class="section__hero__title">${davlat.name}</h3>
    <ul>
    <li><p  class="section__hero__text">Population: <strong>${davlat.population}</strong></p> </li>
    <li> <p  class="section__hero__text">Region: <strong>${davlat.region}</strong></p></li>
    <li><p  class="section__hero__text">Capital <strong>${davlat.capital}</strong></p></li>
    </ul>
    </div>
    </a>
    `


  elList.append(li)
})