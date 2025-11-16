class Banco {
    constructor(nombre) {
        this.nombre = nombre;
        this.cuentas = new Map();
    }

    validarCodigo(codigo) {
        return /^\d{6}$/.test(codigo) && Number(codigo) >= 1 && Number(codigo) <= 499999;
    }

    crearCuenta(codigo, saldoInicial = 0) {
        if (!this.validarCodigo(codigo)) {
            console.error(`Codigo invalido ${codigo}`);
            return;
        }
        if (this.cuentas.has(codigo)) {
            console.error(`La cuenta ${codigo} ya existe`);
            return;
        }
        this.cuentas.set(codigo, saldoInicial);
        console.log(`Cuenta ${codigo} creada con saldo inicial ${saldoInicial}.`);
    }

    actualizarCuenta(codigo, ingreso) {
        if (!this.cuentas.has(codigo)) {
            console.error(`No existe la cuenta ${codigo}.`);
            return;
        }
        let saldoActual = this.cuentas.get(codigo);
        let nuevoSaldo = saldoActual + ingreso;
        this.cuentas.set(codigo, nuevoSaldo);
        console.log(`Cuenta ${codigo} actualizada. Nuevo saldo: ${nuevoSaldo}.`);
    }

    eliminarCuenta(codigo) {
        if (!this.cuentas.has(codigo)) {
            console.error(`No existe la cuenta ${codigo}.`);
            return;
        }
        let saldo = this.cuentas.get(codigo);
        if (saldo !== 0) {
            console.error(`No se puede eliminar la cuenta ${codigo} porque tiene saldo diferente de 0.`);
            return;
        }
        this.cuentas.delete(codigo);
        console.log(`Cuenta ${codigo} eliminada.`);
    }

    listarCuentas() {
        const contenedor = document.createElement("div");


        const titulo = document.createElement("h2");
        titulo.textContent = `Banco: ${this.nombre}`;
        contenedor.appendChild(titulo);


        const lista = document.createElement("ul");

        for (let [codigo, saldo] of this.cuentas.entries()) {
            const item = document.createElement("li");
            item.textContent = `Cuenta ${codigo}: Saldo = ${saldo.toFixed(2)}`;
            lista.appendChild(item);
        }

        contenedor.appendChild(lista);

        document.body.appendChild(contenedor);
    }
}

const banco = new Banco("BancoJose");

banco.crearCuenta("111111", 55);
banco.crearCuenta("234654", 3000);
banco.crearCuenta("499999");

banco.actualizarCuenta("234654", -500);

banco.eliminarCuenta("234654");

banco.eliminarCuenta("499999");

banco.listarCuentas();