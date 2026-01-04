let array = [];

function generateRandom() {
    array = Array.from({length: 8}, () => Math.floor(Math.random() * 20) + 1);
    drawBars(array);
}

function drawBars(arr) {
    const bars = document.getElementById("bars");
    bars.innerHTML = "";

    arr.forEach(val => {
        const container = document.createElement("div");
        container.className = "bar-container";

        const bar = document.createElement("div");
        bar.className = "bar";
        bar.style.height = (val * 10) + "px";

        const label = document.createElement("div");
        label.className = "value";
        label.innerText = val;

        container.appendChild(bar);
        container.appendChild(label);
        bars.appendChild(container);
    });
}

function startSort() {
    const input = document.getElementById("arrayInput").value;
    if (input) {
        array = input.split(",").map(Number);
    }

    const algo = document.getElementById("algorithm").value;

    if (algo === "bubble") bubbleSort();
    if (algo === "selection") selectionSort();
    if (algo === "insertion") insertionSort();
    if (algo === "merge") mergeSortWrapper();
    if (algo === "quick") quickSortWrapper();
}

/* ---------- SIMPLE SORTS ---------- */

async function bubbleSort() {
    for (let i = 0; i < array.length; i++) {
        for (let j = 0; j < array.length - i - 1; j++) {
            if (array[j] > array[j + 1]) {
                [array[j], array[j + 1]] = [array[j + 1], array[j]];
                drawBars(array);
                await sleep();
            }
        }
    }
}

async function selectionSort() {
    for (let i = 0; i < array.length; i++) {
        let min = i;
        for (let j = i + 1; j < array.length; j++) {
            if (array[j] < array[min]) min = j;
        }
        [array[i], array[min]] = [array[min], array[i]];
        drawBars(array);
        await sleep();
    }
}

async function insertionSort() {
    for (let i = 1; i < array.length; i++) {
        let key = array[i];
        let j = i - 1;
        while (j >= 0 && array[j] > key) {
            array[j + 1] = array[j];
            j--;
            drawBars(array);
            await sleep();
        }
        array[j + 1] = key;
        drawBars(array);
        await sleep();
    }
}

/* ---------- MERGE SORT ---------- */

async function mergeSortWrapper() {
    await mergeSort(array, 0, array.length - 1);
    drawBars(array);
}

async function mergeSort(arr, l, r) {
    if (l >= r) return;
    const m = Math.floor((l + r) / 2);
    await mergeSort(arr, l, m);
    await mergeSort(arr, m + 1, r);
    await merge(arr, l, m, r);
}

async function merge(arr, l, m, r) {
    let left = arr.slice(l, m + 1);
    let right = arr.slice(m + 1, r + 1);

    let i = 0, j = 0, k = l;

    while (i < left.length && j < right.length) {
        arr[k++] = left[i] < right[j] ? left[i++] : right[j++];
        drawBars(arr);
        await sleep();
    }

    while (i < left.length) {
        arr[k++] = left[i++];
        drawBars(arr);
        await sleep();
    }

    while (j < right.length) {
        arr[k++] = right[j++];
        drawBars(arr);
        await sleep();
    }
}

/* ---------- QUICK SORT ---------- */

async function quickSortWrapper() {
    await quickSort(array, 0, array.length - 1);
    drawBars(array);
}

async function quickSort(arr, low, high) {
    if (low < high) {
        let p = await partition(arr, low, high);
        await quickSort(arr, low, p - 1);
        await quickSort(arr, p + 1, high);
    }
}

async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low;

    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
            drawBars(arr);
            await sleep();
        }
    }
    [arr[i], arr[high]] = [arr[high], arr[i]];
    drawBars(arr);
    await sleep();
    return i;
}

function sleep(ms = 400) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
