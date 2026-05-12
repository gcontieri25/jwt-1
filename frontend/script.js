  const form = document.getElementById('login-form');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {

        const response = await fetch('http://localhost:3000/login', {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                username,
                password
            })
        });

        const data = await response.json();

        if(response.ok){

            localStorage.setItem('token', data.token);

            // MUDA DE PÁGINA
            window.location.href = 'grupo.html';

        } else {

            document.getElementById('login-message').innerText = data.message;
        }

    } catch(error){

        console.log(error);

        document.getElementById('login-message').innerText =
        'Erro ao conectar ao servidor';
    }
});