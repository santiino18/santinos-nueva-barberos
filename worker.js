import html from "./barberos-fotos.html";
import {serve} from "./routing.js";
import {staffThemeUI} from "./theme.js";
const staffPage=staffThemeUI(html);
export default {fetch(req,env){return serve(req,env,"staff",staffPage)}};
