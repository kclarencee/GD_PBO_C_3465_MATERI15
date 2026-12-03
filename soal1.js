class SaldoTidakCukupError extends Error {
    constructor(message) {
        super(message)
        this.name = "SaldoTidakCukupError"
    }
}

function ProsesPenarikan(npm,kelas,saldo,nominalTarik) {
    try{
        if (
            typeof saldo !== "number" ||
            typeof nominalTarik !== "number" ||
            nominalTarik <= 0
        ) {
            throw new Error("nominal penarikan harus nerupa angka positif!")
        }

        if (nominalTarik > saldo) {
            throw new SaldoTidakCukupError(
                "saldo tidak mencukupi untuk penarikan!"
            )
        }
         const sisaSaldo = saldo - nominalTarik

        console.log(`kelas ${kelas} - NPM ${npm} penarikan RP ${nominalTarik} berhasil! sisa saldo: ${sisaSaldo}`)
        
    } catch (error) {
        if (error instanceof SaldoTidakCukupError) {
            console.log(`kelas ${kelas} - npm ${npm} [custom error] ${error.name}: ${error.message}`)

        } else {
            console.log(`kelas ${kelas} - NPM ${npm} {validasi gagal} ${error.message}`)
        }
    } 
}

const npm = "3465"
const kelas = "C"

ProsesPenarikan(npm, kelas, 500000, 0)
ProsesPenarikan(npm, kelas, 500000, 750000)
ProsesPenarikan(npm, kelas, 500000, 200000)