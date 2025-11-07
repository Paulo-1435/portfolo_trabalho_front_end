function lightmode() {
    const lightelement = document.body;
    const check = document.querySelector("#input");
    if (check.checked) {
        lightelement.classList.remove("lightmode");
        localStorage.setItem("lightmode", "false");
    } else {
        

        lightelement.classList.add("lightmode");
        localStorage.setItem("lightmode", "true");
    }
}

addEventListener("DOMContentLoaded", () => {
    const lightModeStatus = localStorage.getItem("lightmode");
    const check = document.querySelector("#input");
    if (lightModeStatus === "true") {
        check.checked = true;
    } else if (lightModeStatus === "false") {
        check.checked = false;
    } else {
        // Modo escuro como padrão na primeira visita
        check.checked = true;
        localStorage.setItem("lightmode", "true");
    }
    
    lightmode(); 
});

const check = document.querySelector("#input");
check.addEventListener("change", lightmode);

// Navegação ativa
function updateActiveNav() {
    const sections = document.querySelectorAll('section, main');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('ativo');
        
        if ((currentSection === 'main' && link.id === 'nav-inicio') ||
            (currentSection === 'sobre' && link.id === 'nav-sobre') ||
            (currentSection === 'habilidades' && link.id === 'nav-projetos') ||
            (currentSection === 'contato' && link.id === 'nav-contato')) {
            link.classList.add('ativo');
        }
    });
}

// Definir seção inicial como ativa
document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('#nav-inicio').classList.add('ativo');
});

// Atualizar navegação no scroll
window.addEventListener('scroll', updateActiveNav);

// Navegação suave ao clicar nos links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Modal do currículo
const modal = document.getElementById('modal-curriculo');
const btnCurriculo = document.getElementById('baixar-curriculo');
const closeModal = document.querySelector('.close');

btnCurriculo.addEventListener('click', (e) => {
    e.preventDefault();
    modal.style.display = 'block';
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Navegação por setas
const sections = ['main', 'sobre', 'habilidades', 'contato'];

function navigateToNextSection() {
    const currentSection = getCurrentSection();
    const currentIndex = sections.indexOf(currentSection);
    
    // Se estiver na seção de habilidades, volta para o início
    if (currentSection === 'habilidades') {
        const mainSection = document.getElementById('main');
        if (mainSection) {
            mainSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    } else {
        const nextIndex = currentIndex + 1;
        const nextSection = document.getElementById(sections[nextIndex]);
        
        if (nextSection) {
            nextSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

function getCurrentSection() {
    const sectionElements = sections.map(id => document.getElementById(id));
    let currentSection = 'main';
    
    sectionElements.forEach(section => {
        if (section) {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        }
    });
    
    return currentSection;
}

// Adicionar event listeners para todas as setas
document.querySelectorAll('.seta-page').forEach(arrow => {
    arrow.addEventListener('click', (e) => {
        e.preventDefault();
        navigateToNextSection();
    });
});
