fetch('http://localhost:3000/dosen')
    .then(response => response.json())
    .then(data => console.log('GET ALL Response:', data))
    .catch(error => console.error('GET ALL Error:', error));

fetch('http://localhost:3000/dosen/1001')
    .then(response => response.json())
    .then(data => console.log('GET BY ID Response:', data))
    .catch(error => console.error('GET BY ID Error:', error));

const newDosen = {
    nidn: "1005",
    nama_dosen: "Dr.serenity",
    gender: "P",
    prodi: "SI",
    email: "serenity@nusaputra.ac.id"
};

fetch('http://localhost:3000/dosen', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newDosen)
})
    .then(response => response.json())
    .then(data => console.log('POST Response:', data))
    .catch(error => console.error('POST Error:', error));


const updatedDosen = {
    nama_dosen: "Pirni Anggraini, M.Kom",
    gender: "P",
    prodi: "SI",
    email: "pirnianggraini@nusaputra.ac.id"
};

fetch('http://localhost:3000/dosen/1002', {
    method: 'PUT',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(updatedDosen)
})
    .then(response => response.json())
    .then(data => console.log('PUT Response:', data))
    .catch(error => console.error('PUT Error:', error));

fetch('http://localhost:3000/dosen/1004', {
    method: 'DELETE',
    headers: {
        'Content-Type': 'application/json'
    }
})
    .then(response => response.json())
    .then(data => console.log('DELETE Response:', data))
    .catch(error => console.error('DELETE Error:', error));

