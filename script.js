

function createTaskElement(task) {

    const divElement = document.createElement("div");

    divElement.innerHTML = `
            <input type="checkbox">
            <span>${task}</span>
            <button class="task-remove-button">
                Remove
            </button>`;

    const buttonElement = divElement.querySelector("button");
    buttonElement.addEventListener(
        "click",
        () => {
            divElement.remove();
        }
    )

    const inputElement = divElement.querySelector("input"
    );
    inputElement.addEventListener("change",
        (event) => {
            divElement.classList.toggle("task-completed", event.target.checked
            );
        }
    );


    return divElement;
};


const formElement = document.querySelector("form");
const listElement = document.querySelector("#task-list");
const footerTextElement = document.querySelector("#footer-text");

formElement.addEventListener("submit", (event) => {

    event.preventDefault();
    const formData = new FormData(formElement);
    const taskElement = createTaskElement(formData.get("task"));

    listElement.appendChild(taskElement);
    formElement.querySelector("input").value = "";


});