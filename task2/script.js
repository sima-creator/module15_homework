const btn = document.getElementById('btn');

btn.addEventListener('click', () => {
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;

    const windowWidth = window.innerWidth;
    const widowHeigth = window.innerHeight;

    const screenWidth = screen.width;
    const screenHeight = screen.height;

    const result = `
        Видимая область: Высота: ${viewportHeight}, Ширина: ${viewportWidth},
        Окно браузера: Высота: ${widowHeigth}, Ширина: ${windowWidth},
        Экрн: Высота: ${screenHeight}, Ширина: ${screenWidth}
    `

    alert(result)
})