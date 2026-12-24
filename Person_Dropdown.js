import { openPersonPopup } from "./Person_Popup.js";
import { resolveImageUrl, Persons } from "./app.js";
import { updatePreview } from "./Quote_Popup.js";

function personLabel(person) {
    const firstPart = person.firstName ? person.firstName : person.salutation;
    return firstPart ? `${firstPart} ${person.lastName}` : person.lastName;
}

export function createPersonDropdown(idSuffix) {
    const wrapper = document.getElementById('person-dropdown-template').content.firstElementChild.cloneNode(true);
    wrapper.id = `personDropdown${idSuffix}`;

    const toggleAvatar = wrapper.querySelector('.person-dropdown-avatar');
    const searchInput = wrapper.querySelector('.person-dropdown-input');
    const panel = wrapper.querySelector('.person-dropdown-panel');
    const list = wrapper.querySelector('.person-dropdown-list');
    const addPersonButton = wrapper.querySelector('.person-dropdown-add');

    const MIN_INPUT_SIZE = 12;
    function updateInputWidth(text) {
        searchInput.size = Math.max(MIN_INPUT_SIZE, text.length + 2);
    }

    addPersonButton.addEventListener('mousedown', (event) => {
        event.preventDefault();
    });

    addPersonButton.addEventListener('click', () => {
        openPersonPopup();
    });

    let lastSelectedPerson = null;

    function renderList(filteredPersons) {
        list.innerHTML = '';

        if (filteredPersons.length === 0) {
            const emptyItem = document.createElement('li');
            emptyItem.className = 'person-dropdown-empty';
            emptyItem.textContent = 'Keine Treffer';
            list.appendChild(emptyItem);
            return;
        }

        filteredPersons.forEach(person => {
            if (!person.isEinschub()){
                const item = document.createElement('li');
                item.className = 'person-dropdown-item';
                item.setAttribute('role', 'option');
                item.dataset.id = person.id;

                const img = document.createElement('img');
                img.src = resolveImageUrl(person.picUrl) || '';
                img.alt = '';
                item.appendChild(img);

                const span = document.createElement('span');
                span.textContent = personLabel(person);

                
                item.appendChild(span);

                item.addEventListener('click', () => {
                    selectPerson(person);
                    closePanel();
                });

                list.appendChild(item);
            }
        });
    }

    function selectPerson(person) {
        lastSelectedPerson = person;
        wrapper.dataset.selectedId = person.id;
        if (!person.isEinschub()){
            toggleAvatar.src = resolveImageUrl(person.picUrl) || '';
            toggleAvatar.hidden = false;
        } else if(person.isEinschub()){
            toggleAvatar.hidden = true;    
        }
        updatePreview();
        searchInput.value = personLabel(person);
        updateInputWidth(personLabel(person));
        wrapper.dispatchEvent(new CustomEvent("personchange", {
                bubbles: true,
                detail: { person }
            }))
    }

    function clearSelection() {
        lastSelectedPerson = null;
        wrapper.dataset.selectedId = '';
    }

    function resetToLastValidSelection() {
        if (lastSelectedPerson) {
            searchInput.value = personLabel(lastSelectedPerson);
            wrapper.dataset.selectedId = lastSelectedPerson.id;
            if (!lastSelectedPerson.isEinschub()){
                toggleAvatar.src = resolveImageUrl(lastSelectedPerson.picUrl) || '';
                toggleAvatar.hidden = false;
            } else if(lastSelectedPerson.isEinschub()){
                toggleAvatar.hidden = true;
            }
            updatePreview();
            updateInputWidth(personLabel(lastSelectedPerson));
        } else {
            searchInput.value = '';
            wrapper.dataset.selectedId = '';
            toggleAvatar.hidden = true;
            updateInputWidth('');
        }
    }

    function openPanel() {
        panel.hidden = false;
        filterAndRender(searchInput.value);
    }

    function closePanel() {
        panel.hidden = true;
    }

    function filterAndRender(searchTerm) {
        const filtered = Persons.filter(person =>
            personLabel(person).toLowerCase().includes(searchTerm.toLowerCase())
        );
        renderList(filtered);
    }

    searchInput.addEventListener('focus', () => {
        openPanel();
    });

    searchInput.addEventListener('input', () => {
        wrapper.dataset.selectedId = '';
        openPanel();
    });

    document.addEventListener('click', (event) => {
        if (!wrapper.contains(event.target)) {
            closePanel();
        }
    });

    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closePanel();
            searchInput.blur();
        }
    });

    searchInput.addEventListener('blur', () => {
        setTimeout(() => {
            if (!wrapper.dataset.selectedId) {
                resetToLastValidSelection();
            }
            closePanel();
        }, 150);
    });

    updateInputWidth('');
    
    wrapper.updateInputWidth = updateInputWidth;
    wrapper.selectPerson = selectPerson;
    wrapper.clearSelection = clearSelection;
    return wrapper;
}

export function getSelectedPersonId(wrapper) {
    const id = wrapper.dataset.selectedId;
    return id ? id : null;
}