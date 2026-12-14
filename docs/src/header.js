function loadHeader() {
    fetch('./templates/header.html').then(response => 
        response.text()).then(data => {
            document.querySelector('header').innerHTML = data;
    });
}

addEventListener('DOMContentLoaded', loadHeader);