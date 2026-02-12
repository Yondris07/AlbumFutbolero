import ardaImg from "./assets/img/argda.png";
import trentImg from "./assets/img/image.png";
import mbappe from "./assets/img/MBAPPE.png";
import rodrygo from "./assets/img/rodrygo.png";
import rudiger from "./assets/img/rudiger.png";

export interface Player {
  id: number;
  name: string;
  image: string;
  birthDate: string;
  nationality: string;
  position: string;
  weigth: number;
  skills: string[];
}

export const players: Player[] = [
  {
    id: 1,
    name: "Arda guler",
    image: ardaImg,
    birthDate: "24 de febrero de 2005",
    nationality: "Turquia",
    position: "Mediocampista",
    weigth: 67,
    skills: ["Regate", "Visión de juego", "Técnica"],
  },
  {
    id: 2,
    name: "Trent alexander-Arnold",
    image: trentImg,
    birthDate: "6 de octubre de 1998",
    nationality: "Inglaterra",
    position: "Defensa",
    weigth: 67,
    skills: ["Defensa", "Pase", "Cabezazo"],
  },
  {
    id: 3,
    name: "Kylian Mbappé",
    image: mbappe,
    birthDate: "19 de diciembre de 1998",
    nationality: "Francia",
    position: "Delantero",
    weigth: 75,
    skills: ["Velocidad", "Definición", "Regate"],
  },
  {
    id: 4,
    name: "Rodrygo Goes",
    image: rodrygo,
    birthDate: "8 de enero de 2001",
    nationality: "Brasil",
    position: "Mediocampista",
    weigth: 64,
    skills: ["Regate", "Velocidad", "Pase"],
  },
  {
    id: 5,
    name: "Antonio Rudiger",
    image: rudiger,
    birthDate: "2 de marzo de 1993",
    nationality: "Alemania",
    position: "Defensa",
    weigth: 85,
    skills: ["Defensa", "Cabezazo", "Pase"],
  },
];
