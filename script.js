let consultas = [];
let farmacia = [];

let indiceEditarConsulta = -1;
let indiceEditarFarmacia = -1;

function registrarConsulta() {
  const nombre = document.getElementById('nombreConsulta').value.trim();
  const dni = document.getElementById('dniConsulta').value.trim();
  const motivo = document.getElementById('motivoConsulta').value.trim();

  if (!validarCampos(nombre, dni, motivo)) return;

  if (indiceEditarConsulta === -1) {
    const existe = consultas.some(c => c.dni === dni);
    if (existe) {
      alert("Ya existe una consulta registrada con ese DNI.");
      return;
    }
    consultas.push({ nombre, dni, motivo });
  } else {
    consultas[indiceEditarConsulta] = { nombre, dni, motivo };
    indiceEditarConsulta = -1;
    document.getElementById('btnCancelarConsulta').classList.add('d-none');
    document.getElementById('btnRegistrarConsulta').textContent = "Registrar Consulta";
  }

  mostrarConsultas();
  actualizarListaPacientesFarmacia();
  limpiarCampos(['nombreConsulta', 'dniConsulta', 'motivoConsulta']);
}

function editarConsulta(index) {
  const c = consultas[index];
  document.getElementById('nombreConsulta').value = c.nombre;
  document.getElementById('dniConsulta').value = c.dni;
  document.getElementById('motivoConsulta').value = c.motivo;

  indiceEditarConsulta = index;
  document.getElementById('btnCancelarConsulta').classList.remove('d-none');
  document.getElementById('btnRegistrarConsulta').textContent = "Guardar Cambios";
}

function cancelarEdicionConsulta() {
  limpiarCampos(['nombreConsulta', 'dniConsulta', 'motivoConsulta']);
  indiceEditarConsulta = -1;
  document.getElementById('btnCancelarConsulta').classList.add('d-none');
  document.getElementById('btnRegistrarConsulta').textContent = "Registrar Consulta";
}

function eliminarConsulta(index) {
  if (confirm("¿Seguro que deseas eliminar esta consulta?")) {
    const eliminado = consultas.splice(index, 1)[0];
    mostrarConsultas();
    farmacia = farmacia.filter(f => f.dni !== eliminado.dni);
    mostrarFarmacia();
    actualizarListaPacientesFarmacia();
    if (indiceEditarConsulta === index) {
      cancelarEdicionConsulta();
    }
  }
}

function registrarFarmacia() {
  const dni = document.getElementById('nombreFarmacia').value;
  const medicamento = document.getElementById('medicamento').value;

  if (!validarCamposPacienteFarmacia(dni, medicamento)) return;

  const paciente = consultas.find(c => c.dni === dni);
  if (!paciente) {
    alert("Paciente no registrado. Por favor seleccione un paciente válido.");
    return;
  }

  if (indiceEditarFarmacia === -1) {
    farmacia.push({ nombre: paciente.nombre, dni, medicamento });
  } else {
    farmacia[indiceEditarFarmacia] = { nombre: paciente.nombre, dni, medicamento };
    indiceEditarFarmacia = -1;
    document.getElementById('btnCancelarFarmacia').classList.add('d-none');
    document.getElementById('btnRegistrarFarmacia').textContent = "Registrar Entrega";
  }

  mostrarFarmacia();
  limpiarCampos(['nombreFarmacia', 'dniFarmacia', 'medicamento']);
}

function editarFarmacia(index) {
  const f = farmacia[index];
  document.getElementById('nombreFarmacia').value = f.dni;
  actualizarDniFarmacia();
  document.getElementById('medicamento').value = f.medicamento;

  indiceEditarFarmacia = index;
  document.getElementById('btnCancelarFarmacia').classList.remove('d-none');
  document.getElementById('btnRegistrarFarmacia').textContent = "Guardar Cambios";
}

function cancelarEdicionFarmacia() {
  limpiarCampos(['nombreFarmacia', 'dniFarmacia', 'medicamento']);
  indiceEditarFarmacia = -1;
  document.getElementById('btnCancelarFarmacia').classList.add('d-none');
  document.getElementById('btnRegistrarFarmacia').textContent = "Registrar Entrega";
}

function eliminarFarmacia(index) {
  if (confirm("¿Estas seguro que deseas eliminar este medicamento??")) {
    farmacia.splice(index, 1);
    mostrarFarmacia();
    if (indiceEditarFarmacia === index) {
      cancelarEdicionFarmacia();
    }
  }
}

function validarCampos(nombre, dni, campoExtra) {
  if (nombre === '' || dni === '' || campoExtra === '') {
    alert("Todos los campos son obligatorios.");
    return false;
  }
  if (dni.length !== 8 || isNaN(dni)) {
    alert("DNI inválido. Debe tener 8 dígitos numéricos.");
    return false;
  }
  return true;
}

function validarCamposPacienteFarmacia(dni, medicamento) {
  if (dni === '' || medicamento === '') {
    alert("Todos los campos son obligatorios.");
    return false;
  }
  if (dni.length !== 8 || isNaN(dni)) {
    alert("DNI inválido. Debe tener 8 dígitos numéricos.");
    return false;
  }
  return true;
}

function limpiarCampos(ids) {
  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el.tagName === 'SELECT') {
      el.selectedIndex = 0;
    } else {
      el.value = '';
    }
  });
}

function mostrarConsultas() {
  const tabla = document.getElementById('tablaConsulta');
  tabla.innerHTML = '';
  consultas.forEach((c, i) => {
    tabla.innerHTML += `<tr>
      <td>${c.nombre}</td>
      <td>${c.dni}</td>
      <td>${c.motivo}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editarConsulta(${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarConsulta(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function mostrarFarmacia() {
  const tabla = document.getElementById('tablaFarmacia');
  tabla.innerHTML = '';
  farmacia.forEach((f, i) => {
    tabla.innerHTML += `<tr>
      <td>${f.nombre}</td>
      <td>${f.dni}</td>
      <td>${f.medicamento}</td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="editarFarmacia(${i})">Editar</button>
        <button class="btn btn-danger btn-sm" onclick="eliminarFarmacia(${i})">Eliminar</button>
      </td>
    </tr>`;
  });
}

function actualizarListaPacientesFarmacia() {
  const select = document.getElementById('nombreFarmacia');
  select.innerHTML = '<option value="">Seleccione un paciente</option>';
  consultas.forEach(c => {
    const option = document.createElement('option');
    option.value = c.dni;
    option.textContent = c.nombre;
    select.appendChild(option);
  });
}

function actualizarDniFarmacia() {
  const dniSeleccionado = document.getElementById('nombreFarmacia').value;
  document.getElementById('dniFarmacia').value = dniSeleccionado || '';
}

mostrarConsultas();
mostrarFarmacia();
actualizarListaPacientesFarmacia();
