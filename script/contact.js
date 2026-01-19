(function () {
    emailjs.init('iPzVJvJ1KjN-48eqr')
}())

const contactForm = document.querySelector('.contactForm');
const susssesMennsaje = document.querySelector('.messageSend');

contactForm.addEventListener('submit', function(event){
    event.preventDefault()

    const formData = {
        to_name: 'Admin',
        from_name: document.getElementById('agree_Name').value,
        from_email: document.getElementById('agree_Email').value,
        message: document.getElementById('agree_Messaje').value,
        reply_to: document.getElementById('agree_Email').value
    }

    emailjs.send('service_u9azcab', 'template_rsyteoh', formData).then(function(response){
        contactForm.reset();

        setTimeout(() => {
            susssesMennsaje.classList.add('sussses');
        }, 3000)

        setTimeout(() => {
            if(susssesMennsaje.className.includes('sussses')){
                susssesMennsaje.classList.remove('sussses');
            }
        }, 9000)

    }).catch(function(error){
        alert('Fallo la Entrega', error)
    })
})