const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

//Seleziono il container dall'HTML dove inserire le card
const teamContainer = document.getElementById('team-container');

//Funzione per creare il markup di una singola card
function createTeamCard(member) {
      // template literals (``) per creare facilmente la stringa HTML
      const cardMarkup = `
     <div class="col-12 col-md-6 col-lg-4 mb-4">
            <div class="card text-bg-dark border-0 shadow-sm h-100">
                <div class="row g-0">
                    <div class="col-4">
                        <img src="${member.img}" class="img-fluid rounded-start team-card-img" alt="${member.name}">
                    </div>
                    <div class="col-8">
                        <div class="card-body">
                            <h5 class="card-title fw-bold">${member.name}</h5>
                            <p class="card-text">${member.role}</p>
                            <a href="mailto:${member.email}" class="text-info">${member.email}</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        `;
        return cardMarkup;
        

}
// Ciclo sull'array teamMembers e generiamo le card
for (const member of teamMembers) {
    // Per ogni membro, chiamiamo la funzione per creare il suo HTML
    const card = createTeamCard(member);
// Aggiungo l'HTML della card al container
teamContainer.innerHTML += card;
}
