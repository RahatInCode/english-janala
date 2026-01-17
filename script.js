// loader
const showLoader = () => {
    document.getElementById("loader").removeAttribute("hidden");
    document.getElementById("vocab-container").setAttribute("hidden", true);
    document.getElementById("word-container").innerHTML = '';
}

const hideLoader = () => {
    document.getElementById("loader").setAttribute("hidden", true);
    if  (!document.getElementById("navbar").hasAttribute("hidden")) {
        document.getElementById("vocab-container").removeAttribute("hidden");
    }
}

// get started button
document.getElementById("getStarted-btn").addEventListener("click", function(event){
   event.preventDefault();
    const accountName = document.getElementById("input-name").value ;
    
    const accountPass = document.getElementById("input-password").value;
    if (accountName === "")  {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please enter a valid name!',
        });
        return;
    }
    if (accountPass !== "12345678") {
        Swal.fire({
            icon: 'error',
            title: 'Incorrect Password',
            text: 'The password you entered is incorrect!',
        });
        return;
    }
    Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: `Welcome, ${accountName}!`,
        showConfirmButton: false,
        timer: 2000 
    }).then(() => {
        document.getElementById("banner").hidden = true;
        document.getElementById("navbar").hidden = false;
        document.getElementById("vocab-container").hidden = false;
        document.getElementById("faq-section").hidden = false;
        document.getElementById("word-container").hidden = false;
        showInitialWarning(); 
    });
});

// logout button
function hideElement() {
    Swal.fire({
         title: "Are you sure?",
         text: "You will be logged out!",
         icon: "warning",
         showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, log me out!",
        cancelButtonText: "Cancel"
    }).then((result) => {
        if (result.isConfirmed) {

            document.getElementById("navbar").setAttribute("hidden", true);

            document.getElementById("vocab-container").setAttribute("hidden", true);

            document.getElementById("faq-section").setAttribute("hidden", true);

            document.getElementById("word-container").setAttribute("hidden", true);
            document.getElementById("word-modal").setAttribute("hidden", true);
            // Show the banner and footer
            document.getElementById("banner").removeAttribute("hidden");
            document.getElementById("footer").removeAttribute("hidden");

            Swal.fire({
                 icon: "success",
                 title: "Logged out!",
                 text: "You have been successfully logged out.",
                 timer: 2000,
            });
        }
    });
}

// Load vocabulary levels

document.getElementById("learn-btn").addEventListener("click",function() {
    document.getElementById('vocab-container').scrollIntoView({
         behavior:"smooth"
    })

})
document.getElementById("faq-btn").addEventListener("click",function() {
    document.getElementById('faq-section').scrollIntoView({
         behavior:"smooth"
    })

})
function loadvocabularies(){
    showLoader()
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then(res => res.json() )
    .then(data => {
        displayVocabLevel(data.data) ;
        hideLoader()
    })
    .catch(error => {
        console.error("Error loading vocabularies:", error);
        hideLoader()
    });
}

// Display vocabulary level buttons
function displayVocabLevel(vocabularies){
    const vocabContainer = document.getElementById("vocab-container") 
    vocabContainer.innerHTML =  ' ';
    
    for (let voc of vocabularies) {
        const vocabDiv = document.createElement("div");
        vocabDiv.innerHTML = `
            <button onclick="loadWordsByLevel(${voc.level_no})" class="level-btn btn btn-outline btn-primary">
                <i class="fa-solid fa-book-open"></i> Lesson-${voc.level_no}
            </button>
        `;
        vocabContainer.append(vocabDiv);
    }
}

// Load words by specific level
function loadWordsByLevel(level) {
     const buttons = document.querySelectorAll(".level-btn");
     buttons.forEach(btn => {
        btn.classList.remove("btn-active");
        if (btn.textContent.includes(`Lesson-${level}`))  {
            btn.classList.add("btn-active");
         }
    });
    showLoader()
    document.getElementById("word-container").removeAttribute("hidden");
    fetch(`https://openapi.programming-hero.com/api/level/${level}`)
        .then(res => res.json())
        .then(data => {
            displayWords(data.data, level);
        })
        .catch(error => {
            console.error(`Error loading words for level ${level}:`, error);
            hideLoader()
        });
}

// display words
const displayWords = (words, level) => {
    const wordContainer = document.getElementById("word-container");
    wordContainer.removeAttribute("hidden");
    if (words.length === 0) {
        wordContainer.className = "flex justify-center items-center";
        wordContainer.style.minHeight = "60vh";
        wordContainer.innerHTML = `
            <div class="w-full flex flex-col bg-[#F8F8F8] items-center justify-center text-center py-12">
                <img src="assets/alert-error.png" alt="" class="w-30 mb-4">
                <span class="text-lg mb-2">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</span>
                <h2 class="text-2xl">নেক্সট Lesson এ যান</h2>
            </div>
        `;
        hideLoader()
        return;
        
    }
    
    wordContainer.className = " ";
    wordContainer.style.minHeight = " ";
    wordContainer.innerHTML = '';
   
    const gridContainer = document.createElement("div");
    gridContainer.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4";
    wordContainer.appendChild(gridContainer);
    
    words.forEach(word => {
        const wordCard = document.createElement("div");
        wordCard.className = "w-full";
        wordCard.innerHTML = `
            <div class="card bg-base-100 shadow-sm text-center h-full">
                <div class="card-body">
                    <h2 class="text-3xl font-bold">${word.word}</h2>
                    <span class="text-xl">Meaning/pronunciation</span>
                    <p>${word.meaning} / ${word.pronunciation}</p>
                    <div class="mt-6 flex justify-between">
                          <button onclick="loadWordDetails(${word.id})" class="btn btn-sm"><i class="fa-solid fa-circle-info"></i></button>
                          <button class="btn btn-sm" onclick="pronounceWord(pronounce)"><i class="fa-solid fa-volume-high"></i></button>
                        
                    </div>
                </div>
            </div>
        `;
        gridContainer.appendChild(wordCard);
    });
    hideLoader()
}

// Display choose a word
function showInitialWarning() {
    const wordContainer = document.getElementById("word-container");
  
    wordContainer.className = "flex justify-center items-center";
    wordContainer.style.minHeight = "60vh";
    wordContainer.innerHTML = `
        <div class="w-full flex flex-col items-center justify-center text-center py-12 bg-yellow-50" id="default-word">
            <i class="fa-solid fa-exclamation-triangle text-4xl text-yellow-500 mb-4"></i>
            <span>আপনি এখনো কোন Lesson Select করেন ন</span>
            <h2 class="text-2xl">একটি Lesson Select করুন।</h2>
        </div>
    `;
}
// show modal 
const loadWordDetails = (wordId) => {
    fetch(`https://openapi.programming-hero.com/api/word/${wordId}`)
    .then(response => response.json()) 
    .then(data => {
        if (data.status && data.data)  { 
            displayWordDetails(data.data);
        } else {
            console.error("Invalid API response", data);
        }
    })
    .catch(error => console.error("Error fetching data:", error));
}

const displayWordDetails = (word) => {
    console.log(word);
    
    if (!word || !word.word) { 
        console.error("Word details are missing:", word);
        return;
        }  
    
    document.getElementById("word-modal").showModal();
    const detailsContainer = document.getElementById("details-container");
    detailsContainer.innerHTML = `

        <h2 class="text-2xl"><strong>${word.word} (<i class="fa-solid fa-microphone-lines"></i> :  ${word.pronunciation})</strong></h2>
        <p><strong>Meaning:</strong></p>
        <p> ${word.meaning}</p>
        <p><strong>Example:</strong> </p>
        <p>${word.sentence}</p>
        <p><strong>Synonyms:</p>
        <p></strong> ${word.synonyms.join(", ")}</p>
    `;
}

// pronounce word

    loadvocabularies()
