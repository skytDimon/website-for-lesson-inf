const aircraftData = [
    {
        id: 1,
        name: "Gulfstream G650ER",
        price: "от $68 000 000",
        specs: {
            range: "12 964 км",
            speed: "903 км/ч",
            passengers: "18 пассажиров",
            year: "2019"
        }
    },
    {
        id: 2,
        name: "Bombardier Global 7500",
        price: "от $73 000 000",
        specs: {
            range: "14 260 км",
            speed: "910 км/ч",
            passengers: "16 пассажиров",
            year: "2018"
        }
    },
    {
        id: 3,
        name: "Dassault Falcon 8X",
        price: "от $57 000 000",
        specs: {
            range: "11 945 км",
            speed: "885 км/ч",
            passengers: "16 пассажиров",
            year: "2016"
        }
    },
    {
        id: 4,
        name: "Boeing BBJ MAX",
        price: "от $81 000 000",
        specs: {
            range: "11 480 км",
            speed: "903 км/ч",
            passengers: "25 пассажиров",
            year: "2020"
        }
    },
    {
        id: 5,
        name: "Cessna Citation Longitude",
        price: "от $26 000 000",
        specs: {
            range: "6 482 км",
            speed: "843 км/ч",
            passengers: "9 пассажиров",
            year: "2019"
        }
    },
    {
        id: 6,
        name: "Embraer Praetor 600",
        price: "от $21 000 000",
        specs: {
            range: "7 037 км",
            speed: "851 км/ч",
            passengers: "10 пассажиров",
            year: "2019"
        }
    }
];

function renderAircraft() {
    const grid = document.getElementById('aircraftGrid');

    aircraftData.forEach(aircraft => {
        const card = document.createElement('div');
        card.className = 'aircraft-card';
        card.innerHTML = `
            <h3>${aircraft.name}</h3>
            <p class="price">${aircraft.price}</p>
            <p class="specs">Дальность: ${aircraft.specs.range}<br>Скорость: ${aircraft.specs.speed}<br>Пассажиры: ${aircraft.specs.passengers}</p>
        `;
        card.addEventListener('click', () => openModal(aircraft));
        grid.appendChild(card);
    });
}

function openModal(aircraft) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h3>${aircraft.name}</h3>
        <p class="price">${aircraft.price}</p>
        <ul class="specs-list">
            <li><strong>Дальность полета:</strong> ${aircraft.specs.range}</li>
            <li><strong>Крейсерская скорость:</strong> ${aircraft.specs.speed}</li>
            <li><strong>Пассажиров:</strong> ${aircraft.specs.passengers}</li>
            <li><strong>Год выпуска:</strong> ${aircraft.specs.year}</li>
        </ul>
        <button class="order-btn" onclick="alert('Спасибо! Наш менеджер свяжется с вами.')">Заказать</button>
    `;

    modal.style.display = 'block';
}

document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('modal').style.display = 'none';
});

window.addEventListener('click', function(e) {
    const modal = document.getElementById('modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

renderAircraft();
