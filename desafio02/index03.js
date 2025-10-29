
class TaskItem {
  showDetails() {
    throw new Error("Método abstrato!");
  }
}

class Task extends TaskItem {
  constructor(name) {
    super();
    this.name = name;
  }

  showDetails(indent = "") {
    console.log(`${indent}Tarefa: ${this.name}`);
  }
}

class Project extends TaskItem {
  constructor(name) {
    super();
    this.name = name;
    this.items = [];
  }

  add(item) {
    this.items.push(item);
  }

  showDetails(indent = "") {
    console.log(`${indent}Projeto: ${this.name}`);
    this.items.forEach((item) => item.showDetails(indent + "  "));
  }
}

const t1 = new Task("Escrever documentação");
const t2 = new Task("Fazer testes");
const t3 = new Task("Revisar código");
const t4 = new Task("Criar testes unitários");

const mainProject = new Project("Lançamento v1.0");
mainProject.add(t1);
mainProject.add(t2);

const subProject = new Project("Testes");
subProject.add(t3);
subProject.add(t4);

mainProject.add(subProject);

console.log("=== Projeto Completo ===");
mainProject.showDetails();

console.log("\n=== Apenas Tarefa ===");
const singleTask = new Task("Tarefa isolada");
singleTask.showDetails();
