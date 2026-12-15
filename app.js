
document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('list');
    const form = document.getElementById('form');
    const input = document.getElementById('text');

    if (!list || !form || !input) {
        console.error('HTML elements missing');
        return;
    }

    let tasks = [];

    try {
        const saved = JSON.parse(
            localStorage.getItem('practice-tasks') || '[]'
        );

        if (Array.isArray(saved)) {
            tasks = saved.filter(x => typeof x === 'string');
        }
    } catch (error) {
        tasks = [];
    }

    function save() {
        localStorage.setItem(
            'practice-tasks',
            JSON.stringify(tasks)
        );
    }

    function render() {
        list.replaceChildren();

        tasks.forEach((task, index) => {
            const row = document.createElement('li');
            const span = document.createElement('span');
            span.textContent = task;

            const button = document.createElement('button');
            button.textContent = 'Delete';
            button.type = 'button';

            button.onclick = () => {
                tasks.splice(index, 1);
                save();
                render();
            };

            row.append(span, button);
            list.appendChild(row);
        });
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const task = input.value.trim();

        if (!task) return;

        tasks.push(task);
        save();
        render();

        input.value = '';
        input.focus();
    });

    render();
});

