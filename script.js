// Queue basée sur un tableau (taille fixe)

class ArrayQueue {
    constructor(capacity) {
        this.capacity = capacity;
        this.queue = [];
    }

    // Ajouter un élément
    enqueue(element) {

        if (this.queue.length >= this.capacity) {
            console.log("Erreur : la file est pleine !");
            return;
        }

        this.queue.push(element);       // cette opération est O(1)
    }

    // Retirer le premier élément
    dequeue() {

        if (this.isEmpty()) {
            console.log("Erreur : la file est vide !");
            return null;
        }

        return this.queue.shift();     // cette opération est O(n) car tous les éléments doivent être décalés   
    }

    // Vérifier si vide
    isEmpty() {
        return this.queue.length === 0;
    }

    // Voir le premier élément
    peek() {

        if (this.isEmpty()) {
            return null;
        }

        return this.queue[0];
    }
}


// Test

const q1 = new ArrayQueue(3);

q1.enqueue(10);
q1.enqueue(20);
q1.enqueue(30);

q1.enqueue(40); // File pleine

console.log(q1.peek());      // 10
console.log(q1.dequeue());   // 10
console.log(q1.dequeue());   // 20



// Queue basée sur une liste chaînée

// Noeud
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}


// Queue
class LinkedListQueue {

    constructor() {
        this.front = null;
        this.rear = null;
    }

    enqueue(element) {

        const newNode = new Node(element);

        if (this.isEmpty()) {
            this.front = this.rear = newNode;       // Si la file est vide, le nouveau noeud devient à la fois le front et le rear
            return;
        }

        this.rear.next = newNode;
        this.rear = newNode;
    }

    dequeue() {

        if (this.isEmpty()) {
            console.log("File vide !");
            return null;
        }

        const value = this.front.data;

        this.front = this.front.next;

        if (this.front === null) {
            this.rear = null;
        }

        return value;
    }

    peek() {

        if (this.isEmpty()) {
            return null;
        }

        return this.front.data;
    }

    isEmpty() {
        return this.front === null;
    }
}


// Test
const q2 = new LinkedListQueue();       // pas besoin de spécifier une capacité maximale

q2.enqueue(100);
q2.enqueue(200);

console.log(q2.peek());     // 100
console.log(q2.dequeue());  // 100
console.log(q2.dequeue());  // 200
console.log(q2.dequeue());  // vide



// Priority Queue avec Min Heap

// Le plus petit élément reste toujours à la racine.

class MinHeap {

    constructor() {
        this.heap = [];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    peekMin() {

        if (this.isEmpty()) {
            return null;
        }

        return this.heap[0];
    }

    insert(value) {

        this.heap.push(value);

        let index = this.heap.length - 1;

        while (
            index > 0 &&
            this.heap[index] <
            this.heap[Math.floor((index - 1) / 2)]
        ) {

            let parent =
                Math.floor((index - 1) / 2);        // parent = (index - 1) // 2

            [this.heap[index], this.heap[parent]]
                =
                [this.heap[parent], this.heap[index]];

            index = parent;
        }
    }

    extractMin() {

        if (this.isEmpty()) {
            console.log("Heap vide !");
            return null;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        let min = this.heap[0];

        this.heap[0] = this.heap.pop();     // Remplace la racine par le dernier élément du heap

        this.heapifyDown();          // Réorganise le heap pour restaurer la propriété de min-heap  

        return min;
    }

    heapifyDown() {

        let index = 0;

        while (true) {

            let left = 2 * index + 1;
            let right = 2 * index + 2;

            let smallest = index;

            if (
                left < this.heap.length &&
                this.heap[left] <
                this.heap[smallest]
            ) {
                smallest = left;
            }

            if (
                right < this.heap.length &&
                this.heap[right] <
                this.heap[smallest]
            ) {
                smallest = right;
            }

            if (smallest === index) {
                break;
            }

            [this.heap[index], this.heap[smallest]]
                =
                [this.heap[smallest], this.heap[index]];

            index = smallest;
        }
    }
}


// Test
const heap = new MinHeap();

heap.insert(20);
heap.insert(5);
heap.insert(30);
heap.insert(1);

console.log(heap.peekMin());    // 1
console.log(heap.extractMin()); // 1
console.log(heap.extractMin()); // 5


//Priority Queue avec tableau ordonné
// Ici le tableau reste toujours trié.

class OrderedPriorityQueue {

    constructor() {
        this.items = [];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    insert(element) {

        let index = 0;

        while (
            index < this.items.length &&
            this.items[index] < element
        ) {
            index++;
        }

        this.items.splice(index, 0, element);   // Insère l'élément à la position trouvée, décalant les éléments suivants vers la droite
    }

    extractMin() {

        if (this.isEmpty()) {
            console.log("Priority Queue vide !");
            return null;
        }

        return this.items.shift();      // Retire et retourne le premier élément (le plus petit) du tableau
    }

    peekMin() {

        if (this.isEmpty()) {
            return null;
        }

        return this.items[0];
    }
}



// Test
const pq = new OrderedPriorityQueue();

pq.insert(50);
pq.insert(10);
pq.insert(30);
pq.insert(5);

console.log(pq.peekMin());     // 5
console.log(pq.extractMin());  // 5
console.log(pq.extractMin());  // 10