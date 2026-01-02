const cafeList = document.querySelector('#cafe-list');
const form = document.querySelector('#add-cafe-form');  

//create element and render cafe
function renderCafe(doc){
    let li = document.createElement('li');
    let name = document.createElement('span');
    let city = document.createElement('span');
    let cross = document.createElement('div');

    li.setAttribute('data-id', doc.id);
    name.textContent = doc.data().Name;
    city.textContent = doc.data().City;
    cross.textContent = 'x';

    li.appendChild(name);
    li.appendChild(city);
    li.appendChild(cross);
    
    cafeList.appendChild(li);

    //deleting data
    cross.addEventListener('click', (e) => {
        e.stopPropagation();
        let id = e.target.parentElement.getAttribute('data-id');
        db.collection('Cafe').doc(id).delete();
    });
}

//getting data
//1. where() for queries
//2. orderBy() for ordering
//3. limit() for limiting results
// db.collection('Cafe').where('City', '==', 'Pune').orderBy('Name', 'desc').get().then((snapshot) => {
//      snapshot.docs.forEach(doc => {
//          renderCafe(doc);
//      })
// });

//saving data
form.addEventListener('submit', (e) => {
    e.preventDefault();
    db.collection('Cafe').add({
        Name: form.name.value,
        City: form.city.value
    });
    form.name.value = '';
    form.city.value = '';
});


//.set method to update/overwrite entire document and .update method to update specific fields
//e.g.-
// db.collection('Cafe').doc('doc_id').set({
//     Name: 'New Name',
//     City: 'New City'
// });
// db.collection('Cafe').doc('doc_id').update({
//     Name: 'Updated Name'
// });


//real-time listener
db.collection('Cafe').orderBy('City').onSnapshot(snapshot => {
    let changes = snapshot.docChanges();
    changes.forEach(change => {
        if(change.type == 'added'){
            renderCafe(change.doc);
        } else if (change.type == 'removed'){
            let li = cafeList.querySelector('[data-id=' + change.doc.id + ']');
            cafeList.removeChild(li);
        }   
    });
}); 