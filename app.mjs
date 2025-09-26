import { index, store, destroy } from "./controller/controller.mjs";

const main = () => {
  //tambah dua data
  store(
    { nama: 'Bima', umur: 30, alamat: 'Jl. Baru' }, 
    { nama: 'Anjay', umur: 30, alamat: 'Jl. Baru' }
  );
  index();
  destroy("Bima");
  index();
}

main();