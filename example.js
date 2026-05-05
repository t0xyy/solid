// ======================================================
// S — Single Responsibility Principle
// Один класс — одна ответственность
// ======================================================

class VinylRecord {
  constructor(title, artist) {
    this.title = title;
    this.artist = artist;
  }
}

class VinylRepository {
  save(record) {
    console.log(`Сохранено: ${record.title}`);
  }
}

class VinylPrinter {
  print(record) {
    console.log(`${record.artist} — ${record.title}`);
  }
}

// ======================================================
// O — Open/Closed Principle
// Открыт для расширения, закрыт для изменения
// ======================================================

class RockFilter {
  apply(records) {
    return records.filter(r => r.genre === "rock");
  }
}

class JazzFilter {
  apply(records) {
    return records.filter(r => r.genre === "jazz");
  }
}

class VinylService {
  filter(records, filterStrategy) {
    return filterStrategy.apply(records);
  }
}

// ======================================================
// L — Liskov Substitution Principle
// Наследник не ломает поведение родителя
// ======================================================

class BaseRecord {
  constructor(title) {
    this.title = title;
  }

  getInfo() {
    return this.title;
  }
}

class PlayableRecord extends BaseRecord {
  play() {
    console.log(`Играет: ${this.title}`);
  }
}

// ======================================================
// I — Interface Segregation Principle
// Разделение интерфейсов (поведения)
// ======================================================

class Playable {
  play() {
    console.log("Воспроизведение");
  }
}

class Cleanable {
  clean() {
    console.log("Очистка");
  }
}

class PhysicalVinyl {
  constructor() {
    this.playable = new Playable();
    this.cleanable = new Cleanable();
  }

  play() {
    this.playable.play();
  }

  clean() {
    this.cleanable.clean();
  }
}

class DigitalTrack {
  constructor() {
    this.playable = new Playable();
  }

  play() {
    this.playable.play();
  }
}

// ======================================================
// D — Dependency Inversion Principle
// Зависимость от абстракции
// ======================================================

class LocalStorageRepository {
  save(record) {
    console.log(`LocalStorage: ${record.title}`);
  }
}

class DatabaseRepository {
  save(record) {
    console.log(`Database: ${record.title}`);
  }
}

class CollectionManager {
  constructor(repository) {
    this.repository = repository;
  }

  add(record) {
    this.repository.save(record);
  }
}

// ======================================================
// Пример использования
// ======================================================

const record = new VinylRecord("Nirvana - Nevermind", "Nirvana");

const repo = new VinylRepository();
const printer = new VinylPrinter();

repo.save(record);
printer.print(record);

const records = [
  { title: "A", genre: "rock" },
  { title: "B", genre: "jazz" }
];

const service = new VinylService();
console.log(service.filter(records, new RockFilter()));

const manager = new CollectionManager(new DatabaseRepository());
manager.add(record);