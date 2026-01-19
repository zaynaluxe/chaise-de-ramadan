document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const errorMessage = document.getElementById('errorMessage');
    const floatingIcon = document.querySelector('.floating-order-icon');

    // Faire défiler vers le formulaire quand on clique sur l'icône flottante
    if (floatingIcon) {
        floatingIcon.addEventListener('click', function() {
            form.scrollIntoView({ behavior: 'smooth' });
        });
    }

    // Gérer la soumission du formulaire
    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Cacher les messages précédents
        successMessage.style.display = 'none';
        errorMessage.style.display = 'none';

        // Récupérer les données du formulaire
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            city: document.getElementById('city').value,
            quantity: document.getElementById('quantity').value
        };

        // Désactiver le bouton pendant l'envoi
        submitBtn.disabled = true;
        submitBtn.textContent = 'جاري الإرسال... ⏳';

        try {
            const response = await fetch('http://localhost:3000/envoyer-formulaire', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Afficher le message de succès
                successMessage.style.display = 'block';
                successMessage.scrollIntoView({ behavior: 'smooth' });
                
                // Réinitialiser le formulaire
                form.reset();

                // Cacher le message après 5 secondes
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            } else {
                throw new Error(result.error || 'Erreur lors de l\'envoi');
            }
        } catch (error) {
            console.error('Erreur:', error);
            errorMessage.style.display = 'block';
            errorMessage.textContent = 'حدث خطأ في إرسال الطلب. الرجاء المحاولة مرة أخرى';
            errorMessage.scrollIntoView({ behavior: 'smooth' });

            // Cacher le message après 5 secondes
            setTimeout(() => {
                errorMessage.style.display = 'none';
            }, 5000);
        } finally {
            // Réactiver le bouton
            submitBtn.disabled = false;
            submitBtn.textContent = 'اطلب الآن - الدفع عند الاستلام 🛒';
        }
    });
});