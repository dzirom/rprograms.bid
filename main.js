
/*
setTimeout(() => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    console.log('test');
}, 15000);
*/

const localeProps = {
    en: {
        localeName: 'EN',
        indexFileName: 'index.html',
        headerFileName: 'header.htm',
        footerFileName: 'footer.htm'
    },
    ru: {
        localeName: 'RU',
        indexFileName: 'index_ru.html',
        headerFileName: 'header_ru.htm',
        footerFileName: 'footer_ru.htm'
    }
};

document.addEventListener('DOMContentLoaded', () => {

    const currentUrl = window.location.href;
    const currLocale = currentUrl.endsWith('_ru.html') ? 'ru' : 'en';

    fetch(`${localeProps[currLocale].footerFileName}?ts=` + Date.now())
        .then(response => {
            return response.text()
        })
        .then(data => {
            document.querySelector('footer').innerHTML = data;
            fetch('locale.htm?ts=' + Date.now())
                .then(response => {
                    return response.text()
                })
                .then(data => {
                    document.querySelector('.locale').innerHTML = data;
                    setLocaleLang(localeProps[currLocale].localeName);
                });
        });

    if (!currentUrl.endsWith('/index.html')) {
        loadHeaderFromIndex(currLocale);
    }
    if (currentUrl.match(/\/contacts(_\w\w)?\.html$/)) {
        addContactHandler();
    } else if (currentUrl.match(/\/products(_\w\w)?\.html$/)) {

        fetch('data.json?ts=' + Date.now())
        .then(response => {
            return response.text()
        })
        .then(text_data => {
            const data = JSON.parse(text_data);
            //displayProducts(data);
        });
    }


});

function setLocaleLang(currLocale) {

    const localeBlock = document.getElementsByClassName('locale')[0];

    const langElem = localeBlock.getElementsByClassName('lang')[0];

    const listElem = localeBlock.getElementsByTagName('ul')[0];

    langElem.innerText = currLocale;

    langElem.addEventListener('click', (event) => {
        if (listElem.style.display !== 'inline-block') {
            listElem.style.display = 'inline-block';
        } else {
            listElem.style.display = 'none';
        }

    });

    localeBlock.style.display = 'inline-block';
}

/**
 * It's made so since search engine bot will index the website from index.html
 * and there is static structure while in other pages it can be dinamical content
 */
function loadHeaderFromIndex(currLocale) {
    fetch(`${localeProps[currLocale].indexFileName}?ts=` + Date.now())
        .then(response => {
            return response.text()
        })
        .then(text_data => {
            const parser = new DOMParser();
            const htmlDoc = parser.parseFromString(text_data, 'text/html');
            const headerEl = htmlDoc.querySelector('header');
            document.querySelector('header').innerHTML = headerEl.innerHTML;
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