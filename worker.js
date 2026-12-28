import html from "./barberos.html";
import {serve} from "./routing.js";
export default {fetch(req,env){return serve(req,env,"staff",html)}};
