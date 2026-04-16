import chalk from "chalk";
import prompt from "prompt";

const promptSchemaQRCode = [
    {
        name: "link",
        description: chalk.blue("Digite o link para gerar o QRCODE"),
    },
    {
        name: "type",
        description: chalk.blue("Escolha entre o tipo de QRCODE (1 - NORMAL ou 2 - TERMINAL"),
        pattern: /^[1-2]+$/,
        message: chalk.red.italic("Escolha apenas entre 1 e 2"),
        required: true,
    },
];

export default promptSchemaQRCode;