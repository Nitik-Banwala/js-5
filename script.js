document.querySelectorAll('.dropdown').forEach(drop => {
    const btn = drop.querySelector('button');
    const menu = drop.querySelector('.dropdown-menu');
    const label = drop.querySelector('.dropdown-label');
    const icon = btn.querySelector('svg');
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        document.querySelectorAll('.dropdown').forEach(d => {
            if (d !== drop) {
                d.querySelector('.dropdown-menu').classList.add('hidden');
                d.querySelector('svg').classList.remove('rotate-180');
            }
        });
        menu.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
    drop.querySelectorAll('.option').forEach(opt => {
        opt.addEventListener('click', (ev) => {
            ev.stopPropagation();
            const value = opt.getAttribute('data-value');
            label.textContent = opt.textContent;
            menu.classList.add('hidden');
            icon.classList.remove('rotate-180');
            applyOption(btn.getAttribute('data-type'), value);
        });
    });
});
document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.add('hidden'));
    document.querySelectorAll('.dropdown svg').forEach(i => i.classList.remove('rotate-180'));
});
const sample = document.getElementById('sampleText');
function applyOption(type, value) {
    switch (type) {
        case 'color':
            sample.style.color = value;
            break;
        case 'size':
            sample.style.fontSize = value;
            break;
        case 'align':
            sample.style.textAlign = value;
            break;
        case 'family':
            sample.style.fontFamily = value;
            break;
        case 'decoration':
            sample.style.textDecoration = value === 'none' ? 'none' : value;
            break;
        case 'weight':
            sample.style.fontWeight = value;
            break;
    }
}