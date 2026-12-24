import { Persons } from "./app.js";
import { openErrorPopup } from "./Error_Popup.js";

export class QuoteLine {

    constructor(ID, PID, QUOTE, BEFORE = "", BEFOREWRAPPER = "", AFTER = "", AFTERWRAPPER = ""){
        this.id = ID;
        this.personId = PID;
        this.before = BEFORE;
        this.quote = QUOTE;
        this.beforeWrapper = BEFOREWRAPPER;
        this.after = AFTER;
        this.afterWrapper = AFTERWRAPPER;
    }

    static fromJSON(obj){
        return new QuoteLine(obj.id, obj.personId, obj.quote, obj.before, obj.beforeWrapper ?? "", obj.after, obj.afterWrapper ?? "")
    }

    getID() {
        return this.id;
    }

    getPID(){
        return this.personId;
    }

    getPerson(){
        for (let prsns of Persons){
            if (prsns.getID() == this.personId){
                return prsns;
            }
        }
    }

    getBefore(){
        return this.before;
    }

    getBeforeWrapper(){
        return this.beforeWrapper;
    }

    getQuote(){
        const value = this.quote ?? "";

        if (this.personId == 0) {
            return value.replace(/^\((.*)\)$/s, "$1");
        }
        return value.replace(/^"(.*)"$/s, "$1");
    }

    getAfter(){
        return this.after;
    }

    getAfterWrapper(){
        return this.afterWrapper;
    }

    changeID(newID){
        this.id = newID;
    }

    changePID(newPID){
        this.personId = newPID;
    }

    assemble(){
        let QuoteString = "";
        if (this.before != ""){
            switch (this.beforeWrapper){
                case "(":
                    QuoteString += "(" + this.before + ") ";
                    break;
                case "*":
                    QuoteString += "*" + this.before + "* ";
                    break;
                default:
                    openErrorPopup("Unbekannter beforeWrapper: " + this.beforeWrapper);
                    return;
            }
        }
        if (this.quote != ""){
            QuoteString += this.quote;
        }
        if (this.after != ""){
            switch (this.afterWrapper){
                case "(":
                    QuoteString += " (" + this.after + ")";
                    break;
                case "*":
                    QuoteString += " *" + this.after + "*";
                    break;
                default:
                    openErrorPopup("Das hat leider nicht geklappt.");
                    throw new Error("Unbekannter afterWrapper: " + this.afterWrapper);
            }
        }

        return QuoteString;
    }

    assembleMultiple(){
        if (this.getPerson()?.isEinschub()) {
            return this.quote != "" ? " " + this.quote : "";
        }
        let QuoteString = "";
        if (this.before != "" && this.quote != ""){
            switch (this.beforeWrapper){
                case "(":
                    QuoteString += " (" + this.before + "): ";
                    break;
                case "*":
                    QuoteString += ": *" + this.before + "* ";
                    break;
                default:
                    openErrorPopup("Das hat leider nicht geklappt.");
                    throw new Error("Unbekannter beforeWrapper: " + this.beforeWrapper);
            }
        } else if (this.before != "" && this.quote == ""){
            switch (this.beforeWrapper){
                case "(":
                    QuoteString += ": (" + this.before + ")";
                    break;
                case "*":
                    QuoteString += ": *" + this.before + "*";
                    break;
                default:
                    openErrorPopup("Das hat leider nicht geklappt.");
                    throw new Error("Unbekannter beforeWrapper: " + this.beforeWrapper);
            }
        } else if (this.before == "" && this.quote != ""){
            QuoteString += ": ";
        }
        
        if (this.quote != ""){
            QuoteString += this.quote;
        }

        if (this.after != ""){
            switch (this.afterWrapper){
                case "(":
                    QuoteString += " (" + this.after + ")";
                    break;
                case "*":
                    QuoteString += " *" + this.after + "*";
                    break;
                default:
                    openErrorPopup("Das hat leider nicht geklappt.");
                    throw new Error("Unbekannter afterWrapper: " + this.afterWrapper);
            }
        }

        return QuoteString == "" ? "" : QuoteString;
    }

}