const components = {
    FORM: document.querySelector('#form'),
    STATUS_HTML: document.querySelector('#status'),
    EDAD: document.querySelector('#age'),
    NOMBRE: document.querySelector('#name')
}
components.FORM.addEventListener('submit', handleSubmitReg)

function handleSubmitReg(event) {
    event.preventDefault()
    event.target
    const edad_new = event.target.edad.value
    const nombre_new = components.NOMBRE.value
    let string_STATUS_HTML = ''
    if (!edad_new || !nombre_new) {
        components.STATUS_HTML.innerHTML = '<p>Faltan ingresar datos</p>'
    }
    else {
        if (edad_new >= 18) {
            components.STATUS_HTML.classList.remove('not_ok')
            components.STATUS_HTML.classList.add('ok')
            string_STATUS_HTML = `<p>✅Bienvenido, ${nombre_new}, tienes acceso al evento</p>`
            components.STATUS_HTML.innerHTML = string_STATUS_HTML
            console.log('✅Bienvenido,', components.NOMBRE.value, ', tienes acceso al evento')
        }
        else {
            components.STATUS_HTML.classList.remove('ok')
            components.STATUS_HTML.classList.add('not_ok')
            string_STATUS_HTML = `<p>❌ Lo sentimos, ${nombre_new}, debes ser mayor de edad.</p>`
            components.STATUS_HTML.innerHTML = string_STATUS_HTML
            console.log(`'❌ Lo sentimos,' ${components.NOMBRE.value} ', debes ser mayor de edad.”'`)
        }
    }
}
