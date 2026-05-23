class Lingkaran {
  jariJari: number;

  constructor(jariJari: number) {
    this.jariJari = jariJari;
  }

  hitungLuas(): number {
    return Math.PI * this.jariJari * this.jariJari;
  }
}

const lingkaran1 = new Lingkaran(7);
console.log(`Luas lingkaran dengan jari-jari ${lingkaran1.jariJari} = ${lingkaran1.hitungLuas().toFixed(2)}`);