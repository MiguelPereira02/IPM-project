// GLOBAL VARIABLEs
let currentPage = null
let homeEdit = false

window.onload = (event) => {
  loadContentIntoDiv('home/home.html', '.main')

  document.getElementById('btn-home').addEventListener('click', (e) => {
    loadContentIntoDiv('home/home.html', '.main')
  })

  document.getElementById("nav-back").addEventListener('click', (e) => {
    goback()
  })

  // Adicionar eventos aos botões para mudar de conteúdo
  document.querySelector('.main').addEventListener('click', (e) => {
    if (e.target.tagName === 'BUTTON' && e.target.dataset.url) {
      // Chamar loadContentIntoDiv com o URL no atributo url
      loadContentIntoDiv(e.target.dataset.url, '.main')
    }
  })

  //loadContentIntoDiv('features/reports.html', '.main')
}

function goback() {
  const history = localStorage.getItem('history')
  
  if (history) {
    const historyArray = history.split(',')
    const lastPage = historyArray.pop()
    localStorage.setItem('history', historyArray.join(','))
    currentPage = null
    if (lastPage) {
      loadContentIntoDiv(lastPage, '.main')
    }
  }
}

function loadContentIntoDiv(url, targetSelector, update) {
  // fetch retorna um ficheiro (neste caso estamos a usar localmente)
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return response.text()
    })
    .then(html => {
      // Se tudo estiver bem, encontrar o target com class=targetSelector
      const targetDiv = document.querySelector(targetSelector)

      // Se tudo estiver bem, substituir o conteúdo do div com class=targetSelector pelo html
      if (targetDiv) {
        targetDiv.innerHTML = html + `
        <div id="overlay" class="hidden"></div>
        <div id="popup" class="modal hidden"></div>`

        document.getElementById('overlay').addEventListener('click', () => {
          const modal = document.getElementById('popup')
          const overlay = document.getElementById('overlay')
          modal.classList.add('hidden')
          overlay.classList.add('hidden')
        })
      }

      switch (url) {
        case "home/home.html":
          home()
          localStorage.removeItem('history')
          currentPage = null;
          changeNavegation("Painel")
          break
        case "home/editpark.html":
          editPark()
          break
        case "home/addpark.html":
          addPark()
          break
        case "features/watering.html":
          watering()
          break
        case "features/humidity.html":
          humidity()
          break
        case "features/reports.html":
          reports()
          break
        case "park/features.html":
          features()
          break
        case "features/addWatering_system.html":
          wateringSystem()
          break
        case "features/watering_system.html":
          getAllWateringSys()
          break
        case "features/meteorology.html":
          meteorology()
          break
      }

      if (!update === true) {
        if (currentPage != null) {
          const history = localStorage.getItem('history')
          const historyArray = history ? history.split(',') : []
          historyArray.push(currentPage)
          localStorage.setItem('history', historyArray.join(','))
        }

        currentPage = url
      }

      if (url == "home/home.html") {
        document.getElementById('nav-back').classList.add('hidden')
      } else {
        document.getElementById('nav-back').classList.remove('hidden')
      }
    })
    .catch(error => {
      console.error('Error loading content:', error)
    })
}

function changeMain(html) {
  const targetDiv = document.querySelector(".main")

  if (targetDiv) {
    targetDiv.innerHTML = html
  }
}

function changeNavegation(str) {
  const targetSpan = document.getElementById("nav-span")

  if (str.length > 20) {
    str = str.substring(0, 16) + '...'
  }

  targetSpan.innerHTML = str
}

function getContent(url) {
  // fetch retorna um ficheiro (neste caso estamos a usar localmente)
  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      return response.text()
    })
    .then(html => {
      return html
    })
    .catch(error => {
      console.error('Error loading content:', error)
    })
}

function toast(str, strColor) {
  const outerMain = document.getElementById('outer-main')
  
  if (outerMain) {
    const toastElem = document.createElement('div');
    toastElem.className = 'toast';
    toastElem.id = 'toast';
    outerMain.appendChild(toastElem);
  
    if (toastElem) {
      toastElem.textContent = str
      toastElem.classList.remove('hidden');
      toastElem.classList.add(strColor)
      setTimeout(() => {
        toastElem.classList.add('hidden');
        toastElem.textContent = '';
        
        outerMain.removeChild(document.getElementById('toast'))
      }, 2500);    
    }
  }
}

//--------------------------------
// Features
//---------------------------------

function features() {

}

//--------------------------------
// Home
//---------------------------------

function activateModal(html) {
  
}

function home() {
  const parks = JSON.parse(localStorage.getItem('parks')) || []
  const listItemsDiv = document.querySelector('.list-items')

  if (listItemsDiv) {
    if (parks.length === 0) {
      document.getElementById("list-empty").classList.remove('hidden')
      return;
    }

    document.getElementById("list-empty").classList.add('hidden')

    listItemsDiv.innerHTML = parks.map(park => {
      let displayName = park.name;
      if (displayName.length > 16) {
      displayName = displayName.substring(0, 12) + '...';
      }
      return `
      <div class="list-item">
        <div class="item-decorator">
        <div class="uc" style="background-color:${park.color}"></div>
        <button class="btn" style="font-size: 100%">${displayName}</button>
        <button class="btn-min btn-rem remPark ${homeEdit ? '' : 'hidden'}" parkname="${park.name}"><i class="fa-solid fa-trash"></i></button>
        <button class="btn-min btn-edt edtPark ${homeEdit ? '' : 'hidden'}" parkname="${park.name}"><i class="fa-solid fa-pencil"></i></button>  
        </div>
      </div>
      `;
    }).join('');

    document.querySelectorAll('.edtPark').forEach(btn => {
      let parkname = btn.getAttribute("parkname")

      btn.addEventListener('click', (event) => {
        localStorage.setItem("selectedPark", parkname)
        loadContentIntoDiv('home/editpark.html', '.main')
      })
    })

    document.querySelectorAll('.remPark').forEach(btn => {
      let parkname = btn.getAttribute("parkname")

      btn.addEventListener('click', (event) => {
        localStorage.setItem("selectedPark", parkname)
        
        let parkName = localStorage.getItem("selectedPark")

        let modal = document.getElementById('popup')
        const overlay = document.getElementById('overlay')
        modal.classList.remove('hidden')
        overlay.classList.remove('hidden')

        modal.innerHTML = `
        <div class="modal-content">
          <p>Desejas remover o parque: ${parkName}</p>
          <div class="modal-buttons">
            <button class="btn btn-rem" id="btn-yes" style="width: auto; height: auto">Sim</button>
            <button class="btn" id="btn-no" style="width: auto; height: auto">Não</button>
          </div>
        </div>
        `

        document.getElementById('btn-yes').addEventListener('click', (event) => {
          let parks = JSON.parse(localStorage.getItem('parks')) || []
          parks = parks.filter(park => park.name !== parkName)
          localStorage.setItem('parks', JSON.stringify(parks))
          localStorage.removeItem('selectedPark')

          modal.classList.add('hidden')
          overlay.classList.add('hidden')
          
          loadContentIntoDiv("home/home.html", ".main")

          toast("Parque removido com sucesso", "good")
        })

        document.getElementById('btn-no').addEventListener('click', (event) => {
          modal.classList.add('hidden')
          overlay.classList.add('hidden')
        })
      })
    })

    document.getElementById("edtParks").addEventListener("click", () => {
      homeEdit = !homeEdit

      document.querySelectorAll('.remPark, .edtPark').forEach(btn => {
        btn.classList.toggle('hidden');
      });
    })
    
    listItemsDiv.querySelectorAll('.btn').forEach(button => {
      button.addEventListener('click', () => {
        const parkName = button.textContent.trim()

        loadContentIntoDiv('park/features.html', '.main')
        changeNavegation("Parque: " + parkName)

        localStorage.setItem('selectedPark', parkName)
      })
    })
  }
}

//--------------------------------
// Edit Park
//---------------------------------

function editPark() {
  let title = "Editar Parque: " + localStorage.getItem("selectedPark")
  document.getElementById("title").innerHTML = title;

  let parks = JSON.parse(localStorage.getItem('parks')) || [];
  let selectedPark = localStorage.getItem('selectedPark');
  let park = parks.find(p => p.name === selectedPark);

  if (park) {
    document.getElementById('park-name').value = park.name;
    document.getElementById('park-latitude').value = park.latitude;
    document.getElementById('park-longitude').value = park.longitude;
  }

  document.getElementById('btn-ccl').addEventListener('click', (event) => {
    event.preventDefault()

    goback()
  })

  document.getElementById('btn-add').addEventListener('click', (event) => {
    event.preventDefault()

    const parkName = document.getElementById('park-name').value.trim()
    const parkAltitude = document.getElementById('park-latitude').value.trim()
    const parkLongitude = document.getElementById('park-longitude').value.trim()

    if (parkName && parkAltitude && parkLongitude) {
      let parks = JSON.parse(localStorage.getItem('parks')) || [];
      let selectedPark = localStorage.getItem('selectedPark');

      if (park.latitude > 90) {
        toast("Latitude tem que ser menor que 90", "bad")
        return
      }

      if (park.latitude < -90) {
        toast("Latitude tem que ser maior que -90", "bad")
        return
      }

      if (park.longitude > 180) {
        toast("Latitude tem que ser menor que 180", "bad")
        return
      }

      if (park.longitude < -180) {
        toast("Longitude tem que ser maior que -180", "bad")
        return
      }

      if (parkName != selectedPark) {
        if (parks.some(park => park.name === parkName)) {
          toast(`Longitude com nome: ${park.name} já existe!`, "bad")
          return
        }
      }

      parks = parks.map(park => {
        if (park.name === selectedPark) {
          return {
            name: parkName,
            latitude: parkAltitude,
            longitude: parkLongitude,
            color: park.color
          };
        }

        return park;
      });

      localStorage.setItem('parks', JSON.stringify(parks));

      goback()
      changeNavegation("Parque: " + parkName)
    } else {
      if (parkName === "") {
        toast("Falta: Nome", "bad")
        return
      }

      if (parkAltitude === "") {
        toast("Falta: Latitude", "bad")
        return
      }

      if (parkLongitude === "") {
        toast("Falta: Longitude", "bad")
        return
      }
    }
  })
}

//--------------------------------
// Add Park
//---------------------------------

function addPark() {
  document.getElementById('btn-ccl').addEventListener('click', (event) => {
    event.preventDefault()

    goback()
  })

  document.getElementById('btn-add').addEventListener('click', (event) => {
    event.preventDefault()

    const parkName = document.getElementById('park-name').value.trim()
    const parkAltitude = document.getElementById('park-latitude').value.trim()
    const parkLongitude = document.getElementById('park-longitude').value.trim()

    if (parkName && parkAltitude && parkLongitude) {
      const color = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

      const park = {
        name: parkName,
        latitude: parkAltitude,
        longitude: parkLongitude,
        color: color,
      }

      let parks = JSON.parse(localStorage.getItem('parks')) || []
      
      if (park.latitude > 90) {
        toast("Latitude tem que ser menor que 90", "bad")
        return
      }

      if (park.latitude < -90) {
        toast("Latitude tem que ser maior que -90", "bad")
        return
      }

      if (park.longitude > 180) {
        toast("Latitude tem que ser menor que 180", "bad")
        return
      }

      if (park.longitude < -180) {
        toast("Longitude tem que ser maior que -180", "bad")
        return
      }

      if (parks.some(park => park.name === parkName)) {
        toast(`Longitude com nome: ${park.name} já existe!`, "bad")
        return
      }

      parks.push(park)
      localStorage.setItem('parks', JSON.stringify(parks))

      toast("Parque adicionado", "good")

      goback()
    } else {
      if (parkName === "") {
        toast("Falta: Nome", "bad")
        return
      }

      if (parkAltitude === "") {
        toast("Falta: Latitude", "bad")
        return
      }

      if (parkLongitude === "") {
        toast("Falta: Longitude", "bad")
        return
      }
    }
  })
}

function badInput(str) {

}

//--------------------------------
// Watering
//---------------------------------

function watering() {
  let modal = document.getElementById('popup');
  const overlay = document.getElementById('overlay');
  const listItemsWatering = document.querySelector('.watering-list');

  if (listItemsWatering) {
    let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
    listItemsWatering.innerHTML = waterings.map(water => `
      <button class="btn"> <h4>${water.name}</h4> </button>
        <button class="btn-rem btn-cntrls remWatering hidden" id="${water.name}"><i class="fa-solid fa-trash"></i></button>
        <button class="btn-edt btn-cntrls changeWatering hidden" id="${water.name}"><i class="fa-solid fa-pencil"></i></button>
    `).join('');

  const edtWateringBtn = document.getElementById('edtWatering');
    if (edtWateringBtn) {
      edtWateringBtn.onclick = function () {
        document.querySelectorAll('.btn-cntrls').forEach(div => {
          div.classList.toggle('hidden');
        });
      }};

      document.querySelectorAll('.changeWatering').forEach(btn => {
      btn.addEventListener('click', function () {
        const regadorId = this.id;
        modal.innerHTML = `
          <div class="modal-content">
            <p>Indique o novo nome do regador:</p>
            <input type="text" id="watering-name" placeholder="Nome do regador" value="${regadorId}">
            <div class="modal-buttons">
              <button class="btn btn-change-watering" id="changeWatering">Confirmar</button>
              <button class="btn btn-rem" id="btn-no">Cancelar</button>
            </div>
          </div>
        `;
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');
        document.getElementById('changeWatering').addEventListener('click', function () {
          const regadorNome = document.getElementById('watering-name').value.trim();
          let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
          if (waterings.some(w => w.name === regadorNome) && !(regadorNome === regadorId)) {
            toast('Já existe um regador com esse nome!', "bad");
            document.getElementById('watering-name').value = '';
          } else if (regadorNome) { 
            waterings.forEach(w => {
              if (w.name === regadorId) {
                w.name = regadorNome;
              }
            });
            localStorage.setItem('waterings', JSON.stringify(waterings));
            modal.classList.add('hidden');
            overlay.classList.add('hidden');
          } else {
            toast('Por favor, insira um nome para o regador.', "bad");
          }
          watering();
        });
         document.getElementById('btn-no').addEventListener('click', function () {
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
        });
      })}); 

          


    document.querySelectorAll('.remWatering').forEach(btn => {
      btn.addEventListener('click', function () {
        const regadorId = this.id;
        modal.innerHTML = `
          <div class="modal-content">
            <p>Desejas apagar o regador: ${regadorId}</p>
            <div class="modal-buttons">
              <button class="btn btn-rem-watering btn-rem">Confirmar</button>
              <button class="btn " id="btn-no">Cancelar</button>
            </div>
          </div>
        `;
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');


        document.querySelector('.btn-rem-watering').addEventListener('click', function () {
          let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
          waterings = waterings.filter(w => w.name !== regadorId);
          localStorage.setItem('waterings', JSON.stringify(waterings));
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
          toast("Regador removido com sucesso", "good")
          watering();
        });


        document.getElementById('btn-no').addEventListener('click', function () {
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
        });
      });
    });


    const btnAdd = document.getElementById('addWatering');
    if (btnAdd) {
      btnAdd.onclick = function () {
        modal.innerHTML = `
          <div class="modal-content">
            <p>Indique o nome do regador:</p>
            <input type="text" id="watering-name" placeholder="Nome do regador">
            <div class="modal-buttons">
              <button class="btn btn-add-watering">Confirmar</button>
              <button class="btn btn-rem" id="btn-no">Cancelar</button>
            </div>
          </div>
        `;
        modal.classList.remove('hidden');
        overlay.classList.remove('hidden');


        document.querySelector('.btn-add-watering').addEventListener('click', function () {
          const regadorNome = document.getElementById('watering-name').value.trim();
          let waterings = JSON.parse(localStorage.getItem('waterings')) || [];

          if (waterings.some(w => w.name === regadorNome)) {
            toast('Já existe um regador com esse nome!', "bad");
            document.getElementById('watering-name').value = '';
          } else if (regadorNome) {
            const watering = { name: regadorNome };
            waterings.push(watering);
            localStorage.setItem('waterings', JSON.stringify(waterings));
            modal.classList.add('hidden');
            overlay.classList.add('hidden');
          } else {
            toast('Por favor, insira um nome para o regador.', "bad");
          }
          watering();
        });


        document.getElementById('btn-no').addEventListener('click', function () {
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
        });
      }
    }
  }
}

//--------------------------------
// Watering System
//---------------------------------

function wateringSystem() {
  document.getElementById("watering-ai").addEventListener('change', function () {
    if (this.checked) {
      document.getElementById("hidden-funcionality").style.display = "none";
    }
    else {
      document.getElementById("hidden-funcionality").style.display = "block";
    }
  });

  const container = document.getElementById('regadores-checkbox-list');
  container.innerHTML = '';
  let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
  waterings.forEach(water => {
    const label = document.createElement('label');
    label.style.display = 'block';
    label.innerHTML = `<input type="checkbox" name="regadores" value="${water.name}"> ${water.name}`;
    container.appendChild(label);
  });

  document.getElementById('confirm').addEventListener('click', () => {
    let wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
    const newWateringSys = {
      name: document.getElementById('watering-name').value.trim(),
      date: document.getElementById('watering-date').value,
      wateringAI: document.getElementById('watering-ai').checked,
    }
    wateringSys.push(newWateringSys);
    localStorage.setItem('wateringSys', JSON.stringify(wateringSys));
  });
}

function getAllWateringSys() {
  let wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
  const listItemsWatering = document.querySelector('.system-list');
  if (wateringSys.length === 0) {
    listItemsWatering.innerHTML = '<p>Nenhuma rega programada.</p>';
    return;
  }
  listItemsWatering.innerHTML = wateringSys.map(water => `
    <br>
    <div class="btn" id="${water.name}">
      <h4>${water.name}</h4>
      <p>Data: ${water.date}</p>
      <p>Gestão por IA: ${water.wateringAI ? 'Sim' : 'Não'}</p>
    </div>
  `).join('');

  document.querySelectorAll('.btn').forEach(button => {
    let modal = document.getElementById('popup')
    const overlay = document.getElementById('overlay')
    button.addEventListener('click', function () {
      const wateringSysName = this.id;
      modal.innerHTML = `
        <div class="modal-content">
          <p>Desejas remover a programação de rega: ${wateringSysName}?</p>
          <div class="modal-buttons">
            <button class="btn btn-rem" id="btn-yes">Sim</button>
            <button class="btn" id="btn-no">Não</button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden')
      overlay.classList.remove('hidden')

      document.getElementById('btn-yes').onclick = function () {
        let wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
        wateringSys = wateringSys.filter(w => w.name !== wateringSysName);
        localStorage.setItem('wateringSys', JSON.stringify(wateringSys));
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
        getAllWateringSys();
      };

      document.getElementById('btn-no').onclick = function () {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
      };
    });
  });
}


//--------------------------------
// Humidity
//---------------------------------

function humidity() {
  google.charts.load('current', { packages: ['corechart'] })
  google.charts.setOnLoadCallback(drawChart)

  document.getElementById('btn-search').addEventListener('click', (event) => {
    event.preventDefault()

    const fromDate = document.getElementById('fromDate').value
    const toDate = document.getElementById('toDate').value

    const data = google.visualization.arrayToDataTable([
      ['Dia', 'M^2'],
      ['27', 15],
      ['28', 18],
      ['29', 20],
      ['30', 22]
    ])

    const options = {
      title: 'Humidade - Abril',
      hAxis: { title: 'Dia' },
      vAxis: { title: 'Humidade m^2' },
      legend: 'none'
    }

    const chart = new google.visualization.LineChart(document.getElementById('myChart'))
    chart.draw(data, options)
  })
}

function drawChart() {
  const data = google.visualization.arrayToDataTable([
    ['Dia', 'M^2'],
    ['1', 11],
    ['2', 13],
    ['3', 9],
    ['4', 12],
    ['5', 20],
    ['6', 18],
    ['7', 16],
    ['8', 17],
    ['9', 19],
    ['10', 21],
    ['11', 14],
    ['12', 16],
    ['13', 15],
    ['14', 17],
    ['15', 13]
  ])

  const options = {
    title: 'Humidade - Abril',
    hAxis: { title: 'Dia' },
    vAxis: { title: 'Humidade m^2' },
    legend: 'none'
  }

  const chart = new google.visualization.LineChart(document.getElementById('myChart'))
  chart.draw(data, options)
}

//--------------------------------
// Reports
//---------------------------------

function reports() {
  const searchBtn = document.getElementById('btn-search')

  if (searchBtn) {
    searchBtn.addEventListener('click', function (event) {
      event.preventDefault() // Previne o envio do formulário

      const fromDate = document.getElementById('fromDate').value
      const toDate = document.getElementById('toDate').value
      const fixedDate = new Date('2025-05-03') // Data fixa que não muda

      if (!fromDate || !toDate) {
        return
      }

      const from = new Date(fromDate)
      const to = new Date(toDate)

      // Verifica se a data fixa está dentro do intervalo
      // if (fixedDate <= from || fixedDate >= to) {
      //   return
      // }

      const tbody = document.querySelector('.reports-container tbody')
      if (tbody) {
        const newRow = document.createElement('tr')
        newRow.innerHTML = `
          <th>03/05/2025</th>
          <th>Ver Detalhes</th>
        `
        tbody.appendChild(newRow)
      }
    })
  }
}

//--------------------------------
// Daltonic Mode
//---------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const daltonicButton = document.getElementById('btn-daltonic-mode');
  let isDaltonicMode = false;

  if (daltonicButton) {
    daltonicButton.addEventListener('click', () => {
      isDaltonicMode = !isDaltonicMode;
      document.body.classList.toggle('daltonic-mode', isDaltonicMode);
      const icon = daltonicButton.querySelector('i');
      icon.className = isDaltonicMode ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
    });
  }
});

//--------------------------------
// Meteorology
//---------------------------------

function meteorology() {
  const btn = document.getElementById("dropdownBtn");
  const menu = document.getElementById("dropdownMenu");
  const meteoChart = document.getElementById("meteoChart");
  const diasSemana = [
    "Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira",
    "Quinta-feira", "Sexta-feira", "Sábado"
  ];

  // Dados genéricos para 7 dias (podes adaptar)
  const meteoData = [
    { dia: "Domingo", icon: "01d", descricao: "Céu limpo", temp: 22, precipitacao: 20, humidade: 60 },
    { dia: "Segunda-feira", icon: "02d", descricao: "Poucas nuvens", temp: 24, precipitacao: 10, humidade: 55 },
    { dia: "Terça-feira", icon: "09d", descricao: "Chuva", temp: 21, precipitacao: 30, humidade: 65 },
    { dia: "Quarta-feira", icon: "10d", descricao: "Chuva moderada", temp: 19, precipitacao: 50, humidade: 80 },
    { dia: "Quinta-feira", icon: "03d", descricao: "Nuvens dispersas", temp: 23, precipitacao: 5, humidade: 50 },
    { dia: "Sexta-feira", icon: "11d", descricao: "Trovoada", temp: 25, precipitacao: 60, humidade: 90 },
    { dia: "Sábado", icon: "13d", descricao: "Neve", temp: 20, precipitacao: 30, humidade: 70 }
  ];

  function gerarOpcoesDias() {
    const hoje = new Date();
    const diaAtual = hoje.getDay();
    const opcoes = [];
    for (let i = 0; i < 7; i++) {
      const diaIndex = (diaAtual + i) % 7;
      opcoes.push(diasSemana[diaIndex]);
    }
    return opcoes;
  }

  function preencherMenu() {
    const opcoes = gerarOpcoesDias();
    menu.innerHTML = "";
    opcoes.forEach((opcao, idx) => {
      const item = document.createElement("div");
      item.textContent = opcao;
      item.onclick = () => {
        btn.textContent = opcao;
        menu.classList.remove("show");
        mostrarClima(idx);
      };
      menu.appendChild(item);
    });
  }

  btn.addEventListener("click", () => {
    preencherMenu();
    menu.classList.toggle("show");
  });

  window.addEventListener("click", (e) => {
    if (!e.target.matches('#dropdownBtn')) {
      menu.classList.remove("show");
    }
  });

  function mostrarClima(idx) {
    const dia = gerarOpcoesDias()[idx];
    const dadosDia = meteoData[idx];
    meteoChart.innerHTML = `
      <div style="display:flex; flex-direction:column; align-items:center; gap:10px;">
        <img src="https://openweathermap.org/img/wn/${dadosDia.icon}@4x.png" alt="${dadosDia.descricao}" style="width:100px; height:100px;">
        <h2 style="margin:0;">${dadosDia.temp}°C</h2>
        <div>${dadosDia.descricao}</div>
        <div>Precipitação: ${dadosDia.precipitacao}%</div>
        <div>Humidade: ${dadosDia.humidade}%</div>
      </div>
    `;
  }

  // Mostra o clima do dia atual ao carregar
  mostrarClima(0);

  // Evento para o botão de adicionar regador
  setTimeout(() => {
    const btnAddWatering = document.getElementById('btn-add-watering');
    if (btnAddWatering) {
      btnAddWatering.addEventListener('click', () => {
        loadContentIntoDiv('features/watering.html', '.main');
        changeNavegation("Regadores");
      });
    }
  }, 0);
}