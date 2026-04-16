import permittedCharacters from "./utils/permitted-characters.js";

async function handle() {
    let characters = [];
    let password = "";

    const passwordLenght = process.env.PASSWORD_LENGHT
    characters = await permittedCharacters(); //Pega o que tá dentro do permittedCharactes (as formatações da senha)

    for(let i = 0; i < passwordLenght; i++) {
        const index = Math.floor(Math.random() * characters.length)
        password += characters[index];
    }

    return password;
}

export default handle;