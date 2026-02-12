const loadLevels = () => {

    fetch("https://openapi.programming-hero.com/api/levels/all")
        .then(res => res.json())
        .then((data) => displayLevel(data.data))
}

const loadWords = (id) => {
    manageSpinner(true)
    fetch(`https://openapi.programming-hero.com/api/level/${id}`)
        .then(res => res.json())
        .then((data) => {
            const lessonBtn = document.getElementById(`lesson-btn-${id}`)
            removeActive()
            lessonBtn.classList.add("active")
            displayWords(data.data)
        })

}

const loadDetails = (id) => {
    fetch(`https://openapi.programming-hero.com/api/word/${id}`)
        .then(res => res.json())
        .then((data => displayDetails(data.data)))
}

const manageSpinner = (status) => {
    if (status == true) {
        document.getElementById("spinner").classList.remove("hidden")
        document.getElementById("word-container").classList.add("hidden")
    } else {
        document.getElementById("word-container").classList.remove("hidden")
        document.getElementById("spinner").classList.add("hidden")
    }
}

const displayDetails = (details) => {
    const detailsBox = document.getElementById('details-container')
    // detailsBox.innerHTML = "";
    // console.log(details)

    detailsBox.innerHTML = `
         <div class="text-xl font-bold bangla-font">${details.word} ( <i class="fa-solid fa-microphone-lines"></i> :${details.pronunciation})</div>
           <div> <p class=" text-xl font-bold">Meaning</p>
            <p class="bangla-font text-lg"> ${details.meaning ? details.meaning : "অর্থ পাওয়া যায় নি"}</p></div>
            <div><h2 class="text-xl font-bold">Example</h2>
            <p class="text-lg ">${details.sentence}</p></div>
           <div> <h1 class="font-bold text-lg bangla-font">সমার্থক শব্দ গুলো</h1>
             <p> ${detailsSynonyms(details.synonyms) ? detailsSynonyms(details.synonyms) : "synonym not found"}</p>
              </div>
        `
    document.getElementById("my_modal_5").showModal();

}
// synonyms
const detailsSynonyms = (arr) => {
    const htmlElement = arr.map((el) => `<span class="btn space-y-2">${el}</span>`)
    return (htmlElement.join(" "));
}
// speech
function pronounceWord(word) {
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-EN"; // English
    window.speechSynthesis.speak(utterance);

}

const removeActive = () => {
    const activeBtn = document.querySelectorAll(".lesson-btn")
    activeBtn.forEach((active) => active.classList.remove("active"))
}

const displayWords = (words) => {
    const wordContainer = document.getElementById('word-container')
    wordContainer.innerHTML = "";

    if (words.length == 0) {
        wordContainer.innerHTML = `
          <div class="py-10 space-y-4 text-center col-span-full bg-gray-100">
        <div class="flex justify-center"> <img class="" src="english-janala-resources/assets/alert-error.png" alt="error image not found"></div>
        <p class="bangla-font font-xl font-semibold">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
         <h1 class="bangla-font font-bold text-3xl">নেক্সট Lesson এ যান</h1>
        </div>
          `
        manageSpinner(false)
        return;
    }
    words.forEach((word) => {
        const divCard = document.createElement("div")

        divCard.innerHTML = `
       <div class=" text-center bg-white-100 rounded-lg px-5 py-10 shadow-sm">
            <h1 class="font-bold text-2xl p-2">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h1>
            <p class="font-semibold">Meaning /Pronounciation</p>
            <div class="font-bold text-xl p-2">${word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি"}/${word.pronunciation ? word.pronunciation : "pronunciation error"}</div>
            <div class="my-10 flex justify-evenly">
                <button id="details-btn" onclick=" loadDetails(${word.id})" class="btn"><i class="fa-solid fa-circle-info"></i></button>
                <button onclick="pronounceWord('${word.word}')" class="btn"><i class="fa-solid fa-volume-low"></i></button>
            </div>
        </div>
      `
        wordContainer.appendChild(divCard)
    })
    manageSpinner(false);
}

const displayLevel = (levels) => {
    const levelContainer = document.getElementById('level-container')
    levelContainer.innerHTML = ""
    for (let level of levels) {
        const divBtn = document.createElement('div')
        divBtn.innerHTML = `
    <button id = 'lesson-btn-${level.level_no}' onclick = "loadWords(${level.level_no})" class=" lesson-btn btn btn-outline btn-primary">
    <img src="english-janala-resources/assets/fa-book-open.png" alt="Not found">Lesson - ${level.level_no} </button>
    `
        levelContainer.appendChild(divBtn)
    }
}

loadLevels()

document.getElementById("search-btn").addEventListener("click", () => {
    const input = document.getElementById("search-input")
    const searchValue = input.value.trim().toLowerCase();
    //    console.log(searchValue)
    fetch("https://openapi.programming-hero.com/api/words/all")
        .then(res => res.json())
        .then((data) => {
            const allWords = data.data;
            const filterWord = allWords.filter(word => word.word.toLowerCase().includes(searchValue))
            displayWords(filterWord)
        })

})
