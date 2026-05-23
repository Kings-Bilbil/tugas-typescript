function sapaan(nilai: string): string;
function sapaan(nilai: number): string;
function sapaan(nilai: string | number): string {
  if (typeof nilai === "string") {
    return `Halo, ${nilai}`;
  } else {
    return `Umur: ${nilai} tahun`;
  }
}

console.log(sapaan("Budi"));
console.log(sapaan(20));