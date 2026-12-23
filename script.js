const data = [
    {
        name: "Каталог товаров",
        children: [
            {
                name: "Мойки",
                children: [
                    {
                        name: "Ulgran",
                        children: [
                            {name: "Smth"},
                            {name: "Smth"}
                        ]
                    },
                    {name: "Virgo Mramor"},
                    {
                        name: "Handamde", 
                        children: [
                            {name: "Smth"},
                            {name: "Smth"}
                        ]
                    },
                    {name: "Vigro Glass"} 
                ]
            },
            {
                name: "Фильтры",
                children: [
                    {
                        name: "Ulgran",
                        children: [
                            {name: "Smth"},
                            {name: "Smth"}
                        ]
                    },
                    {name: "Vigro Mramor"}
                ]
            }
        ]
    }
];

function renderMenu(items) {
    let html = "";

    for (const item of items) {
        html += `
            <div class="menu-item">
                <div class="menu-row">
                    ${item.children ? '<img class="arrow" src="img/chevron-down.png" alt="">' : ''}
                    <img class="folder" src="img/folder.png" alt="">
                    ${item.name}
                </div>
        `;

        if (item.children) {
            html += `
                <div class="children">
                    ${renderMenu(item.children)}
                </div>
            `;
        }

        html += "</div>";
    }

    return html;
}

const menu = document.getElementById("menu");

menu.innerHTML = renderMenu(data);

menu.addEventListener("click", function (event) {
    const row = event.target.closest(".menu-row");

    if (!row) {
        return;
    }

    const item = row.parentElement;

    if (item.querySelector(":scope > .children")) {
        item.classList.toggle("closed");
    }
});