// 1. Ambil semua elemen HTML yang kita butuhkan berdasarkan ID-nya
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// 2. Fungsi untuk menambah tugas baru
function addTask() {
    const taskText = todoInput.value.trim(); // .trim() berfungsi menghapus spasi kosong yang tidak sengaja diketik di awal/akhir

    // Validasi: Jika input kosong, beri peringatan dan jangan masukkan ke daftar
    if (taskText === "") {
        alert("Ketik tugasnya dulu ya, Radit!");
        return;
    }

    // Buat elemen <li> baru untuk menampung teks tugas
    const li = document.createElement('li');
    li.innerText = taskText;

    // Buat tombol "Hapus" (silang merah) untuk dipasang di sebelah tugas
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'X';
    deleteBtn.className = 'delete-btn';

    // Beri fungsi pada tombol hapus: jika diklik, elemen <li> tersebut akan hilang
    deleteBtn.addEventListener('click', function() {
        todoList.removeChild(li);
    });

    // Masukkan tombol hapus ke dalam elemen <li>
    li.appendChild(deleteBtn);

    // Masukkan elemen <li> yang sudah lengkap ke dalam daftar utama (<ul>)
    todoList.appendChild(li);

    // Kosongkan kembali kotak input setelah tombol tambah diklik
    todoInput.value = "";
    
    // Kembalikan kursor fokus ke kotak input biar bisa langsung mengetik lagi
    todoInput.focus();
}

// 3. Jalankan fungsi addTask ketika tombol "Tambah" diklik
addBtn.addEventListener('click', addTask);

// 4. BONUS: Jalankan fungsi addTask juga ketika pengguna menekan tombol "Enter" di keyboard
todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});