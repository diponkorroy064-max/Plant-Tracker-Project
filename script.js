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
    totalCount.innerText = allCardSection.children.length // 3
    thrivingCount.innerText = thrivingList.length
    strugglingCount.innerText = strugglingList.length
}
calculateCount();


// step 1;
function toggleStyle(id) {
    // adding gray bg for all----
    allFilterBtn.classList.add('bg-gray-300', 'text-black')
    thrivingFilterBtn.classList.add('bg-gray-300', 'text-black')
    strugglingFilterBtn.classList.add('bg-gray-300', 'text-black')

    // if any button has black then remove----
    allFilterBtn.classList.remove('bg-black', 'text-white')
    thrivingFilterBtn.classList.remove('bg-black', 'text-white')
    strugglingFilterBtn.classList.remove('bg-black', 'text-white')

    // console.log(id);
    const selected = document.getElementById(id);//this is the button that clicked for filter----

    currentStatus = id;
    // console.log(currentStatus);
    // console.log(selected);

    // adding black bg for current button----
    selected.classList.remove('bg-gray-300', 'text-black')
    selected.classList.add('bg-black', 'text-white')
    // step 1 finish

    // show and hidden particular section
    // step 4 start----
    // filtering while clicking the filter button (All, Thriving, Struggling)----

    if (id == 'thriving-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderThriving()
    }
    else if (id == 'all-filter-btn') {
        allCardSection.classList.remove('hidden');
        filterSection.classList.add('hidden')
    }
    else if (id == 'struggling-filter-btn') {
        allCardSection.classList.add('hidden');
        filterSection.classList.remove('hidden')
        renderStruggling()
    }
};




























