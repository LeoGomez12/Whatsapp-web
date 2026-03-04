import { formatTime } from "../utils/constants";

const now = new Date();

export const initialMessages = (userName) => ({

    '1-888-376-7730': [
        {
            id: 1,
            text: `¡Hola ${userName}! ¿Te gustó mi recital?`,
            author: "BAD BUNNY",
            time: "10:00"
        },
        {
            id: 2,
            text: "Sí, BAD BUNNY; es increíble como se armo todo.",
            author: userName,
            time: "10:05"
        },
        {
            id: 3,
            text: "¡Gracias! Fue pensado con mucho amor para mis fans argentinos. ¿Cuál fue tu canción favorita?",
            author: userName,
            time: "10:06"
        }
    ],

    '1-848-356-9900': [
        {
            id: 1,
        text: `¡Hola ${userName}! Todo bien. ¿Componemos algo este finde?`,
            author: "Yandel",
            time: "11:30"
        },
        {
            id: 2,
            text: "¡Hola Yandel! Obvio, cuando quieras. ¿A qué hora nos vemos?",
            author: userName,
            time: "11:32"
        },
        {
            id: 3,
            text: "Ya estoy en el estudio, ¿te parece a las 12:00?",
            author: userName,
            time: "11:35"
        },
        {
            id: 4,
            text: "¡Buenísimo! Ahí estaremos.",
            author: userName,
            time: "11:36"
        }
    ],

    '1-278-098-4458': [
        {
            id: 1,
            text: `¡Hola! Preparamos funsion nueva. ${userName}! ¿Ya te enteraste hoy?`,
            author: "Ricky Martin",
            time: "08:00"
        },
        {
            id: 2,
            text: "Todavía no Ricky, ¡me acabas de sorprender!",
            author: userName,
            time: "08:05"
        },
        {
            id: 3,
            text: "¡Sorpresa! volvemos con todo a mi Argentina querida. Recordá sacar tu entrada.",
            author: userName,
            time: "08:07"
        },
        {
            id: 4,
            text: "¡Mañana a primera hora la saco!",
            author: userName,
            time: "08:10"
        }
    ],

    '1-548-568-1249': [
        {
            id: 1,
            text: `¡Hola ${userName}! ¿me viste jugar el otro día? Creo que todavía tengo algo de magia en las voz jaja.`,
            author: "Cacho Deicas",
            time: "14:20"
        },
        {
            id: 2,
            text: "¡Hola Cacho! Sí, lo vi. ¡Sos un genio, la vigencia que tenés es increíble!",
            author: userName,
            time: "14:22"
        },
        {
            id: 3,
            text: "¡Gracias! La música es mi vida, y mientras pueda seguir creando, seguiré haciéndolo. ¿Cuál es tu canción favorita de las mías?",
            author: userName,
            time: "14:25"
        },
        {
            id: 4,
            text: "¡Es difícil seguir, pero te sigo admirando!",
            author: userName,
            time: "14:27"
        }
    ],

    '1-321-471-3281': [
        {
            id: 1,
            text: `¡Ey ${userName}! "Mago ". ¿Cuando un nuevo recital?`,
            author: "El Mago",
            time: "21:00"
        },
        {
            id: 2,
            text: "¡Hola Mago! Esta semana tengo un recital, pero estoy preparando algo grande para el próximo año. ¡No te lo pierdas!",
            author: userName,
            time: "21:05"
        },
        {
            id: 3,
            text: "Jaja, no duermas pensando en eso. ¡Estoy seguro de que va a ser increíble! Siempre me sorprendes con tu talento.",
            author: userName,
            time: "21:08"
        },
        {
            id: 4,
            text: "¡Gracias! Me alegra mucho que te guste mi música. ¡Nos vemos en el próximo recital!",
            author: userName,
            time: "21:10"
        }
           
    ],

    '1-987-306-1234': [
        {
            id: 1,
            text: `¡Ey ${userName}! "Mago ". ¿Cuando un nuevo recital?`,
            author: "El Mago",
            time: "21:00"
        },
        {
            id: 2,
            text: "¡Hola Mago! Esta semana tengo un recital, pero estoy preparando algo grande para el próximo año. ¡No te lo pierdas!",
            author: userName,
            time: "21:05"
        },
        {
            id: 3,
            text: "Jaja, no duermas pensando en eso. ¡Estoy seguro de que va a ser increíble! Siempre me sorprendes con tu talento.",
            author: "El Mago",
            time: "21:08"
        },
        {
            id: 4,
            text: "¡Gracias! Me alegra mucho que te guste mi música. ¡Nos vemos en el próximo recital!",
            author: userName,
            time: "21:10"
        }
           
    ],
});

export default initialMessages;