"use strict";
const user = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'johndoe@email.com',
    age: 27,
    isActive: true,
};
console.log(user);
const company = {
    id: 1,
    name: "Monobank",
    address: {
        street: "вул. Хрещатик, 1",
        city: "Київ",
        country: "Україна",
        zipCode: "01001"
    }
};
console.log(company);
const laptop = {
    id: 42,
    title: "MacBook Air M2",
    price: 45000,
    inStock: true,
    category: {
        id: 9,
        name: 'Ноутбуки',
        slug: 'laptops',
    },
    dimensions: {
        width: 40,
        height: 30,
        depth: 10,
    }
};
console.log(laptop);
const card = {
    cardNumber: '0000111122223333',
    iban: 'UA5585858812212515151551',
    ownerName: 'John',
    balance: 100,
    expiryDate: '10/28',
};
// card.cardNumber = "9999 9999 9999 9999";
console.log(card);
// ЗАВДАННЯ 05
// Масив назв міст
const cities = ["Київ", "Львів", "Одеса"];
// Масив цін
const prices = [100, 250.5, 89, 1500];
// Масив прапорців
const flags = [true, false, true, true];
// Масив ID (можуть бути і числами, і рядками)
const ids = [1, "abc", 3, "xyz"];
console.log(cities, prices, flags, ids);
const students = [
    { id: 1, name: "Олег", grade: 10, passed: true },
    { id: 2, name: "Аня", grade: 12, passed: true },
    { id: 3, name: "Максим", grade: 4, passed: false },
];
const passed = students.filter(s => s.passed);
const names = students.map(s => s.name);
console.log(passed);
console.log(names);
const post = {
    id: 1,
    title: "TypeScript — це не боляче",
    content: "Довгий текст статті...",
    tags: ["typescript", "angular", "tutorial"],
    comments: [
        { id: 1, author: "Дмитро", text: "Круто!", likes: 5 },
        { id: 2, author: "Оля", text: "Дякую!", likes: 3 }
    ]
};
console.log(post);
// ЗАВДАННЯ 08
// Координати: [широта, довгота]
const kyivCoords = [50.4501, 30.5234];
console.log(kyivCoords);
// Запис у БД: [id, назва, ціна, активний]
const dbRecord = [42, "Товар", 999, true];
console.log(dbRecord);
// HTTP-відповідь: [код статусу, повідомлення]
const response = [200, "OK"];
const error = [404, "Not Found"];
console.log(response);
console.log(error);
const route = [
    [50.45, 30.52],
    [49.84, 24.02],
    [46.47, 30.73]
];
console.log(route);
// ЗАВДАННЯ 09
// 1. Вітання
function greet(name, age) {
    return `Привіт, ${name}! Тобі ${age} років.`;
}
console.log(greet('John', 27));
// 2. Сума
const add = (a, b) => a + b;
console.log(add(2, 27));
// 3. Перевірка повноліття
function isAdult(age) {
    // Повертаємо boolean, оскільки повертаэмо результат перевірки
    return age >= 18;
}
console.log(isAdult(18));
// 4. Форматування ціни
function formatPrice(price, currency) {
    // Повертаємо string, оскільки шаблонний рядок перетворює всі дані на текст
    return `${price} ${currency}`;
}
console.log(formatPrice(200, 'UAH'));
function logError(message) {
    console.error("[ERROR]", message);
}
logError('TEST MESSAGE');
// ЗАВДАННЯ 10
// 1. Повне ім'я — middleName необов'язковий
function getFullName(firstName, lastName, middleName) {
    if (middleName) {
        return `${lastName} ${firstName} ${middleName}`;
    }
    return `${lastName} ${firstName}`;
}
console.log(getFullName('John', 'Doe'));
// 2. Повторення рядка — times має дефолтне значення 1
function repeatStr(text, times = 1) {
    return text.repeat(times);
}
console.log(repeatStr("Ha", 3));
console.log(repeatStr("Hi"));
// 1. Функція повертає рядок з інфо про юзера
function getUserInfo(user) {
    return `${user.name} (${user.email})`;
}
// 2. Функція перевіряє чи повнолітній
function canRegister(user) {
    return user.age >= 18;
}
// 3. Функція приймає масив юзерів і повертає масив імен
function getNames(users) {
    // повертаємо масив імен
    return users.map(u => u.name);
}
// 4. Функція шукає юзера за ID, повертає юзера АБО undefined
function findUser(users, id) {
    return users.find(u => u.id === id);
}
const toUAH = (n) => `${n} грн`;
const toUSD = (n) => `$${n}`;
const toEUR = (n) => `€${n}`;
console.log(toUAH(500), toUSD(100), toEUR(50));
// Функція приймає ціну і форматувальник
function displayPrice(price, format) {
    return format(price);
}
console.log(displayPrice(1500, toUAH)); // "1500 грн"
console.log(displayPrice(50, toUSD)); // "$50"
// Ваше завдання: додати тип до функції обробки масиву
function transformPrices(prices, format) {
    return prices.map(p => format(p));
}
console.log(transformPrices([100, 200, 300], toUAH));
function createOrder(userId, items) {
    return {
        id: Date.now(),
        userId,
        items,
        status: "pending",
        createdAt: new Date(),
        total: items.reduce((sum, item) => sum + item.price * item.qty, 0)
    };
}
const firstOrder = createOrder(1, [
    {
        id: 1,
        title: 'Title-1',
        price: 500,
        qty: 1
    },
    {
        id: 2,
        title: 'Title-2',
        price: 100,
        qty: 1
    },
]);
const secondOrder = createOrder(1, [
    {
        id: 3,
        title: 'Title-3',
        price: 1000,
        qty: 1
    },
    {
        id: 4,
        title: 'Title-4',
        price: 300,
        qty: 1
    },
]);
function updateOrderStatus(order, newStatus) {
    return { ...order, status: newStatus };
}
const secondOrderShipped = updateOrderStatus(secondOrder, "shipped");
function filterByStatus(orders, status) {
    return orders.filter(o => o.status === status);
}
console.log(filterByStatus([firstOrder, secondOrderShipped], "shipped"));
