document.querySelectorAll('.ab input').forEach((i) => i.addEventListener('input', () => i.parentElement.style.setProperty('--p', i.value + '%')));
