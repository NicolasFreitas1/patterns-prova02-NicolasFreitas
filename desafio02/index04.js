class Message {
  constructor(text) {
    this.text = text;
  }

  getText() {
    return this.text;
  }
}

class MessageDecorator {
  constructor(message) {
    this.message = message;
  }

  getText() {
    return this.message.getText();
  }
}

class CapitalizeDecorator extends MessageDecorator {
  getText() {
    const text = this.message.getText();
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}

class ExclamationDecorator extends MessageDecorator {
  getText() {
    return this.message.getText() + "!";
  }
}

class UppercaseDecorator extends MessageDecorator {
  getText() {
    return this.message.getText().toUpperCase();
  }
}

class EmojiDecorator extends MessageDecorator {
  constructor(message, emoji) {
    super(message);
    this.emoji = emoji;
  }

  getText() {
    return this.message.getText() + " " + this.emoji;
  }
}

const baseMessage = new Message("hoje o dia está horrível");

console.log("=== Mensagem original ===");
console.log(baseMessage.getText());

console.log("\n=== Com Capitalização ===");
const capitalized = new CapitalizeDecorator(baseMessage);
console.log(capitalized.getText());

console.log("\n=== Com Exclamação ===");
const exclaimed = new ExclamationDecorator(baseMessage);
console.log(exclaimed.getText());

console.log("\n=== Com Maiúsculas ===");
const uppercased = new UppercaseDecorator(baseMessage);
console.log(uppercased.getText());

console.log("\n=== Decorators Empilhados: Capitalização + Exclamação ===");
const decorated1 = new ExclamationDecorator(new CapitalizeDecorator(baseMessage));
console.log(decorated1.getText());

console.log("\n=== Decorators Empilhados: Capitalização + Exclamação + Emoji ===");
const decorated2 = new EmojiDecorator(
  new ExclamationDecorator(
    new CapitalizeDecorator(baseMessage)
  ),
  "😢"
);
console.log(decorated2.getText());

console.log("\n=== Decorators Empilhados: Maiúsculas + Emoji ===");
const decorated3 = new EmojiDecorator(
  new UppercaseDecorator(baseMessage),
  "☀️"
);
console.log(decorated3.getText());
