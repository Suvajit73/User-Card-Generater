let form = document.querySelector('form')
let userName = document.querySelector('#name');
let role = document.querySelector('#role');
let bio = document.querySelector('#bio');
let img = document.querySelector('#img');

const userMang = {
    users: [],
    init: function () {
        form.addEventListener("submit", this.submitForm.bind(userMang))

    },
    submitForm: function (event) {
        event.preventDefault();
        this.addUser();

    },
    addUser: function () {
        this.users.push({
            id: Date.now(),
            userName: userName.value,
            role: role.value,
            bio: bio.value,
            img: img.value,
        })
        form.reset();
        this.renderUi();
    },
    renderUi: function () {
        document.querySelector(".users").innerHTML = "";
        this.users.forEach(function (user) {
            const userCard = document.createElement("div");
            userCard.className = "bg-gray-800/90 backdrop-blur-xl rounded-xl shadow-xl px-4 py-3 flex flex-col items-center border border-gray-700 hover:shadow-purple-500/20 transition w-full max-w-xs";

            const img = document.createElement("img");
            img.src = user.img;
            img.alt = "user photo";
            img.className = "w-14 h-14 rounded-full object-cover mb-2 border-2 border-purple-500 shadow-md shadow-purple-500/30";

            const name = document.createElement("h2");
            name.className = "text-base font-bold text-purple-400 mb-0.5";
            name.textContent = user.userName;

            const role = document.createElement("p");
            role.className = "text-blue-400 text-xs font-medium mb-0.5";
            role.textContent = user.role;

            const bio = document.createElement("p");
            bio.className = "text-gray-400 text-center text-xs leading-snug break-words overflow-hidden text-ellipsis max-w-[150px]";
            bio.textContent = user.bio;

            const removeBtn = document.createElement("button");
            removeBtn.textContent = "Remove";
            removeBtn.className = "mt-2 bg-red-600 text-white text-xs px-3 py-1 rounded hover:bg-red-700 transition";
            removeBtn.addEventListener("click", () => {
                userMang.removeUser(user.id);
            });

            userCard.appendChild(img);
            userCard.appendChild(name);
            userCard.appendChild(role);
            userCard.appendChild(bio);
            userCard.appendChild(removeBtn);

            // Append to container
            document.querySelector(".users").appendChild(userCard);

        })
    },
    removeUser: function (id) {
        this.users = this.users.filter(user => user.id !== id);
        this.renderUi();
    }
}

userMang.init();