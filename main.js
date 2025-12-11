document.addEventListener('DOMContentLoaded', () => {

    const thumbnails = document.querySelectorAll('.thumbnail');
    const petName = document.getElementById('pet-name');
    const petDescription = document.getElementById('pet-description');
    const petImageContainer = document.querySelector('.hero__image-container');
    const petImageSrc = document.getElementById('pet-image-src');
    const heroSection = document.querySelector('.hero');
    const petInterestSelect = document.getElementById('pet-interest');
    const adoptionForm = document.getElementById('adoption-form');

    const petsData = {
        scooby: {
            name: 'Scooby',
            description: 'Scooby é um cão leal e protetor. Ama crianças e é muito obediente. Precisa de espaço para correr e brincar. Ideal para famílias ativas.',
            image: '',
            bgColor: 'blue'
        },
        pretinha: {
            name: 'Pretinha',
            description: 'Pretinha é uma gatinha carinhosa e independente. Adora momentos de carinho e é muito tranquila. Perfeita para apartamentos e lares calmos.',
            image: '',
            bgColor: 'gray'
        },
        caramelo: {
            name: 'Caramelo',
            description: 'Caramelo é um cão brincalhão e cheio de energia. Adora passeios ao ar livre e é muito sociável com outros pets. Ideal para famílias com crianças.',
            image: '',
            bgColor: 'blue'
        },
        laranja: {
            name: 'Laranja',
            description: 'Laranja é um gato afetuoso e curioso. Adora explorar cantinhos e brincar com bolinhas. Muito companheiro e se adapta bem a qualquer ambiente.',
            image: '',
            bgColor: 'orange'
        }
    };

    const bgColors = {
        blue: '#5046e5',
        gray: '#6b7280',
        orange: '#fdba74'
    };

    function updatePetInfo(petId) {
        const pet = petsData[petId];
        
        if (!pet) {
            console.error(`Pet com ID "${petId}" não encontrado.`);
            return;
        }

        heroSection.classList.add('hero--changing');

        setTimeout(() => {
            petName.textContent = pet.name;
            
            petDescription.textContent = pet.description;
            
            petImageContainer.style.backgroundColor = bgColors[pet.bgColor] || bgColors.blue;
            
            if (pet.image && petImageSrc) {
                petImageSrc.src = pet.image;
                petImageSrc.alt = `Foto de ${pet.name}`;
            }

            if (petInterestSelect) {
                petInterestSelect.value = petId;
            }

            setTimeout(() => {
                heroSection.classList.remove('hero--changing');
            }, 50);
        }, 200);
    }

    function setActiveThumbnail(selectedThumbnail) {
        thumbnails.forEach(thumb => {
            thumb.classList.remove('thumbnail--active');
        });
        
        selectedThumbnail.classList.add('thumbnail--active');
    }

    function handleThumbnailClick(event) {
        const thumbnail = event.currentTarget;
        const petId = thumbnail.dataset.pet;

        if (thumbnail.classList.contains('thumbnail--active')) {
            return;
        }

        setActiveThumbnail(thumbnail);

        updatePetInfo(petId);
    }

    function handleFormSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(adoptionForm);
        const data = Object.fromEntries(formData.entries());
        
        console.log('Dados do formulário:', data);
        
        alert(`Obrigado pelo interesse em adotar! Entraremos em contato em breve sobre o ${data['pet-interest'] || 'pet escolhido'}.`);
        
        adoptionForm.reset();
    }

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', handleThumbnailClick);
    });

    if (adoptionForm) {
        adoptionForm.addEventListener('submit', handleFormSubmit);
    }

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleThumbnailClick(event);
            }
        });
    });

    const firstThumbnail = document.querySelector('.thumbnail--active');
    if (firstThumbnail) {
        const petId = firstThumbnail.dataset.pet;
        if (petsData[petId]) {
            petImageContainer.style.backgroundColor = bgColors[petsData[petId].bgColor] || bgColors.blue;
        }
    }

    console.log('🐾 PetAdopt carregado com sucesso!');
});