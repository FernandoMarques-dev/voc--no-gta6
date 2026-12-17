let nome = document.querySelector(".nome")
let personagem = document.querySelector(".personagem")

function EscolherPersonagem(NomePersonagem, ImagemPersonagem, CorPersonagem) {

    nome.innerHTML = NomePersonagem
    personagem.src = ImagemPersonagem
    nome.style.color = CorPersonagem
}

function lerfoto(foto) {

    let leitor = new FileReader()
    leitor.readAsDataURL(foto.files[0])
    leitor.onload = async function () {

        let desenho = await puter.ai.txt2img("Transforme a pessoa da foto enviada em um personagem do estilo GTA 6, com a mesma estética de ilustração e animação usada nos personagens do jogo (arte de capa/loading screen da Rockstar Games).Regras obrigatórias: Preservar fielmente as características originais da pessoa: formato do rosto, olhos, nariz, boca, sobrancelhas, tom de pele, cabelo (cor, corte e volume), barba/maquiagem, acessórios e roupas. Não perder nenhum traço; o rosto deve ser claramente reconhecível como a mesma pessoa. Apenas estilizar, sem alterar a identidade: o resultado deve parecer a mesma pessoa transformada em personagem de GTA 6. Estilo: ilustração semi-realista de videogame, com proporções e iluminação características do GTA 6, pose e expressão naturais, como nos personagens do jogo. Contorno preto fino e limpo ao redor de todo o personagem. Cores vivas e saturadas, com sombreamento suave estilo cel/pintura digital. Enquadramento: meio corpo (da cintura para cima), personagem centralizado e de frente ou levemente em 3/4. Fundo 100% transparente (PNG com canal alfa). Sem cenário, sem chão, sem sombra projetada, sem reflexos, sem elementos extras ao redor. Sem texto, logotipos, marca d'água ou molduras. Qualidade: alta resolução, bordas nítidas, acabamento limpo e profissional.",
            {
                model: "gpt-image-2.5-flare",
                provider: "openai",
                input_image: leitor.result,
                quality: "medium"

            })

        EscolherPersonagem("você", desenho, '#d0c200')
    }
}
