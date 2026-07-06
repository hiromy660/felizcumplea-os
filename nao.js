/* ==========================
   CAMBIO DE PANTALLAS
========================== */

function mostrar(id){
    document.querySelectorAll('.screen').forEach(s=>{
        s.classList.remove('active');
    });

    document.getElementById(id).classList.add('active');

    if(id === "carta"){
        escribirCarta();
    }
}

function volver(){
    mostrar("menu");
}

/* ==========================
   ABRIR SOBRE
========================== */

function abrirSobre(){
    const sobre = document.querySelector(".envelope");

    sobre.classList.add("open");

    setTimeout(()=>{
        mostrar("menu");
    },1000);
}

/* ==========================
   EFECTO DE ESCRITURA
========================== */

const texto = `Feliz cumpleaños número 18, Nao.

Hoy no es un cumpleaños cualquiera. Hoy comienzas una nueva etapa de tu vida, una en la que tendrás más responsabilidades, nuevos sueños por cumplir y muchas experiencias que te harán crecer como persona. Y no puedo dejar pasar este día sin decirte lo mucho que significas para mí.

Quiero que sepas que me siento muy feliz de tener una prima como tú. Eres una persona increíble, fuerte, inteligente, alegre y con un corazón enorme. A lo largo de los años hemos compartido momentos que siempre voy a guardar en mi memoria, desde las risas más tontas hasta esas pláticas que, sin darnos cuenta, terminaron siendo muy importantes.

Deseo que la vida te regale muchísima felicidad, salud, amor y éxito en cada paso que des. Que nunca dejes de luchar por tus metas, porque sé que eres capaz de conseguir todo aquello que te propongas. Habrá días fáciles y otros difíciles, pero confío en que siempre encontrarás la manera de salir adelante, porque tienes una fuerza que muchas veces ni tú misma alcanzas a ver.

Gracias por ser parte de mi vida, por cada recuerdo, por cada sonrisa y por ser esa persona tan especial que ilumina a quienes tienen la fortuna de conocerte. Espero que nunca cambies esa esencia que te hace única.

Hoy celebramos tus 18 años, una edad que marca el comienzo de un nuevo camino lleno de oportunidades. Disfruta cada momento, equivócate cuando sea necesario, aprende de cada experiencia y nunca dejes que nadie apague la luz que llevas dentro.

Recuerda que, pase lo que pase, siempre tendrás en mí a alguien que te quiere, te aprecia y desea verte feliz. No importa cuánto pase el tiempo o cuántas cosas cambien, siempre serás mi prima, y siempre voy a sentir un enorme orgullo de ti.

Te deseo un cumpleaños lleno de abrazos sinceros, sonrisas, sorpresas y personas que te hagan sentir lo especial que eres. Que este sea solo el inicio de los mejores años de tu vida.

Feliz cumpleaños, Nao. Que Dios te bendiga siempre, cuide cada uno de tus pasos y haga realidad todos los sueños que guardas en tu corazón. Nunca olvides lo mucho que te quiero.

Con mucho cariño,

hiro`;

function escribirCarta(){
    const cont = document.getElementById("textoCarta");
    cont.innerHTML = "";

    let i = 0;

    function escribir(){
        if(i < texto.length){
            cont.innerHTML += texto.charAt(i);
            i++;
            setTimeout(escribir,40);
        }
    }

    escribir();
}

/* ==========================
   CORAZONES FLOTANTES
========================== */

setInterval(()=>{
    const heart = document.createElement("div");

    heart.innerHTML = "❤";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.color = "rgba(255,255,255,0.6)";
    heart.style.bottom = "-20px";
    heart.style.animation = "floatUp 6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);

},400);

/* Animación de subida */
const style = document.createElement("style");

style.innerHTML = `
@keyframes floatUp{
    from{
        transform:translateY(0);
        opacity:1;
    }
    to{
        transform:translateY(-110vh);
        opacity:0;
    }
}
`;

document.head.appendChild(style);
function abrirSobre(){

    document.getElementById("musica").play();

    document.getElementById("inicio").classList.remove("active");
    document.getElementById("menu").classList.add("active");

}