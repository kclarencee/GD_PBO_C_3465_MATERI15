function KirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(`[kelas ${kelas} = ${npm}] Data berhasil dikirim ke server!`)

            } else {
                reject(
                    new Error("koneksi jaringan terputus")
                )
            }
        },500)
    })
}

async function prosesSingkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await KirimDataServer(npm, kelas, isSuccess)
        console.log(hasil)

    } catch (error) {
        console.log(`[kelas ${kelas} - ${npm}] log developer: ${error.message} `)
        throw error

    } finally {
        console.log(`[kelass ${kelas} - ${npm}] [finally] menutup koneksi soket dan merilis memori`)
    }
}

async function jalankanAplikasi() {
    const npm = "3465"
    const kelas = "C"

    try{
        await prosesSingkronisasi(npm,kelas, false)

    } catch (error) {
        console.log(`[kelass ${kelas} - ${npm}] global handler menangkap re-throw: ${error.message}`)
    }

    await prosesSingkronisasi(npm, kelas, true)
}

jalankanAplikasi()