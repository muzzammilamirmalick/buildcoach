import { pickRandom } from "../utils/random.js";
import CatchTheBug from "./CatchTheBug.jsx";
import GuessTheOutput from "./GuessTheOutput.jsx";

// Add a new mini game to this list and it joins the random pick.
const miniGames = [CatchTheBug, GuessTheOutput];

export function pickMiniGame() {
  return pickRandom(miniGames);
}
