
/*
setTimeout(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    console.log('test');
}, 15000);
*/

document.addEventListener('DOMContentLoaded', () => {

    fetch('footer.htm?ts=' + Date.now())
        .then(response => {
            return response.text()
        })
        .then(data => {
            document.querySelector("footer").innerHTML = data;
        });


    const currentUrl = window.location.href;

    fetch('data.json?ts=' + Date.now())
    .then(response => {
        return response.text()
    })
    .then(text_data => {
        const data = JSON.parse(text_data);
        if (!currentUrl.endsWith('/index.html')) {
            loadHeaderFromIndex();
        }
        if (currentUrl.endsWith('/contacts.html')) {
            addContactHandler();
        } else if (currentUrl.endsWith('/products.html')) {
            //displayProducts(data);
        }
    });

});

/**
 * It's made so since search engine bot will index the website from index.html
 * and there is static structure while in other pages it can be dinamical content
 */
function loadHeaderFromIndex() {
    fetch('index.html?ts=' + Date.now())
        .then(response => {
            return response.text()
        })
        .then(text_data => {
            const parser = new DOMParser();
            const htmlDoc = parser.parseFromString(text_data, 'text/html');
            const headerEl = htmlDoc.querySelector('header');
            document.querySelector("header").innerHTML = headerEl.innerHTML;
        });
}

function addContactHandler() {
    const spEl = document.querySelector('.encoded-spoiler');
    const spText = spEl.getAttribute('data-text');
    const decodedSpText = atob(spText);
    spEl.textContent = decodedSpText.replace(/./g, '*');
    spEl.addEventListener('click', () => {
        spClass = spEl.getAttribute('class');
        spClass = spClass == 'encoded-spoiler' 
            ? 'decoded-spoiler' : 'encoded-spoiler';
        spEl.setAttribute('class', spClass);
        spEl.textContent = decodedSpText;
    });
}

function displayProducts(data) {
    const products = data['products'];
    const prodCont = document.querySelector('.products');
    let prodEl;
    products.forEach((product) => {
        prodEl = document.createElement('div');
        prodEl.innerHTML = `
                <div><div>Название:</div><div>${product.name}</div></div>
                <div><div>Тип:</div><div>${product.type}</div></div>
                <div>Назначение:</div>
                <div>${product.purpose}</div>
                <div>Описание:</div>
                <div>${product.description}</div>
                <div>Технологии:</div>
                <div>${product.techs}</div>
                <div>Ссылка:</div>
                <div><a href="${product.link}">${product.link}</a></div>
            `;
        prodCont.appendChild(prodEl);
    });
}