import options from "./options";

export default (): (typeof options)[number] => options[0];
