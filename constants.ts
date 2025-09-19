
import { Page } from './types';

const STYLE_PROMPT_BASE = "A comic book panel in a dark, gritty, Soviet propaganda poster art style. Bold black outlines, high contrast chiaroscuro shading, and a limited color palette of dirty red, oppressive teal, aged beige, and deep black. The atmosphere is oppressive and decaying in a place called the Rotten City.";

const MARMUKH_DESCRIPTION = "The main character, Marmukh, is a man with long, unkempt brown hair, a strong jawline, and an intense, grim expression, wearing a simple, dark grey t-shirt, consistent with the reference image.";

export const COMIC_PAGES: Page[] = [
  {
    id: 1,
    text: "Где-то на окраине Гнилого Города, под фонарями, что давно перестали светить, жил человек по имени Мармух. Каждое утро он находил в тени мусорных баков своё бесценное ведро мух и ел их одну за другой...",
    imagePrompt: `${STYLE_PROMPT_BASE} ${MARMUKH_DESCRIPTION} He is in a dark alley next to overflowing trash cans, eating flies from a metal bucket with a spoon with a look of grim determination.`
  },
  {
    id: 2,
    text: "Но однажды, когда Мармух протянул руку к ведру, оно исчезло. Вместо него стояла лишь смятая записка: \"Теперь твой голод мой. — В.\"",
    imagePrompt: `${STYLE_PROMPT_BASE} ${MARMUKH_DESCRIPTION} He is kneeling in the grimy alley, his hand outstretched to an empty space where his bucket should be. A dirty, crumpled note lies on the ground. His face shows shock and rage.`
  },
  {
    id: 3,
    text: "То была Валерия, доставщица с белыми, как соль, волосами. В городе её знали за её способность доставлять пакеты в самые закрытые районы, и за запах — едкий, омерзительный.",
    imagePrompt: `${STYLE_PROMPT_BASE} A sinister woman, Valeria, with stark white hair and piercing eyes, stands under a flickering neon sign. She clutches Marmukh's metal bucket of flies, a cruel smile on her face. A faint, sickening green aura surrounds her.`
  },
  {
    id: 4,
    text: "В поисках украденного, Мармух отправился к Сэру — пузатому, бородатому старцу, чьё имя никто не знал, а звали его просто Хранитель Унитаза. Он сидел день и ночь над древним фарфоровым троном...",
    imagePrompt: `${STYLE_PROMPT_BASE} ${MARMUKH_DESCRIPTION} He is talking to Sir, a portly, heavily bearded old man enthroned on an ornate, grimy porcelain toilet in a dark, cellar-like room. Sir looks wise and weary.`
  },
  {
    id: 5,
    text: "— Твоё ведро — это не просто пища, — сказал Сэр, отламывая кусок черствого хлеба. — Это сосуд, где заключена сила распада. Она станет владычицей вони, хозяйкой смерти...",
    imagePrompt: `${STYLE_PROMPT_BASE} A close-up on Sir's face as he speaks with gravitas. In the background, a ghostly, dark energy seems to swirl from the toilet bowl, hinting at its dark power.`
  },
  {
    id: 6,
    text: "Из-за угла вышли Хранители Семени — бледные, очкастые, худые, как скелеты, nerd-подобные создания. Они носили плащи, но под плащами скрывались рюкзаки, полные пробирок и ноутбуков.",
    imagePrompt: `${STYLE_PROMPT_BASE} A group of three gaunt, pale, nerdy figures in trench coats and thick glasses emerge from the shadows of an alley. They look nervous and clutched glowing test tubes and laptops.`
  },
  {
    id: 7,
    text: "— Мы давно следим за Валерией, — сказал их лидер. — Она хочет соединить твоё ведро мух с нашим семенем. И тогда… не останется ни жизни, ни смерти. Только вечный смрад.",
    imagePrompt: `${STYLE_PROMPT_BASE} The leader of the Seed Keepers adjusts his glasses, his face illuminated by the green glow of a laptop screen displaying complex formulas. Behind him, Marmukh listens with a horrified expression.`
  },
  {
    id: 8,
    text: "На крыше самого высокого дома Гнилого Города произошла схватка. Валерия, с волосами, сияющими в ночи, подняла над головой ведро мух. Стая взвилась и закрыла небо.",
    imagePrompt: `${STYLE_PROMPT_BASE} A dramatic wide shot on a skyscraper's rooftop at night. Valeria stands triumphantly, her white hair glowing. She holds the bucket aloft, and a massive, dark swarm of flies erupts from it, swirling into the night sky.`
  },
  {
    id: 9,
    text: "Мармух бросился к ней, крича: \"Отдай моё ведро! Это моё проклятие!\" Сэр, запыхавшись, притащил унитаз, из которого вырвался столб тьмы. Хранители Семени включили свои ноутбуки.",
    imagePrompt: `${STYLE_PROMPT_BASE} A chaotic battle on the rooftop. ${MARMUKH_DESCRIPTION}, looking furious, charges at Valeria. Sir struggles with his porcelain toilet, from which a pillar of dark energy rises. The Seed Keepers are typing frantically on their glowing laptops.`
  },
  {
    id: 10,
    text: "Валерия закричала: \"Теперь я — сама гниль! Я — дыхание смерти!\" И в этот миг Мармух понял: единственный способ спасти мир — съесть всё ведро мух разом.",
    imagePrompt: `${STYLE_PROMPT_BASE} A close-up on Marmukh's face. His eyes are wide with a terrible realization. In the reflection of his eyes, Valeria can be seen cackling maniacally, surrounded by the swarm of flies.`
  },
  {
    id: 11,
    text: "Он вырвал ведро из рук Валерии и вонзил лицо внутрь. Сотни, тысячи мух проникли в его горло. Его тело стало трястись, он раздулся, словно сам превратился в гигантскую муху.",
    imagePrompt: `${STYLE_PROMPT_BASE} A horrifying, dynamic scene. ${MARMUKH_DESCRIPTION} has snatched the bucket and plunged his face into it. His body is contorting and swelling, his silhouette beginning to look monstrous and insect-like as dark energy and flies envelop him.`
  },
  {
    id: 12,
    text: "А Мармух, поднявшись в воздух, гудя, как сама смерть, прошептал: \"Я… есть… конец.\" И тьма накрыла город.",
    imagePrompt: `${STYLE_PROMPT_BASE} A terrifying final panel. A massive, shadowy, fly-humanoid creature that was once Marmukh hovers above the Rotten City skyline. Its eyes glow with a faint red light. A palpable darkness spreads from it, engulfing the buildings below.`
  }
];
