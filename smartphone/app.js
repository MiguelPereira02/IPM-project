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
          changeNavegation("ParkUs")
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
          <button class="btn" style="font-size: 100%; border: 2px solid ${park.color}; border-radius: 8px;">${displayName}</button>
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
    document.getElementById('park-color').value = park.color;
  }

  document.getElementById('get-loc').addEventListener('click', (event) => {
    event.preventDefault()

    document.getElementById('park-latitude').value = (Math.random() * 180 - 90).toFixed(6);
    document.getElementById('park-longitude').value = (Math.random() * 360 - 180).toFixed(6);
  })

  // document.getElementById('btn-ccl').addEventListener('click', (event) => {
  //   event.preventDefault()

  //   goback()
  // })

  document.getElementById('btn-add').addEventListener('click', (event) => {
    event.preventDefault()

    const parkName = document.getElementById('park-name').value.trim()
    const parkAltitude = document.getElementById('park-latitude').value.trim()
    const parkLongitude = document.getElementById('park-longitude').value.trim()
    const parkColor = document.getElementById('park-color').value.trim()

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
            color: parkColor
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
  // document.getElementById('btn-ccl').addEventListener('click', (event) => {
  //   event.preventDefault()

  //   goback()
  // })

  document.getElementById('get-loc').addEventListener('click', (event) => {
    event.preventDefault()

    document.getElementById('park-latitude').value = (Math.random() * 180 - 90).toFixed(6);
    document.getElementById('park-longitude').value = (Math.random() * 360 - 180).toFixed(6);
  })

  document.getElementById('btn-add').addEventListener('click', (event) => {
    event.preventDefault()

    const parkName = document.getElementById('park-name').value.trim()
    const parkAltitude = document.getElementById('park-latitude').value.trim()
    const parkLongitude = document.getElementById('park-longitude').value.trim()

    if (parkName && parkAltitude && parkLongitude) {
      const color = document.getElementById('park-color').value.trim()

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
  const modal = document.getElementById('popup');
  const overlay = document.getElementById('overlay');
  const listItemsWatering = document.querySelector('.watering-list');

  if (!listItemsWatering) return;

  listItemsWatering.style.maxHeight = "350px";
  listItemsWatering.style.overflowY = "auto";

  const waterings = JSON.parse(localStorage.getItem('waterings')) || [];
  const selectedPark = localStorage.getItem('selectedPark');
  listItemsWatering.innerHTML = waterings
    .filter(water => water.parkName === selectedPark)
    .map(water => {
      let displayName = water.name;
      if (displayName.length > 20) displayName = displayName.substring(0, 17) + '...';
      return `
      <div style="display: flex; align-items: center; justify-content: space-between;">
        <div class="btn watering-item" disable data-name="${water.name}" style="flex:1; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div class="watering-name-only hidden"><h4>${displayName}</h4></div>
          <div class="watering-details">
            <h4>${displayName}</h4>
          </div>
        </div>
        <button class="btn-min btn-rem btn-cntrls remWatering hidden" id="${water.name}"><i class="fa-solid fa-trash"></i></button>
        <button class="btn-min btn-edt btn-cntrls changeWatering hidden" id="${water.name}"><i class="fa-solid fa-pencil"></i></button>
      </div>
    `;
    }).join('');

  const edtWateringBtn = document.getElementById('edtWatering');
  if (edtWateringBtn) {
    edtWateringBtn.onclick = function () {
      document.querySelectorAll('.watering-item').forEach(div => div.classList.toggle('watering-item-edit'));
      document.querySelectorAll('.btn-cntrls').forEach(div => {
        div.classList.toggle('hidden');
        div.style.float = '';
        div.style.marginLeft = '';
        div.style.marginTop = '';
      });
      document.querySelectorAll('.watering-details').forEach(div => div.classList.toggle('hidden'));
      document.querySelectorAll('.watering-name-only').forEach(div => div.classList.toggle('hidden'));
    };
  }

  document.querySelectorAll('.changeWatering').forEach(btn => {
    btn.onclick = function () {
      const regadorId = this.id;
      modal.innerHTML = `
        <div class="modal-content">
          <p>Indique o novo nome do regador:</p>
          <input type="text" id="watering-name" placeholder="Nome do regador" value="${regadorId}">
          <div class="modal-buttons">
            <button class="btn btn-change-watering" id="changeWatering">Ok</button>
            <button class="btn btn-rem" id="btn-no">Cancelar</button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      overlay.classList.remove('hidden');

      document.getElementById('changeWatering').onclick = function () {
        const regadorNome = document.getElementById('watering-name').value.trim();
        let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
        if (waterings.some(w => w.name === regadorNome && regadorNome !== regadorId && w.parkName == selectedPark)) {
          toast('Já existe um regador com esse nome!', "bad");
          document.getElementById('watering-name').value = '';
        } else if (regadorNome) {
          waterings.forEach(w => { if (w.name === regadorId) w.name = regadorNome; });
          localStorage.setItem('waterings', JSON.stringify(waterings));
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
          toast("Regador editado com sucesso", "good");
        } else {
          toast('Por favor, insira um nome para o regador.', "bad");
        }
        watering();
      };
      document.getElementById('btn-no').onclick = function () {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
      };
    }
  });

  document.querySelectorAll('.remWatering').forEach(btn => {
    btn.onclick = function () {
      const regadorId = this.id;
      modal.innerHTML = `
        <div class="modal-content">
          <p>Desejas apagar o regador: ${regadorId}</p>
          <div class="modal-buttons">
            <button class="btn btn-rem-watering btn-rem">Sim</button>
            <button class="btn " id="btn-no">Não</button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      overlay.classList.remove('hidden');
      document.querySelector('.btn-rem-watering').onclick = function () {
        let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
        waterings = waterings.filter(w => w.name !== regadorId);
        localStorage.setItem('waterings', JSON.stringify(waterings));
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
        toast("Regador removido com sucesso", "good");
        watering();
      };
      document.getElementById('btn-no').onclick = function () {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
      };
    }
  });

  const btnAdd = document.getElementById('addWatering');
  if (btnAdd) {
    btnAdd.onclick = function () {
      modal.innerHTML = `
        <div class="modal-content">
          <p>Indique o nome do regador:</p>
          <input type="text" id="watering-name" placeholder="Nome do regador">
          <div class="modal-buttons">
            <button class="btn btn-add-watering">Ok</button>
            <button class="btn btn-rem" id="btn-no">Cancelar</button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      overlay.classList.remove('hidden');
      document.querySelector('.btn-add-watering').onclick = function () {
        const regadorNome = document.getElementById('watering-name').value.trim();
        let waterings = JSON.parse(localStorage.getItem('waterings')) || [];
        if (waterings.some(w => w.name === regadorNome && w.parkName == selectedPark)) {
          toast('Já existe um regador com esse nome!', "bad");
          document.getElementById('watering-name').value = '';
        } else if (regadorNome) {
          waterings.push({ name: regadorNome, parkName: selectedPark });
          localStorage.setItem('waterings', JSON.stringify(waterings));
          modal.classList.add('hidden');
          overlay.classList.add('hidden');
        } else {
          toast('Por favor, insira um nome para o regador.', "bad");
        }
        watering();
      };
      document.getElementById('btn-no').onclick = function () {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
      };
    }
  }
}
//--------------------------------
// Watering System
//---------------------------------

function wateringSystem() {
  const editName = localStorage.getItem('editWateringSys');
  let editData = null;
  if (editName) {
    const wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
    editData = wateringSys.find(w => w.name === editName && w.parkName === localStorage.getItem('selectedPark'));
    localStorage.removeItem('editWateringSys');
  }

  const aiCheckbox = document.getElementById("watering-ai");
  if (aiCheckbox) {
    aiCheckbox.addEventListener('change', function () {
      document.getElementById("hidden-funcionality").style.display = this.checked ? "none" : "block";
    });
  }

  const wateringsForPark = (JSON.parse(localStorage.getItem('waterings')) || []).filter(w => w.parkName === localStorage.getItem("selectedPark"));
  const selectedInput = document.getElementById('selectedRegadoresInput');
  const dropdownMenu = document.getElementById('dropdownRegadoresMenu');
  const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
  const selectedDiasInput = document.getElementById('selectedDiasSemanaInput');
  const dropdownDiasMenu = document.getElementById('dropdownDiasSemanaMenu');

  function renderDropdownOptions(selected = []) {
    let html = '';
    if (wateringsForPark.length > 0) {
      html += `<label style="display:block; padding:4px; color:black;">
        <input type="checkbox" id="regador-todos" ${selected.length === wateringsForPark.length ? 'checked' : ''}/> <b style="color:black;">Todos</b>
      </label>`;
      wateringsForPark.forEach(water => {
        let displayName = water.name;
        if (displayName.length > 15) displayName = displayName.substring(0, 12) + '...';
        html += `<label style="display:block; padding:4px; color:black;">
          <input type="checkbox" class="regador-checkbox" value="${water.name}" ${selected.includes(water.name) ? 'checked' : ''}/> ${displayName}
        </label>`;
      });
    } else {
      html = '<span style="padding:4px; color:black;">Nenhum regador disponível</span>';
    }
    dropdownMenu.innerHTML = html;
  }

  function renderDiasSemanaOptions(selected = []) {
    let html = `<label style="display:block; padding:4px; color:black;">
      <input type="checkbox" id="dias-todos" ${selected.length === diasSemana.length ? 'checked' : ''}/> <b style="color:black;">Todos os dias</b>
    </label>`;
    diasSemana.forEach(dia => {
      let displayDia = dia.length > 15 ? dia.substring(0, 12) + '...' : dia;
      html += `<label style="display:block; padding:4px; color:black;">
        <input type="checkbox" class="dias-checkbox" value="${dia}" ${selected.includes(dia) ? 'checked' : ''}/> ${displayDia}
      </label>`;
    });
    dropdownDiasMenu.innerHTML = html;
  }

  function updateSelectedInput() {
    const checked = Array.from(dropdownMenu.querySelectorAll('.regador-checkbox:checked')).map(cb => cb.value);
    if (checked.length === wateringsForPark.length && wateringsForPark.length > 0) {
      selectedInput.value = "Todos";
    } else if (checked.length > 0) {
      selectedInput.value = checked.map(name => name.length > 20 ? name.substring(0, 17) + '...' : name).join(', ');
    } else {
      selectedInput.value = '';
    }
    const todos = dropdownMenu.querySelector('#regador-todos');
    if (todos) todos.checked = checked.length === wateringsForPark.length && wateringsForPark.length > 0;
  }

  function updateSelectedDiasInput() {
    const checked = Array.from(dropdownDiasMenu.querySelectorAll('.dias-checkbox:checked')).map(cb => cb.value);
    selectedDiasInput.value = checked.length > 0 ? checked.join(', ') : '';
    const todos = dropdownDiasMenu.querySelector('#dias-todos');
    if (todos) todos.checked = checked.length === diasSemana.length;
  }

  let selectedRegadores = (editData && editData.waterings) ? editData.waterings : [];
  renderDropdownOptions(selectedRegadores);
  updateSelectedInput();

  let selectedDias = (editData && editData.repeatDays) ? editData.repeatDays : [];
  renderDiasSemanaOptions(selectedDias);
  updateSelectedDiasInput();

  selectedInput.onclick = () => dropdownMenu.classList.toggle('hidden');
  dropdownMenu.onclick = function(e) {
    if (e.target.id === 'regador-todos') {
      const all = Array.from(dropdownMenu.querySelectorAll('.regador-checkbox'));
      all.forEach(cb => { cb.checked = e.target.checked; });
      updateSelectedInput();
      e.stopPropagation();
    }
  };
  dropdownMenu.onchange = function(e) {
    if (e.target.classList.contains('regador-checkbox')) {
      if (!e.target.checked) {
        const todos = dropdownMenu.querySelector('#regador-todos');
        if (todos) todos.checked = false;
      }
      updateSelectedInput();
    }
  };

  selectedDiasInput.onclick = () => dropdownDiasMenu.classList.toggle('hidden');
  dropdownDiasMenu.onclick = function(e) {
    if (e.target.id === 'dias-todos') {
      const all = Array.from(dropdownDiasMenu.querySelectorAll('.dias-checkbox'));
      all.forEach(cb => { cb.checked = e.target.checked; });
      updateSelectedDiasInput();
      e.stopPropagation();
    }
  };
  dropdownDiasMenu.onchange = function(e) {
    if (e.target.classList.contains('dias-checkbox')) {
      if (!e.target.checked) {
        const todos = dropdownDiasMenu.querySelector('#dias-todos');
        if (todos) todos.checked = false;
      }
      updateSelectedDiasInput();
    }
  };

  document.addEventListener('click', function(e) {
    if (!selectedInput.contains(e.target) && !dropdownMenu.contains(e.target)) dropdownMenu.classList.add('hidden');
    if (!selectedDiasInput.contains(e.target) && !dropdownDiasMenu.contains(e.target)) dropdownDiasMenu.classList.add('hidden');
  });

  if (editData) {
    document.getElementById('watering-name').value = editData.name || '';
    document.getElementById('watering-date').value = editData.date || '';
    document.getElementById('watering-ai').checked = !!editData.wateringAI;
    document.getElementById('watering-start').value = editData.dateStart || '';
    document.getElementById('watering-end').value = editData.dateEnd || '';
    document.getElementById("hidden-funcionality").style.display = editData.wateringAI ? "none" : "block";
  }

  const confirmBtn = document.getElementById('confirm');
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      let wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
      const systemName = document.getElementById('watering-name').value.trim();
      const systemDate = document.getElementById('watering-date').value;
      const systemHourStart = document.getElementById('watering-start').value;
      const systemHourEnd = document.getElementById('watering-end').value;
      const systemWateringAI = document.getElementById('watering-ai').checked;
      const selectedWaterings = Array.from(document.querySelectorAll('.regador-checkbox:checked')).map(cb => cb.value);
      const selectedRepeatDays = Array.from(document.querySelectorAll('.dias-checkbox:checked')).map(cb => cb.value);
      const parkName = localStorage.getItem('selectedPark');

      if (!systemName) return toast("Falta: Nome do sistema de rega", "bad");
      if (!systemDate) return toast("Falta: Data do sistema de rega", "bad");
      const hoje = new Date();
      const dataSelecionada = new Date(systemDate);
      if (dataSelecionada < hoje) return toast("A data tem de ser igual ou posterior à data atual", "bad");
      if (!systemHourStart && !systemWateringAI) return toast("Falta: Hora de início do sistema de rega", "bad");
      if (!systemHourEnd && !systemWateringAI) return toast("Falta: Hora de fim do sistema de rega", "bad");
      if (wateringsForPark.length === 0 && !systemWateringAI) return toast("É preciso adicionar um regador antes do sistema de rega.", "bad");
      if (selectedWaterings.length === 0 && !systemWateringAI && wateringsForPark.length > 0) return toast("Falta: Selecionar regadores", "bad");

      if (
        wateringSys.some(w =>
          w.name === systemName &&
          w.parkName === parkName &&
          (!editData || w.name !== editData.name)
        )
      ) {
        toast('Já existe um sistema de rega com esse nome neste parque!', "bad");
        document.getElementById('watering-name').value = '';
        return;
      }

      if (systemHourStart > systemHourEnd) return toast("Hora de início não pode ser maior que a hora de fim", "bad");

      if (editData) {
        wateringSys = wateringSys.map(w => {
          if (w.name === editData.name && w.parkName === parkName) {
            return {
              name: systemName,
              waterings: selectedWaterings,
              dateStart: systemHourStart,
              dateEnd: systemHourEnd,
              wateringAI: systemWateringAI,
              date: systemDate,
              parkName: parkName,
              repeatDays: selectedRepeatDays
            };
          }
          return w;
        });
        toast("Sistema de rega editado com sucesso!", "good");
      } else {
        wateringSys.push({
          name: systemName,
          waterings: selectedWaterings,
          dateStart: systemHourStart,
          dateEnd: systemHourEnd,
          wateringAI: systemWateringAI,
          date: systemDate,
          parkName: parkName,
          repeatDays: selectedRepeatDays
        });
        toast("Sistema de rega adicionado com sucesso!", "good");
      }
      localStorage.setItem('wateringSys', JSON.stringify(wateringSys));
      
      goback()
      //loadContentIntoDiv('features/watering_system.html', '.main');
    };
  }
}

function getAllWateringSys() {
  const wateringSys = (JSON.parse(localStorage.getItem('wateringSys')) || []).filter(w => w.parkName === localStorage.getItem("selectedPark"));
  const btnAdd = document.getElementById('addWatering_system');
  if (btnAdd) {
    btnAdd.onclick = function () {
      const waterings = (JSON.parse(localStorage.getItem('waterings')) || []).filter(w => w.parkName === localStorage.getItem("selectedPark"));
      if (waterings.length === 0) {
        toast("É preciso adicionar um regador antes do sistema de rega.", "bad");
      } else {
        loadContentIntoDiv('features/addWatering_system.html', '.main');
      }
    };
  }

  const edtWateringBtn = document.getElementById('edtWatering_system');
  if (edtWateringBtn) {
    edtWateringBtn.onclick = function () {
      document.querySelectorAll('.watering-sys-item').forEach(div => div.classList.toggle('watering-sys-item-edit'));
      document.querySelectorAll('.btn-cntrls').forEach(div => {
        div.classList.toggle('hidden');
        div.style.float = '';
        div.style.marginLeft = '';
        div.style.marginTop = '';
      });
      document.querySelectorAll('.watering-sys-details').forEach(div => div.classList.toggle('hidden'));
      document.querySelectorAll('.watering-sys-name-only').forEach(div => div.classList.toggle('hidden'));
    };
  }

  const listItemsWatering = document.querySelector('.system-list');
  if (listItemsWatering) {
    listItemsWatering.style.maxHeight = "350px";
    listItemsWatering.style.overflowY = "auto";
  }
  if (!listItemsWatering) return;
  if (wateringSys.length === 0) {
    listItemsWatering.innerHTML = '<p>Nenhuma rega programada.</p>';
    return;
  }
  listItemsWatering.innerHTML = wateringSys.map(water => {
    const diasSemana = ["Domingo", "Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado"];
    let repeticaoHtml = '';
    if (water.repeatDays && water.repeatDays.length > 0) {
      repeticaoHtml = water.repeatDays.length === diasSemana.length
        ? `<p>Repetição: Todos os dias</p>`
        : `<p>Repetição: ${water.repeatDays.join(', ')}</p>`;
    } else {
      repeticaoHtml = `<p>Repetição: Nenhuma</p>`;
    }
    let regadoresStr = '-';
    if (water.waterings && water.waterings.length > 0) {
      const allRegadores = (JSON.parse(localStorage.getItem('waterings')) || []).filter(w => w.parkName === water.parkName);
      if (water.waterings.length === allRegadores.length && allRegadores.length > 0) {
        regadoresStr = "Todos";
      } else {
        let joined = water.waterings.join(', ');
        regadoresStr = joined.length > 18 ? joined.substring(0, 18) + '...' : joined;
      }
    }
    let displaySystemName = water.name;
    if (displaySystemName.length > 20) displaySystemName = displaySystemName.substring(0, 17) + '...';
    return `
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
      <div class="btn watering-sys-item" data-name="${water.name}" style="flex:1; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; cursor: default;">
        <div class="watering-sys-name-only hidden"><h4>${displaySystemName}</h4></div>
        <div class="watering-sys-details">
          <h4>${displaySystemName}</h4>
          <p>Data: ${water.date}</p>
          <p>Gestão por IA: ${water.wateringAI ? 'Sim' : 'Não'}</p>
          ${repeticaoHtml}
          ${
            !water.wateringAI
              ? `<p>Hora de início: ${water.dateStart}</p>
                 <p>Hora de fim: ${water.dateEnd}</p>
                 <p>Regadores: ${regadoresStr}</p>`
              : ''
          }
        </div>
      </div>
      <div style="display: flex; align-items: center; gap: 8px;">
        <button class="btn-min btn-rem btn-cntrls remWatering_system hidden" id="${water.name}"><i class="fa-solid fa-trash"></i></button>
        <button class="btn-min btn-edt btn-cntrls changeWatering_system hidden" id="${water.name}"><i class="fa-solid fa-pencil"></i></button>
      </div>
    </div>
  `;
  }).join('');
  document.querySelectorAll('.remWatering_system').forEach(button => {
    button.onclick = function () {
      const wateringSysName = this.id;
      const modal = document.getElementById('popup');
      const overlay = document.getElementById('overlay');
      modal.innerHTML = `
        <div class="modal-content">
          <p>Desejas remover a programação de rega: ${wateringSysName}?</p>
          <div class="modal-buttons">
            <button class="btn btn-rem" id="btn-yes">Sim</button>
            <button class="btn" id="btn-no">Não</button>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      overlay.classList.remove('hidden');

      document.getElementById('btn-yes').onclick = function () {
        let wateringSys = JSON.parse(localStorage.getItem('wateringSys')) || [];
        wateringSys = wateringSys.filter(w => w.name !== wateringSysName);
        localStorage.setItem('wateringSys', JSON.stringify(wateringSys));
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
        toast("Sistema de rega removido com sucesso", "good");
        getAllWateringSys();
      };

      document.getElementById('btn-no').onclick = function () {
        modal.classList.add('hidden');
        overlay.classList.add('hidden');
      };
    };
  });

  document.querySelectorAll('.changeWatering_system').forEach(button => {
    button.onclick = function () {
      localStorage.setItem('editWateringSys', this.id);
      loadContentIntoDiv('features/addWatering_system.html', '.main', true);
    };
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
      title: '',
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
    title: '',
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
  // Dados simulados de relatórios
  const reportsData = [
    { date: '2025-05-03', details: 'Relatório 1' },
    { date: '2025-05-05', details: 'Relatório 2' },
    { date: '2025-05-10', details: 'Relatório 3' }
  ];

  const searchBtn = document.getElementById('btn-search');

  if (searchBtn) {
    searchBtn.addEventListener('click', function (event) {
      event.preventDefault();

      const fromDate = document.getElementById('fromDate').value;
      const toDate = document.getElementById('toDate').value;

      if (!fromDate || !toDate) {
        return;
      }

      const from = new Date(fromDate);
      const to = new Date(toDate);

      // Filtra os relatórios cujas datas estão dentro do intervalo selecionado
      const filteredReports = reportsData.filter(report => {
        const reportDate = new Date(report.date);
        return reportDate >= from && reportDate <= to;
      });

      const tbody = document.querySelector('.reports-container tbody');
      if (tbody) {
        tbody.innerHTML = '';
        if (filteredReports.length === 0) {
          const emptyRow = document.createElement('tr');
          emptyRow.innerHTML = `<td colspan="2">Nenhum relatório encontrado.</td>`;
          tbody.appendChild(emptyRow);
        } else {
          filteredReports.forEach(report => {
            const newRow = document.createElement('tr');
            newRow.innerHTML = `
              <th>${new Date(report.date).toLocaleDateString()}</th>
              <th>Ver Detalhes</th>
            `;
            tbody.appendChild(newRow);
          });
        }
      }
    });
  }

  // Mostra todos os relatórios na tabela ao carregar a página
  const tbody = document.querySelector('.reports-container tbody');
  if (tbody) {
    tbody.innerHTML = '';
    reportsData.forEach(report => {
      const newRow = document.createElement('tr');
      newRow.innerHTML = `
        <th>${new Date(report.date).toLocaleDateString()}</th>
        <th>Ver Detalhes</th>
      `;
      tbody.appendChild(newRow);
    });
  }
}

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

  mostrarClima(0);

  setTimeout(() => {
    const btnAddWatering = document.getElementById('btn-add-watering');
    if (btnAddWatering) {
      btnAddWatering.addEventListener('click', () => {
        loadContentIntoDiv('features/watering_system.html', '.main');
        changeNavegation(" Parque: "+localStorage.getItem("selectedPark"));
      });
    }
  }, 0);
}

//--------------------------------
// Help
//---------------------------------

document.getElementById('btn-help').addEventListener('click', (e) => {
  if (currentPage === 'features/help.html') {
    goback();
  } else {
    loadContentIntoDiv('features/help.html', '.main');
    changeNavegation("Ajuda");
  }
});