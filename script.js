let thrivingList = [];
let strugglingList = [];
let currentStatus = 'all';

const totalCount = document.getElementById('totalCount');
const thrivingCount = document.getElementById('thrivingCount')
const strugglingCount = document.getElementById('strugglingCount');
// console.log(totalCount, thrivingCount, strugglingCount);

const allFilterBtn = document.getElementById('all-filter-btn');
const thrivingFilterBtn = document.getElementById('thriving-filter-btn');
const strugglingFilterBtn = document.getElementById('struggling-filter-btn');
// console.log(allFilterBtn, thrivingFilterBtn, strugglingFilterBtn);

const allCardSection = document.getElementById('allCards');
const mainContainer = document.querySelector('main')
const filterSection = document.getElementById('filtered-section');
// console.log(allCardSection, mainContainer, filterSection);


function calculateCount() {
    totalCount.innerText = allCardSection.children.length;
    thrivingCount.innerText = thrivingList.length;
    strugglingCount.innerText = strugglingList.length;
}
calculateCount();


// step 1;
function toggleStyle(id) {
    // console.log(id);

    currentStatus = id;
    // console.log(currentStatus);
    // console.log(selected);

    if (id == 'thriving-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');

        allFilterBtn.classList.remove('btn-primary');
        allFilterBtn.classList.add('btn-neutral');

        thrivingFilterBtn.classList.add('btn-primary');
        thrivingFilterBtn.classList.remove('btn-neutral');

        strugglingFilterBtn.classList.remove('btn-primary');
        strugglingFilterBtn.classList.add('btn-neutral');

        renderThriving();
    }
    else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden');

        allFilterBtn.classList.add('btn-primary');
        allFilterBtn.classList.remove('btn-neutral');

        strugglingFilterBtn.classList.remove('btn-primary');
        strugglingFilterBtn.classList.add('btn-neutral');

        thrivingFilterBtn.classList.remove('btn-primary');
        thrivingFilterBtn.classList.add('btn-neutral');
    }
    else if (id == 'struggling-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden');

        allFilterBtn.classList.remove('btn-primary');
        allFilterBtn.classList.add('btn-neutral');

        strugglingFilterBtn.classList.add('btn-primary');
        strugglingFilterBtn.classList.remove('btn-neutral');

        thrivingFilterBtn.classList.remove('btn-primary');
        thrivingFilterBtn.classList.add('btn-neutral');

        renderStruggling();
    }
};


mainContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('thriving-btn')) {
        const parentNode = event.target.parentNode.parentNode;
        // console.log(parentNode);

        const plantName = parentNode.querySelector('.plantName').innerText;
        const latinName = parentNode.querySelector('.latinName').innerText;
        const light = parentNode.querySelector('.light').innerText;
        const water = parentNode.querySelector('.water').innerText;
        const statuses = parentNode.querySelector('.statuses').innerText;
        const notes = parentNode.querySelector('.notes').innerText;
        // console.log(plantName, latinName, light, water, statuses, notes);

        parentNode.querySelector('.statuses').innerText = "Thrive";

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            statuses:"Thrive",
            notes
        };
        // console.log(cardInfo);

        const plantExist = thrivingList.find(item => item.plantName == cardInfo.plantName);

        if (!plantExist) {
            thrivingList.push(cardInfo);
        }

        strugglingList = strugglingList.filter(item => item.plantName != cardInfo.plantName);

        if (currentStatus == "struggling-filter-btn") {
            renderStruggling();
        }

        calculateCount();
    }

    else if (event.target.classList.contains('struggling-btn')){
        const parentNode = event.target.parentNode.parentNode;
        // console.log(parentNode);

        const plantName = parentNode.querySelector('.plantName').innerText;
        const latinName = parentNode.querySelector('.latinName').innerText;
        const light = parentNode.querySelector('.light').innerText;
        const water = parentNode.querySelector('.water').innerText;
        const statuses = parentNode.querySelector('.statuses').innerText;
        const notes = parentNode.querySelector('.notes').innerText;
        // console.log(plantName, latinName, light, water, statuses, notes);

        parentNode.querySelector('.statuses').innerText = "Struggle";

        const cardInfo = {
            plantName,
            latinName,
            light,
            water,
            statuses: "Struggle",
            notes
        };
        // console.log(cardInfo);

        const plantExist = strugglingList.find(item => item.plantName == cardInfo.plantName);

        if (!plantExist) {
            strugglingList.push(cardInfo);
        }

        thrivingList = thrivingList.filter(item => item.plantName != cardInfo.plantName);

        if (currentStatus == "thriving-filter-btn") {
            renderThriving();
        }

        calculateCount();
    }
});


function renderThriving() {
    filterSection.innerHTML = "";

    for (const thrive of thrivingList) {
        const div = document.createElement('div');
        div.className = "flex justify-between bg-green-500 border p-8 rounded-md";
        div.innerHTML = `
            <div class="space-y-6">
                <div>
                    <p class="plantName font-bold pb-3 text-4xl">${thrive.plantName}</p>
                    <p class="latinName text-2xl badge badge-neutral badge-outline p-4">${thrive.latinName}</p>
                </div>

                <div class="flex gap-2">
                    <p class="light bg-gray-200 px-5 py-2">Bright Indicate</p>
                    <p class="water bg-gray-200 px-5 py-2">weekly</p>
                </div>

                <p class="statuses">${thrive.statuses}</p>
                <p class="notes">New leaf unfurling by the east window.</p>

                <div class="flex gap-5">
                    <button class="thriving-btn btn btn-error bg-green-200 px-4 py-2">Thrive</button>
                    
                    <button class="struggling-btn btn btn-success bg-red-200 px-4 py-2">Struggle</button>
                </div>
            </div>

            <div>
                <button class="btn-delete btn btn-secondary bg-red-200 text-red-600 px-4 py-2">Delete</button>
            </div>
        `;
        filterSection.appendChild(div);
    }
}


function renderStruggling() {
    filterSection.innerHTML = "";

    for (const struggle of strugglingList) {
        const div = document.createElement('div');
        div.className = "flex justify-between bg-green-500 border p-8 rounded-md";
        div.innerHTML = `
            <div class="space-y-6">
                <div>
                    <p class="plantName font-bold pb-3 text-4xl">${struggle.plantName}</p>
                    <p class="latinName text-2xl badge badge-neutral badge-outline p-4">${struggle.latinName}</p>
                </div>

                <div class="flex gap-2">
                    <p class="light bg-gray-200 px-5 py-2">Bright Indicate</p>
                    <p class="water bg-gray-200 px-5 py-2">weekly</p>
                </div>

                <p class="statuses">${struggle.statuses}</p>
                <p class="notes">New leaf unfurling by the east window.</p>

                <div class="flex gap-5">
                    <button class="thriving-btn btn btn-error bg-green-200 px-4 py-2">Thrive</button>
                    
                    <button class="struggling-btn btn btn-success bg-red-200 px-4 py-2">Struggle</button>
                </div>
            </div>

            <div>
                <button class="btn-delete btn btn-secondary bg-red-200 text-red-600 px-4 py-2">Delete</button>
            </div>
        `;
        filterSection.appendChild(div);
    }
}





