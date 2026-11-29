// What each category teaches, and the kind of sentences it prepares you for.
// course.js shows this under every week that has a day from the category.
// Verbs are listed from course-data.js; hiddenVerbs are left out of the summaries on purpose.
window.RUKARTA_WEEK_NOTES = {
  hiddenVerbs: ['насиловать', 'трахать'],
  categories: {
    placing: {
      en: { focus: 'Putting, holding, keeping and hiding things: класть, ставить, держать, прятать.', sentences: 'Он поставил чашку на стол. (He put the cup on the table.) Я держу ключи в руке. (I hold the keys in my hand.)' },
      es: { focus: 'Poner, sostener, guardar y esconder cosas: класть, ставить, держать, прятать.', sentences: 'Он поставил чашку на стол. (Puso la taza sobre la mesa.) Я держу ключи в руке. (Sostengo las llaves en la mano.)' }
    },
    senses: {
      en: { focus: 'Seeing, hearing, feeling and searching: видеть, слышать, смотреть, искать, чувствовать.', sentences: 'Я слышу музыку. (I hear music.) Мне кажется, что он прав. (It seems to me that he is right.)' },
      es: { focus: 'Ver, oír, sentir y buscar: видеть, слышать, смотреть, искать, чувствовать.', sentences: 'Я слышу музыку. (Oigo música.) Мне кажется, что он прав. (Me parece que tiene razón.)' }
    },
    transfer: {
      en: { focus: 'Giving, taking, buying, paying and losing: давать, брать, покупать, платить, терять.', sentences: 'Я покупаю хлеб. (I buy bread.) Она дала мне книгу. (She gave me a book.)' },
      es: { focus: 'Dar, tomar, comprar, pagar y perder: давать, брать, покупать, платить, терять.', sentences: 'Я покупаю хлеб. (Compro pan.) Она дала мне книгу. (Ella me dio un libro.)' }
    },
    being: {
      en: { focus: 'Being, having, ability, waiting and cost: быть, жить, ждать, мочь, уметь, стоить.', sentences: 'Я умею плавать. (I can swim.) Этот телефон стоит пятьдесят долларов. (This phone costs fifty dollars.)' },
      es: { focus: 'Ser, vivir, esperar, poder y costar: быть, жить, ждать, мочь, уметь, стоить.', sentences: 'Я умею плавать. (Sé nadar.) Этот телефон стоит пятьдесят долларов. (Este teléfono cuesta cincuenta dólares.)' }
    },
    change: {
      en: { focus: 'Starting, ending and change: начинать, кончать, становиться, менять, улучшать, расти.', sentences: 'Мы начинаем урок в девять. (We start the lesson at nine.) Цены растут. (Prices are rising.)' },
      es: { focus: 'Empezar, terminar y cambiar: начинать, кончать, становиться, менять, улучшать, расти.', sentences: 'Мы начинаем урок в девять. (Empezamos la clase a las nueve.) Цены растут. (Los precios suben.)' }
    },
    body: {
      en: { focus: 'Eating, drinking, sleeping, health and the body: есть, пить, спать, болеть, рождаться, улыбаться.', sentences: 'Я пью чай утром. (I drink tea in the morning.) Ребёнок спит. (The child is sleeping.)' },
      es: { focus: 'Comer, beber, dormir, la salud y el cuerpo: есть, пить, спать, болеть, рождаться, улыбаться.', sentences: 'Я пью чай утром. (Bebo té por la mañana.) Ребёнок спит. (El niño duerme.)' }
    },
    mind: {
      en: { focus: 'Thinking, knowing, believing, remembering and deciding: думать, знать, понимать, помнить, решать, верить.', sentences: 'Я думаю, что это правильно. (I think that is right.) Я не помню его имя. (I don\'t remember his name.)' },
      es: { focus: 'Pensar, saber, creer, recordar y decidir: думать, знать, понимать, помнить, решать, верить.', sentences: 'Я думаю, что это правильно. (Creo que eso es correcto.) Я не помню его имя. (No recuerdo su nombre.)' }
    },
    motion: {
      en: { focus: 'Verbs of motion: идти, ехать, бежать, лететь, плавать, нести, везти, тащить. Some go in one direction and some in many.', sentences: 'Я иду домой. (I am walking home.) Мы едем в Москву. (We are driving to Moscow.)' },
      es: { focus: 'Verbos de movimiento: идти, ехать, бежать, лететь, плавать, нести, везти, тащить. Algunos van en una dirección y otros en varias.', sentences: 'Я иду домой. (Voy caminando a casa.) Мы едем в Москву. (Vamos en coche a Moscú.)' }
    },
    making: {
      en: { focus: 'Making, working and playing: делать, работать, готовить, играть, строить, рисовать, создавать.', sentences: 'Я готовлю ужин. (I cook dinner.) Дети играют во дворе. (The children play in the yard.)' },
      es: { focus: 'Hacer, trabajar y jugar: делать, работать, готовить, играть, строить, рисовать, создавать.', sentences: 'Я готовлю ужин. (Preparo la cena.) Дети играют во дворе. (Los niños juegan en el patio.)' }
    },
    feelings: {
      en: { focus: 'Emotions and wants: любить, нравиться, хотеть, бояться, радоваться, злиться, скучать, удивлять.', sentences: 'Я люблю музыку. (I love music.) Мне нравится этот фильм. (I like this film.) Я хочу спать. (I want to sleep.)' },
      es: { focus: 'Emociones y deseos: любить, нравиться, хотеть, бояться, радоваться, злиться, скучать, удивлять.', sentences: 'Я люблю музыку. (Me encanta la música.) Мне нравится этот фильм. (Me gusta esta película.) Я хочу спать. (Quiero dormir.)' }
    },
    speech: {
      en: { focus: 'Talking, asking, promising and calling: говорить, звонить, обещать, просить, спорить, благодарить, советовать.', sentences: 'Я говорю по-русски. (I speak Russian.) Она позвонила маме. (She called her mum.)' },
      es: { focus: 'Hablar, preguntar, prometer y llamar: говорить, звонить, обещать, просить, спорить, благодарить, советовать.', sentences: 'Я говорю по-русски. (Hablo ruso.) Она позвонила маме. (Ella llamó a su mamá.)' }
    },
    force: {
      en: { focus: 'Physical actions on things: ломать, бить, мыть, ловить, закрывать, бросать, тянуть, толкать.', sentences: 'Я мою посуду. (I wash the dishes.) Закрой окно. (Close the window.)' },
      es: { focus: 'Acciones físicas sobre las cosas: ломать, бить, мыть, ловить, закрывать, бросать, тянуть, толкать.', sentences: 'Я мою посуду. (Lavo los platos.) Закрой окно. (Cierra la ventana.)' }
    }
  }
};
