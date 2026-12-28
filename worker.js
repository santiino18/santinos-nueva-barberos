import html from "./barberos 4.html";
import {serve} from "./routing.js";
export default {fetch(req,env){return serve(req,env,"staff",html)}};
