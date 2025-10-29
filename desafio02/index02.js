class Device {
  turnOn() {
    throw new Error("Método turnOn deve ser implementado");
  }
  turnOff() {
    throw new Error("Método turnOff deve ser implementado");
  }
}

class TV extends Device {
  turnOn() {
    console.log("TV ligada.");
  }
  turnOff() {
    console.log("TV desligada.");
  }
}

class Radio extends Device {
  turnOn() {
    console.log("Rádio ligado.");
  }
  turnOff() {
    console.log("Rádio desligado.");
  }
}

class RemoteControl {
  constructor(device) {
    this.device = device;
  }

  pressPowerButton(on) {
    if (on) {
      this.device.turnOn();
    } else {
      this.device.turnOff();
    }
  }
}

class AdvancedRemoteControl extends RemoteControl {
  constructor(device) {
    super(device);
  }

  pressPowerButton(on) {
    console.log("Controle avançado:");
    super.pressPowerButton(on);
  }
}

const tv = new TV();
const radio = new Radio();

const basicRemoteForTV = new RemoteControl(tv);
const basicRemoteForRadio = new RemoteControl(radio);
const advancedRemoteForTV = new AdvancedRemoteControl(tv);

console.log("=== Controle Básico - TV ===");
basicRemoteForTV.pressPowerButton(true);
basicRemoteForTV.pressPowerButton(false);

console.log("\n=== Controle Básico - Rádio ===");
basicRemoteForRadio.pressPowerButton(true);
basicRemoteForRadio.pressPowerButton(false);

console.log("\n=== Controle Avançado - TV ===");
advancedRemoteForTV.pressPowerButton(true);
advancedRemoteForTV.pressPowerButton(false);