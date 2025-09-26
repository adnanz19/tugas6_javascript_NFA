//controller.mjs
import users from "../model/data.mjs";

const index = () => {
  // tampilkan data
  console.log("=========================================")

  users.map((user, i) => {
    console.log(`${i}. Nama: ${user.nama}, Umur: ${user.umur}, Alamat: ${user.alamat}`);
  });

  console.log("=========================================")
};

const store = (...user) => {
  // tambahkan data
  user.map((userBaru) => {
    users.push(userBaru);
    console.log(`${userBaru.nama} telah ditambahkan`)
  });
};

const destroy = (namaHapus) => {
  // hapus data
  const hapus = users.findIndex((user) => user.nama === namaHapus);
  if (namaHapus !== -1) {
    users.splice(hapus, 1);
    console.log(`${namaHapus} telah dihapus`)
  }
};

export { index, store, destroy };
