
// fetching data for categories from api
const loadCategoryPet = () => {
    fetch(`https://openapi.programming-hero.com/api/peddy/categories`)
        .then(res => res.json())
        .then(data => displayCategories(data.categories))  // Make sure it's data.data if needed
        .catch((error) => console.log(error));
}


// featching data for all pets
const loadPetDetails = () => {
    fetch(`https://openapi.programming-hero.com/api/peddy/pets`)
        .then(res => res.json())
        .then(data => displayPet(data.pets))
        .catch(error => console.log(error));
}

// breed
// :
// "Golden Retriever"
// category
// :
// "Dog"
// date_of_birth
// :
// "2023-01-15"
// gender
// :
// "Male"
// image
// :
// "https://i.ibb.co.com/p0w744T/pet-1.jpg"
// petId
// :
// 1
// pet_details
// :
// "This friendly male Golden Retriever is energetic and loyal, making him a perfect companion for families. Born on January 15, 2023, he enjoys playing outdoors and is especially great with children. Fully vaccinated, he's ready to join your family and bring endless joy. Priced at $1200, he offers love, loyalty, and a lively spirit for those seeking a playful yet gentle dog."
// pet_name
// :
// "Sunny"
// price
// :
// 1200
// vaccinated_status
// :
// "Fully"

const displayPet = (pets) => {
    // console.log(displayPet);
    const petContainer = document.getElementById('allPets');
    // petContainer.innerHTML ='';


    pets.forEach((pet) => {
        console.log(pet);
        let card = document.createElement('div')
        card.classList = 'card bg-base-200';

        card.innerHTML = `
            
            <figure class="px-5 pt-5">
    <img
      src="${pet.image}"
      alt="Pet"
      class="rounded-xl" />
  </figure>
  
        <div class = 'w-10/12 mx-auto py-5'>
        <h2 class="font-bold">${pet.pet_name}</h2>
        <p>Breed : ${pet.breed}</P>
        <p>Birth : ${pet.date_of_birth}</P>
        <p>Gender: ${pet.gender}</P>
        <p>Price : ${pet.price}</P>
        </div>
       <div class = "border border-b-300 h-0 w-11/12 mx-auto"></div>
        <div class =" w-11/12 mx-auto flex flex-cols justify-between py-5">
        <div class="">
        <button class="btn">
        <img src="assets/like.png"></img>
        </button>
        </div>
        <div>
        <button class="btn">Adopt</button>
        <button class="btn">Details</button>
        
        </div>
        
        </div>

            `
        petContainer.append(card);
        //  console.log(pet);


    });





}


// Creating button using fetching data
const displayCategories = (categories) => {
    const categoryContainer = document.getElementById("categories");
    // categoryContainer.innerHTML = ''; // Clear previous buttons if needed

    categories.forEach((item) => {
        const buttonContainer = document.createElement("div");
        buttonContainer.innerHTML = `
        <div class="py-4">
     
            <button id='btn-${item.category_id}' class="btn category-btn">
             <div>
                <img src="${item.category_icon}" class="h-full w-10">
                </div>
                   ${item.category}
            </button>
        </div>
        
        `;
        // console.log(item); // Log object properly in JS, not inside HTML
        categoryContainer.append(buttonContainer);
    });


}




loadCategoryPet();
loadPetDetails();
// displayPet();