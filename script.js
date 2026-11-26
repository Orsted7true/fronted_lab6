const button = document.getElementById('download');
const statusText = document.getElementById('status');
const users = document.getElementById('users');

button.addEventListener('click', function () {
    users.innerHTML = '';
    statusText.textContent = 'Loading...';
    button.disabled = true;

    fetch('https://randomuser.me/api/?results=5')
        .then(function (response) {
            if (!response.ok) {
                throw new Error('Помилка запиту');
            }
            return response.json();
        })
        .then(function (data) {
            if (data.error || !Array.isArray(data.results)) {
                throw new Error('Помилка отримання даних');
            }

            data.results.forEach(function (user) {
                const card = document.createElement('div');
                card.className = 'card';

                const photo = document.createElement('img');
                photo.src = user.picture.large;
                photo.alt = 'Фото користувача';
                card.appendChild(photo);

                const fields = [
                    'Cell: ' + user.cell,
                    'City: ' + user.location.city,
                    'Country: ' + user.location.country,
                    'Postcode: ' + user.location.postcode
                ];

                fields.forEach(function (field) {
                    const p = document.createElement('p');
                    p.textContent = field;
                    card.appendChild(p);
                });

                users.appendChild(card);
            });

            statusText.textContent = 'Success!';
            statusText.style.color = 'green';
        })
        .catch(function () {
            users.innerHTML = '';
            statusText.textContent = 'Не вдалося завантажити дані. Спробуйте ще раз.';
            statusText.style.color = 'red';
        })
        .finally(function () {
            button.disabled = false;
        });

    statusText.style.color = 'black';
});
