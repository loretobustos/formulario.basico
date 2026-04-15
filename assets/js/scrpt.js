document.addEventListener('DOMContentLoaded', function(){
    const selectTipo=document.getElementById('tipoRequerimiento');
    const textareaMensaje=document.getElementById('mensaje');
    const btnEnviar=document.getElementById('btnEnviar');
    const btnLimpiar=document.getElementById('btnLimpiar');

    function obtenerTipoTexto(valor){
        switch(valor) {
            case 'reclamo':
                return 'Es un reclamo';
            case 'felicitaciones':
                return 'Nos felicitaron';
            case 'solicitud':
                return 'Ya estan pidiendo';
        }
    }

    const mensaje=textareaMensaje.ariaValueMax.trim();
    const fecha= new Date();
const tipoMesn=document.getElementById('tipoMesn')
    function verMensaje(){
        if (mensaje==='') {
        alert('Escriba su mensaje antes de continuar');
    } else {
        tipoMesn.textContent= mensaje;
        alert(mensaje);
    }
    }

    btnEnviar.addEventListener('click', verMensaje)
})