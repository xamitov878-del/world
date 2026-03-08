const elButton = document.querySelector(".header__btn");
elButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
let elBox = document.querySelector(".section__germany__wrapper");

world.forEach((davlat) => {
    elBox.innerHTML = `
    <img src="${davlat.flags.svg}" width="560" height="401" alt="${davlat.name}">
    <div>

            <div class="section__germany__inner">
              <div>
                <h2 class="section__germany__title">${davlat.name}</h2>
                <ul>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Native Name:</strong>
                      ${davlat.nativeName}</p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Population:</strong>
                      11,319,511</p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Region:</strong> Europe
                    </p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Sub Region:</strong>
                      Western Europe</p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Capital:</strong>
                      Brussels</p>
                  </li>
                </ul>
              </div>
              <div>
                <ul>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Top Level
                        Domain:</strong> .be</p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Currencies:</strong> Euro
                    </p>
                  </li>
                  <li>
                    <p class="section__germany__desc"><strong class="section__germany__strong">Languages:</strong>
                      Dutch, French, German</p>
                  </li>
                </ul>
              </div>
            </div>

            <div class="section__germany__box">
              <h3 class="section__germany__title2">Border Countries:</h3>
              <ul class="section__germany__list">
                <li><a class="section__germany__link" href="">France</a></li>
                <li><a class="section__germany__link" href="">Germany</a></li>
                <li><a class="section__germany__link" href="">Netherlands</a></li>
              </ul>
            </div>
          </div> -->
        `
})