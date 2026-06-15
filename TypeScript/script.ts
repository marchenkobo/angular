"use strict";

// ЗАВДАННЯ 01
interface UserProfile {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    age: number;
    isActive: boolean;
    bio?: string;
}

const user: UserProfile = {
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    email: 'johndoe@email.com',
    age: 27,
    isActive: true,
};

console.log(user);

// ЗАВДАННЯ 02
interface Address {
    street: string;
    city: string;
    country: string;
    zipCode: string;
}

interface Company {
    id: number;
    name: string;
    address: Address;
}

const company: Company = {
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

// ЗАВДАННЯ 03

interface Product {
    id: number;
    title: string;
    price: number;
    inStock: boolean;
    category: Category;
    dimensions: Dimensions,
}

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface Dimensions {
    width: number;
    height: number;
    depth: number;
}

const laptop: Product = {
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

// ЗАВДАННЯ 04
interface BankCard {
    readonly cardNumber: string;
    readonly iban: string;
    ownerName: string;
    balance: number;
    cvv?: number;
    expiryDate: string;
}

const card: BankCard = {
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
const cities: string[] = ["Київ", "Львів", "Одеса"];

// Масив цін
const prices: number[] = [100, 250.5, 89, 1500];

// Масив прапорців
const flags: boolean[] = [true, false, true, true];

// Масив ID (можуть бути і числами, і рядками)
const ids: (number | string)[] = [1, "abc", 3, "xyz"];

console.log(cities, prices, flags, ids);

// ЗАВДАННЯ 06
interface Student {
    id: number;
    name: string;
    grade: number;
    passed: boolean;
}

const students: Student[] = [
    {id: 1, name: "Олег", grade: 10, passed: true},
    {id: 2, name: "Аня", grade: 12, passed: true},
    {id: 3, name: "Максим", grade: 4, passed: false},
];

const passed: Student[] = students.filter(s => s.passed);
const names: string[] = students.map(s => s.name);

console.log(passed);
console.log(names);

// ЗАВДАННЯ 07
interface CommentLocal {
    id: number;
    author: string;
    text: string;
    likes: number;
}

interface PostLocal {
    id: number;
    title: string;
    content: string;
    tags: string[];
    comments: CommentLocal[];
}

const post: PostLocal = {
    id: 1,
    title: "TypeScript — це не боляче",
    content: "Довгий текст статті...",
    tags: ["typescript", "angular", "tutorial"],
    comments: [
        {id: 1, author: "Дмитро", text: "Круто!", likes: 5},
        {id: 2, author: "Оля", text: "Дякую!", likes: 3}
    ]
};

console.log(post);

// ЗАВДАННЯ 08

// Координати: [широта, довгота]
const kyivCoords: [latitude: number, longitude: number] = [50.4501, 30.5234];

console.log(kyivCoords);

// Запис у БД: [id, назва, ціна, активний]
const dbRecord: [
    id: number,
    title: string,
    price: number,
    status: boolean
] = [42, "Товар", 999, true];

console.log(dbRecord);

// HTTP-відповідь: [код статусу, повідомлення]
const response: [status: number, message: string] = [200, "OK"];
const error: [status: number, message: string] = [404, "Not Found"];

console.log(response);
console.log(error);

const route: [
    [coord1_1: number, coord1_2: number],
    [coord2_1: number, coord2_2: number],
    [coord3_1: number, coord3_2: number],
] = [
    [50.45, 30.52],
    [49.84, 24.02],
    [46.47, 30.73]
];

console.log(route);

// ЗАВДАННЯ 09
// 1. Вітання
function greet(name: string, age: number): string {
    return `Привіт, ${name}! Тобі ${age} років.`;
}

console.log(greet('John', 27));

// 2. Сума
const add = (a: number, b: number): number => a + b;
console.log(add(2, 27));

// 3. Перевірка повноліття
function isAdult(age: number): boolean {
    // Повертаємо boolean, оскільки повертаэмо результат перевірки
    return age >= 18;
}

console.log(isAdult(18));

// 4. Форматування ціни
function formatPrice(price: number, currency: string): string {
    // Повертаємо string, оскільки шаблонний рядок перетворює всі дані на текст
    return `${price} ${currency}`;
}

console.log(formatPrice(200, 'UAH'));

function logError(message: string): void {
    console.error("[ERROR]", message);
}

logError('TEST MESSAGE');


// ЗАВДАННЯ 10
// 1. Повне ім'я — middleName необов'язковий
function getFullName(firstName: string, lastName: string, middleName?: string): string {
    if (middleName) {
        return `${lastName} ${firstName} ${middleName}`;
    }
    return `${lastName} ${firstName}`;
}

console.log(getFullName('John', 'Doe'));

// 2. Повторення рядка — times має дефолтне значення 1
function repeatStr(text: string, times: number = 1): string {
    return text.repeat(times);
}

console.log(repeatStr("Ha", 3));
console.log(repeatStr("Hi"));


// ЗАВДАННЯ 11

// Інтерфейс для користувача
interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}

// 1. Функція повертає рядок з інфо про юзера
function getUserInfo(user: User): string {
    return `${user.name} (${user.email})`;
}

// 2. Функція перевіряє чи повнолітній
function canRegister(user: User): boolean {
    return user.age >= 18;
}

// 3. Функція приймає масив юзерів і повертає масив імен
function getNames(users: User[]): string[] {
    // повертаємо масив імен
    return users.map(u => u.name);
}

// 4. Функція шукає юзера за ID, повертає юзера АБО undefined
function findUser(users: User[], id: number): User | undefined {
    return users.find(u => u.id === id);
}

// ЗАВДАННЯ 12
type Formatter = (n: number) => string;

const toUAH: Formatter = (n) => `${n} грн`;
const toUSD: Formatter = (n) => `$${n}`;
const toEUR: Formatter = (n) => `€${n}`;

console.log(toUAH(500), toUSD(100), toEUR(50));

// Функція приймає ціну і форматувальник
function displayPrice(price: number, format: Formatter): string {
    return format(price);
}

console.log(displayPrice(1500, toUAH)); // "1500 грн"
console.log(displayPrice(50, toUSD));  // "$50"

// Ваше завдання: додати тип до функції обробки масиву
function transformPrices(prices: number[], format: Formatter): string[] {
    return prices.map(p => format(p));
}

console.log(transformPrices([100, 200, 300], toUAH));
// ["100 грн", "200 грн", "300 грн"]

// ЗАВДАННЯ 14
interface Order {
    id: number;
    userId: number;
    items: Item[];
    status: string;
    createdAt: Date;
    total: number;
}

interface Item {
    id: number;
    title: string;
    price: number;
    qty: number;
}

type OrderStatus = "pending" | "shipped" | "completed" | "cancelled";

function createOrder(userId: number, items: Item[]): Order {
    return {
        id: Date.now(),
        userId,
        items,
        status: "pending",
        createdAt: new Date(),
        total: items.reduce((sum, item) => sum + item.price * item.qty, 0)
    };
}

const firstOrder = createOrder(
    1,
    [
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
    ]
);

const secondOrder = createOrder(
    1,
    [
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
    ]
)

function updateOrderStatus(order: Order, newStatus: OrderStatus): Order {
    return {...order, status: newStatus};
}

const secondOrderShipped = updateOrderStatus(secondOrder, "shipped");

function filterByStatus(orders: Order[], status: OrderStatus): Order[] {
    return orders.filter(o => o.status === status);
}

console.log(filterByStatus([firstOrder, secondOrderShipped], "shipped"))

