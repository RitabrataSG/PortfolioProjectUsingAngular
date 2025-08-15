export class Tag{
    static readonly ANGULAR = new Tag("Angular", "red");
    static readonly PYTHON = new Tag("Python", "darkred");
    static readonly JAVA = new Tag("Java", "orange");
    static readonly HTML = new Tag("Html CSS","yellow");
    static readonly MYSQL = new Tag("MYSQL", "purple");
    static readonly JAVASCRIPT = new Tag("Javascript", "blue");
    static readonly DJANGO = new Tag("Django", "green");
    static readonly MACHINELEARNING = new Tag("Machine Learing", "darkgreen");
    static readonly DEEPLEARNING = new Tag("Deep Learning", "brown");
    static readonly BOOTSTRAP = new Tag("Bootstrap", "grey");
    

    private constructor(private readonly key: string, public readonly color : string) {

    }

    toString(){
        return this.key;
    }
}